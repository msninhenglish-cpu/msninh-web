/* App "On thi vao 10" - Anh ngu Ms.Ninh.
 * Dung chung tai khoan, lop, Kho de va bai giao voi msninh.vn (cung cac ham rpc).
 * Bai thuoc app nay = bai / de co chu "ÔN THI VÀO 10" trong ten.
 */
"use strict";
(function () {
const CFG = window.APP_CONFIG || {};
const app = document.getElementById("app");
const L = "ABCDEFGH";
const LOI_MANG = "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại nhé.";
const WD = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const MUC_GOI_Y = 70;

/* ===== tien ich ===== */
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* bo qua */ } },
};
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => esc(s).replace(/&lt;(\/?)(b|i|u|br)\s*\/?&gt;/gi, "<$1$2>").replace(/\n/g, "<br>");
// Doan van / cau hoi: tach doan theo dong trong, to vang cho trong dang lam "(26)"
function fmtDoan(s, stt) {
  let t = String(s == null ? "" : s).replace(/\r/g, "");
  if (stt && !/<b>\s*\(\d{1,3}\)\s*<\/b>/i.test(t)) t = t.replace(new RegExp("\\((" + Number(stt) + ")\\)"), "<b>($1)</b>");
  return t.split(/\n[ \t]*\n/).filter((p) => p.trim()).map((p) => `<p>${fmt(p.trim()).replace(/(?:_{2,}\s*)?<b>\s*\((\d{1,3})\)\s*<\/b>(?:\s*_{2,})?/g, "<mark><b>($1)</b> ____</mark>")}</p>`).join("");
}
const pad = (n) => String(n).padStart(2, "0");
const diem = (x) => (x === null || x === undefined || x === "" ? "–" : Number(x).toLocaleString("vi-VN", { maximumFractionDigits: 2 }));
const ngayKhoa = (d) => { d = new Date(d); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const tuKhoa = (k, gio) => { const [y, m, d] = k.split("-").map(Number), [h, p] = (gio || "0:0").split(":").map(Number); return new Date(y, m - 1, d, h, p); };
const ngayVN = (d) => { d = new Date(d); return `${WD[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const gioNgay = (d) => { d = new Date(d); return `${pad(d.getHours())}:${pad(d.getMinutes())} ${ngayVN(d)}`; };
const laOn = (t) => /ÔN\s+THI\s+VÀO\s+10/i.test(String(t || "").normalize("NFC"));
const tenGon = (t) => String(t || "").normalize("NFC").replace(/^\s*ÔN\s+THI\s+VÀO\s+10\s*[–—:-]*\s*/i, "") || String(t);
const soTrongTen = (t) => { const m = tenGon(t).match(/\d+/); return m ? Number(m[0]) : 1e6; };
const theoTen = (a, b) => soTrongTen(a.title) - soTrongTen(b.title) || String(a.title).localeCompare(String(b.title), "vi");
const quay = '<div class="quay"></div>';
const hopLoi = (e) => `<div class="loi">${esc(e && e.message ? e.message : e)}</div>`;
let hen = null;
function toast(t, ms) { const o = document.getElementById("toast"); o.textContent = t; o.classList.add("on"); clearTimeout(hen); hen = setTimeout(() => o.classList.remove("on"), ms || 2800); }
async function ban(nut, fn) {
  if (nut.disabled) return;
  const cu = nut.textContent; nut.disabled = true; nut.textContent = "Đang xử lý…";
  try { return await fn(); } finally { if (nut.isConnected) { nut.disabled = false; nut.textContent = cu; } }
}
async function chep(t) { try { await navigator.clipboard.writeText(t); toast("Đã chép. Dán vào nhóm lớp là xong."); } catch (e) { mo(`<h1>Chép nội dung</h1><p style="white-space:pre-wrap;user-select:text">${esc(t)}</p><button class="nut day" data-act="dong">Đóng</button>`); } }
// chay nhieu viec, toi da 5 viec cung luc
async function chayNhieu(ds, fn) {
  const kq = new Array(ds.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(5, ds.length) }, async () => { while (i < ds.length) { const k = i++; kq[k] = await fn(ds[k], k); } }));
  return kq;
}

/* ===== may chu ===== */
const S = { token: LS.get("kt_token"), user: LS.get("kt_user"), bai: null, kq: {} };
let sb = null, dangTai = null;
function thuVien() {
  if (window.supabase) return Promise.resolve();
  return dangTai || (dangTai = new Promise((ok, loi) => {
    const s = document.createElement("script"); s.src = "../vendor/supabase-2.117.0.js"; s.onload = ok;
    s.onerror = () => { dangTai = null; loi(new Error(LOI_MANG)); }; document.head.appendChild(s);
  }));
}
async function goiThat(fn, args) {
  await thuVien();
  if (!sb) sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return sb.rpc(fn, args);
}
// ghi: true = khong tu thu lai (tranh giao trung bai khi mang chap chon)
async function api(fn, args, o) {
  o = o || {};
  const goi = window.ON10_GIA || goiThat, a = o.khongToken ? Object.assign({}, args) : Object.assign({ p_token: S.token }, args);
  let r;
  for (let i = 0; i < (o.ghi ? 1 : 2); i++) {
    try { r = await goi(fn, a); } catch (e) { r = { error: { message: String(e) } }; }
    if (!r.error || r.error.code) break;
    if (i === 0 && !o.ghi) await new Promise((x) => setTimeout(x, 1200));
  }
  const er = r.error;
  if (er) {
    const m = er.message || "";
    if (m.startsWith("DOI_MK:")) { if (S.user) { S.user.default_password = true; LS.set("kt_user", S.user); } setTimeout(ve, 0); throw new Error(m.slice(7).trim()); }
    if (m.startsWith("AUTH:")) { xoaPhien(); S.nhan = m.slice(5).trim(); setTimeout(ve, 0); throw new Error(S.nhan); }
    throw new Error(!er.code || /fetch|network/i.test(m) ? LOI_MANG : m);
  }
  if (r.data && r.data.error) throw new Error(r.data.error);
  return r.data;
}
function xoaPhien() { S.token = S.user = S.bai = S.ov = null; S.kq = {}; LS.del("kt_token"); LS.del("kt_user"); }
async function thoat() { try { await api("logout"); } catch (e) { /* van thoat tren may */ } xoaPhien(); location.hash = "#/"; ve(); }

/* ===== dieu huong ===== */
let ACT = {}, don = null, luot = 0;
const CHUNG = { dong: dongHop, trong: () => {}, thoat, lai: () => ve(), caiDat: huongDanCai };
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const fn = ACT[el.dataset.act] || CHUNG[el.dataset.act]; if (fn) { if (el.dataset.act !== "trong") e.preventDefault(); fn(el); }
});
document.addEventListener("submit", (e) => { const fn = ACT[e.target.dataset.gui]; if (fn) { e.preventDefault(); fn(e.target); } });
document.addEventListener("change", (e) => { const fn = ACT["doi:" + (e.target.dataset.doi || "")]; if (fn) fn(e.target); });
window.addEventListener("hashchange", () => ve());
const di = (h) => { if (location.hash === h) ve(); else location.hash = h; };

function ve() {
  if (don) { don(); don = null; }
  dongHop(); ACT = {}; luot++; window.scrollTo(0, 0);
  if (!S.token || !S.user || S.user.vao_nhanh) return vDangNhap();
  if (S.user.default_password) return vDoiMk();
  const [a, b] = location.hash.replace(/^#\/?/, "").split("/");
  if (S.user.role === "teacher") return ({ lich: gLich, em: gTungEm, toi: vToi }[a] || gTongKet)();
  if (a === "bai") return hBai(+b);
  if (a === "lam") return hLam(+b);
  if (a === "xem") return hXem(+b);
  return ({ sai: hCauSai, tiendo: hTienDo, toi: vToi }[a] || hHomNay)();
}
const HINH = {
  bai: '<path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6"/>', sai: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/>',
  tiendo: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', toi: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  lich: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
};
function khung(tab, trong, rong) {
  const gv = S.user.role === "teacher";
  const m = gv ? [["tk", "#/", "Tổng kết", "tiendo"], ["lich", "#/lich", "Xếp lịch", "lich"], ["em", "#/em", "Từng em", "bai"], ["toi", "#/toi", "Tài khoản", "toi"]]
    : [["bai", "#/", "Bài hôm nay", "bai"], ["sai", "#/sai", "Câu sai", "sai"], ["tiendo", "#/tiendo", "Tiến độ", "tiendo"], ["toi", "#/toi", "Tài khoản", "toi"]];
  app.innerHTML = `<div class="trang${rong ? " rong" : ""}"><div class="dau"><div><div class="ten">${esc(S.user.name || "")}</div><div class="phu">${gv ? "Tài khoản cô" : esc(S.user.class_name || "")}</div></div>
    <button class="nut gon" data-act="lai">Tải lại</button></div><main>${trong}</main></div>
    <nav class="duoi">${m.map((x) => `<a href="${x[1]}" class="${x[0] === tab ? "on" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true">${HINH[x[3]]}</svg>${x[2]}</a>`).join("")}</nav>`;
  return app.querySelector("main");
}
// Tai du lieu roi ve; doi trang giua chung thi bo ket qua cu
async function taiRoi(tab, lay, veRa, rong) {
  const main = khung(tab, quay, rong), n = luot;
  let d;
  try { d = await lay(); } catch (e) { if (n === luot) main.innerHTML = hopLoi(e) + '<button class="nut" data-act="lai">Thử lại</button>'; return; }
  if (n === luot) veRa(main, d);
}
function mo(html) { dongHop(); const o = document.createElement("div"); o.className = "nenmo"; o.id = "hop"; o.dataset.act = "dong"; o.innerHTML = `<div class="hop" data-act="trong" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(o); }
function dongHop() { const o = document.getElementById("hop"); if (o) o.remove(); }

/* ===== cai len man hinh ===== */
let moiCai = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); moiCai = e; });
const daCai = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const nutCai = () => (daCai() ? "" : '<button class="nut day" data-act="caiDat">Cài app lên màn hình điện thoại</button>');
async function huongDanCai() {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (moiCai) { moiCai.prompt(); await moiCai.userChoice; moiCai = null; return; }
  const trongApp = /Zalo|FBAN|FBAV|Messenger/i.test(ua);
  mo(`<h1>Cài app lên điện thoại</h1>
    ${trongApp ? `<div class="nhac">Em đang mở trong Zalo hoặc Facebook. Bấm dấu ba chấm ở góc trên, chọn <b>Mở bằng trình duyệt</b>, rồi làm tiếp các bước dưới.</div>` : ""}
    ${ios ? "<p>1. Mở trang này bằng <b>Safari</b>.</p><p>2. Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên).</p><p>3. Chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.</p>"
      : "<p>1. Mở trang này bằng <b>Chrome</b>.</p><p>2. Bấm dấu <b>ba chấm</b> ở góc trên.</p><p>3. Chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.</p>"}
    <button class="nut chinh day" data-act="dong">Đã hiểu</button>`);
}

