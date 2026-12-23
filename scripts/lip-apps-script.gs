/**
 * Global Education Lab — Leading Innovation Programme (LIP)
 * Complete Google Apps Script for:
 *   1. `doPost(e)` -> Handles both:
 *        - LIP "Register your interest" (`formType === "ApplyNow"`)
 *            • Saves row to "Registrations" sheet with Checkbox
 *            • Emails Excel/CSV + summary to Admin team
 *            • Emails Registration Confirmation to User
 *        - LIP Delegate Form (`/lip-delegate`, `formType === "delegate"`)
 *            • Saves row to "Delegates" sheet
 *            • Emails Delegate Confirmation to User (Leading Innovation Programme, June 2027, GEL logo)
 *   2. `onAdminCheckboxTick(e)` -> Installable On-Edit trigger on "Registrations" sheet:
 *        • When Admin ticks Column C checkbox, emails "You've Secured Your Place at Cambridge!"
 *          with "Join the cohort" button -> https://www.globaledulab.com/lip-delegate
 */

var SPREADSHEET_ID = "1GVyTm6XDqChXn5kP9wH9m00PeH5flG6KzZ0UYkCkUrI";

var ADMIN_EMAILS = [
  "admin@globaledulab.com",
  "Suyash@globaledulab.com",
  "akshay@globaledulab.com",
  "khushboo@globaledulab.com"
];

var GEL_LOGO_URL = "https://www.globaledulab.com/gel-logo-nav.png";
var LIP_BANNER_URL = "https://www.globaledulab.com/lip-email-banner.png";
var LIP_PAGE_URL = "https://www.globaledulab.com/programmes/lip";
var LIP_DELEGATE_URL = "https://www.globaledulab.com/lip-delegate";

function escCsv_(v) {
  return '"' + String(v || "").replace(/"/g, '""') + '"';
}

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getOrCreateSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sheet;
}

/**
 * Run this function ONCE from the Apps Script toolbar (Run -> setupRegistrationsSheet)
 * to create/fix the "Registrations" tab and add the Column C Tickbox column immediately.
 */
function setupRegistrationsSheet() {
  var ss = getSpreadsheet_();
  var headers = [
    "Full Name", "Email", "Approve (Send Mail)", "Approval Sent At",
    "Submitted At", "Phone Code", "Mobile Number", "Organisation",
    "Current Role", "Country", "Challenge / Notes", "1:1 Discussion", "Source Page"
  ];
  var sheet = getOrCreateSheet_(ss, "Registrations", headers);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  var numRows = Math.max(sheet.getLastRow() - 1, 50);
  sheet.getRange(2, 3, numRows, 1).insertCheckboxes();
  SpreadsheetApp.flush();
  Logger.log("Open this Google Sheet: " + ss.getUrl() + "#gid=" + sheet.getSheetId());
}

