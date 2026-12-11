import axiosInstance from "./axios";

/**
 * Runs code through the backend (/api/execute), which needs the user to be logged in.
 * @param {string} language - programming language
 * @param {string} code - source code to execute
 * @returns {Promise<{success:boolean, output?:string, error?: string}>}
 */
export async function executeCode(language, code) {
  try {
    const { data } = await axiosInstance.post("/execute", { language, code });
    return data;
  } catch (error) {
    const message =
      error.response?.data?.message || error.response?.data?.error || error.message;
    return { success: false, error: `Failed to execute code: ${message}` };
  }
}