/* ===== dang nhap, mat khau, tai khoan ===== */
function vDangNhap() {
  app.innerHTML = `<div class="vao"><img src="icon-192.png" alt=""><h1 class="giua">Ôn thi vào 10</h1><p class="giua mo">Anh ngữ Ms.Ninh</p>
    <form class="the" data-gui="vao"><div id="loi">${S.nhan ? hopLoi(S.nhan) : ""}</div>
      <label class="o"><span>Mã học sinh</span><input name="ma" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" required></label>
      <label class="o"><span>Mật khẩu</span><input name="mk" type="password" autocomplete="current-password" required></label>
      <button class="nut chinh day">Đăng nhập</button>
      <p class="nho mo giua">Dùng mã và mật khẩu như trên Msninh.vn. Quên mật khẩu thì nhờ cô đặt lại.</p></form>${nutCai()}</div>`;
  S.nhan = null;
  ACT.vao = (f) => ban(f.querySelector("button"), async () => {
    try {
      const r = await api("login", { p_code: f.ma.value.trim(), p_password: f.mk.value }, { khongToken: true });
      S.token = r.token; S.user = r.user; S.bai = null; S.kq = {}; LS.set("kt_token", r.token); LS.set("kt_user", r.user); ve();
    } catch (e) { document.getElementById("loi").innerHTML = hopLoi(e); }
  });
}
function oMatKhau(coCu) {
  return `${coCu ? '<label class="o"><span>Mật khẩu đang dùng</span><input name="cu" type="password" autocomplete="current-password" required></label>' : ""}
    <label class="o"><span>Mật khẩu mới (từ 6 ký tự)</span><input name="moi" type="password" minlength="6" autocomplete="new-password" required></label>
    <label class="o"><span>Nhập lại mật khẩu mới</span><input name="moi2" type="password" autocomplete="new-password" required></label>`;
}
function ganMatKhau(xong) {
  ACT.mk = (f) => ban(f.querySelector("button"), async () => {
    const o = document.getElementById("loi");
    if (f.moi.value !== f.moi2.value) { o.innerHTML = hopLoi("Hai lần nhập mật khẩu mới không khớp."); return; }
    try { await api("change_password", { p_old: f.cu ? f.cu.value : "", p_new: f.moi.value }, { ghi: true }); S.user.default_password = false; LS.set("kt_user", S.user); toast("Đã đổi mật khẩu."); xong(f); }
    catch (e) { o.innerHTML = hopLoi(e); }
  });
}
function vDoiMk() {
  app.innerHTML = `<div class="vao"><h1>Đặt mật khẩu riêng</h1><p>Chào ${esc(S.user.name)}. Em đang dùng mật khẩu cô phát, em đặt mật khẩu mới rồi vào làm bài nhé.</p>
    <form class="the" data-gui="mk"><div id="loi"></div>${oMatKhau(false)}<button class="nut chinh day">Lưu mật khẩu</button></form><button class="nut day" data-act="thoat">Đăng xuất</button></div>`;
  ganMatKhau(ve);
}
function vToi() {
  khung("toi", `<h1>Tài khoản</h1>${nutCai()}<form class="the" data-gui="mk"><h2 style="margin-top:0">Đổi mật khẩu</h2><div id="loi"></div>${oMatKhau(true)}<button class="nut chinh day">Đổi mật khẩu</button></form>
    <a class="nut day" href="../">Mở Msninh.vn</a><button class="nut day" data-act="thoat">Đăng xuất</button>`);
  ganMatKhau((f) => f.reset());
}

