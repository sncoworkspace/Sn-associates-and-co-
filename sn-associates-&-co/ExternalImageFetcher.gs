/**
 * Google Apps Script: External Image Downloader & Host
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Click Extensions > Apps Script.
 * 3. Delete any default code in Code.gs and paste this script.
 * 4. Configure the FOLDER_ID and columns below.
 * 5. Save (Ctrl+S) and refresh your Google Sheet.
 * 6. You will see a new menu "Image Tools" in the sheet menu bar.
 * 7. Click "Image Tools" > "Download and Host Images".
 * 8. Authorize the script when prompted.
 */

// ================= USER CONFIGURATION =================
// 1. Paste the ID of your Google Drive Folder here.
// You can get this ID from the URL of your folder in Google Drive:
// e.g. https://drive.google.com/drive/folders/YOUR_FOLDER_ID_HERE
const DRIVE_FOLDER_ID = "YOUR_FOLDER_ID_HERE";

// 2. Specify columns (1-indexed: A=1, B=2, C=3, etc.)
const SOURCE_URL_COLUMN = 1;     // Column A contains the external image URLs
const DESTINATION_LINK_COLUMN = 2; // Column B will receive the direct-view links
const STATUS_COLUMN = 3;           // Column C will receive the status (Success/Error)

// 3. Optional: Set custom filenames. If true, it uses the filename from the URL.
// If false, it generates a name based on the current timestamp.
const PRESERVE_FILENAMES = true;
// ======================================================

/**
 * Creates a custom menu in the Google Sheets UI when opened.
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Image Tools')
    .addItem('Download and Host Images', 'processImageDownloads')
    .addToUi();
}

/**
 * Main function to download images, upload to Drive, and write back links.
 */
function processImageDownloads() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const lastRow = sheet.getLastRow();
  const ui = SpreadsheetApp.getUi();

  // Validate Folder ID
  if (!DRIVE_FOLDER_ID || DRIVE_FOLDER_ID === "YOUR_FOLDER_ID_HERE") {
    ui.alert("Configuration Error", "Please open the Apps Script editor and replace 'YOUR_FOLDER_ID_HERE' with your Google Drive Folder ID.", ui.ButtonSet.OK);
    return;
  }

  let folder;
  try {
    folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
  } catch (e) {
    ui.alert("Folder Access Error", "Could not find or access the Google Drive Folder. Verify the DRIVE_FOLDER_ID and make sure you have access.\n\nError: " + e.message, ui.ButtonSet.OK);
    return;
  }

  if (lastRow < 2) {
    ui.alert("No Data", "No rows found to process. Please enter image URLs starting from Row 2.", ui.ButtonSet.OK);
    return;
  }

  // Fetch the data from the sheet
  const urlRange = sheet.getRange(2, SOURCE_URL_COLUMN, lastRow - 1, 1);
  const urls = urlRange.getValues();

  const linkRange = sheet.getRange(2, DESTINATION_LINK_COLUMN, lastRow - 1, 1);
  const existingLinks = linkRange.getValues();

  const statusRange = sheet.getRange(2, STATUS_COLUMN, lastRow - 1, 1);
  const existingStatus = statusRange.getValues();

  let successCount = 0;
  let errorCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < urls.length; i++) {
    const imageUrl = urls[i][0].toString().trim();
    const currentRow = i + 2; // Row index is 2-indexed in sheet representation

    // Skip empty cells
    if (!imageUrl) {
      continue;
    }

    // Skip if already successfully processed
    if (existingLinks[i][0] && existingStatus[i][0] === "Success") {
      skippedCount++;
      continue;
    }

    sheet.getRange(currentRow, STATUS_COLUMN).setValue("Processing...");
    SpreadsheetApp.flush(); // Force sheet update visually

    try {
      // 1. Fetch image content securely
      const response = UrlFetchApp.fetch(imageUrl, {
        muteHttpExceptions: true,
        followRedirects: true
      });

      const responseCode = response.getResponseCode();
      if (responseCode !== 200) {
        throw new Error("HTTP error code " + responseCode);
      }

      const blob = response.getBlob();
      const contentType = blob.ContentType();

      // Basic check to ensure it's actually an image
      if (!contentType || !contentType.startsWith("image/")) {
        throw new Error("URL did not return a valid image. Content-Type: " + contentType);
      }

      // Determine filename
      let fileName = "";
      if (PRESERVE_FILENAMES) {
        // Extract filename from URL, strip query parameters
        const urlParts = imageUrl.split('?')[0].split('/');
        fileName = urlParts[urlParts.length - 1];
        
        // Add default extension if missing based on content type
        if (!fileName.includes('.') || fileName.length < 4) {
          const ext = contentType.split('/')[1] || 'jpg';
          fileName = "image_" + new Date().getTime() + "." + ext;
        }
      } else {
        const ext = contentType.split('/')[1] || 'jpg';
        fileName = "image_" + new Date().getTime() + "." + ext;
      }

      blob.setName(fileName);

      // 2. Save directly to specified Google Drive folder
      const file = folder.createFile(blob);

      // 3. Set sharing permission to public viewable
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      // 4. Generate permanent direct-view links
      const fileId = file.getId();
      
      // Option A: Standard Google Drive Embed/View link (redirects to viewer)
      // const viewLink = file.getUrl();

      // Option B: Google Drive User Content CDN direct image link (Excellent for standard <img> tag usage)
      const directCdnLink = "https://lh3.googleusercontent.com/d/" + fileId;

      // Option C: Traditional export/view format
      // const directExportLink = "https://drive.google.com/uc?export=view&id=" + fileId;

      // Write direct CDN link (Option B) to destination column
      sheet.getRange(currentRow, DESTINATION_LINK_COLUMN).setValue(directCdnLink);
      sheet.getRange(currentRow, STATUS_COLUMN).setValue("Success");
      successCount++;

    } catch (e) {
      sheet.getRange(currentRow, STATUS_COLUMN).setValue("Error: " + e.message);
      errorCount++;
    }
    
    // Small pause to prevent hitting rate limits
    Utilities.sleep(200);
  }

  // Final summary alert
  ui.alert(
    "Job Completed",
    "Processed rows: " + (successCount + errorCount) + "\n" +
    "- Successfully uploaded: " + successCount + "\n" +
    "- Failed: " + errorCount + "\n" +
    "- Skipped (already done): " + skippedCount,
    ui.ButtonSet.OK
  );
}
