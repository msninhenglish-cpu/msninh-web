/* «📚 Kho câu hỏi» (giao vien) — chi tai khi mo #/t/nh (29/10/2026, hop dong muc 20).
 * Cay Khoi -> Unit, xem truoc / sua / an cau, «+ Them cau cua co», «⚡ Tao bai nhanh» (rut ngau nhien theo ky nang -> de tieu hoc).
 */
"use strict";

const NH_KN = [["nghe", "🎧 Nghe"], ["noi", "🗣 Nói"], ["doc", "📖 Đọc"], ["viet", "✏️ Viết"], ["khac", "🔤 Khác"]];
const NH_DANG = { hinh: "Nhìn hình", dien: "Điền đoạn văn", nghe: "Nghe chọn", chon: "Chọn", nghe_chu: "Nghe – chữ cái", dung_sai: "Đúng / Sai", ghep: "Nối câu – tranh", dien_chu: "Điền chữ cái", go_tu: "Gõ cả từ", sap_xep: "Sắp xếp câu",
  c_phat_am: "Phát âm", c_trong_am: "Trọng âm", c_ngu_phap: "Ngữ pháp", c_tu_vung: "Từ vựng", c_dong_nghia: "Đồng nghĩa", c_trai_nghia: "Trái nghĩa", c_giao_tiep: "Giao tiếp",
  c_tim_loi: "Tìm lỗi sai", c_doc_dien: "Đọc điền từ", c_doc_hieu: "Đọc hiểu", c_viet_lai: "Viết lại câu" };
// Muc 33: ra de theo DANG. [ma, ten, dang goc lam nguon] (giong _nh_nguon trong schema)
const NH_RA_TH = [["hinh", "🖼 Nhìn hình chọn từ", ["hinh"]], ["nghe", "🎧 Nghe chọn tranh", ["nghe"]], ["nghe_chu", "🔤 Nghe – chữ cái đầu", ["nghe_chu"]],
  ["dung_sai", "✅ Đúng / Sai", ["dung_sai"]], ["ghep", "🔗 Nối câu – tranh", ["ghep"]], ["dien_chu", "✏️ Điền chữ cái", ["dien_chu"]],
  ["go_tu", "⌨️ Nhìn tranh gõ từ", ["hinh", "dien_chu", "go_tu"]], ["nghe_go", "🎧 Nghe – gõ từ", ["nghe_chu"]], ["dien", "📄 Điền đoạn văn", ["dien"]],
  ["chon", "💬 Đọc – chọn câu trả lời", ["chon"]], ["sap_xep", "🧩 Sắp xếp câu", ["nghe", "dung_sai", "chon", "sap_xep"]], ["noi", "🗣 Bài nói (quay video)", ["noi"]]];
const NH_RA_C2 = [["c_phat_am", "🔊 Phát âm"], ["c_trong_am", "🎵 Trọng âm"], ["c_ngu_phap", "📘 Ngữ pháp"], ["c_tu_vung", "🔤 Từ vựng"], ["c_dong_nghia", "🟰 Đồng nghĩa"],
  ["c_trai_nghia", "↔️ Trái nghĩa"], ["c_giao_tiep", "💬 Giao tiếp"], ["c_tim_loi", "🔍 Tìm lỗi sai"], ["c_doc_dien", "📄 Đọc điền từ"], ["c_doc_hieu", "📖 Đọc hiểu"],
  ["c_viet_lai", "✍️ Viết lại câu"], ["c_sap_xep", "🧩 Sắp xếp câu", ["c_viet_lai", "c_giao_tiep"]]].map(([k, t, n]) => [k, t, n || [k]]);
