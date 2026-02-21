// pistonService.js

const PISTON_API = "https://emkc.org/api/v2/piston";

// Supported languages and versions (verified working)
const LANGUAGE_VERSIONS = {
  javascript: {
    language: "javascript",
    version: "18.15.0",
  },
  python: {
    language: "python",
    version: "3.10.0",
  },
  java: {
    language: "java",
    version: "15.0.2",
  },
  cpp: {
    language: "c++",
    version: "10.2.0",
  },
};

// Main execute function
export async function executeCode(language, code) {
  try {
    const config = LANGUAGE_VERSIONS[language];

    if (!config) {
      return {
        success: false,
        error: `Unsupported language: ${language}`,
      };
    }

    const fileName = getFileName(language);

    const body = {
      language: config.language,
      version: config.version,
      files: [
        {
          name: fileName,
          content: code,
        },
      ],
    };

    const response = await fetch(`${PISTON_API}/execute`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    // Handle HTTP error
    if (!response.ok) {
      return {
        success: false,
        error: `HTTP error: ${response.status}`,
      };
    }

    const data = await response.json();

    // Handle runtime error
    if (data.run.stderr) {
      return {
        success: false,
        error: data.run.stderr,
        output: data.run.stdout || "",
      };
    }

    return {
      success: true,
      output: data.run.stdout || "No output",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

// File naming (important for Java)
function getFileName(language) {
  const names = {
    javascript: "main.js",
    python: "main.py",
    java: "Main.java",
    cpp: "main.cpp",
  };

  return names[language] || "main.txt";
}