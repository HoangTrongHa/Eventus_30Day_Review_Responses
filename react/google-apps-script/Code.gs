const SHEET_NAME = "Eventus_30Day_Review_Responses";

const HEADERS = [
  "id",
  "submittedAt",
  "fullName",
  "position",
  "manager",
  "startDate",
  "q5_learnings",
  "q6_goodTasks",
  "q7_hardTasks",
  "q8_confidence",
  "q9_bestThing",
  "q10_commonDifficulties",
  "q11_improvementIdeas",
  "q12_eventusDifference",
  "q13_questionedProcess",
  "q14_firstStory",
  "q15_expectationGap",
  "q16_partnerImpression",
  "q17_customerWish",
  "q18_nextSkill",
  "q19_interestedTeams",
  "q20_next60Days",
  "q21_otherSharing"
];

function doPost(e) {
  try {
    const requestBody = JSON.parse(e.postData.contents || "{}");
    const responses = requestBody.responses || {};
    const sheet = getOrCreateSheet_();
    ensureHeader_(sheet);

    const row = [
      requestBody.id || "",
      requestBody.submittedAt || new Date().toISOString(),
      safe_(responses.fullName),
      safe_(responses.position),
      safe_(responses.manager),
      safe_(responses.startDate),
      safe_(responses.q5_learnings),
      safe_(responses.q6_goodTasks),
      safe_(responses.q7_hardTasks),
      safe_(responses.q8_confidence),
      safe_(responses.q9_bestThing),
      safe_(responses.q10_commonDifficulties),
      safe_(responses.q11_improvementIdeas),
      safe_(responses.q12_eventusDifference),
      safe_(responses.q13_questionedProcess),
      safe_(responses.q14_firstStory),
      safe_(responses.q15_expectationGap),
      safe_(responses.q16_partnerImpression),
      safe_(responses.q17_customerWish),
      safe_(responses.q18_nextSkill),
      Array.isArray(responses.q19_interestedTeams)
        ? responses.q19_interestedTeams.join(", ")
        : safe_(responses.q19_interestedTeams),
      safe_(responses.q20_next60Days),
      safe_(responses.q21_otherSharing)
    ];

    sheet.appendRow(row);

    return jsonOutput_({
      ok: true,
      message: "Saved to Google Sheet",
      sheetName: SHEET_NAME,
      rowNumber: sheet.getLastRow()
    });
  } catch (error) {
    return jsonOutput_({
      ok: false,
      error: error.message
    });
  }
}

function doGet() {
  return jsonOutput_({
    ok: true,
    service: "eventus-30day-google-script",
    sheetName: SHEET_NAME
  });
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (sheet) return sheet;
  return ss.insertSheet(SHEET_NAME);
}

function ensureHeader_(sheet) {
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const isEmpty = firstRow.every(function (cell) {
    return !cell;
  });

  if (isEmpty) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
}

function safe_(value) {
  if (value === null || value === undefined) return "";
  return String(value);
}

function jsonOutput_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

