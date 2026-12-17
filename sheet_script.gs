// Practice check: receives results from the page and keeps them in this Sheet.
// Paste into Extensions > Apps Script, run setup() once, then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
const KEY = "pc-7f3k-2026"; // must match SHEET_KEY in app.js
const HEAD = ["learner", "date", "mode", "section", "topic", "level", "question_id", "correct", "seconds"];

function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone("Asia/Kolkata");
  const answers = ss.getSheetByName("Answers") || ss.insertSheet("Answers");
  answers.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold");
  answers.setFrozenRows(1);

  const dash = ss.getSheetByName("Dashboard") || ss.insertSheet("Dashboard", 0);
  dash.clear();
  dash.getRange("A1").setValue("By day (all questions)").setFontWeight("bold");
  dash.getRange("A2").setFormula(
    "=QUERY(Answers!A:I,\"select toDate(B), count(H), avg(H), sum(I)/60 where B is not null group by toDate(B) order by toDate(B) desc " +
    "label toDate(B) 'Day', count(H) 'Questions', avg(H) 'Accuracy', sum(I)/60 'Minutes'\",1)");
  dash.getRange("C:C").setNumberFormat("0%");
  dash.getRange("D:D").setNumberFormat("0");
  dash.getRange("F1").setValue("Practice by topic, weakest first").setFontWeight("bold");
  dash.getRange("F2").setFormula(
    "=QUERY(Answers!A:I,\"select E, count(H), avg(H), max(F) where C = 'practice' group by E order by avg(H) " +
    "label E 'Topic', count(H) 'Answered', avg(H) 'Accuracy', max(F) 'Top level'\",1)");
  dash.getRange("H:H").setNumberFormat("0%");
  // Below the chart, in its own columns, so it never overlaps the topic table above or changes its formats.
  dash.getRange("K24").setValue("Time by topic, slowest first (seconds)").setFontWeight("bold");
  dash.getRange("K25").setFormula(
    "=QUERY(Answers!A:I,\"select E, avg(I), max(I), count(I), avg(H) where I > 0 group by E order by avg(I) desc " +
    "label E 'Topic', avg(I) 'Avg seconds', max(I) 'Slowest', count(I) 'Answered', avg(H) 'Accuracy'\",1)");
  dash.getRange("L:N").setNumberFormat("0");
  dash.getRange("O:O").setNumberFormat("0%");
  dash.getCharts().forEach((c) => dash.removeChart(c));
  dash.insertChart(dash.newChart().asColumnChart()
    .addRange(dash.getRange("A2:A60")).addRange(dash.getRange("C2:C60"))
    .setOption("title", "Accuracy by day").setOption("legend", { position: "none" })
    .setOption("vAxis", { format: "percent", viewWindow: { min: 0, max: 1 } })
    .setPosition(2, 11, 0, 0).build());
}

// The page asks for her saved copy on load, so a new phone or laptop starts where she left off.
function doGet(e) {
  if (e.parameter.key !== KEY) return json({});
  const file = backupFile(e.parameter.name, false);
  return file ? ContentService.createTextOutput(file.getBlob().getDataAsString()).setMimeType(ContentService.MimeType.JSON) : json({});
}

// Each save carries her whole history, so her rows are replaced rather than appended: a repeat send never doubles them.
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.key !== KEY || !d.name) return json({ ok: false });
  const name = String(d.name).trim().toLowerCase().slice(0, 40);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const blob = JSON.stringify({ saved: new Date().toISOString(), history: d.history || [], practice: d.practice || [] });
    const file = backupFile(name, true);
    file.setContent(blob);
    const sheet = SpreadsheetApp.getActive().getSheetByName("Answers");
    const kept = sheet.getDataRange().getValues().slice(1).filter((r) => r[0] !== name);
    const mine = (d.rows || []).map((r) => [name, new Date(r.date), r.mode, r.section, r.topic, r.level ?? "", r.id, r.correct ? 1 : 0, Number(r.seconds) || 0]);
    const all = kept.concat(mine).sort((a, b) => new Date(a[1]) - new Date(b[1]));
    sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), HEAD.length).clearContent();
    if (all.length) sheet.getRange(2, 1, all.length, HEAD.length).setValues(all);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

function backupFile(name, create) {
  const fileName = "practice-check-" + String(name).trim().toLowerCase() + ".json";
  const found = DriveApp.getFilesByName(fileName);
  if (found.hasNext()) return found.next();
  return create ? DriveApp.createFile(fileName, "{}", "application/json") : null;
}

const json = (x) => ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
