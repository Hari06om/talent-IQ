// lib/codeExecutionService.js

const PAIZA_API = 'https://api.paiza.io';

const LANGUAGE_MAP = {
  'javascript': 'javascript',
  'python': 'python3',
  'java': 'java',
  'cpp': 'cpp',
  'c': 'c',
};

export const executeCode = async (language, code, stdin = '') => {
  try {
    const paizaLanguage = LANGUAGE_MAP[language] || 'javascript';

    // Step 1: Create submission
    const params = new URLSearchParams({
      source_code: code,
      language: paizaLanguage,
      input: stdin,
      longpoll: 'true',
      api_key: 'guest'  // ✅ Free guest key
    });

    const createResponse = await fetch(
      `${PAIZA_API}/runners/create?${params}`,
      { method: 'POST' }
    );

    if (!createResponse.ok) {
      throw new Error(`HTTP ${createResponse.status}`);
    }

    const { id, error } = await createResponse.json();

    if (error) {
      return {
        success: false,
        error: error
      };
    }

    // Step 2: Get execution details
    const detailsResponse = await fetch(
      `${PAIZA_API}/runners/get_details?id=${id}&api_key=guest`
    );

    const details = await detailsResponse.json();

    // Step 3: Return results
    if (details.build_result === 'failure') {
      return {
        success: false,
        error: details.build_stderr || 'Compilation failed',
        output: details.build_stdout || ''
      };
    }

    return {
      success: true,
      output: details.stdout || 'No output',
      stderr: details.stderr || '',
      exitCode: details.exit_code
    };

  } catch (error) {
    console.error('Code execution error:', error);
    return {
      success: false,
      error: error.message
    };
  }
};