/**
 * Sends bulk emails from a Google Sheet.
 * Expected Columns: A = Email, B = Subject, C = Body, D = Status
 */
function sendBulkEmailsFromSheet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const startRow = 2; // Row 1 is assumed to be headers
  const numRows = sheet.getLastRow() - 1;
  
  if (numRows < 1) {
    Logger.log("No data to process.");
    return;
  }
  
  // Get all data from columns A to D
  const dataRange = sheet.getRange(startRow, 1, numRows, 4);
  const data = dataRange.getValues();
  
  data.forEach((row, index) => {
    const emailAddress = row[0];
    const subject = row[1];
    const body = row[2];
    const status = row[3];
    
    // Send only if email exists and status is not already "Sent"
    if (emailAddress && status !== "Sent") {
      try {
        MailApp.sendEmail(emailAddress, subject, body);
        // Update the Status column (Column D) to "Sent"
        sheet.getRange(startRow + index, 4).setValue("Sent");
        Logger.log(`✅ Email sent to: ${emailAddress}`);
      } catch (e) {
        Logger.log(`❌ Failed to send to ${emailAddress}: ${e.toString()}`);
        sheet.getRange(startRow + index, 4).setValue("Failed");
      }
    }
  });
}