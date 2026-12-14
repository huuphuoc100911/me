const loveNote = require('./_love-note.js');

// ══════════════════════════════════════════════════════════
// API HANDLER
// ══════════════════════════════════════════════════════════
//
// POST = loi uoc / thu tra loi / phieu tu trang tinh yeu, gui ve mail anh (xem _love-note.js).
//
// Email "Lich Viet Nam — Thong bao hang ngay" (cron Vercel 17:15 moi ngay, kem nhac moc ky niem truoc 3 ngay)
// DA TAT theo yeu cau anh HuuPhuoc 14/12/2026: bo cron trong vercel.json va bo code gui mail nay.
// Can bat lai thi lay api/notify.js + vercel.json "crons" o commit b0281e3.

module.exports = async function handler(req, res) {
  if (req.method === 'POST') return loveNote(req, res);
  return res.status(410).json({ error: 'Email thông báo hằng ngày đã tắt.' });
};
