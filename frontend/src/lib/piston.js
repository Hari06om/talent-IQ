import axiosInstance from "./axios";

/**
 * @param {string} language - programming language
 * @param {string} code - source code to execute
 * @returns {Promise<{success:boolean, output?:string, error?: string}>}
 */
export async function executeCode(language, code) {
  try {
    const { data } = await axiosInstance.post("/execute", { language, code });
    return data;

  } catch (error) {
    // The API sends `message` for errors and `error` for rate limiting
    const serverMessage = error.response?.data?.message || error.response?.data?.error;
    return { success: false, error: serverMessage || `Failed to execute code: ${error.message}` };
  }
}