function doPost(e) {
  try {
    var data = {};
    if (e.postData && e.postData.type && e.postData.type.indexOf("application/x-www-form-urlencoded") !== -1) {
      data = e.parameter || {};
    } else if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter || {};
    }

    var ss = getSpreadsheet_();
    var formType = String(data.formType || "ApplyNow");

    if (formType === "delegate") {
      handleDelegateSubmission_(ss, data);
    } else {
      handleInterestSubmission_(ss, data);
    }

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   STAGE 1: Register Your Interest (/programmes/lip)
───────────────────────────────────────────────────────────────────────────── */
function handleInterestSubmission_(ss, data) {
  var headers = [
    "Full Name",          // Col A (1)
    "Email",              // Col B (2)
    "Approve (Send Mail)",// Col C (3) -> Checkbox
    "Approval Sent At",   // Col D (4)
    "Submitted At",       // Col E (5)
    "Phone Code",         // Col F (6)
    "Mobile Number",      // Col G (7)
    "Organisation",       // Col H (8)
    "Current Role",       // Col I (9)
    "Country",            // Col J (10)
    "Challenge / Notes",  // Col K (11)
    "1:1 Discussion",     // Col L (12)
    "Source Page"         // Col M (13)
  ];

  var sheet = getOrCreateSheet_(ss, "Registrations", headers);
  var fullName = data.fullName || [data.firstName, data.lastName].filter(Boolean).join(" ") || "Delegate";
  var submittedAt = new Date().toISOString();

  var rowValues = [
    fullName,
    data.email || "",
    false, // Checkbox unchecked by default
    "",
    submittedAt,
    data.phoneCode || "",
    data.phone || "",
    data.organisation || "",
    data.designation || "",
    data.country || "",
    data.challenge || data.message || "",
    data.wantsDiscussion ? "Yes" : "No",
    data.sourcePage || "Leading Innovation Programme"
  ];

  sheet.appendRow(rowValues);
  var lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 3).insertCheckboxes();

  // 1. Send Excel-compatible CSV + Table to Admin Team
  var recipients = Array.isArray(data.notifyEmails)
    ? data.notifyEmails.join(",")
    : (data.notifyEmails || ADMIN_EMAILS.join(","));

  var csvHeaders = [
    "Submitted At", "Programme", "Full Name", "Email", "Phone Code",
    "Mobile Number", "Organisation", "Current Role", "Country",
    "Challenge / Notes", "Requested 1:1 Discussion", "Source Page"
  ];
  var csvRow = [
    submittedAt,
    "Leading Innovation Programme (LIP)",
    fullName,
    data.email || "",
    data.phoneCode || "",
    data.phone || "",
    data.organisation || "",
    data.designation || "",
    data.country || "",
    data.challenge || data.message || "",
    data.wantsDiscussion ? "Yes" : "No",
    data.sourcePage || ""
  ];

  var csvContent = csvHeaders.map(escCsv_).join(",") + "\r\n" + csvRow.map(escCsv_).join(",") + "\r\n";
  var csvBlob = Utilities.newBlob("\uFEFF" + csvContent, "text/csv", "LIP-Registration.csv");

  var htmlRows = csvHeaders.map(function (h, i) {
    return "<tr><td style='padding:6px 10px;border:1px solid #ddd;font-weight:bold;'>" + h +
      "</td><td style='padding:6px 10px;border:1px solid #ddd;'>" + (csvRow[i] || "-") + "</td></tr>";
  }).join("");

  var sheetUrl = ss.getUrl() + "#gid=" + sheet.getSheetId();
  var webAppUrl = "";
  try {
    webAppUrl = ScriptApp.getService().getUrl() || "";
  } catch (ignore) {}

  var approveUrl = webAppUrl
    ? webAppUrl +
      "?action=approve&row=" + lastRow +
      "&email=" + encodeURIComponent(data.email || "") +
      "&name=" + encodeURIComponent(fullName)
    : "";

  var actionButtons =
    "<p style='margin:16px 0;'>" +
    (approveUrl
      ? "<a href='" + approveUrl + "' style='display:inline-block;background:#0b4629;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:5px;margin-right:10px;'>Approve &amp; Send Invite to User &rarr;</a>"
      : "") +
    "<a href='" + sheetUrl + "' style='display:inline-block;background:#f4efe6;color:#0b4629;border:1px solid #0b4629;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:5px;'>Open Google Sheet</a>" +
    "</p>";

  MailApp.sendEmail({
    to: recipients,
    subject: "New LIP Registration: " + fullName + " (" + (data.organisation || "N/A") + ")",
    htmlBody:
      "<p>A new <strong>Leading Innovation Programme (LIP)</strong> registration has been submitted:</p>" +
      actionButtons +
      "<table style='border-collapse:collapse;font-family:Arial,sans-serif;font-size:13px;'>" +
      htmlRows + "</table>",
    attachments: [csvBlob]
  });

  // 2. Send Immediate Confirmation Email to User
  if (data.email) {
    var userHtml =
      '<div style="background:#f5f2eb;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#1a221e;">' +
        '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e5e2da;">' +
          '<div style="padding:28px 32px 12px;">' +
            '<img src="' + GEL_LOGO_URL + '" alt="Global Education Lab" style="height:54px;width:auto;display:block;" />' +
          '</div>' +
          '<div style="padding:12px 32px 24px;text-align:center;">' +
            '<h1 style="margin:0 0 22px;font-size:26px;line-height:1.25;color:#1a221e;">Thank You for Applying to the Leading Innovation Programme</h1>' +
            '<img src="' + LIP_BANNER_URL + '" alt="Leading Innovation Programme — 1–5 June 2027" style="width:100%;max-width:520px;height:auto;border-radius:10px;display:block;margin:0 auto;" />' +
          '</div>' +
          '<div style="padding:8px 32px 32px;font-size:15px;line-height:1.65;color:#2b332e;">' +
            '<p style="margin:0 0 16px;">Dear ' + fullName + ',</p>' +
            '<p style="margin:0 0 16px;">Thank you for your interest in the <strong>Leading Innovation Programme (LIP)</strong> at Cambridge Judge Business School. We\'re delighted to receive your application and are excited about the possibility of welcoming you to Cambridge in <strong>June 2027</strong> (<strong>1–5 June 2027</strong>).</p>' +
            '<p style="margin:20px 0 6px;font-weight:bold;color:#1a221e;">Next Steps:</p>' +
            '<p style="margin:0 0 16px;">Our team will review your application and contact you through the details provided to confirm the next steps. You should hear from us within <strong>7 working days</strong>.</p>' +
            '<p style="margin:0 0 16px;">In the meantime, if you have any questions or require assistance, please feel free to reply directly to this email or contact us through our website: <a href="' + LIP_PAGE_URL + '" style="color:#0b4629;font-weight:bold;">www.globaledulab.com/programmes/lip</a>.</p>' +
            '<p style="margin:0 0 20px;">We look forward to supporting you on this journey and helping you make the most of this transformative leadership experience.</p>' +
            '<p style="margin:0;line-height:1.7;">Kind regards,<br /><strong>LIP Team</strong><br />Global Education Lab<br /><a href="mailto:admin@globaledulab.com" style="color:#0b4629;">admin@globaledulab.com</a><br /><a href="' + LIP_PAGE_URL + '" style="color:#0b4629;">www.globaledulab.com/programmes/lip</a></p>' +
          '</div>' +
        '</div>' +
        '<div style="max-width:600px;margin:20px auto 0;text-align:center;font-size:12px;line-height:1.6;color:#5d6761;">' +
          'Global Education Lab Ltd, 3 Anderson Court, Newnham Road,<br />Cambridge, United Kingdom, CB3 9EZ<br /><br />' +
          '<a href="' + LIP_PAGE_URL + '" style="color:#0b4629;font-weight:bold;text-decoration:none;">Check out our website &rarr;</a>' +
        '</div>' +
      '</div>';

    MailApp.sendEmail({
      to: data.email,
      subject: "Thank You for Applying to the Leading Innovation Programme (LIP)",
      htmlBody: userHtml
    });
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   STAGE 2: Admin Approval — 3 Ways (1-Click Email Link, Checkbox Tick, or Sheet Menu)
   1) Click "Approve & Send Invite to User" in Admin email -> calls `doGet(e)`
   2) Tick Checkbox in Google Sheet -> calls `onAdminCheckboxTick(e)`
   3) Sheet Menu: LIP Admin -> Send Invite for Selected Row