/* ================= HOC SINH ================= */
async function layBai() {
  const d = await api("student_home");
  S.user = d.user; LS.set("kt_user", d.user);
  S.bai = d.assignments.filter((a) => laOn(a.title) && !(a.open_at && Date.parse(a.open_at) > Date.now())).sort(theoTen);
  return S.bai;
}
// Bai can tinh nang rieng cua trang chinh (kiem tra, bai noi, giai thich tung cau) -> mo o trang chinh
const canTrangChinh = (a) => a.mode === "exam" || a.so_noi || a.on_tung_cau;
function ttBai(a) {
  if (a.doing_id) { const l = LS.get("kt_att_" + a.doing_id), n = l && l.answers ? Object.keys(l.answers).length : 0; return { k: "do", chu: n ? `Còn ${a.n_questions - n} câu` : "Làm dở", mau: "cho" }; }
  if (!a.used) return a.closed ? { k: "het", chu: "Hết hạn", mau: "" } : { k: "chua", chu: "Chưa làm", mau: "cho" };
  if (a.muc_dat && !a.dat && !a.closed) return { k: "chuadat", chu: `${diem(a.best)} điểm, làm lại`, mau: "sai" };
  return { k: "xong", chu: `${diem(a.best)} điểm`, mau: "dung" };
}
const theBai = (a) => { const t = ttBai(a); return `<button class="the" data-act="moBai" data-id="${a.id}"><span class="hang"><span class="dan"><b>${esc(tenGon(a.title))}</b><br><span class="nho mo">${a.n_questions} câu${a.used ? ` · đã làm ${a.used} lần` : ""}${a.open_at ? " · giao " + ngayVN(a.open_at).replace(" ", "\u00a0") : ""}</span></span><span class="nhan ${t.mau}">${t.chu}</span></span></button>`; };
function hHomNay() {
  taiRoi("bai", layBai, (main, ds) => {
    const n = { do: [], chua: [], chuadat: [], xong: [], het: [] };
    ds.forEach((a) => n[ttBai(a).k].push(a));
    const can = n.do.length + n.chua.length + n.chuadat.length;
    const y = [n.do.length && `${n.do.length} đề làm dở`, n.chua.length && `${n.chua.length} đề chưa làm`, n.chuadat.length && `${n.chuadat.length} đề chưa đạt`].filter(Boolean);
    const muc = (t, l) => (l.length ? `<h2>${t}</h2>${l.map(theBai).join("")}` : "");
    main.innerHTML = (ds.length ? (can ? `<div class="nhac"><b>Em còn ${y.join(", ")}.</b><br>Hoàn thành trước 21h30 để cô tổng kết nhé.</div>` : '<div class="tot"><b>Em đã làm hết bài cô giao.</b><br>Muốn ôn thêm, em làm lại đề cũ hoặc luyện câu sai.</div>') : '<div class="the giua mo">Cô chưa giao đề nào. Khi có đề mới, em sẽ thấy ở đây.</div>')
      + muc("Làm dở", n.do) + muc("Cần làm", n.chua) + muc("Chưa đạt, làm lại", n.chuadat) + muc("Đã xong, làm lại thoải mái", n.xong) + muc("Hết hạn", n.het) + nutCai();
  });
  ACT.moBai = (b) => di("#/bai/" + b.dataset.id);
}
function hBai(id) {
  taiRoi("bai", async () => {
    const a = (await layBai()).find((x) => x.id === id);
    if (!a) throw new Error("Không thấy bài này. Có thể cô chưa mở hoặc đã cất đi.");
    return [a, (await api("my_results")).filter((r) => r.assignment_id === id)];
  }, (main, [a, cu]) => {
    const con = a.max_attempts && !(a.muc_dat && !a.dat) ? a.max_attempts - (a.used || 0) : 1, duoc = a.doing_id || (!a.closed && con > 0);
    main.innerHTML = `<p><a href="#/">Quay lại</a></p><h1>${esc(tenGon(a.title))}</h1><div class="the"><p>${a.n_questions} câu trắc nghiệm.${a.time_limit_min ? ` Thời gian ${a.time_limit_min} phút, hết giờ bài tự nộp.` : " Không tính giờ, làm dở thì lần sau làm tiếp."}</p>
      ${a.muc_dat ? `<p>Cần đúng từ <b>${a.muc_dat}%</b>. ${a.dat ? "Em đã đạt." : "Chưa đạt thì em làm lại."}</p>` : ""}${a.due_at ? `<p>Hạn nộp: <b>${gioNgay(a.due_at)}</b></p>` : ""}</div>
      ${!duoc ? `<div class="nhac">${a.closed ? "Bài đã hết hạn." : "Em đã dùng hết số lần làm."}</div>` : canTrangChinh(a) ? `<a class="nut chinh day" href="../#/start/${a.id}">Làm bài trên Msninh.vn</a>` : `<a class="nut chinh day" href="#/lam/${a.id}">${a.doing_id ? "Làm tiếp" : a.used ? "Làm lại cả đề" : "Bắt đầu làm"}</a>`}
      ${cu.length ? `<h2>Các lần đã làm</h2>${cu.map((r, i) => `<div class="the hang"><span class="dan"><b>Lần ${cu.length - i}</b><br><span class="nho mo">${gioNgay(r.submitted_at)} · đúng ${r.correct_count}/${r.total}</span></span><b>${diem(r.score)}</b>${r.can_review || r.xem_mot_phan ? `<a class="nut gon" href="#/xem/${r.id}">Xem lại</a>` : ""}</div>`).join("")}` : ""}`;
  });
}

