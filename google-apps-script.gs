/**
 * NHẬN BÀI NỘP CỦA HỌC SINH VÀO GOOGLE SHEET
 * Cách cài: xem file HUONG_DAN_NOP_BAI.md.
 * Dán toàn bộ file này vào Extensions > Apps Script của Google Sheet, rồi Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Copy URL /exec dán vào assets/config.js.
 * Mỗi lớp (Vật lí 10, 11, 12…) dùng MỘT Google Sheet riêng, dán cùng file này vào Sheet của lớp đó.
 * File nhận mọi mã VL10., VL11., VL12.… nên không phải sửa khi có lớp mới.
 */
var SHEET_NAME = 'KetQua';
var HEADER = ['Thời gian nộp', 'Họ tên', 'Lớp', 'Trường', 'Bài', 'Số sao', 'Điểm (thang 10)',
  'Thời gian làm (phút)', 'Số mục bị gắn cờ', 'Cờ nghi đoán', 'Chi tiết từng mục', 'Mã lượt nộp', 'Mã gốc'];

// Trang web gửi bằng GET (để biết chắc đã nhận, chạy được trên iPhone/iPad)
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (!p.code) return ContentService.createTextOutput('Web app nhận bài đang hoạt động.');
  var res = save_(p.lid || p.sid || '', p.code); // 'lid': Google từ chối tham số tên 'sid' (lỗi 400)
  var out = JSON.stringify(res);
  if (p.callback && /^[\w$]+$/.test(p.callback)) {
    return ContentService.createTextOutput(p.callback + '(' + out + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

// Đường dự phòng: POST (nội dung là JSON {sid, code} hoặc chỉ mã)
function doPost(e) {
  var body = (e && e.postData && e.postData.contents) || '';
  var sid = '', code = body;
  try { var j = JSON.parse(body); sid = j.sid || ''; code = j.code || ''; } catch (err) {}
  return ContentService.createTextOutput(JSON.stringify(save_(sid, code))).setMimeType(ContentService.MimeType.JSON);
}

function save_(sid, code) {
  code = String(code || '').trim();
  if (!/^VL\d{2}\./.test(code) || code.length > 20000) return { ok: false, err: 'bad code' };
  var o;
  try {
    o = JSON.parse(Utilities.newBlob(Utilities.base64Decode(code.replace(/^VL\d{2}\./, ''))).getDataAsString('UTF-8'));
  } catch (err) { return { ok: false, err: 'decode' }; }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_();
    // chống ghi trùng khi học sinh bấm gửi lại / máy tự gửi lại
    if (sid && sh.getLastRow() > 1) {
      var hit = sh.getRange(2, 12, sh.getLastRow() - 1, 1).createTextFinder(sid).matchEntireCell(true).findNext();
      if (hit) return { ok: true, dup: true };
    }
    var items = o.items || [];
    var fl = {}, nflag = 0;
    items.forEach(function (i) {
      if ((i.flags || []).length) nflag++;
      (i.flags || []).forEach(function (f) { fl[f] = (fl[f] || 0) + 1; });
    });
    var flags = Object.keys(fl).map(function (f) { return f + ' ×' + fl[f]; }).join('; ');
    var detail = items.map(function (i) {
      return i.id + (i.star ? ' ★' : ' –') + ' (nghĩ ' + i.think + 's, tổng ' + i.total + 's, sai ' + i.wrong + ')';
    }).join(' | ');
    var total = o.total || 10;
    sh.appendRow([new Date(), safe_(o.name), safe_(o.cls), safe_(o.school), safe_(o.title || o.lesson),
      (o.stars || 0) + '/' + total, Math.round((o.stars || 0) / total * 100) / 10,
      o.mins || '', nflag, safe_(flags), safe_(detail), safe_(sid), code]);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  // Sheet cũ đã có trang KetQua với cột khác: ghi sang trang mới để không lẫn cột
  if (sh && sh.getLastRow() > 0 && sh.getRange(1, 1, 1, HEADER.length).getValues()[0].join("|") !== HEADER.join("|")) {
    sh = ss.getSheetByName(SHEET_NAME + "2") || ss.insertSheet(SHEET_NAME + "2", 0);
  }
  if (!sh) sh = ss.insertSheet(SHEET_NAME, 0);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADER);
    sh.getRange(1, 1, 1, HEADER.length).setFontWeight('bold').setBackground('#E0E7FF');
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  }
  return sh;
}

// chặn chuỗi bắt đầu bằng = + - @ bị Sheet hiểu thành công thức
function safe_(v) {
  v = v == null ? '' : String(v).slice(0, 2000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// Chạy hàm này một lần trong trình soạn Apps Script để cấp quyền và tạo trang tính
function caiDat() { sheet_(); }