const nhRa = (khoi) => (khoi >= 6 ? NH_RA_C2 : NH_RA_TH);
const NH_MUC_DO = [["de", "😊 Dễ"], ["kho", "💪 Khó"], ["cuc_kho", "🔥 Cực khó"], ["tron", "🔀 Trộn"]];
const nhMoTa = (md, khoi) => khoi >= 6
  ? { de: "3 lựa chọn (bớt 1 đáp án sai)", kho: "4 lựa chọn như đề thật", cuc_kho: "tự gõ đáp án vào chỗ trống (có chữ đầu), viết lại câu / giao tiếp thành sắp xếp câu", tron: "mỗi câu một mức, ngẫu nhiên" }[md]
  : { de: "như sách: 3 lựa chọn, điền 1 chữ cái, gõ từ có gợi ý nửa số chữ, câu sắp xếp ngắn", kho: "4 lựa chọn, thiếu 2 chữ cái, gõ từ chỉ có chữ đầu, câu sắp xếp 5–6 từ",
      cuc_kho: "tự gõ cả từ không gợi ý, chọn đúng chính tả, nghe – gõ từ, điền đoạn văn bằng cách gõ, câu sắp xếp dài", tron: "mỗi câu một mức, ngẫu nhiên" }[md];
const NH_MUC = { nhan_biet: "Nhận biết", thong_hieu: "Thông hiểu", van_dung: "Vận dụng" };
const NH_NGUON = { sach: "📗 Sách", ai: "🤖 AI", co: "👩‍🏫 Cô" };
// Mac dinh «Tao bai nhanh» (~10 phut lop 2; uu tien nghe > noi > doc > viet). Noi = so bai noi (phan noi rieng, muc 22): lop 1-5 mac dinh 1
const nhMacDinh = (khoi) => (khoi <= 3 ? { nghe: 4, noi: 1, doc: 4, viet: 2 } : khoi <= 5 ? { nghe: 4, noi: 1, doc: 5, viet: 3 } : { nghe: 3, doc: 6, viet: 3 });
const nhKhoaUnit = (u) => u.bo_sach + "|" + u.unit;
const nhLink = (khoi, u) => `#/t/nh?khoi=${khoi}&unit=${encodeURIComponent(u.unit)}&bo=${encodeURIComponent(u.bo_sach || "")}`;
const nhLinkThem = (khoi, u) => `#/t/nhs/new?khoi=${khoi}&unit=${encodeURIComponent(u.unit)}&bo=${encodeURIComponent(u.bo_sach || "")}&ten=${encodeURIComponent(u.ten_unit || "")}`;

// Xem truoc 1 muc (dap an dung da chon san) bang cac ham lam bai cua app.js
function nhXem(item) {
  const qs = (item.cau_xem || item.cau).filter((c) => c.options).map((c, j) => Object.assign({}, c, { qi: j, stt: j + 1, options: c.options.map((t, k) => (c.anh_lc && c.anh_lc[k] ? { k, t, a: c.anh_lc[k] } : { k, t })) }));
  const qz = { id: "nh" + item.id, th: true, qs, answers: {}, chu: {}, am_thanh: [], doanTep: new Set() };
  qs.forEach((q) => { qz.answers[q.qi] = q.correct; });
  const q = qs[0];
  if (!q) return '<p class="small muted">Câu lõi chưa đủ đáp án sai để xem trước (kho cùng khối còn ít câu).</p>';
  const than = thThan(qz, q, (o) => (o.k === q.correct ? "sel" : ""), false)
    || `<div class="q-text">${fmtDe(q.question, q.stt)}</div><div class="${optsCls(q, "opts")}">${q.options.map((o, k) => `<div class="opt ${k === q.correct ? "sel" : ""}"><span class="L">${LETTERS[k]}</span><span>${optND(o)}</span></div>`).join("")}</div>`;
  return `<div class="th">${thLenh(q)}${q.loi_nghe || q.nghe_doan ? `<p class="small muted">🎧 ${q.nghe_doan ? "đoạn " + q.nghe_doan.tu_giay + "–" + q.nghe_doan.den_giay + " giây của «" + esc(q.nghe_doan.tep) + "»" : "máy đọc: «" + esc(q.loi_nghe) + "»"}</p>` : ""}${thTruoc(q)}${than}
    ${q.explanation ? `<div class="explain small">💡 ${fmt(q.explanation)}</div>` : ""}</div>`;
}