/* ----- lam bai ----- */
// Doan van dai: cuon trong khung toi dung cho trong dang hoi
function toiChoTrong() { app.querySelectorAll(".doan").forEach((d) => { const m = d.querySelector("mark"); if (m) d.scrollTop = Math.max(0, m.getBoundingClientRect().top - d.getBoundingClientRect().top - d.clientHeight / 2); }); }
const dapAnHtml = (q, lop, act) => q.options.map((o, i) => `<button class="chon ${lop(o)}" ${act ? `data-act="${act}" data-k="${o.k}"` : "disabled"}><b>${L[i]}.</b><span>${fmt(o.t)}</span></button>`).join("");
const deHtml = (q) => `${q.instruction ? `<div class="lenh">${fmt(q.instruction)}</div>` : ""}${q.doan_van ? `<div class="doan">${fmtDoan(q.doan_van, q.stt)}</div>` : ""}<div class="cau">${fmtDoan(q.question, q.stt)}</div>`;
async function hLam(aid) {
  app.innerHTML = `<div class="trang">${quay}<p class="giua mo">Đang mở đề…</p></div>`;
  const n = luot; let d;
  try { d = await api("start_attempt", { p_assignment_id: aid }); } catch (e) { if (n === luot) app.innerHTML = `<div class="trang">${hopLoi(e)}<a class="nut" href="#/">Quay lại</a></div>`; return; }
  if (n !== luot) return;
  if (d.kieu === "on" || d.mode === "exam" || d.questions.some((q) => q.loai || q.anh)) { app.innerHTML = `<div class="trang"><div class="nhac">Bài này cần mở trên trang Msninh.vn.</div><a class="nut chinh day" href="../#/start/${aid}">Mở bài</a><a class="nut day" href="#/">Quay lại</a></div>`; return; }
  const key = "kt_att_" + d.attempt_id, may = LS.get(key), dungMay = may && may.t > (d.saved_at ? Date.parse(d.saved_at) : 0);
  const Q = { id: d.attempt_id, qs: d.questions, tl: Object.assign({}, d.answers || {}, dungMay ? may.answers : {}), i: 0, ban: !!dungMay, xong: false, roi: d.leave_count || 0,
    han: d.deadline_at ? Date.parse(d.deadline_at) : null, lech: Date.parse(d.server_now) - Date.now() || 0 };
  Q.i = Math.min((may && may.idx) || 0, Q.qs.length - 1);
  const dem = () => Q.qs.filter((q) => Q.tl[q.qi] !== undefined).length;
  const luuMay = () => LS.set(key, { answers: Q.tl, leave: Q.roi, idx: Q.i, chu: {}, t: Date.now() });
  let dangLuu = false;
  const luu = async () => {
    if (!Q.ban || Q.xong || Q.nop || dangLuu) return;
    dangLuu = true; Q.ban = false;
    try { const r = await api("save_progress", { p_attempt_id: Q.id, p_answers: Q.tl, p_leave_count: Q.roi }); if (r && r.submitted) { Q.xong = true; LS.del(key); toast("Bài này đã được nộp."); di("#/bai/" + aid); } }
    catch (e) { Q.ban = true; } finally { dangLuu = false; }
  };
  const veCau = () => {
    const q = Q.qs[Q.i], cuoi = Q.i === Q.qs.length - 1;
    app.innerHTML = `<div class="trang"><div class="dinh"><div class="hang"><button class="nut gon" data-act="nghi">Tạm nghỉ</button><b>Câu ${Q.i + 1}/${Q.qs.length}</b>${Q.han ? '<b id="gio"></b>' : ""}<button class="nut gon" data-act="hoiNop">Nộp bài</button></div>
      <div class="thanh"><i id="thanh" style="width:${dem() / Q.qs.length * 100}%"></i></div></div>
      <div class="the">${deHtml(q)}${dapAnHtml(q, (o) => (Q.tl[q.qi] === o.k ? "on" : ""), "chon")}</div>
      <div class="doi"><button class="nut" data-act="lui" ${Q.i ? "" : "disabled"}>Câu trước</button><button class="nut chinh" data-act="${cuoi ? "hoiNop" : "tiep"}">${cuoi ? "Nộp bài" : "Câu sau"}</button></div>
      <div class="so">${Q.qs.map((x, i) => `<button class="${Q.tl[x.qi] !== undefined ? "xong" : ""} ${i === Q.i ? "dang" : ""}" data-act="nhay" data-i="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`).join("")}</div></div>`;
    toiChoTrong(); gio();
  };
  const sang = (i) => { Q.i = i; luuMay(); veCau(); window.scrollTo(0, 0); };
  const gio = () => {
    if (!Q.han || Q.xong) return;
    const s = Math.max(0, Math.floor((Q.han - Date.now() - Q.lech) / 1000)), o = document.getElementById("gio");
    if (o) o.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
    if (!s && !Q.nop && !(Q.choLai > Date.now())) nop();
  };
  const nop = async () => {
    if (Q.nop || Q.xong) return; Q.nop = true; luuMay(); mo(`${quay}<p class="giua">Đang nộp bài…</p>`); document.getElementById("hop").dataset.act = "trong";
    try {
      const r = await api("submit_attempt", { p_attempt_id: Q.id, p_answers: Q.tl, p_leave_count: Q.roi });
      Q.xong = true; LS.del(key); if (n !== luot) return; dongHop(); hKetQua(r, aid);
    } catch (e) { Q.nop = false; Q.choLai = Date.now() + 10000; if (n === luot) mo(`<h1>Chưa nộp được</h1>${hopLoi(e)}<p>Bài vẫn lưu trên máy này. Có mạng thì em bấm nộp lại.</p><button class="nut chinh day" data-act="nop">Nộp lại</button><button class="nut day" data-act="dong">Đóng</button>`); }
  };
  ACT = {
    chon: (b) => { const q = Q.qs[Q.i]; Q.tl[q.qi] = Number(b.dataset.k); Q.ban = true; luuMay(); app.querySelectorAll(".chon").forEach((x) => x.classList.toggle("on", x === b)); document.getElementById("thanh").style.width = dem() / Q.qs.length * 100 + "%"; app.querySelectorAll(".so button")[Q.i].classList.add("xong"); },
    lui: () => Q.i && sang(Q.i - 1), tiep: () => sang(Q.i + 1), nhay: (b) => { dongHop(); sang(Number(b.dataset.i)); },
    nghi: () => { luuMay(); luu(); di("#/"); }, nop,
    hoiNop: () => { const t = Q.qs.length - dem(), dau = Q.qs.findIndex((q) => Q.tl[q.qi] === undefined); mo(`<h1>Nộp bài?</h1>${t ? `<div class="nhac">Em còn <b>${t} câu</b> chưa làm.</div>` : "<p>Em đã làm hết các câu.</p>"}<button class="nut chinh day" data-act="nop">Nộp bài</button>${t ? `<button class="nut day" data-act="nhay" data-i="${dau}">Đến câu chưa làm</button>` : ""}<button class="nut day" data-act="dong">Làm tiếp</button>`); },
  };
  const t1 = setInterval(gio, 1000), t2 = setInterval(luu, 15000), an = () => { if (document.visibilityState === "hidden") { luuMay(); luu(); } };
  document.addEventListener("visibilitychange", an);
  don = () => { clearInterval(t1); clearInterval(t2); document.removeEventListener("visibilitychange", an); if (!Q.xong) { luuMay(); luu(); } };
  veCau();
}
function hKetQua(r, aid) {
  const sai = r.total - r.correct, dat = r.muc_dat ? r.dat_lan_nay : true;
  S.bai = null;
  khung("bai", `<div class="the giua"><p class="mo">${esc(tenGon(r.title))}</p><div class="diem">${diem(r.score)}</div><p>Đúng ${r.correct}/${r.total} câu</p>
    ${r.muc_dat ? `<div class="${dat ? "tot" : "nhac"}">${dat ? "Em đã đạt yêu cầu của cô." : `Cô yêu cầu đúng từ ${r.muc_dat}%. Em xem lại câu sai rồi làm lại đề nhé.`}</div>` : ""}</div>
    ${r.can_review || r.xem_mot_phan ? `<a class="nut chinh day" href="#/xem/${r.attempt_id}">${sai ? `Xem ${sai} câu sai và giải thích` : "Xem lại bài"}</a>` : '<p class="giua mo">Cô sẽ mở đáp án sau.</p>'}
    ${r.can_retry ? '<button class="nut day" data-act="lamLai">Làm lại cả đề</button>' : ""}<button class="nut day" data-act="veNha">Về bài hôm nay</button>`);
  window.scrollTo(0, 0);
  // doi dia chi khoi #/lam/<id>: tai lai trang hay bam Quay lai khong mo nham mot luot lam moi
  history.replaceState(null, "", "#/bai/" + aid);
  ACT = { lamLai: () => di("#/bai/" + aid), veNha: () => di("#/") };
}
function xemCau(q, i) {
  if (!q.options) return `<div class="the"><div class="hang"><b>Câu ${i + 1}</b><span class="nhan ${q.dung ? "dung" : "sai"}">${q.dung ? "Đúng" : "Chưa đúng"}</span></div>${deHtml(q)}</div>`;
  const dung = q.chosen === q.correct, trong = q.chosen === null || q.chosen === undefined;
  return `<div class="the"><div class="hang" style="margin-bottom:8px"><b>Câu ${i + 1}</b><span class="nhan ${dung ? "dung" : "sai"}">${dung ? "Đúng" : trong ? "Bỏ trống" : "Sai"}</span></div>${deHtml(q)}
    ${dapAnHtml(q, (o) => (o.k === q.correct ? "dung" : o.k === q.chosen ? "sai" : ""))}${q.explanation ? `<div class="giai"><b>Giải thích.</b> ${fmt(q.explanation)}</div>` : ""}</div>`;
}
function hXem(id) {
  taiRoi("bai", () => api("attempt_review", { p_attempt_id: id }), (main, d) => {
    let chiSai = d.correct < d.total;
    const ra = () => {
      const ds = d.questions.map((q, i) => [q, i]).filter(([q]) => !chiSai || (q.options ? q.chosen !== q.correct : !q.dung));
      main.innerHTML = `<p><a href="#/">Về bài hôm nay</a></p><h1>${esc(tenGon(d.title))}: ${diem(d.score)} điểm</h1><p>Đúng ${d.correct}/${d.total} câu, nộp lúc ${gioNgay(d.submitted_at)}.</p>
        <label class="tich"><input type="checkbox" data-doi="sai" ${chiSai ? "checked" : ""}> Chỉ xem câu sai</label>${ds.map(([q, i]) => xemCau(q, i)).join("") || '<div class="tot">Không có câu sai nào.</div>'}`;
    };
    ACT["doi:sai"] = (el) => { chiSai = el.checked; ra(); };
    ra();
  });
}