───────────────────────────────────────────────────────────────────────────── */
function sendSecuredPlaceEmail_(userName, userEmail) {
  var htmlBody =
    '<div style="background:#f5f2eb;padding:28px 16px;font-family:Arial,Helvetica,sans-serif;color:#1a221e;">' +
      '<div style="max-width:580px;margin:0 auto;background:#ffffff;border:1px solid #1a221e;border-radius:4px;overflow:hidden;">' +
        '<div style="padding:28px 32px 8px;">' +
          '<img src="' + GEL_LOGO_URL + '" alt="Global Education Lab" style="height:52px;width:auto;display:block;" />' +
        '</div>' +
        '<div style="padding:12px 32px 8px;text-align:center;">' +
          '<h1 style="margin:0;font-size:26px;line-height:1.25;color:#1a221e;font-weight:700;">You\'ve Secured<br />Your Place at<br />Cambridge!</h1>' +
        '</div>' +
        '<div style="padding:20px 32px 32px;font-size:15px;line-height:1.68;color:#2b332e;">' +
          '<p style="margin:0 0 18px;">Dear ' + userName + ',</p>' +
          '<p style="margin:0 0 18px;"><strong>Congratulations!</strong> I am delighted to inform you that after a review of your profile — professional journey, leadership experience, and alignment with the programme\'s vision — a space has been opened up for you in the <strong>Leading Innovation Programme (LIP)</strong> at <strong>Cambridge Judge Business School</strong>.</p>' +
          '<p style="margin:0 0 18px;">We\'re excited to have you join a distinguished cohort of senior executives, business leaders, entrepreneurs, and innovators coming to <strong>Cambridge in June 2027</strong> to shape global impact.</p>' +
          '<p style="margin:0 0 18px;">To confirm your place, please complete the delegate information form by clicking the button below. This will allow us to collect the details required to proceed with your formal onboarding.</p>' +
          '<p style="margin:0 0 18px;">Once we receive your details, we will share the next steps regarding the <strong>programme schedule, logistics, and visa process</strong>. Please don\'t hesitate to reply to this email if you have any questions.</p>' +
          '<p style="margin:0 0 22px;">We look forward to welcoming you to Cambridge soon!</p>' +
          '<p style="margin:0 0 20px;line-height:1.7;">Warm regards,<br />Admin<br />for <strong>Global Education Lab</strong></p>' +
          '<p style="margin:0 0 26px;font-size:13px;line-height:1.6;color:#5d6761;">Sent by: ' + ADMIN_EMAILS.join(", ") + '</p>' +
          '<div style="text-align:center;">' +
            '<a href="' + LIP_DELEGATE_URL + '" style="display:inline-block;background:#111a15;color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:15px 38px;border-radius:6px;">Join the cohort</a>' +
          '</div>' +
        '</div>' +
        '<div style="background:#f5f2eb;padding:18px 24px;text-align:center;font-size:12px;line-height:1.6;color:#5d6761;border-top:1px solid #e5e2da;">' +
          'Global Education Lab Ltd, 3 Anderson Court, Newnham Road,<br />Cambridge, United Kingdom, CB3 9EZ' +
        '</div>' +
      '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: userEmail,
    subject: "You've Secured Your Place at Cambridge! — Leading Innovation Programme (LIP)",
    htmlBody: htmlBody
  });
}

