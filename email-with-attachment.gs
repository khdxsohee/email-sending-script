/**
 * Sends an HTML formatted email with an attachment from Google Drive.
 */
function sendHtmlEmailWithAttachment() {
  const recipient = "recipient@example.com"; // 🔴 REPLACE with actual email
  const subject = "Your Monthly Report is Ready";
  
  const htmlBody = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333;">
      <h2 style="color: #28a745;">Hello!</h2>
      <p>Please find attached your requested document for this month.</p>
      <p>Should you need any further assistance, do not hesitate to contact us.</p>
      <br>
      <p>Warm regards,<br><strong>Your Company Name</strong></p>
    </div>
  `;
  
  // 🔴 REPLACE with your actual Google Drive File ID
  const fileId = "YOUR_GOOGLE_DRIVE_FILE_ID_HERE"; 
  
  try {
    const file = DriveApp.getFileById(fileId);
    GmailApp.sendEmail({
      to: recipient,
      subject: subject,
      htmlBody: htmlBody,
      attachments: [file.getAs(MimeType.PDF)] // Change MimeType if needed (e.g., MimeType.JPEG)
    });
    Logger.log("✅ HTML email with attachment sent successfully.");
  } catch (e) {
    Logger.log(`❌ Failed to send email with attachment: ${e.toString()}`);
  }
}