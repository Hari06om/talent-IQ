import { ENV } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { ApiError } from "../../utils/ApiError.js";

const PAIZA_API = "https://api.paiza.io/runners";
const PAIZA_API_KEY = "guest";

export const SUPPORTED_LANGUAGES = {
  javascript: { piston: "javascript", paiza: "javascript", version: "18.15.0" },
  python: { piston: "python", paiza: "python3", version: "3.10.0" },
  java: { piston: "java", paiza: "java", version: "15.0.2" },
  cpp: { piston: "cpp", paiza: "cpp", version: "10.2.0" },
  c: { piston: "c", paiza: "c", version: "10.2.0" },
};

/**
 * Execute code via Piston API (if self-hosted or whitelisted instance configured)
 */
async function executeViaPiston(language, code, stdin = "") {
  const langConfig = SUPPORTED_LANGUAGES[language];
  const url = ENV.PISTON_URL;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ENV.EXECUTION_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        language: langConfig.piston,
        version: langConfig.version,
        files: [{ content: code }],
        stdin,
      }),
    });

    clearTimeout(timeoutId);
    if (!res.ok) {
      throw new Error(`Piston returned status ${res.status}`);
    }

    const data = await res.json();
    if (data.run) {
      const isError = Boolean(data.run.stderr || data.run.code !== 0);
      return {
        success: !isError,
        output: data.run.stdout || (isError ? "" : "No output"),
        error: data.run.stderr || (isError ? `Process exited with code ${data.run.code}` : ""),
      };
    }
    throw new Error("Unexpected Piston response structure");
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * Execute code via Paiza.io API with longpoll=true for low latency
 */
async function executeViaPaiza(language, code, stdin = "") {
  const langConfig = SUPPORTED_LANGUAGES[language];
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ENV.EXECUTION_TIMEOUT_MS);

  try {
    // 1. Create runner with longpoll=true
    const createParams = new URLSearchParams({
      source_code: code,
      language: langConfig.paiza,
      input: stdin || "",
      longpoll: "true",
      api_key: PAIZA_API_KEY,
    });

    const createRes = await fetch(`${PAIZA_API}/create?${createParams}`, {
      method: "POST",
      signal: controller.signal,
    });

    if (!createRes.ok) {
      throw new Error(`Paiza create returned HTTP ${createRes.status}`);
    }

    const createData = await createRes.json();
    if (createData.error) {
      return { success: false, error: createData.error, output: "" };
    }

    const runnerId = createData.id;
    if (!runnerId) {
      throw new Error("Paiza did not return a runner ID");
    }

    // 2. Poll details with longpoll=true (typically resolves immediately or in 1 poll)
    let details = null;
    const maxRetries = 3;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      const detailParams = new URLSearchParams({
        id: runnerId,
        longpoll: "true",
        api_key: PAIZA_API_KEY,
      });

      const detailRes = await fetch(`${PAIZA_API}/get_details?${detailParams}`, {
        signal: controller.signal,
      });

      if (!detailRes.ok) {
        throw new Error(`Paiza get_details returned HTTP ${detailRes.status}`);
      }

      details = await detailRes.json();
      if (details.status !== "running") {
        break;
      }
    }

    clearTimeout(timeoutId);

    if (!details || details.status === "running") {
      return { success: false, error: "Execution timed out", output: "" };
    }

    // Format output and errors
    const buildStderr = details.build_stderr || "";
    const stderr = details.stderr || "";
    const stdout = details.stdout || "";

    if (details.build_result === "failure" || buildStderr) {
      return {
        success: false,
        error: buildStderr || "Compilation failed",
        output: stdout,
      };
    }

    if (details.result === "failure" || stderr) {
      return {
        success: false,
        error: stderr || `Process failed with exit code ${details.exit_code}`,
        output: stdout,
      };
    }

    return {
      success: true,
      output: stdout || "No output",
      error: "",
      executionTime: parseFloat(details.time) || null,
      memory: parseInt(details.memory, 10) || null,
    };
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      return { success: false, error: "Execution timed out (exceeded 8s)", output: "" };
    }
    throw error;
  }
}

/**
 * Main code execution entry point with validation, timeout, and engine routing
 */
export const runUserCode = async (language, code, stdin = "") => {
  if (!language || typeof language !== "string") {
    throw new ApiError(400, "Language is required and must be a string");
  }

  const normalizedLang = language.toLowerCase().trim();
  if (!Object.hasOwn(SUPPORTED_LANGUAGES, normalizedLang)) {
    throw new ApiError(
      400,
      `Unsupported language '${language}'. Supported languages: ${Object.keys(SUPPORTED_LANGUAGES).join(", ")}`
    );
  }

  if (typeof code !== "string" || code.trim().length === 0) {
    throw new ApiError(400, "Code cannot be empty");
  }

  if (code.length > ENV.MAX_CODE_LENGTH) {
    throw new ApiError(400, `Code exceeds maximum allowed length of ${ENV.MAX_CODE_LENGTH} characters`);
  }

  // If a custom Piston URL is explicitly provided, attempt Piston first
  if (ENV.PISTON_URL) {
    try {
      return await executeViaPiston(normalizedLang, code, stdin);
    } catch (pistonError) {
      logger.warn("Piston execution failed; falling back to Paiza runner", pistonError.message);
    }
  }

  // Fallback / standard execution via Paiza longpoll
  return await executeViaPaiza(normalizedLang, code, stdin);
};