function findColumn_(headers, keywords, fallbackIndex) {
  for (var i = 0; i < headers.length; i++) {
    var h = String(headers[i] || "").toLowerCase();
    for (var k = 0; k < keywords.length; k++) {
      if (h.indexOf(keywords[k]) !== -1) return i + 1;
    }
  }
  return fallbackIndex;
}

function doGet(e) {
  var params = (e && e.parameter) || {};
  if (params.action === "approve" && params.email) {
    var email = String(params.email).trim();
    var name = String(params.name || "Delegate").trim();
    var row = Number(params.row || 0);

    sendSecuredPlaceEmail_(name, email);

    try {
      var ss = getSpreadsheet_();
      var sheet = ss.getSheetByName("Registrations") || ss.getSheets()[0];
      if (row >= 2 && row <= sheet.getLastRow()) {
        var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        var approveCol = findColumn_(headers, ["approve", "tick", "checkbox"], 3);
        var sentCol = findColumn_(headers, ["sent at", "approval sent"], 4);
        sheet.getRange(row, approveCol).setValue(true);
        sheet.getRange(row, sentCol).setValue(new Date());
      }
    } catch (ignore) {}

    return HtmlService.createHtmlOutput(
      "<div style='font-family:Arial,sans-serif;max-width:480px;margin:60px auto;padding:28px;border:1px solid #d8d4ca;border-radius:8px;text-align:center;'>" +
      "<h2 style='color:#0b4629;margin-top:0;'>Approved &amp; Invite Sent!</h2>" +
      "<p><strong>" + name + "</strong> (" + email + ") has been sent the <em>You've Secured Your Place at Cambridge!</em> email.</p>" +
      "</div>"
    );
  }
  return HtmlService.createHtmlOutput("LIP Apps Script is running.");
}