async function tNganHang(query) {
  app.innerHTML = tShell("quizzes", spinner());
  ACT.retry = () => route();
  let cay;
  try { cay = await api("t_ngan_hang_cay"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const dsKhoi = [...new Set(cay.map((x) => x.khoi))].sort((a, b) => a - b);
  let khoi = Number(query.get("khoi")) || dsKhoi[0] || 2;
  const unitXem = query.get("unit"), boXem = query.get("bo") || "";
  const chon = new Set();
  const soDang = {}; let mucDo = "de";
  thGanNut();

  const units = () => cay.filter((x) => x.khoi === khoi);
  // So muc dung lam nguon cho 1 dang ra de (cac Unit da tick)
  const coDang = (nguon) => units().filter((u) => chon.has(nhKhoaUnit(u))).reduce((n, u) => n + nguon.reduce((m, g) => m + ((u.theo_nguon || {})[g] || 0), 0), 0);
  const veTao = () => {
    const el = document.getElementById("taoNhanh"); if (!el) return;
    const ds = units().filter((u) => chon.has(nhKhoaUnit(u)));
    const dang = nhRa(khoi).map(([k, ten, ng]) => ({ k, ten, co: coDang(ng) })).filter((x) => !ds.length || x.co > 0);
    const tong = Object.values(soDang).reduce((a, b) => a + b, 0);
    el.innerHTML = `<h2 style="margin-bottom:4px">⚡ Ra đề theo dạng</h2>
      <p class="small muted" style="margin-top:0">① Tick các Unit ở trên → ② gõ số câu cho các dạng muốn có → ③ chọn mức độ → «⚡ Ra đề». Web rút câu trong kho, làm khó lên theo mức đã chọn, mở trình soạn để cô xem thử rồi «Lưu &amp; giao bài». Câu khó hơn được web tự biến đổi từ câu trong kho (không tốn tiền AI).</p>
      <div class="small" style="margin-bottom:8px">Đã chọn: ${ds.length ? ds.map((u) => `<b>Unit ${esc(u.unit)}</b>`).join(", ") : '<span class="muted">chưa chọn Unit nào</span>'}</div>
      <div class="nh-dang">${dang.map((x) => `<label class="nh-dang-o ${soDang[x.k] ? "chon" : ""}"><span class="grow">${x.ten}${ds.length ? ` <span class="muted small">(${x.co})</span>` : ""}</span>
        <input class="input" type="number" min="0" max="${x.k === "noi" ? 10 : 40}" inputmode="numeric" data-in="nhDang" data-k="${x.k}" value="${soDang[x.k] || ""}" placeholder="0" aria-label="Số câu ${esc(x.ten)}"></label>`).join("")}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0 4px"><b class="small">Mức độ:</b>${NH_MUC_DO.map(([k, t]) => `<button type="button" class="btn btn-sm ${mucDo === k ? "btn-primary" : ""}" data-act="nhMucDo" data-k="${k}" aria-pressed="${mucDo === k}">${t}</button>`).join("")}</div>
      <p class="small muted" style="margin:0 0 8px">${nhMoTa(mucDo, khoi)}</p>
      <div class="field" style="margin-top:8px"><label class="f">Tên bài <span class="faint">(bỏ trống = «Ôn Unit … – Khối ${khoi}»)</span></label><input class="input" id="nhTen"></div>
      <button type="button" class="btn btn-gold btn-lg btn-block" data-act="nhTao" ${ds.length ? "" : "disabled"}>⚡ Ra đề${tong ? ` (${tong} câu)` : ""}</button>`;
  };
  const ve = async () => {
    const ds = units();
    app.querySelector("main").innerHTML = `<a href="#/t/quizzes" class="small">‹ Kho đề</a>
      <div class="row between" style="margin-top:8px"><h1 style="margin:0">📚 Kho câu hỏi</h1><button type="button" class="btn" data-act="nhUnitMoi">+ Thêm Unit / câu của cô</button></div>
      <p class="small muted">Câu hỏi soạn sẵn theo Khối → Unit (lớp 2–5 từ sách, lớp 6–9 từ đề cô đã đăng; cô thêm câu của mình). Chọn khối → tick Unit → «⚡ Ra đề theo dạng» là có bài ngay.</p>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0">${[...new Set(dsKhoi.concat([2, 3, 4, 5, 6, 7, 8, 9]))].sort((a, b) => a - b).map((k) => `<button type="button" class="btn btn-sm ${k === khoi ? "btn-primary" : ""}" data-act="nhKhoi" data-k="${k}">Khối ${k}</button>`).join("")}</div>
      ${ds.length ? ds.map((u) => `<div class="card row between" style="gap:10px">
        <label class="check" style="min-height:0"><input type="checkbox" data-ch="nhChon" data-u="${esc(nhKhoaUnit(u))}" ${chon.has(nhKhoaUnit(u)) ? "checked" : ""} aria-label="Chọn Unit ${esc(u.unit)} để tạo bài"></label>
        <div class="grow"><b>Unit ${esc(u.unit)}${u.ten_unit ? " – " + esc(u.ten_unit) : ""}</b>
          <div class="small muted">${u.bo_sach ? esc(u.bo_sach) + " · " : ""}${u.so_muc} mục (${u.so_cau} câu)${u.so_an ? ` · đã ẩn ${u.so_an}` : ""}${u.so_het_sach ? ` · 📕 ${u.so_het_sach} không còn trong sách` : ""}${u.so_kho ? ` · 💪 ${u.so_kho} khó` : ""} · ${Object.entries(u.theo_nguon || {}).map(([g, n]) => `${esc(NH_DANG[g] || (g === "noi" ? "Bài nói" : g))} ${n}`).join(" · ")}</div></div>
        <div class="row"><a class="btn btn-sm" href="${nhLink(khoi, u)}">Xem câu</a><a class="btn btn-sm" href="${nhLinkThem(khoi, u)}">+ Thêm câu</a></div></div>`).join("")
        : `<div class="empty">Khối ${khoi} chưa có câu nào trong kho.${khoi >= 6 ? "" : " Phần mềm Chấm điểm sẽ đẩy ngân hàng câu hỏi lên; cô cũng có thể bấm «+ Thêm Unit / câu của cô»."}</div>`}
      ${khoi >= 6 ? `<div class="card"><b>📥 Lấy câu từ các đề khối 6–9 đã có trên web</b><p class="small muted" style="margin:4px 0 8px">Web đọc các đề cô đã đăng (đề kiểm tra Unit, học kỳ, bài đọc), tự xếp vào Unit + dạng (phát âm, ngữ pháp, đồng nghĩa, tìm lỗi, đọc hiểu, viết lại câu…). Câu nghe chưa có file và câu đọc thiếu đoạn văn được bỏ qua. Bấm lại sau khi đăng đề mới: câu đã có không bị nhân đôi, câu cô đã sửa được giữ.</p>
        <button type="button" class="btn btn-primary" data-act="nhNapDe">📥 Lấy câu từ đề đã có</button></div>` : ""}
      ${ds.length ? '<div class="card" id="taoNhanh"></div>' : ""}
      <div id="nhUnit"></div>`;
    veTao();
    if (unitXem) await veUnit();
  };
  // Danh sach cau cua 1 Unit
  const veUnit = async () => {
    const el = document.getElementById("nhUnit"), u = cay.find((x) => x.khoi === khoi && x.unit === unitXem && (x.bo_sach || "") === boXem) || { unit: unitXem, bo_sach: boXem };
    el.innerHTML = spinner();
    let ds;
    try { ds = await api("t_ngan_hang_ds", { p_khoi: khoi, p_unit: unitXem, p_bo_sach: boXem || null }); } catch (e) { el.innerHTML = errBox(e); return; }
    el.innerHTML = `<h2 style="margin-top:18px" id="nhDs">Unit ${esc(unitXem)}${u.ten_unit ? " – " + esc(u.ten_unit) : ""} · ${ds.length} mục</h2>
      <a class="btn btn-sm" href="${nhLinkThem(khoi, u)}" style="margin-bottom:8px">+ Thêm câu của cô vào Unit này</a>
      ${ds.map((it) => { const q = it.cau[0];
        return `<div class="card" style="${it.an ? "opacity:.55" : ""}"><div class="row between" style="gap:8px"><div class="grow">
          <b>${esc(NH_DANG[it.loai] || "Chọn")}${it.cau.length > 1 ? ` (${it.cau.length} cặp)` : ""}</b> <span class="small">${esc(plain(q.question)).slice(0, 80)}</span>
          <div class="small muted">${NH_NGUON[it.nguon] || ""}${it.trang ? " · trang " + esc(it.trang) : ""}${it.ky_nang ? " · " + (NH_KN.find(([k]) => k === it.ky_nang) || ["", it.ky_nang])[1] : ""}${it.muc ? " · " + NH_MUC[it.muc] : ""}${it.muc_do === 2 ? " · 💪 Khó" : ""}${it.sua_tren_web ? " · ✏️ cô đã sửa" : ""}${it.an ? " · 🙈 đang ẩn" : ""}${it.loi ? " · 🎲 đáp án sai web tự chọn mỗi lần tạo bài" : ""}${it.het_sach ? ' · <b style="color:var(--bad)">📕 không còn trong sách</b>' : ""}</div></div>
          <div class="row" style="gap:4px"><a class="btn btn-sm" href="#/t/nhs/${it.id}">✏️ Sửa</a>
            <button type="button" class="btn btn-sm" data-act="nhAn" data-id="${it.id}" data-an="${it.an ? 0 : 1}">${it.an ? "👁 Hiện" : "🙈 Ẩn"}</button>
            ${it.het_sach ? `<button type="button" class="btn btn-sm" data-act="nhGiu" data-id="${it.id}">Giữ dùng tiếp</button>` : ""}
            ${it.nguon === "co" || it.het_sach ? `<button type="button" class="btn btn-sm btn-danger" data-act="nhXoa" data-id="${it.id}">Xoá</button>` : ""}</div></div>
          <details class="box" style="margin-top:8px"><summary>👀 Xem trước</summary>${nhXem(it)}</details></div>`; }).join("") || '<div class="empty">Unit này chưa có câu nào.</div>'}`;
    document.getElementById("nhDs").scrollIntoView({ behavior: "smooth" });
  };

  ACT.nhKhoi = (b) => { go("#/t/nh?khoi=" + b.dataset.k); };
  ACT["ch:nhChon"] = (el) => { if (el.checked) chon.add(el.dataset.u); else chon.delete(el.dataset.u); veTao(); };
  ACT.nhMucDo = (b) => { mucDo = b.dataset.k; veTao(); };
  ACT["in:nhDang"] = (el) => {
    const n = Math.max(0, Math.min(el.dataset.k === "noi" ? 10 : 40, Number(el.value) || 0));
    if (n) soDang[el.dataset.k] = n; else delete soDang[el.dataset.k];
    el.closest(".nh-dang-o").classList.toggle("chon", !!n);
    const nut = document.querySelector('[data-act="nhTao"]'), tong = Object.values(soDang).reduce((a, b) => a + b, 0);
    if (nut) nut.textContent = "⚡ Ra đề" + (tong ? ` (${tong} câu)` : "");
  };
  ACT.nhNapDe = (b) => busy(b, async () => {
    try {
      const r = await api("t_kho_nap_de", { p_quiz: null });
      toast(r.them ? `Đã thêm ${r.them} câu từ ${r.so_de} đề vào kho (${Object.entries(r.theo_dang).map(([k, n]) => `${NH_DANG[k] || k} ${n}`).join(", ")}).${r.bo ? ` Bỏ qua ${r.bo} câu nghe / thiếu đoạn văn.` : ""}` : `Không có câu mới (${r.co_roi} câu đã có trong kho).`, 9000);
      cay = await api("t_ngan_hang_cay"); await ve();
    } catch (e) { toast(e.message, 5000); }
  });
  ACT.nhTao = (b) => busy(b, async () => {
    const ds = units().filter((u) => chon.has(nhKhoaUnit(u)));
    const bo = [...new Set(ds.map((u) => u.bo_sach))];
    if (!Object.keys(soDang).length) { toast("Cô gõ số câu cho ít nhất 1 dạng nhé."); return; }
    try {
      const r = await api("t_tao_bai_dang", { p: { khoi, units: ds.map((u) => u.unit), bo_sach: bo.length === 1 ? bo[0] : null, dang: soDang, muc_do: mucDo, ten: document.getElementById("nhTen").value } });
      const ten = (k) => (nhRa(khoi).find((x) => x[0] === k) || [k, k])[1];
      if (r.thieu && r.thieu.length) toast(`Đã tạo bài ${r.so_cau} câu. Kho chưa đủ: ` + r.thieu.map((t) => `${ten(t.dang)} có ${t.co}/${t.can}`).join(", ") + ". Muốn đủ: chọn thêm Unit.", 8000);
      else toast(`Đã tạo bài ${r.so_cau} câu${r.so_noi ? ` + ${r.so_noi} bài nói` : ""}. Cô xem thử rồi «Lưu & giao bài».`, 4000);
      go("#/t/qth/" + r.quiz_id);
    } catch (e) { toast(e.message, 5000); }
  });
  ACT.nhAn = (b) => busy(b, async () => {
    try { await api("t_ngan_hang_an", { p_id: Number(b.dataset.id), p_an: b.dataset.an === "1" }); cay = await api("t_ngan_hang_cay"); await ve(); } catch (e) { toast(e.message); }
  });
  ACT.nhGiu = (b) => busy(b, async () => {
    try { await api("t_ngan_hang_giu", { p_id: Number(b.dataset.id) }); cay = await api("t_ngan_hang_cay"); await ve(); } catch (e) { toast(e.message); }
  });
  ACT.nhXoa = (b) => {
    if (!confirm("Xoá hẳn câu này khỏi kho?")) return;
    busy(b, async () => { try { await api("t_ngan_hang_xoa", { p_id: Number(b.dataset.id) }); cay = await api("t_ngan_hang_cay"); await ve(); } catch (e) { toast(e.message); } });
  };
  ACT.nhUnitMoi = () => {
    openSheet(`<h2>+ Thêm câu của cô</h2><form data-submit="nhUnitDi">
      <div class="grid2"><div class="field"><label class="f">Khối</label><input class="input" name="khoi" type="number" min="1" max="12" value="${khoi}" required></div>
        <div class="field"><label class="f">Unit <span class="faint">(vd 3, FT1, R1)</span></label><input class="input" name="unit" maxlength="20" required></div></div>
      <div class="field"><label class="f">Tên Unit</label><input class="input" name="ten" maxlength="120" placeholder="vd: At the zoo"></div>
      <div class="field"><label class="f">Bộ sách</label><input class="input" name="bo" maxlength="80" value="Global Success"></div>
      <button class="btn btn-primary btn-block">Tiếp tục ➜</button></form>`);
    ACT.nhUnitDi = (f) => { closeSheet(); go(`#/t/nhs/new?khoi=${Number(f.khoi.value)}&unit=${encodeURIComponent(f.unit.value.trim())}&bo=${encodeURIComponent(f.bo.value.trim())}&ten=${encodeURIComponent(f.ten.value.trim())}`); };
  };
  await ve();
}
window.tNganHang = tNganHang;
