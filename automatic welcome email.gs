/**
 * Sends an automated personalized welcome email.
 * Set this up with an "On form submit" or "On change" trigger in Apps Script.
 * Expected Columns: A = Timestamp, B = Name, C = Email
 */
function sendAutomatedWelcomeEmail(event) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  
  // Fetch the latest row data
  const rowData = sheet.getRange(lastRow, 1, 1, 3).getValues()[0];
  const name = rowData[1];
  const emailAddress = rowData[2];
  
  if (!emailAddress || !emailAddress.includes("@")) {
    Logger.log("Invalid email address. Skipping.");
    return;
  }

  const subject = `Welcome to Our Community, ${name}!`;
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #4285F4;">Hello ${name},</h2>
      <p>Thank you for signing up! We are absolutely thrilled to have you on board.</p>
      <p>If you have any questions, feel free to reply to this email.</p>
      <br>
      <p>Best regards,<br><strong>The Support Team</strong></p>
    </div>
  `;
  
  try {
    GmailApp.sendEmail(emailAddress, subject, "", { htmlBody: htmlBody });
    Logger.log(`✅ Welcome email sent to: ${emailAddress}`);
  } catch (e) {
    Logger.log(`❌ Failed to send welcome email: ${e.toString()}`);
  }
}