# 📧 Email Sending Script

![License](https://img.shields.io/badge/License-MIT-green.svg)
![Google Apps Script](https://img.shields.io/badge/Google-Apps%20Script-4285F4?logo=googleapps&logoColor=white)
![Status](https://img.shields.io/badge/Status-Active-success)
![Maintenance](https://img.shields.io/badge/Maintenance-Yes-brightgreen)

A collection of powerful, ready-to-use **Google Apps Script** templates designed to automate your email workflows directly from Google Sheets and Google Drive.

## 🚀 Features

- **📊 Bulk Email Sender**: Send personalized emails to multiple recipients directly from a Google Sheet, with automatic "Sent" status tracking.
- **🤖 Automated Welcome Emails**: Trigger personalized HTML emails automatically when a new row is added (perfect for Google Forms).
- **📎 HTML Emails with Attachments**: Send beautifully formatted HTML emails with files (PDFs, images, docs) attached directly from Google Drive.
- **🛡️ Error Handling**: Built-in `try...catch` blocks to prevent script crashes and log failures accurately.

---

## ⚙️ Prerequisites

1. A Google Account (Gmail or Google Workspace).
2. A Google Sheet (for Scripts 1 & 2).
3. Basic familiarity with copying and pasting code.

---

## 🛠️ Installation & Setup

1. Open your Google Sheet or go to [script.google.com](https://script.google.com/).
2. Click on **Extensions** > **Apps Script**.
3. Delete any default code and paste the desired script(s) from the `scripts/` folder (or below).
4. Click the **Save** icon (💾).
5. Run the function once manually to grant the necessary permissions (Review Permissions > Choose Account > Advanced > Go to Untitled Project (unsafe) > Allow).

---

## 📜 Available Scripts

### 1. Bulk Email Sender (`sendBulkEmailsFromSheet`)
**Use Case**: Sending newsletters, announcements, or cold emails from a list.

**Sheet Setup**:
| A (Email) | B (Subject) | C (Body) | D (Status) |
|-----------|-------------|----------|------------|
| test@example.com | Hello! | This is a test message. | *(Leave Blank)* |

**How to use**:
1. Ensure your sheet has the columns above.
2. Run the `sendBulkEmailsFromSheet` function.
3. The script will automatically update Column D to `"Sent"` or `"Failed"`.

---

### 2. Automated Welcome Email (`sendAutomatedWelcomeEmail`)
**Use Case**: Auto-replying to users who submit a Google Form.

**Sheet Setup**:
| A (Timestamp) | B (Name) | C (Email) |
|---------------|----------|-----------|
| 10/24/2023 10:00 | John Doe | john@example.com |

**How to use**:
1. Link a Google Form to your Google Sheet.
2. In the Apps Script editor, click on the **Triggers** icon (⏰) on the left sidebar.
3. Click **+ Add Trigger**.
4. Configure:
   - Choose which function to run: `sendAutomatedWelcomeEmail`
   - Select event source: `From spreadsheet`
   - Select event type: `On form submit`
5. Click **Save**.

---

### 3. HTML Email with Attachment (`sendHtmlEmailWithAttachment`)
**Use Case**: Sending invoices, certificates, or reports with a file attached.

**How to use**:
1. Open the script and update the `recipient` variable with the target email address.
2. Get your **Google Drive File ID** (the long string of characters in the file's shareable URL) and replace `YOUR_GOOGLE_DRIVE_FILE_ID_HERE`.
3. Run the `sendHtmlEmailWithAttachment` function.

---

## ⚠️ Google Apps Script Quotas & Best Practices

- **Daily Email Limit**: 
  - Free `@gmail.com` accounts: **100 recipients/day**.
  - Google Workspace accounts: **1,500 recipients/day**.
- **Batching**: If sending bulk emails, add `Utilities.sleep(1000);` inside the loop to avoid hitting rate limits.
- **Testing**: Always test with your own email address before running bulk operations.
- **Logs**: Check **Execution Log** at the bottom of the Apps Script editor to verify success or debug errors.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/khdxsohee/email-sending-script/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

## 👤 Author

**Khalid | Halcyonx**  
🔗 [GitHub Profile](https://github.com/khdxsohee)  
📧 Reach out for collaborations or custom script development!

---

*If you found this repository helpful, please consider giving it a ⭐️ on GitHub!*