/* ----- luyen cau sai: lay tu lan lam gan nhat cua moi de ----- */
const khoaCau = (q) => q.question + "|" + q.options.map((o) => o.t).sort().join("|") + "|" + String(q.doan_van || "").length + "|" + (q.stt || "");
async function layCauSai() {
  const ids = new Map((await layBai()).map((a) => [a.id, a])), moi = new Map();
  (await api("my_results")).forEach((r) => { const c = moi.get(r.assignment_id); if (ids.has(r.assignment_id) && r.can_review && (!c || Date.parse(r.submitted_at) > Date.parse(c.submitted_at))) moi.set(r.assignment_id, r); });
  const thuoc = LS.get("on10_thuoc_" + S.user.code) || {};
  const bai = await chayNhieu([...moi.values()], (r) => api("attempt_review", { p_attempt_id: r.id }).then((d) => ({ r, d })));
  const ds = [];
  bai.forEach(({ r, d }) => d.questions.forEach((q) => { if (!q.options || q.loai || q.chosen === q.correct) return; const k = khoaCau(q); if (thuoc[k] !== r.id) ds.push({ q, k, lan: r.id, de: tenGon(ids.get(r.assignment_id).title) }); }));
  return ds;
}
function hCauSai() {
  taiRoi("sai", layCauSai, (main, ds) => {
    const tong = ds.length; let hang = ds.slice(), da = null;
    const ra = () => {
      if (!tong) { main.innerHTML = '<h1>Luyện câu sai</h1><div class="the mo">Chưa có câu sai nào. Em làm đề trước, câu nào sai sẽ gom về đây.</div>'; return; }
      if (!hang.length) { main.innerHTML = `<h1>Luyện câu sai</h1><div class="tot"><b>Em đã làm đúng cả ${tong} câu.</b></div><a class="nut day" href="#/">Về bài hôm nay</a>`; return; }
      const { q, de } = hang[0];
      main.innerHTML = `<h1>Luyện câu sai</h1><p class="mo">Còn ${hang.length} câu. Làm đúng thì câu đó được bỏ khỏi danh sách.</p><div class="the"><p class="nho mo">${esc(de)}, câu ${esc(q.stt || "")}</p>${deHtml(q)}
        ${dapAnHtml(q, (o) => (da === null ? "" : o.k === q.correct ? "dung" : o.k === da ? "sai" : ""), da === null ? "traLoi" : null)}
        ${da === null ? "" : `<div class="giai"><b>${da === q.correct ? "Đúng rồi." : "Chưa đúng, lát nữa làm lại câu này."}</b> ${fmt(q.explanation || "")}</div>`}</div>
        ${da === null ? "" : '<button class="nut chinh day" data-act="cauKhac">Câu tiếp</button>'}`;
      toiChoTrong();
    };
    ACT.traLoi = (b) => { da = Number(b.dataset.k); const x = hang[0]; if (da === x.q.correct) { const k = "on10_thuoc_" + S.user.code, t = LS.get(k) || {}; t[x.k] = x.lan; LS.set(k, t); } ra(); };
    ACT.cauKhac = () => { const x = hang.shift(); if (da !== x.q.correct) hang.push(x); da = null; ra(); window.scrollTo(0, 0); };
    ra();
  });
}
function hTienDo() {
  taiRoi("tiendo", layBai, (main, ds) => {
    const lam = ds.filter((a) => a.used), xong = ds.filter((a) => ttBai(a).k === "xong"), tb = lam.length ? lam.reduce((s, a) => s + Number(a.best), 0) / lam.length : null;
    main.innerHTML = `<h1>Tiến độ của em</h1><div class="the"><b>Xong ${xong.length}/${ds.length} đề cô đã giao</b><div class="thanh"><i style="width:${ds.length ? xong.length / ds.length * 100 : 0}%"></i></div><p style="margin:12px 0 0">Điểm trung bình (tính lần cao nhất): <b>${diem(tb)}</b></p></div>
      ${ds.length ? `<div class="cuon"><table><thead><tr><th>Đề</th><th>Cao nhất</th><th>Số lần làm</th></tr></thead><tbody>${ds.map((a) => `<tr><td>${esc(tenGon(a.title))}</td><td>${a.used ? diem(a.best) : "–"}</td><td>${a.used || 0}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
  });
}

/* ================= CO GIAO ================= */
async function layTong() {
  const o = await api("t_overview"), de = new Map(o.quizzes.map((q) => [q.id, q]));
  S.ov = { lop: o.classes, de: o.quizzes.filter((q) => laOn(q.title)).sort(theoTen),
    giao: o.assignments.filter((a) => !a.archived && (laOn(a.title) || laOn((de.get(a.quiz_id) || {}).title))).sort((a, b) => Date.parse(a.open_at) - Date.parse(b.open_at) || theoTen(a, b)) };
  return S.ov;
}
// Lop dang chon: nho lan truoc; mac dinh lop dau tien da giao de on, roi lop ten co so 9
function lopChon(o) {
  const nho = LS.get("on10_lop"); if (o.lop.some((c) => c.id === nho)) return nho;
  const g = o.giao.length && (o.giao[o.giao.length - 1].class_ids || [])[0], c = o.lop.find((x) => x.id === g) || o.lop.find((x) => /9/.test(x.name)) || o.lop[0];
  return c ? c.id : null;
}
const oLop = (o, id) => `<label class="o ca"><span>Lớp</span><select data-doi="lop">${o.lop.map((c) => `<option value="${c.id}" ${c.id === id ? "selected" : ""}>${esc(c.name)} (${c.n_students} em)</option>`).join("")}</select></label>`;
const cuaLop = (o, id) => o.giao.filter((a) => (a.class_ids || []).includes(id));
const daMo = (a) => !a.open_at || Date.parse(a.open_at) <= Date.now();
async function layKq(ds, tenLop) {
  return chayNhieu(ds, async (a) => { const r = await api("t_results", { p_id: a.id }); return { a, muc: r.assignment.muc_dat, em: r.students.filter((s) => (s.class_name || "") === tenLop), cau: r.questions }; });
}
function ttEm(s, muc) {
  if (s.used && (!muc || s.dat)) return "xong";
  if (s.used) return "chuadat";
  return s.doing ? "do" : "chua";
}
const TT = { xong: ["Đã xong", "dung", "dg"], chuadat: ["Chưa đạt", "sai", "sg"], do: ["Làm dở", "cho", "cg"], chua: ["Chưa làm", "cho", "cg"] };

function gTongKet() {
  taiRoi("tk", layTong, (main, o) => {
    if (!o.lop.length) { main.innerHTML = '<div class="nhac">Chưa có lớp nào trên Msninh.vn.</div>'; return; }
    let lop = lopChon(o), ngay = ngayKhoa(new Date()), bai = "", lan = 0;
    const tenLop = () => o.lop.find((c) => c.id === lop).name;
    const ra = async () => {
      const m = ++lan, homNay = ngayKhoa(new Date()), cua = cuaLop(o, lop).filter((a) => daMo(a) && ngayKhoa(a.open_at || new Date()) <= ngay);
      const trongNgay = cua.filter((a) => ngayKhoa(a.open_at) === ngay), chon = bai ? cua.filter((a) => a.id === Number(bai)) : trongNgay;
      main.innerHTML = `<h1>Tổng kết ${ngay === homNay ? "hôm nay" : "ngày " + ngayVN(tuKhoa(ngay))}</h1><div class="luoi">${oLop(o, lop)}<label class="o"><span>Ngày giao</span><input type="date" data-doi="ngay" value="${ngay}" max="${homNay}"></label>
        <label class="o ca"><span>Bài giao</span><select data-doi="bai"><option value="">Bài giao trong ngày</option>${cua.slice().reverse().map((a) => `<option value="${a.id}" ${String(a.id) === bai ? "selected" : ""}>${esc(tenGon(a.title))} (${ngayVN(a.open_at)})</option>`).join("")}</select></label></div><div id="kq">${quay}</div>`;
      const o2 = main.querySelector("#kq"); let kq;
      try { kq = await layKq(cua, tenLop()); } catch (e) { if (m === lan && o2.isConnected) o2.innerHTML = hopLoi(e) + '<button class="nut" data-act="lai">Thử lại</button>'; return; }
      if (m !== lan || !o2.isConnected) return;
      const xem = kq.filter((x) => chon.includes(x.a)), luc = new Date();
      let nhac = "";
      const khoi = xem.map((x) => {
        const n = { xong: [], chuadat: [], do: [], chua: [] }; x.em.forEach((s) => n[ttEm(s, x.muc)].push(s));
        const ten = (l) => l.map((s) => esc(s.name)).join(", ");
        const cau = x.cau.filter((q) => q.n && q.n_right / q.n < 0.5).sort((a, b) => a.n_right / a.n - b.n_right / b.n).slice(0, 5);
        nhac += `\n${tenGon(x.a.title)}\n` + [["chua", "Chưa làm"], ["do", "Làm chưa xong"], ["chuadat", "Chưa đạt, cần làm lại"]].filter(([k]) => n[k].length).map(([k, t]) => `- ${t}: ${n[k].map((s) => s.name).join(", ")}\n`).join("") + (n.xong.length === x.em.length ? "- Cả lớp đã xong\n" : "");
        return `<h2>${esc(tenGon(x.a.title))}</h2><div class="the4"><div class="d"><b>${n.xong.length}</b>Đã xong</div><div class="s"><b>${n.chuadat.length}</b>Chưa đạt</div><div class="c"><b>${n.do.length}</b>Làm dở</div><div class="c"><b>${n.chua.length}</b>Chưa làm</div></div>
          <div class="the">${n.chua.length ? `<p><b class="cg">Chưa làm:</b> ${ten(n.chua)}</p>` : ""}${n.do.length ? `<p><b class="cg">Làm dở:</b> ${ten(n.do)}</p>` : ""}${n.chuadat.length ? `<p><b class="sg">Chưa đạt ${x.muc}%:</b> ${n.chuadat.map((s) => `${esc(s.name)} (${diem(s.best)})`).join(", ")}</p>` : ""}${n.xong.length ? `<p><b class="dg">Đã xong:</b> ${n.xong.map((s) => `${esc(s.name)} (${diem(s.best)})`).join(", ")}</p>` : ""}
          ${cau.length ? `<details><summary><b>Câu nhiều em sai</b> (lần làm đầu)</summary>${cau.map((q) => `<p style="margin-top:8px">Câu ${q.qi + 1}, ${q.n - q.n_right}/${q.n} em sai: ${fmt(q.question)}<br><span class="dg">${L[q.correct]}. ${fmt(q.options[q.correct])}</span></p>`).join("")}</details>` : ""}</div>`;
      }).join("");
      const no = {}; kq.filter((x) => !chon.includes(x.a)).forEach((x) => x.em.forEach((s) => { if (ttEm(s, x.muc) !== "xong") (no[s.id] = no[s.id] || { s, de: [] }).de.push(tenGon(x.a.title)); }));
      const dsNo = Object.values(no).sort((a, b) => b.de.length - a.de.length);
      o2.innerHTML = (khoi || '<div class="the mo">Ngày này không giao đề nào cho lớp. Chị chọn ngày khác, hoặc chọn một bài ở ô Bài giao.</div>')
        + (dsNo.length && !bai ? `<h2>Còn nợ bài các hôm trước</h2><div class="the">${dsNo.map((x) => `<p><b>${esc(x.s.name)}</b>: ${x.de.map(esc).join(", ")}</p>`).join("")}</div>` : "")
        + (xem.length ? '<button class="nut chinh day" data-act="chepNhac">Chép lời nhắc gửi nhóm lớp</button>' : "") + `<p class="nho mo">Số liệu tính đến ${gioNgay(luc)}. Bấm Tải lại để cập nhật.</p>`;
      ACT.chepNhac = () => chep(`TỔNG KẾT ÔN THI VÀO 10 - ${tenLop()} - ${ngayVN(tuKhoa(ngay))}\n${nhac}\nCác em vào msninh.vn/on10 làm bài nhé.`);
    };
    ACT["doi:lop"] = (e) => { lop = Number(e.value); LS.set("on10_lop", lop); bai = ""; ra(); };
    ACT["doi:ngay"] = (e) => { if (e.value) { ngay = e.value; bai = ""; ra(); } };
    ACT["doi:bai"] = (e) => { bai = e.value; ra(); };
    ra();
  });
}

/* ----- xep lich: moi ngay mot de, tu mo dung gio (truong open_at cua bai giao) ----- */
function gLich() {
  taiRoi("lich", layTong, (main, o) => {
    if (!o.lop.length || !o.de.length) { main.innerHTML = '<div class="nhac">Cần có lớp và đề tên "ÔN THI VÀO 10" trên Msninh.vn.</div>'; return; }
    let lop = lopChon(o);
    const mai = new Date(); mai.setDate(mai.getDate() + 1);
    const ra = () => {
      const cua = cuaLop(o, lop), da = new Set(cua.map((a) => a.quiz_id)), cho = cua.filter((a) => !daMo(a));
      main.innerHTML = `<h1>Xếp lịch giao đề</h1>${oLop(o, lop)}
        <h2>Sắp mở</h2>${cho.map((a) => `<div class="the hang"><span class="dan"><b>${esc(tenGon(a.title))}</b><br><span class="nho mo">Mở lúc ${gioNgay(a.open_at)}</span></span>${(a.class_ids || []).length === 1 && !a.n_done ? `<button class="nut gon" data-act="boLich" data-id="${a.id}">Bỏ</button>` : ""}</div>`).join("") || '<p class="mo">Chưa xếp đề nào cho những ngày tới.</p>'}
        <h2>Thêm vào lịch</h2><form class="the" data-gui="xem"><div class="luoi">
          <label class="o"><span>Từ đề</span><select name="tu">${o.de.map((q) => `<option value="${q.id}" ${da.has(q.id) ? "disabled" : ""}>${esc(tenGon(q.title))}${da.has(q.id) ? " (đã giao)" : ""}</option>`).join("")}</select></label>
          <label class="o"><span>Số đề</span><input name="so" type="number" min="1" max="30" value="1" required></label>
          <label class="o"><span>Bắt đầu ngày</span><input name="ngay" type="date" value="${ngayKhoa(mai)}" required></label>
          <label class="o"><span>Giờ mở</span><input name="gio" type="time" value="17:00" required></label>
          <label class="o"><span>Mức đạt</span><select name="muc"><option value="">Chỉ cần nộp bài</option>${[50, 60, 70, 80, 90].map((x) => `<option value="${x}" ${x === MUC_GOI_Y ? "selected" : ""}>Đúng từ ${x}%</option>`).join("")}</select></label>
          <label class="o"><span>Tính giờ (phút, 0 = không)</span><input name="phut" type="number" min="0" max="180" value="0" required></label></div>
          <p class="nho"><b>Giao vào các ngày</b></p><p>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<label class="tich"><input type="checkbox" name="thu" value="${d}" checked>${WD[d]}</label>`).join("")}</p>
          <div id="loi"></div><button class="nut chinh day">Xem lịch trước khi giao</button></form>
        <p class="nho mo">Mỗi ngày một đề. Học sinh làm lại không giới hạn, không có hạn nộp, nộp xong xem được giải thích.</p>`;
      const dau = main.querySelector("select[name=tu] option:not([disabled])"); if (dau) dau.selected = true;
    };
    ACT["doi:lop"] = (e) => { lop = Number(e.value); LS.set("on10_lop", lop); ra(); };
    ACT.boLich = (b) => { const a = o.giao.find((x) => x.id === Number(b.dataset.id)); mo(`<h1>Bỏ ${esc(tenGon(a.title))} khỏi lịch?</h1><p>Đề chưa mở nên chưa em nào làm. Đề vẫn còn trong Kho đề.</p><button class="nut chinh day" data-act="boThat">Bỏ khỏi lịch</button><button class="nut day" data-act="dong">Giữ lại</button>`);
      ACT.boThat = (n) => ban(n, async () => { if (daMo(a)) { toast("Đề vừa mở rồi, không bỏ ở đây được."); return ve(); } try { await api("t_delete_assignment", { p_id: a.id }, { ghi: true }); toast("Đã bỏ khỏi lịch."); ve(); } catch (e) { toast(e.message, 5000); } }); };
    ACT.xem = (f) => {
      const loi = (t) => { main.querySelector("#loi").innerHTML = hopLoi(t); }, thu = [...f.querySelectorAll("[name=thu]:checked")].map((x) => Number(x.value));
      if (!thu.length) return loi("Chị chọn ít nhất một ngày trong tuần.");
      if (!f.tu.value) return loi("Lớp này đã được giao hết các đề.");
      const da = new Set(cuaLop(o, lop).map((a) => a.quiz_id)), i = o.de.findIndex((q) => q.id === Number(f.tu.value)), so = Number(f.so.value);
      const de = o.de.slice(i).filter((q) => !da.has(q.id)).slice(0, so), d = tuKhoa(f.ngay.value, f.gio.value), lich = [];
      for (const q of de) { while (!thu.includes(d.getDay())) d.setDate(d.getDate() + 1); lich.push({ q, luc: new Date(d) }); d.setDate(d.getDate() + 1); }
      if (lich[0].luc < Date.now() - 864e5) return loi("Ngày bắt đầu đã qua. Chị chọn lại ngày.");
      const ten = o.lop.find((c) => c.id === lop).name, muc = f.muc.value ? Number(f.muc.value) : null, phut = Number(f.phut.value) || 0;
      mo(`<h1>Giao ${lich.length} đề cho ${esc(ten)}?</h1>${de.length < so ? `<div class="nhac">Chỉ còn ${de.length} đề chưa giao.</div>` : ""}<div class="cuon" style="margin-bottom:12px"><table><tbody>${lich.map((x) => `<tr><td>${esc(tenGon(x.q.title))}</td><td>${gioNgay(x.luc)}</td></tr>`).join("")}</tbody></table></div>
        ${lich[0].luc <= Date.now() ? '<div class="nhac">Đề đầu tiên sẽ mở ngay khi giao.</div>' : ""}<button class="nut chinh day" data-act="giao">Giao theo lịch này</button><button class="nut day" data-act="dong">Sửa lại</button>`);
      ACT.giao = (n) => ban(n, async () => {
        let xong = 0;
        try {
          for (const x of lich) {
            await api("t_create_assignment", { p: { quiz_id: x.q.id, title: x.q.title, chuyen_de: "Ôn thi vào 10", class_ids: [lop], mode: "homework", open_at: x.luc.toISOString(), due_at: null, time_limit_min: phut, max_attempts: 0,
              on_tung_cau: false, vao_nhanh: false, muc_dat: muc, khi_chua_dat: "giai_thich", show_answers: "after_submit", shuffle_questions: false, shuffle_options: false } }, { ghi: true });
            xong++;
          }
          toast(`Đã xếp lịch ${xong} đề.`); ve();
        } catch (e) { ACT.taiLich = () => ve(); mo(`<h1>Mới giao được ${xong}/${lich.length} đề</h1>${hopLoi(e)}<p>Chị tải lại lịch để xem đề nào đã vào, rồi xếp tiếp các đề còn lại.</p><button class="nut chinh day" data-act="taiLich">Tải lại lịch</button>`); }
      });
    };
    ra();
  });
}

/* ----- tung em: bang diem ca lop theo tung de ----- */
function gTungEm() {
  taiRoi("em", layTong, (main, o) => {
    if (!o.lop.length) { main.innerHTML = '<div class="nhac">Chưa có lớp nào trên Msninh.vn.</div>'; return; }
    let lop = lopChon(o), lan = 0;
    const ra = async () => {
      const m = ++lan, ds = cuaLop(o, lop).filter(daMo), ten = o.lop.find((c) => c.id === lop).name;
      main.innerHTML = `<h1>Tiến độ từng em</h1>${oLop(o, lop)}<div id="kq">${ds.length ? quay : '<div class="the mo">Lớp này chưa mở đề nào.</div>'}</div>`;
      if (!ds.length) return;
      const o2 = main.querySelector("#kq"); let kq;
      try { kq = await layKq(ds, ten); } catch (e) { if (m === lan && o2.isConnected) o2.innerHTML = hopLoi(e); return; }
      if (m !== lan || !o2.isConnected) return;
      const em = new Map(); kq.forEach((x, i) => x.em.forEach((s) => { const e = em.get(s.id) || { ten: s.name, o: [] }; e.o[i] = [ttEm(s, x.muc), s]; em.set(s.id, e); }));
      const hang = [...em.values()].map((e) => ({ ten: e.ten, o: e.o, xong: e.o.filter((x) => x && x[0] === "xong").length })).sort((a, b) => a.xong - b.xong || a.ten.localeCompare(b.ten, "vi"));
      o2.innerHTML = `<p class="nho mo">Em nào xong ít nhất nằm trên cùng. Số trong ô là điểm cao nhất.</p><div class="cuon"><table><thead><tr><th>Học sinh</th><th>Xong</th>${kq.map((x) => `<th>${esc(tenGon(x.a.title))}</th>`).join("")}</tr></thead><tbody>
        ${hang.map((e) => `<tr><td>${esc(e.ten)}</td><td><b>${e.xong}/${kq.length}</b></td>${kq.map((_, i) => { const c = e.o[i]; return c ? `<td class="${TT[c[0]][2]}">${c[1].used ? diem(c[1].best) : TT[c[0]][0]}</td>` : "<td>–</td>"; }).join("")}</tr>`).join("")}</tbody></table></div>
        <p class="nho mo" style="margin-top:10px"><span class="dg">Xanh</span>: đã xong. <span class="sg">Đỏ</span>: chưa đạt. <span class="cg">Nâu</span>: chưa làm hoặc làm dở.</p>`;
    };
    ACT["doi:lop"] = (e) => { lop = Number(e.value); LS.set("on10_lop", lop); ra(); };
    ra();
  }, true);
}

if ("serviceWorker" in navigator && !window.ON10_GIA) navigator.serviceWorker.register("sw.js").catch(() => {});
ve();
})();
