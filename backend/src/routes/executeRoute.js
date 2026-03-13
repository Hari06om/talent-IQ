import express from "express";
import fetch from "node-fetch";

const router = express.Router();
const PAIZA_API = "https://api.paiza.io/runners";
const API_KEY = "guest";

const LANGUAGE_MAP = {
  javascript: "javascript",
  python: "python3",
  java: "java",
  cpp: "cpp",
};

// Wait helper
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Poll until status is not "running"
async function pollResult(runnerId, maxAttempts = 10) {
  for (let i = 0; i < maxAttempts; i++) {
    const detailParams = new URLSearchParams({ id: runnerId, api_key: API_KEY });
    const res = await fetch(`${PAIZA_API}/get_details?${detailParams}`);
    const data = await res.json();

    if (data.status !== "running") {
      return data; // ✅ Done
    }

    await sleep(1000); // wait 1 second before retrying
  }
  return null; // timeout
}

router.post("/execute", async (req, res) => {
  try {
    const { language, code } = req.body;
    const paizaLang = LANGUAGE_MAP[language];

    if (!paizaLang) {
      return res.status(400).json({ success: false, error: `Unsupported language: ${language}` });
    }

    // Step 1: Create runner
    const createParams = new URLSearchParams({
      source_code: code,
      language: paizaLang,
      api_key: API_KEY,
    });

    const createRes = await fetch(`${PAIZA_API}/create?${createParams}`, {
      method: "POST",
    });

    const createData = await createRes.json();
    const runnerId = createData.id;

    if (!runnerId) {
      return res.status(500).json({ success: false, error: "Failed to create runner" });
    }

    // Step 2: Poll until done
    const data = await pollResult(runnerId);

    if (!data) {
      return res.json({ success: false, error: "Execution timed out" });
    }

    const buildStderr = data.build_stderr || "";
    const stderr = data.stderr || "";
    const stdout = data.stdout || "";

    if (buildStderr) return res.json({ success: false, error: buildStderr });
    if (stderr) return res.json({ success: false, output: stdout, error: stderr });

    return res.json({ success: true, output: stdout || "No output" });

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

export default router;