function onAdminCheckboxTick(e) {
  if (!e || !e.range) return;

  var sheet = e.range.getSheet();
  var row = e.range.getRow();
  var col = e.range.getColumn();
  if (row < 2) return;

  var val = e.range.getValue();
  if (val !== true && String(val).toUpperCase() !== "TRUE") return;

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var approveCol = findColumn_(headers, ["approve", "tick", "checkbox"], 3);
  if (col !== approveCol) return;

  var sentCol = findColumn_(headers, ["sent at", "approval sent"], 4);
  if (sheet.getRange(row, sentCol).getValue()) return; // Already sent

  var nameCol = findColumn_(headers, ["full name", "name"], 1);
  var emailCol = findColumn_(headers, ["email"], 2);

  var userName = String(sheet.getRange(row, nameCol).getValue() || "Delegate").trim();
  var userEmail = String(sheet.getRange(row, emailCol).getValue() || "").trim();
  if (!userEmail) return;

  sendSecuredPlaceEmail_(userName, userEmail);
  sheet.getRange(row, sentCol).setValue(new Date());
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("LIP Admin")
    .addItem("Setup Checkboxes", "setupRegistrationsSheet")
    .addItem("Send Invite for Selected Row", "sendInviteForSelectedRow")
    .addToUi();
}

function sendInviteForSelectedRow() {
  var sheet = SpreadsheetApp.getActiveSheet();
  var row = sheet.getActiveRange().getRow();
  if (row < 2) {
    SpreadsheetApp.getUi().alert("Please select a user row (Row 2 or below).");
    return;
  }
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var nameCol = findColumn_(headers, ["full name", "name"], 1);
  var emailCol = findColumn_(headers, ["email"], 2);
  var approveCol = findColumn_(headers, ["approve", "tick", "checkbox"], 3);
  var sentCol = findColumn_(headers, ["sent at", "approval sent"], 4);

  var userName = String(sheet.getRange(row, nameCol).getValue() || "Delegate").trim();
  var userEmail = String(sheet.getRange(row, emailCol).getValue() || "").trim();
  if (!userEmail) {
    SpreadsheetApp.getUi().alert("No email found in row " + row);
    return;
  }

  sendSecuredPlaceEmail_(userName, userEmail);
  sheet.getRange(row, approveCol).setValue(true);
  sheet.getRange(row, sentCol).setValue(new Date());
  SpreadsheetApp.getUi().alert("Invite email sent to " + userEmail);
}

