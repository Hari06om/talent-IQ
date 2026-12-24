// Vernata Labs Mail API Endpoint
const VERNATA_LABS_MAIL_API = "https://api.vernatalabs.com/mail/talentiq";

async function sendMail() {
  const payload = {
    to_email: "founder.siddhant@gmail.com",
    to_name: "Siddhant",
    subject: "Test Mail",
    html_content: "<h3>Vernata Labs Mail API</h3><p>Test Successful!</p>",
  };

  try {
    const response = await fetch(VERNATA_LABS_MAIL_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log(`Status Code: ${response.status}`);
    console.log(`Status: ${response.ok ? "Success" : "Fail"}`);
  } catch (error) {
    console.log("Status Code: None (Network Error)");
    console.log("Status: Fail");
  }
}

sendMail();
