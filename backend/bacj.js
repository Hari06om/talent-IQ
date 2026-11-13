import { ENV } from "./src/config/env.js";
import { sendEmail } from "./src/lib/emailService.js";

async function sendMail() {
  const payload = {
    to_email: ENV.EMAIL_TEST_TO_EMAIL,
    to_name: ENV.EMAIL_TEST_TO_NAME,
    subject: ENV.EMAIL_TEST_SUBJECT,
    html_content: ENV.EMAIL_TEST_HTML_CONTENT,
  };

  try {
    const response = await sendEmail(payload);
    console.log(`Status Code: ${response.status}`);
    console.log("Status: Success");
  } catch (error) {
    console.log(JSON.stringify(error.response || {
      success: false,
      error: { code: error.code || "email_test_failed" },
    }));
  }
}

sendMail();