/* ─────────────────────────────────────────────────────────────────────────────
   STAGE 3: Delegate Form Submission (/lip-delegate)
───────────────────────────────────────────────────────────────────────────── */
function handleDelegateSubmission_(ss, data) {
  var headers = [
    "Submitted At", "Full Name", "Email", "Phone", "Organisation",
    "Dietary", "Funding", "Fee Option", "Invoice Name", "Invoice Address", "Partner Name"
  ];
  var sheet = getOrCreateSheet_(ss, "Delegates", headers);
  var fullName = data.fullName || [data.firstName, data.lastName].filter(Boolean).join(" ") || "Delegate";

  sheet.appendRow([
    new Date().toISOString(),
    fullName,
    data.email || "",
    data.phone || "",
    data.organisation || "",
    data.dietary || "",
    data.funding || "",
    data.feeOption || "",
    data.invoiceName || "",
    data.invoiceAddress || "",
    data.partnerName || ""
  ]);

  // Notify Admin Team
  var adminList = data.notifyEmails || ADMIN_EMAILS.join(",");
  MailApp.sendEmail({
    to: adminList,
    subject: "LIP Delegate Form Submitted: " + fullName + " (" + (data.organisation || "N/A") + ")",
    htmlBody:
      "<p><strong>" + fullName + "</strong> has completed the Leading Innovation Programme Delegate Form.</p>" +
      "<p>Email: " + (data.email || "-") + "<br />Phone: " + (data.phone || "-") +
      "<br />Organisation: " + (data.organisation || "-") + "<br />Fee Option: " + (data.feeOption || "-") + "</p>"
  });

  // Send Final Confirmation Email to Delegate
  if (data.email) {
    var delegateHtml =
      '<div style="background:#f5f2eb;padding:32px 16px;font-family:Georgia,\'Times New Roman\',serif;color:#1a221e;">' +
        '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid #e5e2da;">' +
          '<div style="padding:20px 32px;background:#ffffff;border-bottom:1px solid #e5e2da;">' +
            '<img src="' + GEL_LOGO_URL + '" alt="Global Education Lab" style="height:48px;width:auto;display:block;" />' +
          '</div>' +
          '<div style="background:#0c2314;padding:36px 28px;text-align:center;">' +
            '<p style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:2.4px;color:#e4c87f;text-transform:uppercase;">CAMBRIDGE JUDGE BUSINESS SCHOOL &times; GLOBAL EDUCATION LAB</p>' +
            '<h1 style="margin:0;font-size:32px;line-height:1.2;color:#ffffff;font-weight:bold;">Leading Innovation<br />Programme</h1>' +
            '<p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:1.5px;color:#f4efe6;">1–5 JUNE 2027 &bull; CAMBRIDGE, UK</p>' +
          '</div>' +
          '<div style="padding:32px;font-size:16px;line-height:1.75;color:#2b332e;">' +
            '<p style="margin:0 0 18px;">Dear ' + fullName + ',</p>' +
            '<p style="margin:0 0 18px;">Thank you for completing your delegate registration for the <strong>Leading Innovation Programme (LIP)</strong> at Cambridge Judge Business School (<strong>June 2027</strong>).</p>' +
            '<p style="margin:0 0 18px;">We have received your details and our team will review your submission. We will be in touch shortly with further information, including programme schedule, visa invitation letter, logistics, and next steps ahead of your arrival in Cambridge in <strong>June 2027</strong>.</p>' +
            '<p style="margin:0 0 24px;">We appreciate your participation in the <strong>LIP community</strong> and look forward to welcoming you to Cambridge.</p>' +
            '<div style="border-top:1px solid #e5e2da;padding-top:20px;">' +
              '<p style="margin:0;line-height:1.7;">Warm regards,<br /><strong>Leading Innovation Programme Team</strong><br />Global Education Lab</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="max-width:600px;margin:20px auto 0;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#5d6761;">' +
          'Global Education Lab Ltd, 3 Anderson Court, Newnham Road, Cambridge, United Kingdom, CB3 9EZ' +
        '</div>' +
      '</div>';

    MailApp.sendEmail({
      to: data.email,
      subject: "Delegate Registration Received — Leading Innovation Programme (June 2027)",
      htmlBody: delegateHtml
    });
  }
}
