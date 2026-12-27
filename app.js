/* Kiem tra online - Anh ngu Ms.Ninh
 * Trang web mot file: hoc sinh lam bai + giao vien quan ly.
 * Moi du lieu di qua cac ham rpc trong supabase/schema.sql.
 */
"use strict";

const CFG = window.APP_CONFIG || {};
const app = document.getElementById("app");
const LETTERS = "ABCDEFGH";
const NET_ERR = "Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.";

/* ================= tien ich ================= */
// Chong nhung trang vao web khac (clickjacking). Chi cho phep khung xem truoc cung nguon (Sua website).
(function () {
  if (window.top === window.self) return;
  let cungNguon = false;
  try { cungNguon = window.top.location.origin === location.origin; } catch (e) { cungNguon = false; }
  if (!cungNguon) { document.documentElement.style.display = "none"; try { window.top.location.href = location.href; } catch (e) { /* bi chan thi de trang trong */ } }
})();

const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bo qua */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* bo qua */ } },
};
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// Giu lai the <b> <i> <u> <br> trong cau hoi, con lai hien nguyen chu
function fmt(s) {
  return esc(s).replace(/&lt;(\/?)(b|i|u|br)\s*\/?&gt;/gi, "<$1$2>").replace(/\n/g, "<br>");
}
// De / doan van: noi dong bi ngat vun (Word/pandoc xuong dong giua cau) thanh doan lien, chi giu ngat doan that (dong trong);
// giu xuong dong truoc loi thoai «Tên:», gach dau dong, «a)»; cho trong DANG LAM «<b>(50)</b> ____» to nen vang.
function fmtDe(s, stt) {
  let t = String(s == null ? "" : s).replace(/\r/g, "");
  // De cu: hon nua chu nam trong <b> (ca doan bi dam) -> bo dam, chi giu <b>(N)</b>
  const chu = t.replace(/<[^>]+>/g, "").length;
  const dam = (t.match(/<b>[\s\S]*?<\/b>/gi) || []).reduce((n, m) => n + m.replace(/<[^>]+>/g, "").length, 0);
  if (chu > 80 && dam > chu * 0.5) {
    t = t.replace(/<b>\s*(\(\d{1,3}\))\s*<\/b>/gi, "\u0001$1\u0002").replace(/<\/?b\s*>/gi, "").replace(/\u0001(\(\d{1,3}\))\u0002/g, "<b>$1</b>");
  }
  // Chua danh dau cho dang lam nhung biet so cau goc -> danh dau «(stt)» dau tien trong doan
  if (stt && !/<b>\s*\(\d{1,3}\)\s*<\/b>/i.test(t)) t = t.replace(new RegExp("\\((" + Number(stt) + ")\\)"), "<b>($1)</b>");
  const doan = t.split(/\n[ \t]*\n/).map((p) => p.split("\n").reduce((acc, line) => {
    const l = line.trim();
    if (!l) return acc;
    if (!acc) return l;
    if (/^([A-ZÀ-Ỹ][\wÀ-ỹ .'’-]{0,24}:\s|[-•*+–]\s|\(?[a-hA-H][).]\s|\d{1,2}[.)]\s)/.test(l) || /<br\s*\/?>$/i.test(acc)) return acc + "\n" + l;
    return acc + " " + l;
  }, "")).filter(Boolean);
  // To vang ca cum cho trong dang lam: «...(47)..», «__(47)__», «(47) ____», «(47) …»
  return doan.map((p) => `<p>${fmt(p).replace(/(?:\.{2,}|…+|_{2,})?\s*<b>\s*\((\d{1,3})\)\s*<\/b>(?:\s*(?:_{2,}|…+|\.{2,}))?/g,
    (m, n) => `<mark class="cho-dang">${m.trim().replace(/<b>\s*\(\d{1,3}\)\s*<\/b>/, "<b>(" + n + ")</b>")}</mark>`)}</p>`).join("");
}
function plain(s) { return String(s || "").replace(/<[^>]+>/g, ""); }
// Thang lay tu dia chi trang: chi nhan dung dang YYYY-MM (chong chen ma qua link)
function thangHopLe(t) { return /^\d{4}-(0[1-9]|1[0-2])$/.test(t || "") ? t : thangNayVN(); }
function fmtScore(x) {
  if (x === null || x === undefined || x === "") return "–";
  return Number(x).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
}
function scoreCls(x) { const v = Number(x); return v >= 8 ? "" : v >= 5 ? "mid" : "low"; }
function pad(n) { return String(n).padStart(2, "0"); }
const WD = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
function fmtDT(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const y = d.getFullYear() !== new Date().getFullYear() ? "/" + d.getFullYear() : "";
  return `${pad(d.getHours())}:${pad(d.getMinutes())} ${WD[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}${y}`;
}
function remainText(iso) {
  const ms = new Date(iso) - Date.now();
  if (ms <= 0) return "đã hết hạn";
  const m = Math.floor(ms / 60000);
  if (m < 60) return `còn ${m} phút`;
  if (m < 48 * 60) return `còn ${Math.floor(m / 60)} giờ`;
  return `còn ${Math.floor(m / 1440)} ngày`;
}
function toLocalInput(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fromLocalInput(v) { return v ? new Date(v).toISOString() : null; }
function spinner() { return '<div class="spinner"></div>'; }
let toastTimer = null;
function toast(msg, ms) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), ms || 2600);
}
async function busy(btn, fn) {
  if (!btn || btn.disabled) return;
  const old = btn.innerHTML;
  btn.disabled = true; btn.innerHTML = "Đang xử lý…";
  try { return await fn(); } finally { if (btn.isConnected) { btn.disabled = false; btn.innerHTML = old; } }
}
function errBox(e) { return `<div class="alert alert-err">${esc(e && e.message ? e.message : e)}</div>`; }
function copyText(txt) {
  if (navigator.clipboard) return navigator.clipboard.writeText(txt).then(() => toast("Đã sao chép"), () => toast("Không sao chép được, hãy bôi đen rồi chép tay"));
  toast("Hãy bôi đen rồi chép tay");
}

/* ================= ket noi may chu ================= */
const S = { token: LS.get("kt_token"), user: LS.get("kt_user"), home: null, lastResult: null };
let sb = null;
// Thu vien ket noi Supabase (~100 KB): chi tai khi can (trang gioi thieu khong can) de trang chu nhe
// Tu luu ban co dinh (14/10/2026, doi chieu dung goi npm @supabase/supabase-js 2.117.0) -> khong phu thuoc CDN ngoai
const SB_URL = "vendor/supabase-2.117.0.js";
let sbLoading = null;
function taiThuVien() {
  if (window.supabase) return Promise.resolve();
  if (!sbLoading) {
    sbLoading = new Promise((ok, loi) => {
      const sc = document.createElement("script");
      sc.src = SB_URL; sc.async = true;
      sc.onload = () => ok();
      sc.onerror = () => { sbLoading = null; loi(new Error("Không tải được thư viện kết nối. Hãy kiểm tra mạng rồi tải lại trang.")); };
      document.head.appendChild(sc);
    });
  }
  return sbLoading;
}
function client() {
  if (!sb) {
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  }
  return sb;
}
async function api(fn, args, withToken) {
  args = args || {};
  if (withToken !== false) args = Object.assign({ p_token: S.token }, args);
  // Mang dien thoai chap chon: tu thu lai 1 lan (cac ham deu goi lai an toan)
  try { await taiThuVien(); } catch (e) { throw new Error(NET_ERR); }
  let res;
  for (let i = 0; i < 2; i++) {
    try { res = await client().rpc(fn, args); } catch (e) { res = { error: { message: String(e) } }; }
    const er = res.error;
    if (!er || (er.code && !/fetch|network/i.test(er.message || ""))) break;
    if (i === 0) await new Promise((r) => setTimeout(r, 1500));
  }
  const { data, error } = res;
  if (error) {
    const msg = error.message || "";
    if (msg.startsWith("DOI_MK:")) {
      if (S.user) { S.user.default_password = true; LS.set("kt_user", S.user); }
      setTimeout(() => go("#/doi-mk"), 0);
      throw new Error(msg.slice(7).trim());
    }
    if (msg.startsWith("AUTH:")) {
      clearSession();
      S.flash = msg.slice(5).trim();
      setTimeout(() => go("#/login"), 0);
      throw new Error(msg.slice(5).trim());
    }
    if (!error.code || /fetch|network/i.test(msg)) throw new Error(NET_ERR);
    throw new Error(msg);
  }
  if (data && data.error) throw new Error(data.error);
  return data;
}
function setSession(token, user) { TB.so = 0; TB.luc = 0; S.token = token; S.user = user; S.dash = null; S.home = null; S.lastResult = null; LS.set("kt_token", token); LS.set("kt_user", user); }
function clearSession() { TB.so = 0; TB.luc = 0; S.token = null; S.user = null; S.home = null; S.dash = null; S.lastResult = null; LS.del("kt_token"); LS.del("kt_user"); }

/* ================= dieu huong ================= */
let ACT = {};
let cleanup = null;
let leaveGuard = null;
let prevHash = location.hash;
let skipRoute = false;

function go(h) { if (location.hash === h) route(); else location.hash = h; }
window.addEventListener("hashchange", () => {
  if (skipRoute) { skipRoute = false; return; }
  if (leaveGuard && !leaveGuard()) { skipRoute = true; location.hash = prevHash; return; }
  route();
});
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  if (el.dataset.act === "closeSheet") { e.preventDefault(); return dongSheet(); }
  const fn = ACT[el.dataset.act] || ACT_CHUNG[el.dataset.act] || (el.dataset.act === "logout" ? doLogout : null);
  // "noop" chi de chan click trong khung bat len khoi dong khung; khong chan nut submit ben trong
  if (fn) { if (el.dataset.act !== "noop") e.preventDefault(); fn(el, e); }
});
document.addEventListener("submit", (e) => {
  const fn = ACT[e.target.dataset.submit];
  if (fn) { e.preventDefault(); fn(e.target); }
});
document.addEventListener("input", (e) => { const fn = ACT["in:" + (e.target.dataset.in || "")]; if (fn) fn(e.target); });
document.addEventListener("change", (e) => { const fn = ACT["ch:" + (e.target.dataset.ch || "")]; if (fn) fn(e.target); });

async function route() {
  if (cleanup) { try { cleanup(); } catch (e) { /* bo qua */ } cleanup = null; }
  leaveGuard = null;
  ACT = {};
  prevHash = location.hash;
  window.scrollTo(0, 0);
  demDongVe();
  const h = location.hash.slice(1) || "/";
  const [pathPart, qs] = h.split("?");
  const p = pathPart.split("/").filter(Boolean);
  const query = new URLSearchParams(qs || "");
  try {
    // Trang gioi thieu cong khai: chay ca khi chua tai duoc thu vien ket noi
    if (pubRoute(p[0])) return pubRoute(p[0])();
    if (!p[0] && (!S.token || !S.user)) return viewLanding();
    if ((p[0] === "kiemtra" || p[0] === "baivenha" || (["start", "noi"].includes(p[0]) && /^\d+$/.test(p[1] || ""))) && (!S.token || !S.user)) {   // link bai co gui: dang nhap roi mo lai
      try { sessionStorage.setItem("kt_sau_dn", location.hash); } catch (e) { /* bo */ }
      S.flash = "Em đăng nhập để làm bài cô giao nhé.";
      return go("#/login");
    }
    taiThuVien().catch(() => {}); // tai truoc trong luc ve trang
    if (p[0] === "setup") return viewSetup();
    if (p[0] === "vao-nhanh") return viewVaoNhanh();
    if (!S.token || !S.user) return p[0] === "login" ? viewLogin() : viewLanding();
    if (S.user.role === "teacher") {
      if (["start", "kiemtra", "baivenha", "noi"].includes(p[0])) return tLinkHS(p);   // GV mo link cua HS: bao ro, khong am tham ve trang GV
      if (p[0] !== "t") return go("#/t");
      switch (p[1]) {
        case undefined: return tHome();
        case "new": return tAssignForm(null, query.get("quiz"), Number(query.get("tg")) || null);
        case "a": return p[3] === "edit" ? tAssignForm(+p[2]) : tResults(+p[2]);
        case "at": return tAttempt(+p[2]);
        case "quizzes": return tQuizzes();
        case "q": return tEditor(p[2] === "new" ? null : +p[2]);
        case "qth": return moTH(() => tEditorTH(p[2] === "new" ? null : +p[2]));
        case "nh": return moNH(() => tNganHang(query));
        case "noi": return moNoi(() => tNoi(+p[2], +query.get("mo") || null));
        case "noi-duyet": return moNoi(() => tNoiDuyet());
        case "nhs": return moTH(() => tEditorTH(null, { id: p[2] === "new" ? null : +p[2], khoi: query.get("khoi"), unit: query.get("unit"), bo_sach: query.get("bo"), ten_unit: query.get("ten") }));
        case "de": return moDe(() => tDe(+p[2]));
        case "classes": return tClasses();
        case "c": return p[3] === "print" ? tPrint(+p[2]) : p[3] === "tq" ? tTongQuan(+p[2], query) : p[3] === "bd" ? tBangDiem(+p[2], query) : tClass(+p[2]);
        case "hoc-phi": return tHocPhi(query);
        case "dang-ky": return tDangKy(query);
        case "sua-web": return moSuaWeb();
        case "buoi-hoc": return moBuoiHoc(query);
        case "hoc-sinh": return moHocSinh(() => tHocSinh(query));
        case "hs": return moHocSinh(() => tHoSo(+p[2]));
        case "nhan-xet": return moHocSinh(() => tNhanXet(query));
        case "cham-soc": return moChamSoc(query);
        case "sao": return moRL(() => tSao(query));
        case "bai-viet": return moTep("baiviet", "bai_viet.js?v=1", "tBaiViet", () => tBaiViet(+p[2] || null));
        case "bai-viet-cham": return moTep("baiviet", "bai_viet.js?v=1", "tBaiViet", () => tChamViet(+p[2]));
        case "chuong-trinh": return moTep("khoahoc", "khoa_hoc.js?v=1", "tKhoaHoc", () => tKhoaHoc(+p[2] || null));
        case "thu-chi": return moTep("thuchi", "thu_chi.js?v=1", "tThuChi", () => tThuChi());
        case "tro-choi": return moTep("trochoi", "tro_choi.js?v=1", "tTroChoi", () => tTroChoi());
        case "account": return tAccount();
        default: return go("#/t");
      }
    }
    // Phien «vao nhanh»: chi trang bai duoc lam, lam bai, ket qua vua nop
    if (S.user.vao_nhanh && !["start", "quiz", "result", "kiemtra", "baivenha", "noi"].includes(p[0])) return nhanhHome();
    if (S.user.default_password && !S.user.vao_nhanh) return viewDoiMk();
    switch (p[0]) {
      case undefined: return sHome();
      case "start": return sStart(+p[1]);
      case "kiemtra": return sKiemTra(decodeURIComponent(p[1] || ""));
      case "baivenha": return sKiemTra(decodeURIComponent(p[p.length - 1] || ""), true);   // /baivenha/khoi2/3010A (ma web, muc 24)
      case "quiz": return sQuiz(+p[1]);
      case "result": return sResult();
      case "review": return sReview(+p[1]);
      case "noi": return moNoi(() => sNoi(+p[1]));
      case "results": return sResults();
      case "luyen": return moRL(() => (p[1] === "cau-sai" ? sOnSai() : p[1] === "tu-vung" ? sTuVung() : sLuyen()));
      case "bai-viet": return moTep("home", "bai_viet.js?v=1", "sBaiViet", () => sBaiViet(+p[1]));
      case "khoa-hoc": return moTep("khoahoc", "khoa_hoc.js?v=1", "sKhoaHoc", () => sKhoaHoc());
      case "tro-choi": return moTep("luyen", "tro_choi.js?v=1", "sTroChoi", () => sTroChoi(p[1]));
      case "tien-bo": return sTienBo();
      case "diem-danh": return sDiemDanh();
      case "hoc-phi": return sHocPhi();
      case "nhan-xet": return sNhanXet();
      case "account": return sAccount();
      default: return go("#/");
    }
  } catch (e) {
    app.innerHTML = `<div class="center-screen"><div class="login-box">${errBox(e)}<button class="btn btn-block" data-act="reload">Tải lại</button></div></div>`;
    ACT.reload = () => location.reload();
  }
}

// Bao loi trong cac trang dang tai
function pageError(e, back) {
  return `${errBox(e)}<div class="row"><button class="btn" data-act="retry">Thử lại</button>${back ? `<a class="btn btn-ghost" href="${back}">Quay lại</a>` : ""}</div>`;
}

/* ================= khung giao dien ================= */
const APP_TITLE = "Phần mềm kiểm tra & bài tập online";
const APP_VER = "v1.0";
// Dau trang giong phan mem kiem tra tu vung: logo + ANH NGU MS.NINH + ten phan mem
function topbar(right) {
  return `<div class="topbar"><img class="brand sm" src="logo-nen-trang.png" alt="ANH NGỮ MS.NINH">
    <div class="grow"><div class="brandname left">ANH NGỮ MS.NINH</div>
    <h1 class="apptitle left">${APP_TITLE} <span class="ver">${APP_VER}</span></h1></div>${right || ""}</div>`;
}
function brandBig(sub) {
  return `<img class="brand" src="logo-nen-trang.png" alt="ANH NGỮ MS.NINH">
    <div class="center brandname">ANH NGỮ MS.NINH</div>
    <h1 class="center apptitle one">${APP_TITLE} <span class="ver">${APP_VER}</span></h1>
    ${sub ? `<p class="muted center" style="margin:0 0 6px">${sub}</p>` : ""}`;
}
function backBtn(href) { return `<a href="${href}" class="btn btn-sm" style="margin-bottom:12px">← Quay lại</a>`; }

function sShell(tab, inner, opts) {
  opts = opts || {};
  const u = S.user || {};
  const nav = [["home", "#/", "📝 Bài tập"], ["khoahoc", "#/khoa-hoc", "📚 Buổi học"], ["luyen", "#/luyen", "🎯 Luyện tập"], ["results", "#/results", "🏆 Kết quả"], ["tienbo", "#/tien-bo", "📈 Tiến bộ"], ["diemdanh", "#/diem-danh", "📅 Điểm danh"], ["hocphi", "#/hoc-phi", "💰 Học phí"], ["nhanxet", "#/nhan-xet", "📝 Nhận xét"], ["account", "#/account", "👤 Tài khoản"]];
  if (u.vao_nhanh) {
    return `<div class="page">${topbar('<button class="btn btn-sm" data-act="logout">Thoát</button>')}
    <div class="whoami">⚡ <b>${esc(u.name || "")}</b>${u.class_name ? " · " + esc(u.class_name) : ""} <span class="badge gold">Vào nhanh</span></div>
    ${opts.left || ""}<main>${inner}</main></div>`;
  }
  return `<div class="page">${topbar(opts.right)}
    <div class="whoami">👋 <b>${esc(u.name || "")}</b>${u.class_name ? " · " + (/^(lớp|khối)/i.test(u.class_name) ? "" : "lớp ") + esc(u.class_name) : ""} · mã <span class="code">${esc(u.code || "")}</span></div>
    <div class="tabs grid3">${nav.map((n) => `<a href="${n[1]}" class="${n[0] === tab ? "on" : ""}">${n[2]}</a>`).join("")}</div>
    ${opts.left || ""}<main>${inner}</main></div>`;
}
function tShell(tab, inner) {
  const nav = [["home", "#/t", "▶️ Bài đã giao"], ["quizzes", "#/t/quizzes", "📚 Kho đề"], ["baiviet", "#/t/bai-viet", "✍️ Bài viết tay"], ["khoahoc", "#/t/chuong-trinh", "🗂 Chương trình"], ["classes", "#/t/classes", "🏫 Lớp & học sinh"], ["hocsinh", "#/t/hoc-sinh", "👩‍🎓 Học sinh"], ["chamsoc", "#/t/cham-soc", "💌 Chăm sóc"], ["nhanxettuan", "#/t/nhan-xet", "📝 Nhận xét tuần"], ["buoihoc", "#/t/buoi-hoc", "📅 Buổi học"], ["sao", "#/t/sao", "⭐ Sao & quà"], ["trochoi", "#/t/tro-choi", "🎮 Trò chơi"], ["hocphi", "#/t/hoc-phi", "💰 Học phí"], ["thuchi", "#/t/thu-chi", "💵 Thu chi"], ["dangky", "#/t/dang-ky", "📩 Phiếu đăng ký"], ["suaweb", "#/t/sua-web", "✏️ Sửa website"], ["account", "#/t/account", "⚙️ Tài khoản"]];
  tbBatDau();
  return `<div class="page wide">${topbar(chuongHtml() + '<button class="btn btn-sm hide-sm" data-act="logout">Đăng xuất</button>')}
    <div class="tabs grid3">${nav.map((n) => `<a href="${n[1]}" class="${n[0] === tab ? "on" : ""}">${n[2]}</a>`).join("")}</div>
    <main>${inner}</main></div>`;
}
// Tai 1 tep .js phu (1 lan): dung chung cho qr.js, phieu_anh.js, ren_luyen.js, tu_vung.js
const TEP_DA = {};
function taiTep(src) {
  return TEP_DA[src] || (TEP_DA[src] = new Promise((ok, loi) => {
    const s = document.createElement("script"); s.src = src; s.onload = () => ok();
    s.onerror = () => { delete TEP_DA[src]; loi(new Error("Không tải được một phần của trang. Kiểm tra mạng rồi thử lại.")); };
    document.head.appendChild(s);
  }));
}
// Cac trang muc 36 (bai viet tay, chuong trinh, thu chi, tro choi): chi tai tep khi mo
function moTep(tab, tep, ham, chay) {
  if (window[ham]) return chay();
  const hash = location.hash;
  app.innerHTML = S.user && S.user.role === "teacher" ? tShell(tab, spinner()) : sShell(tab, spinner());
  ACT.retry = () => route();
  taiTep(tep).then(() => { if (location.hash === hash) chay(); }, (e) => { const m = app.querySelector("main"); if (m) m.innerHTML = pageError(e); });
}
// «Luyen tap» cua HS + «Sao & qua» cua GV (muc 35)
function moRL(chay) {
  if (window.sLuyen) return chay();
  const hash = location.hash;
  app.innerHTML = S.user && S.user.role === "teacher" ? tShell("sao", spinner()) : sShell("luyen", spinner());
  taiTep("ren_luyen.js?v=2").then(() => { if (location.hash === hash) chay(); }, (e) => { const m = app.querySelector("main"); if (m) m.innerHTML = errBox(e); });
}
// Trang "Cham soc" (can quan tam, tin mau, gui phu huynh, bao cao thang) nam o cham_soc.js, chi tai khi giao vien mo
function moChamSoc(query) {
  if (window.tChamSoc) return tChamSoc(query);
  app.innerHTML = tShell("chamsoc", spinner());
  const s = document.createElement("script");
  s.src = "cham_soc.js?v=6";
  s.onload = () => tChamSoc(query);
  s.onerror = () => { app.querySelector("main").innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}
// Trang chi tiet de (lan cham, anh PNG, nhat ky sua, tai Word) nam o de_cham.js, chi tai khi giao vien mo
function moDe(chay) {
  if (window.tDe) return chay();
  if (location.hash.startsWith("#/t/de/")) app.innerHTML = tShell("quizzes", spinner());
  const s = document.createElement("script");
  s.src = "de_cham.js?v=2";
  s.onload = () => chay();
  s.onerror = () => { const m = app.querySelector("main"); if (m) m.innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); else toast("Không tải được. Kiểm tra mạng."); };
  document.head.appendChild(s);
}
// Trang "Hoc sinh", "Ho so", "Nhan xet tuan" (GV) nam o hoc_sinh.js, chi tai khi giao vien mo
function moHocSinh(chay) {
  if (window.tHocSinh) return chay();
  app.innerHTML = tShell("hocsinh", spinner());
  const s = document.createElement("script");
  s.src = "hoc_sinh.js?v=7";
  s.onload = () => chay();
  s.onerror = () => { app.querySelector("main").innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}
// Trang "Buoi hoc" (doi soat diem danh) nam o buoi_hoc.js, chi tai khi giao vien mo
function moBuoiHoc(query) {
  if (window.tBuoiHoc) return tBuoiHoc(query);
  app.innerHTML = tShell("buoihoc", spinner());
  const s = document.createElement("script");
  s.src = "buoi_hoc.js?v=2";
  s.onload = () => tBuoiHoc(query);
  s.onerror = () => { app.querySelector("main").innerHTML = errBox("Không tải được trang Buổi học. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}
// Cong cu "Sua website" nam o sua_web.js, chi tai khi giao vien mo
function moSuaWeb() {
  if (window.tSuaWeb) return tSuaWeb();
  app.innerHTML = tShell("suaweb", spinner());
  const s = document.createElement("script");
  s.src = "sua_web.js?v=4";
  s.onload = () => tSuaWeb();
  s.onerror = () => { app.querySelector("main").innerHTML = errBox("Không tải được công cụ. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}
async function doLogout() {
  try { await api("logout"); } catch (e) { /* van dang xuat tren may */ }
  clearSession(); go("#/login");
}

/* ================= trang chu msninh.vn ================= */
// Website gioi thieu (Trang chu, Gioi thieu, Chuong trinh hoc...) nam o cong_khai.js
function viewLanding() { pubHome(); }
// Trang can mo sau khi dang nhap (vd link bai /kiemtra/<ma> mo khi chua dang nhap)
function sauDangNhap() {
  let h = null;
  try { h = sessionStorage.getItem("kt_sau_dn"); sessionStorage.removeItem("kt_sau_dn"); } catch (e) { /* bo */ }
  return h && (/^#\/kiemtra\/[A-Za-z0-9._-]+$/.test(h) || /^#\/(start|noi)\/\d+$/.test(h) || /^#\/baivenha\/(khoi\d{1,2}\/)?[A-Za-z0-9-]+$/.test(h)) ? h : "#/";
}

/* ================= dang nhap ================= */
function viewLogin() {
  if (S.dnTen === undefined) { try { S.dnTen = localStorage.getItem("kt_dn_ten") === "1"; } catch (e) { S.dnTen = false; } }
  const notSet = !CFG.SUPABASE_URL || CFG.SUPABASE_URL.includes("XXXX");
  app.innerHTML = `<div class="center-screen"><div class="login-box">
    <form class="card" data-submit="login">
      ${brandBig("Đăng nhập để làm bài")}
      ${notSet ? '<div class="alert alert-warn">Trang web chưa được kết nối máy chủ (chưa điền <b>config.js</b>).</div>' : ""}
      <div id="err">${S.flash ? `<div class="alert alert-warn">${esc(S.flash)}</div>` : ""}</div>
      <div class="seg" role="tablist" style="margin-bottom:12px"><button type="button" class="seg-b ${S.dnTen ? "" : "on"}" data-act="dnKieu" data-k="ma">🔢 Bằng mã số</button><button type="button" class="seg-b ${S.dnTen ? "on" : ""}" data-act="dnKieu" data-k="ten">🙋 Bằng họ tên</button></div>
      ${S.dnTen ? (S.dnChon ? `<div class="card" style="background:#f3f6ff;text-align:center;margin-bottom:10px"><div class="small muted">Em là</div>
          <div style="font-size:20px;font-weight:800">${esc(S.dnChon.ten)}</div><div class="small muted">${esc(S.dnChon.lop || "")}</div>
          <button type="button" class="btn btn-sm btn-ghost" data-act="dnDoi">Không phải em? Chọn lại</button></div>`
        : `<div class="field"><label class="f" for="lop">Lớp của em</label>
        <select class="input" id="lop" name="lop"><option value="">Đang tải danh sách lớp…</option></select></div>
      <div class="field"><label class="f" for="ten">Gõ tên của em (ít nhất 2 chữ)</label>
        <div class="pwrow"><input class="input" id="ten" name="ten" placeholder="Ví dụ: Lan" autocomplete="off" maxlength="40">
        <button type="button" class="btn btn-primary" data-act="dnTim" id="dnTimBtn">🔍 Tìm</button></div></div>
      <div id="dnKq"></div>`)
      : `<div class="field"><label class="f" for="code">Mã học sinh</label>
        <input class="input" id="code" name="code" placeholder="Ví dụ: 057" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" required></div>`}
      ${S.dnTen && !S.dnChon ? "" : `<div class="field"><label class="f" for="pw">Mật khẩu</label>
        <div class="pwrow"><input class="input" id="pw" name="pw" type="password" placeholder="Mật khẩu của em" autocomplete="current-password" required>
        <button type="button" class="btn" data-act="eye" title="Hiện / ẩn mật khẩu">👁</button></div>
        <div class="small muted" style="margin-top:6px">Lần đầu: dùng mật khẩu trên phiếu cô phát, sau đó đặt mật khẩu mới.</div></div>
      <button class="btn btn-primary btn-block btn-lg" id="loginBtn">Đăng nhập</button>`}
      <p class="muted small center" style="margin:12px 0 0">Quên mật khẩu? Hãy nhờ cô đặt lại. · <a href="#/trang-chu">Trang chủ</a></p>
      <a class="btn btn-gold btn-block btn-lg" href="#/vao-nhanh" style="margin-top:14px">⚡ Vào làm bài nhanh</a>
      <p class="muted small center" style="margin:6px 0 0">Không cần mật khẩu — chỉ dùng được với bài cô cho phép.</p>
    </form>
  </div></div>`;
  S.flash = null;
  ACT.eye = () => { const pw = document.getElementById("pw"); pw.type = pw.type === "password" ? "text" : "password"; };
  ACT.dnKieu = (b) => { S.dnTen = b.dataset.k === "ten"; S.dnChon = null; try { localStorage.setItem("kt_dn_ten", S.dnTen ? "1" : ""); } catch (e) { /* bo */ } viewLogin(); };
  ACT.dnDoi = () => { S.dnChon = null; viewLogin(); };
  ACT.dnTim = (b) => busy(b, async () => {
    const sel = document.getElementById("lop"), ten = document.getElementById("ten"), kq = document.getElementById("dnKq");
    document.getElementById("err").innerHTML = "";
    if (!sel.value) { document.getElementById("err").innerHTML = errBox("Em chọn lớp trước nhé."); return; }
    try {
      try { localStorage.setItem("kt_dn_lop", sel.value); } catch (e) { /* bo */ }
      const r = await api("public_dn_tim_ten", { p_lop_id: Number(sel.value), p_chu: ten.value }, false);
      kq.innerHTML = r.ds.length ? `<p class="small muted" style="margin:0 0 6px">Bấm vào tên của em:</p>${r.ds.map((x, i) => `<button type="button" class="btn btn-block" style="margin-bottom:6px" data-act="dnChonTen" data-i="${i}">🙋 ${esc(x.ten)}</button>`).join("")}`
        : '<div class="alert alert-warn">Không thấy tên nào. Em kiểm tra lại lớp và gõ đúng vài chữ trong tên.</div>';
      ACT.dnChonTen = (bb) => { S.dnChon = Object.assign({ lop: sel.selectedOptions[0].textContent }, r.ds[Number(bb.dataset.i)]); viewLogin(); setTimeout(() => { const pw = document.getElementById("pw"); if (pw) pw.focus(); }, 50); };
    } catch (e) { document.getElementById("err").innerHTML = errBox(e); }
  });
  if (S.dnTen && !S.dnChon) {
    api("public_ds_lop", {}, false).then((ds) => {
      const sel = document.getElementById("lop"); if (!sel) return;
      let nho = ""; try { nho = localStorage.getItem("kt_dn_lop") || ""; } catch (e) { /* bo */ }
      sel.innerHTML = '<option value="">— Chọn lớp —</option>' + ds.map((c) => `<option value="${c.id}" ${String(c.id) === nho ? "selected" : ""}>${esc(c.name)}</option>`).join("");
    }, (e) => { document.getElementById("err").innerHTML = errBox(e); });
  }
  ACT.login = (f) => busy(document.getElementById("loginBtn"), async () => {
    try {
      let r;
      if (S.dnTen) {
        if (!S.dnChon) { document.getElementById("err").innerHTML = errBox("Em tìm và bấm chọn tên của em trước nhé."); return; }
        r = await api("login", { p_code: S.dnChon.ma, p_password: f.pw.value }, false);
      } else r = await api("login", { p_code: f.code.value, p_password: f.pw.value }, false);
      S.dnChon = null;
      setSession(r.token, r.user);
      go(r.user.role === "teacher" ? "#/t" : r.user.default_password ? "#/doi-mk" : sauDangNhap());
    } catch (e) { document.getElementById("err").innerHTML = errBox(e); }
  });
}

function viewSetup() {
  app.innerHTML = `<div class="center-screen"><div class="login-box">
    <form class="card" data-submit="setup">${brandBig("Thiết lập lần đầu")}
      <p class="muted small">Tạo tài khoản giáo viên. Chỉ làm được <b>một lần</b>; sau đó trang này bị khoá.</p><div id="err"></div>
      <div class="field"><label class="f">Tên đăng nhập (không dấu, không trùng mã học sinh)</label><input class="input" name="code" value="msninh" required></div>
      <div class="field"><label class="f">Tên hiển thị</label><input class="input" name="name" value="Ms. Ninh"></div>
      <div class="field"><label class="f">Mật khẩu (từ 6 ký tự)</label><input class="input" name="pw" type="password" required></div>
      <div class="field"><label class="f">Nhập lại mật khẩu</label><input class="input" name="pw2" type="password" required></div>
      <button class="btn btn-primary btn-block btn-lg">Tạo tài khoản</button>
    </form></div></div>`;
  ACT.setup = (f) => busy(f.querySelector("button"), async () => {
    const err = document.getElementById("err");
    if (f.pw.value !== f.pw2.value) { err.innerHTML = errBox("Hai lần nhập mật khẩu không khớp."); return; }
    try {
      await api("setup_teacher", { p_code: f.code.value, p_name: f.name.value, p_password: f.pw.value }, false);
      toast("Đã tạo tài khoản giáo viên. Hãy đăng nhập.");
      go("#/login");
    } catch (e) { err.innerHTML = errBox(e); }
  });
}

// Mat khau qua de doan (giong kiem tra o may chu _mk_yeu)
function mkYeu(p, code) {
  const l = String(p).toLowerCase(), c = String(code || "").toLowerCase();
  return /^(.)\1+$/.test(l) || "01234567890123456789".includes(l) || "98765432109876543210".includes(l)
    || ["123123", "112233", "121212", "123321", "111222", "abcdef", "abc123", "qwerty", "asdfgh", "password", "matkhau", "iloveyou", "msninh", "ninh123"].includes(l)
    || [c, c + c].includes(l) || (/^[0-9]+$/.test(l) && l.replace(/^0+/, "") === c.replace(/^0+/, ""));
}
function viewDoiMk() {
  const u = S.user || {};
  app.innerHTML = `<div class="center-screen"><div class="login-box">
    <form class="card" data-submit="doimk">${brandBig("Đặt mật khẩu mới")}
      <p>Chào <b>${esc(u.name || "")}</b> (mã <b>${esc(u.code || "")}</b>)!</p>
      <p class="small muted">Em đang dùng mật khẩu trên phiếu cô phát. Hãy đặt mật khẩu riêng để giữ bài làm, điểm và học phí của em an toàn.
        Đặt xong mới vào được trang của em.</p>
      <div id="err"></div>
      <div class="field"><label class="f" for="nw">Mật khẩu mới (từ 6 ký tự)</label>
        <div class="pwrow"><input class="input" id="nw" name="nw" type="password" autocomplete="new-password" required minlength="6" maxlength="50">
        <button type="button" class="btn" data-act="eye" title="Hiện / ẩn mật khẩu">👁</button></div></div>
      <div class="field"><label class="f" for="nw2">Nhập lại mật khẩu mới</label>
        <input class="input" id="nw2" name="nw2" type="password" autocomplete="new-password" required></div>
      <p class="small muted" style="margin-top:0">Không dùng 000000, 123456, 111111 hay mã học sinh. Em nhớ ghi lại mật khẩu ở chỗ an toàn nhé.</p>
      <button class="btn btn-primary btn-block btn-lg">Lưu mật khẩu mới</button>
      <p class="center small" style="margin:12px 0 0"><a href="#" data-act="logout">Đăng xuất</a></p>
    </form></div></div>`;
  ACT.eye = () => { ["nw", "nw2"].forEach((k) => { const el = document.getElementById(k); el.type = el.type === "password" ? "text" : "password"; }); };
  ACT.logout = (el, e) => { if (e) e.preventDefault(); doLogout(); };
  ACT.doimk = (f) => busy(f.querySelector("button.btn-primary"), async () => {
    const box = document.getElementById("err"), nw = f.nw.value;
    const loi = nw.length < 6 ? "Mật khẩu mới phải có ít nhất 6 ký tự." : nw !== f.nw2.value ? "Hai lần nhập mật khẩu mới không khớp."
      : mkYeu(nw, u.code) ? "Mật khẩu này quá dễ đoán. Hãy chọn mật khẩu khác." : "";
    if (loi) { box.innerHTML = errBox(loi); return; }
    try {
      await api("change_password", { p_old: "", p_new: nw });
      S.user.default_password = false; LS.set("kt_user", S.user);
      toast("Đã lưu mật khẩu mới. Lần sau em đăng nhập bằng mật khẩu này nhé.", 4000);
      go(sauDangNhap());
    } catch (e) { box.innerHTML = errBox(e); }
  });
}

function passwordForm() {
  return `<form class="card" data-submit="chpw"><h2>Đổi mật khẩu</h2><div id="pwmsg"></div>
    <div class="field"><label class="f">Mật khẩu hiện tại</label><input class="input" name="old" type="password" autocomplete="current-password" required></div>
    <div class="field"><label class="f">Mật khẩu mới (từ 6 ký tự)</label><input class="input" name="nw" type="password" autocomplete="new-password" required></div>
    <div class="field"><label class="f">Nhập lại mật khẩu mới</label><input class="input" name="nw2" type="password" autocomplete="new-password" required></div>
    <button class="btn btn-primary btn-block">Đổi mật khẩu</button></form>`;
}
function bindPasswordForm() {
  ACT.chpw = (f) => busy(f.querySelector("button"), async () => {
    const box = document.getElementById("pwmsg");
    if (f.nw.value !== f.nw2.value) { box.innerHTML = errBox("Hai lần nhập mật khẩu mới không khớp."); return; }
    try {
      await api("change_password", { p_old: f.old.value, p_new: f.nw.value });
      S.user.default_password = false; LS.set("kt_user", S.user);
      f.reset();
      box.innerHTML = '<div class="alert alert-ok">Đã đổi mật khẩu. Lần sau hãy đăng nhập bằng mật khẩu mới.</div>';
    } catch (e) { box.innerHTML = errBox(e); }
  });
  ACT.logout = doLogout;
}

/* ================================================================
 *                           HOC SINH
 * ================================================================ */
function asgStatus(a) {
  if (a.doing_id) return { key: "doing", html: '<span class="badge gold">Đang làm dở</span>' };
  if (a.used > 0 && a.muc_dat && !a.dat && !a.closed) return { key: "todo", html: `<span class="badge gold">Chưa đạt ${a.muc_dat}% — làm lại</span>` };
  if (a.used > 0) return { key: "done", html: `${a.muc_dat && a.dat ? '<span class="badge hw">Đạt</span> ' : ""}<span class="score ${scoreCls(a.best)}">${fmtScore(a.best)}</span>` };
  if (a.closed) return { key: "missed", html: '<span class="badge">Không làm</span>' };
  return { key: "todo", html: '<span class="badge gold">Chưa làm</span>' };
}
function asgMeta(a) {
  const bits = [`${a.n_questions} câu`];
  if (a.time_limit_min) bits.push(`${a.time_limit_min} phút`);
  if (a.max_attempts && !a.muc_dat) bits.push(`làm ${a.used || 0}/${a.max_attempts} lần`);
  if (a.muc_dat) bits.push(`cần đạt ${a.muc_dat}%`);
  if (a.due_at) bits.push(`Hạn ${fmtDT(a.due_at)}${a.closed ? "" : " (" + remainText(a.due_at) + ")"}`);
  return bits.join(" · ");
}
function asgCard(a) {
  const st = asgStatus(a);
  return `<div class="card tap" data-act="open" data-id="${a.id}">
    <div class="row between"><span class="badge ${a.mode === "exam" ? "exam" : "hw"}">${a.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span>${st.html}</div>
    <h3 style="margin:8px 0 2px">${esc(a.title)}</h3>
    <div class="small muted">${asgMeta(a)}</div></div>`;
}

// ---------- Vao lam bai nhanh (khong mat khau): chon lop + go ten -> chon ten; hoac go ma -> «Dung la em»
function viewVaoNhanh() {
  let kieu = "ten", chon = null;
  const ve = () => {
    app.innerHTML = `<div class="center-screen"><div class="login-box"><div class="card">
      ${brandBig("⚡ Vào làm bài nhanh")}
      <p class="small muted center" style="margin-top:0">Không cần mật khẩu. Em chỉ làm được bài cô cho phép vào nhanh.</p>
      <div class="seg" style="margin-bottom:12px"><button type="button" class="seg-b ${kieu === "ten" ? "on" : ""}" data-act="vnKieu" data-k="ten">🙋 Bằng tên</button><button type="button" class="seg-b ${kieu === "ma" ? "on" : ""}" data-act="vnKieu" data-k="ma">🔢 Bằng mã số</button></div>
      <div id="err"></div>
      ${kieu === "ten" ? `<form data-submit="vnTim">
        <div class="field"><label class="f" for="lop">Lớp của em</label><select class="input" id="lop" name="lop" required><option value="">Đang tải…</option></select></div>
        <div class="field"><label class="f" for="ten">Gõ tên của em (ít nhất 2 chữ)</label><input class="input" id="ten" name="ten" maxlength="40" autocomplete="off" placeholder="Ví dụ: Lan" required></div>
        <button class="btn btn-primary btn-block btn-lg" id="vnBtn">🔍 Tìm tên em</button></form>`
      : `<form data-submit="vnMa">
        <div class="field"><label class="f" for="ma">Mã học sinh</label><input class="input" id="ma" name="ma" inputmode="numeric" maxlength="20" autocomplete="off" placeholder="Ví dụ: 057" required></div>
        <button class="btn btn-primary btn-block btn-lg" id="vnBtn">Tiếp →</button></form>`}
      <div id="vnKq" style="margin-top:12px"></div>
      <p class="muted small center" style="margin:12px 0 0"><a href="#/login">← Đăng nhập bằng mật khẩu</a></p>
    </div></div></div>`;
    if (kieu === "ten") {
      api("public_nhanh_ds_lop", {}, false).then((ds) => {
        const sel = document.getElementById("lop"); if (!sel) return;
        if (!ds.length) { document.getElementById("vnKq").innerHTML = '<div class="alert alert-warn">Hiện chưa có bài nào cho vào nhanh. Em đăng nhập bằng mã và mật khẩu nhé.</div>'; sel.innerHTML = '<option value="">(chưa có lớp)</option>'; return; }
        let nho = ""; try { nho = localStorage.getItem("kt_dn_lop") || ""; } catch (e) { /* bo */ }
        sel.innerHTML = '<option value="">— Chọn lớp —</option>' + ds.map((c) => `<option value="${c.id}" ${String(c.id) === nho ? "selected" : ""}>${esc(c.name)}</option>`).join("");
      }, (e) => { document.getElementById("err").innerHTML = errBox(e); });
    }
  };
  const xacNhan = (x) => {
    chon = x;
    document.getElementById("vnKq").innerHTML = `<div class="card" style="background:#fff8e1;text-align:center">
      <div>Em là</div><div style="font-size:22px;font-weight:800;margin:4px 0">${esc(x.ten)}</div>${x.lop ? `<div class="small muted">${esc(x.lop)}</div>` : ""}
      <button class="btn btn-gold btn-block btn-lg" style="margin-top:10px" data-act="vnVao">✅ Đúng là em — vào làm bài</button>
      <button class="btn btn-ghost btn-block" data-act="vnKhong">Không phải em</button></div>`;
  };
  ACT.vnKieu = (b) => { kieu = b.dataset.k; ve(); };
  ACT.vnTim = (f) => busy(document.getElementById("vnBtn"), async () => {
    const kq = document.getElementById("vnKq"); document.getElementById("err").innerHTML = "";
    try {
      try { localStorage.setItem("kt_dn_lop", f.lop.value); } catch (e) { /* bo */ }
      const r = await api("public_nhanh_tim_ten", { p_lop_id: Number(f.lop.value), p_chu: f.ten.value }, false);
      kq.innerHTML = r.ds.length ? `<p class="small muted" style="margin:0 0 6px">Bấm vào tên của em:</p>${r.ds.map((x, i) => `<button class="btn btn-block" style="margin-bottom:6px" data-act="vnChon" data-i="${i}">🙋 ${esc(x.ten)}</button>`).join("")}`
        : '<div class="alert alert-warn">Không thấy tên nào. Em kiểm tra lại lớp và tên (gõ đúng vài chữ trong tên).</div>';
      ACT.vnChon = (b) => xacNhan(Object.assign({ lop: f.lop.selectedOptions[0].textContent }, r.ds[Number(b.dataset.i)]));
    } catch (e) { document.getElementById("err").innerHTML = errBox(e); }
  });
  ACT.vnMa = (f) => busy(document.getElementById("vnBtn"), async () => {
    document.getElementById("err").innerHTML = "";
    try { xacNhan(await api("public_nhanh_tim_ma", { p_ma: f.ma.value }, false)); } catch (e) { document.getElementById("err").innerHTML = errBox(e); document.getElementById("vnKq").innerHTML = ""; }
  });
  ACT.vnKhong = () => { chon = null; document.getElementById("vnKq").innerHTML = ""; };
  ACT.vnVao = (b) => busy(b, async () => {
    try {
      const r = await api("vao_nhanh", { p_ma: chon.ma }, false);
      setSession(r.token, r.user);
      go(sauDangNhap());
    } catch (e) { document.getElementById("err").innerHTML = errBox(e); }
  });
  ve();
}
// Trang chu cua phien vao nhanh: chi cac bai cho vao nhanh
async function nhanhHome() {
  app.innerHTML = sShell("home", spinner());
  ACT.retry = () => route();
  ACT.open = (el) => go("#/start/" + el.dataset.id);
  let d;
  try { d = await api("nhanh_ds_bai"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  S.home = d.assignments;
  app.querySelector("main").innerHTML = `<div class="alert alert-ok">⚡ Em đang <b>vào nhanh</b>: chỉ làm được bài cô cho phép. Muốn xem điểm, học phí… em đăng nhập bằng mã và mật khẩu.</div>
    ${d.assignments.length ? `<div class="section-title">Bài em làm được (${d.assignments.length})</div>${d.assignments.map(asgCard).join("")}`
      : '<div class="empty">Hiện không còn bài nào cho vào nhanh.</div>'}`;
}
async function sHome() {
  const refresh = '<button class="btn btn-sm" data-act="refresh" title="Tải lại" aria-label="Tải lại" style="font-size:18px">↻</button>';
  app.innerHTML = sShell("home", spinner(), { right: refresh });
  ACT.refresh = () => route();
  ACT.retry = () => route();
  ACT.open = (el) => go("#/start/" + el.dataset.id);
  let d;
  try { d = await api("student_home"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  S.home = d.assignments; S.user = d.user; LS.set("kt_user", d.user);
  const groups = { doing: [], todo: [], done: [], missed: [] };
  d.assignments.forEach((a) => groups[asgStatus(a).key].push(a));
  groups.todo.sort((a, b) => (a.due_at ? Date.parse(a.due_at) : 9e15) - (b.due_at ? Date.parse(b.due_at) : 9e15));
  let html = "";
  if (d.user.default_password) {
    html += `<div class="alert alert-warn">Em đang dùng mật khẩu cô phát. <a href="#/account">Đổi mật khẩu riêng</a> để giữ tài khoản an toàn nhé.</div>`;
  }
  if (!d.user.class_id) html += '<div class="alert alert-warn">Tài khoản của em chưa được xếp lớp. Hãy báo cô.</div>';
  const sec = (t, list) => (list.length ? `<div class="section-title">${t} (${list.length})</div>` + list.map(asgCard).join("") : "");
  html += sec("Đang làm dở", groups.doing) + sec("Cần làm", groups.todo) + sec("Đã làm", groups.done) + sec("Đã hết hạn", groups.missed);
  if (!d.assignments.length) html += '<div class="empty">🎉 Hiện chưa có bài nào được giao.</div>';
  html = html + '<a class="card tap" href="#/luyen" style="display:flex;align-items:center;gap:14px;text-decoration:none;color:inherit;background:linear-gradient(135deg,#fff8dd,#fff)"><span style="font-size:34px">🎯</span><span class="grow"><b>Luyện tập mỗi ngày</b><br><span class="small muted">Ôn câu sai, học từ vựng, gom sao đổi quà</span></span><b style="color:var(--pri)">➜</b></a>';
  app.innerHTML = sShell("home", '<div id="bvtVao"></div>' + html, { right: refresh });
  // Bai viet tay (muc 36): hien them sau, loi thi bo qua de khong chan danh sach bai
  api("student_bai_viet").then(async (ds) => { if (!ds || !ds.length) return; await taiTep("bai_viet.js?v=1"); const el = document.getElementById("bvtVao"); if (el) el.innerHTML = bvtTrangChu(ds); }).catch(() => {});
}

// Link bai cua de (1 de giao nhieu lop): dua em vao dung lan giao cua lop minh; nhieu lan giao thi cho chon
async function sKiemTra(ma, web) {
  app.innerHTML = sShell("home", spinner(), { left: backBtn("#/") });
  ACT.retry = () => route();
  let d;
  try { d = await api(web ? "student_tim_bai_web" : "student_tim_bai", { p_ma: ma }); } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/"); return; }
  const mo = d.ds.filter((a) => !a.closed || a.used);
  if (d.ds.length === 1) { location.replace("#/start/" + d.ds[0].id); return; }
  app.querySelector("main").innerHTML = `<h1>${esc(d.ten)}</h1>
    ${d.ds.length ? `<p class="muted">Cô giao bài này ${d.ds.length} lần cho lớp em. Em chọn bài cần làm:</p>
      ${d.ds.map((a) => `<a class="card tap" href="#/start/${a.id}" style="display:block;text-decoration:none;color:inherit">
        <span class="badge ${a.mode === "exam" ? "exam" : "hw"}">${a.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span>
        <h3 style="margin:8px 0 4px">${esc(a.title)}</h3>
        <div class="small muted">${a.due_at ? "Hạn " + fmtDT(a.due_at) + (a.closed ? " (đã hết)" : "") : "Không có hạn"}${a.used ? " · đã làm " + a.used + " lần" : ""}</div></a>`).join("")}`
      : '<div class="alert alert-warn">Bài này chưa được giao cho lớp em (hoặc chưa đến giờ mở). Em hỏi lại cô nhé.</div>'}
    ${mo.length ? "" : ""}`;
}
async function sStart(aid) {
  app.innerHTML = sShell("home", spinner(), { left: backBtn("#/") });
  ACT.retry = () => route();
  let a, past;
  try {
    if (!S.home) S.home = (await api(S.user.vao_nhanh ? "nhanh_ds_bai" : "student_home")).assignments;
    a = S.home.find((x) => x.id === aid);
    if (!a) throw new Error(S.user.vao_nhanh ? "Bài này không cho vào nhanh. Em đăng nhập bằng mã và mật khẩu để làm nhé." : "Không tìm thấy bài này.");
    past = S.user.vao_nhanh ? [] : (await api("my_results")).filter((r) => r.assignment_id === aid);
  } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/"); return; }
  const left = a.max_attempts && !(a.muc_dat && !a.dat) ? a.max_attempts - (a.used || 0) : null;
  const canStart = a.doing_id || (!a.closed && (left === null || left > 0));
  let rules = `<li>Bài có <b>${a.n_questions} câu</b> trắc nghiệm${a.so_noi ? ` + <b>${a.so_noi} bài nói</b> (🎤 quay video, làm sau phần trắc nghiệm)` : ""}.</li>`;
  if (a.time_limit_min) rules += `<li>Thời gian: <b>${a.time_limit_min} phút</b>, tính từ lúc bấm bắt đầu. Hết giờ bài <b>tự nộp</b>.</li>`;
  if (a.due_at) rules += `<li>Hạn nộp: <b>${fmtDT(a.due_at)}</b> (${remainText(a.due_at)}).</li>`;
  rules += `<li>Số lần làm: <b>${a.max_attempts ? a.max_attempts + " lần" : "không giới hạn"}</b>${a.used ? ` (đã làm ${a.used})` : ""}${a.mode === "homework" && a.max_attempts !== 1 ? ", lấy điểm cao nhất" : ""}.</li>`;
  if (a.muc_dat) rules += `<li>Cô yêu cầu đúng ít nhất <b>${a.muc_dat}%</b>. ${a.dat ? "✅ Em đã đạt yêu cầu." : "Chưa đạt thì em làm lại cả bài (trong số lượt cô cho)."}</li>`;
  if (a.on_tung_cau) rules += "<li><b>💡 Giải thích từng câu</b>: mỗi câu em chỉ chọn <b>1 lần</b>, chọn xong biết ngay đúng / sai và đọc giải thích.</li>";
  if (a.show_answers === "after_due") rules += "<li>Nộp xong em xem được <b>các câu làm đúng</b> kèm giải thích; đáp án đầy đủ cô mở sau hạn nộp.</li>";
  rules += "<li>Bài làm được lưu liên tục. Nếu mất mạng hay tắt máy, em vào lại sẽ làm tiếp được.</li>";
  if (a.mode === "exam") rules += "<li><b>Không thoát ra khỏi trang</b> khi đang làm. Mỗi lần thoát ra, cô sẽ thấy.</li>";
  let btn;
  if (a.doing_id) btn = '<button class="btn btn-gold btn-block btn-lg" data-act="go">Làm tiếp bài đang dở</button>';
  else if (canStart) btn = `<button class="btn btn-primary btn-block btn-lg" data-act="go">${a.used ? "🔁 Làm lại cả bài" : "Bắt đầu làm bài"}</button>`;
  else btn = `<div class="alert alert-warn">${a.closed ? "Bài đã hết hạn nộp." : "Em đã dùng hết số lần làm bài này."}</div>`;
  const pastHtml = past.length ? '<div class="section-title">Các lần đã làm</div>' + past.map((r, i) => `
    <div class="card tap row between" data-act="rv" data-id="${r.id}" data-ok="${r.can_review || r.xem_mot_phan ? 1 : 0}">
      <div><b>Lần ${past.length - i}</b><div class="small muted">${fmtDT(r.submitted_at)} · đúng ${r.correct_count}/${r.total}</div></div>
      <span class="score ${scoreCls(r.score)}">${fmtScore(r.score)}</span></div>`).join("") : "";
  app.innerHTML = sShell("home", `
    <span class="badge ${a.mode === "exam" ? "exam" : "hw"}">${a.mode === "exam" ? "Kiểm tra" : "Bài tập về nhà"}</span>
    <h1 style="margin-top:8px">${esc(a.title)}</h1>
    <div class="card"><ul style="margin:0;padding-left:20px" class="stack">${rules}</ul></div>
    ${btn}${a.so_noi && past.length ? `<a class="btn btn-gold btn-block btn-lg" href="#/noi/${past[0].id}" style="margin-top:8px">🎤 Quay bài nói (${a.so_noi} bài)</a>` : ""}${pastHtml}`, { left: backBtn("#/") });
  ACT.go = () => go("#/quiz/" + aid);
  ACT.rv = (el) => { if (el.dataset.ok === "1") go("#/review/" + el.dataset.id); else toast("Cô chưa mở đáp án bài này."); };
}

/* ---------------- bai tieu hoc (28/10/2026): anh de, anh lua chon, doan van chung, nut 🔊 doc de ---------------- */
function urlAnh(dd) { return String(CFG.SUPABASE_URL).replace(/\/$/, "") + "/storage/v1/object/public/anh_de/" + String(dd).split("/").map(encodeURIComponent).join("/"); }
function laTieuHoc(qs) { return (qs || []).some((q) => q && q.loai); }
// Muc 33: cau khoi 6-9 (dang c_...) lam kieu THCS (khong sao / chang) du co cau go_tu / sap_xep
const laC2 = (qs) => (qs || []).some((q) => q && String(q.dang || "").startsWith("c_"));
const laTH = (qs) => (qs || []).some((q) => q && q.loai && !String(q.dang || "").startsWith("c_"));
// Doan van dung chung (cho dang lam to vang) + anh de. Cau thuong khong co 2 truong nay -> chuoi rong
function thTruoc(q) {
  return (q.doan_van ? `<div class="doan-van">${fmtDe(q.doan_van, q.stt)}</div>` : "")
    + (q.anh ? `<div class="q-anh"><img src="${esc(urlAnh(q.anh))}" alt="Hình câu ${esc(q.stt)}"></div>` : "");
}
// Noi dung 1 lua chon: chu nhu cu; co anh thi anh to + chu (neu co) ben duoi
function optND(o) { return o.a ? `<img class="opt-anh" src="${esc(urlAnh(o.a))}" alt="">${o.t ? `<span class="opt-chu">${fmt(o.t)}</span>` : ""}` : fmt(o.t); }
function optNgan(o) { return o.a ? `<img class="opt-anh nho" src="${esc(urlAnh(o.a))}" alt="">${o.t ? " " + fmt(o.t) : ""}` : fmt(o.t); }
function optsCls(q, goc) { return goc + (q.options && q.options.some((o) => o.a) ? " opts-anh" : ""); }
// Dong lenh de (de tieu hoc): nut 🔊 doc to lenh + cau hoi (tieng Viet / tieng Anh tu nhan theo dau)
const VI_DAU = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
function thLenh(q) {
  const ds = [plain(q.instruction), q.doc_lenh || plain(q.question).replace(/\(\d{1,3}\)/g, " ")].map((t) => String(t || "").replace(/\s+/g, " ").trim()).filter((t) => /[a-zà-ỹ]/i.test(t));
  const nut = ds.length ? `<button type="button" class="doc-nut" data-act="docTo" data-doc="${esc(JSON.stringify(ds))}" aria-label="Đọc to đề bài">🔊</button>` : "";
  return nut || q.instruction ? `<div class="th-lenh">${nut}${q.instruction ? `<div class="q-instr">${fmt(q.instruction)}</div>` : ""}</div>` : "";
}
// Trinh duyet trong app (Zalo, Facebook…) hay khong co giong doc / chan phat am thanh
const LA_ZALO = /Zalo/i.test(navigator.userAgent || "");
function khongDocDuoc() { toast(LA_ZALO ? "Ứng dụng Zalo chưa đọc được tiếng. Ba mẹ mở bài bằng Chrome hoặc Safari (xem dải vàng ở đầu bài) để nghe nhé." : "Trình duyệt này chưa đọc được tiếng. Ba mẹ mở bài bằng Chrome hoặc Safari để nghe nhé.", 6000); }
function docTo(ds) {
  const sp = window.speechSynthesis; if (!sp) { khongDocDuoc(); return; }
  sp.cancel();
  const giong = sp.getVoices(), chon = (lang) => giong.find((v) => v.lang.replace("_", "-") === lang) || giong.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  const coVi = !!chon("vi-VN"), doc = ds.filter((t) => coVi || !VI_DAU.test(t) || ds.length === 1);
  if (!coVi && doc.length < ds.length) toast("Máy này chưa có giọng đọc tiếng Việt — chỉ đọc phần tiếng Anh.", 3000);
  doc.forEach((t) => {
    const u = new SpeechSynthesisUtterance(t.replace(/_{2,}|…+|\.{3,}/g, " … "));
    u.lang = VI_DAU.test(t) ? "vi-VN" : "en-US";
    const v = chon(u.lang); if (v) u.voice = v;
    u.rate = u.lang === "en-US" ? 0.85 : 1;
    sp.speak(u);
  });
}
function thGanNut(holder) {
  ACT.docTo = (b) => { try { docTo(JSON.parse(b.dataset.doc)); } catch (e) { /* bo */ } };
  ACT.ngheMay = (b) => { if (holder) ngheDung(holder); docTo([b.dataset.doc]); };
  ACT.ngheDoan = (b) => {
    const x = holder && holder.au && holder.au[b.dataset.i]; if (!x) return;
    const a = x.a, tu = Number(b.dataset.tu), den = Number(b.dataset.den), lan = Number(b.dataset.lan) || 0;
    if (lan && holder.nkey) {
      const kk = holder.nkey + "_d" + b.dataset.qi, n = Number(LS.get(kk) || 0);
      if (n >= lan) { toast(`Em đã nghe đủ ${lan} lần.`, 3000); return; }
      LS.set(kk, n + 1);
    }
    ngheDung(holder); thDungDoc();
    if (a._dung) a.removeEventListener("timeupdate", a._dung);
    a._dung = () => { if (a.currentTime >= den) { a.pause(); a.removeEventListener("timeupdate", a._dung); } };
    a.addEventListener("timeupdate", a._dung);
    // play() goi NGAY trong lan cham (Zalo / WebView chan play() goi sau su kien tai xong); chua tai thi tat tieng den khi tua toi doan
    const loi = () => toast(LA_ZALO ? "Zalo chưa phát được âm thanh. Ba mẹ mở bài bằng Chrome hoặc Safari (dải vàng ở đầu bài) nhé." : "Chưa phát được âm thanh. Em kiểm tra mạng / âm lượng rồi bấm lại.", 6000);
    if (a.readyState >= 1) a.currentTime = tu;
    else {
      a.preload = "auto"; a.muted = true;
      a.addEventListener("loadedmetadata", () => { a.currentTime = tu; a.addEventListener("seeked", () => { a.muted = false; }, { once: true }); }, { once: true });
    }
    a.play().catch(() => { a.muted = false; loi(); });
  };
}
function thDungDoc() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo */ } }
// Xao co dinh theo hat giong (tranh ghep, o chu cai): moi lan ve lai van cung thu tu
function thTron(ds, hat) {
  const h = (t) => { let x = 2166136261; for (const c of String(t)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
  return ds.map((x, i) => ({ x, v: h(hat + "|" + i) })).sort((a, b) => a.v - b.v).map((y) => y.x);
}
// De tieu hoc: xep theo chang, cac cau cung nhom ghep dung lien nhau
function thXep(qs) {
  if (!laTieuHoc(qs)) return qs;
  const dau = {};
  qs.forEach((q, i) => { if (q.nhom && dau[q.nhom] === undefined) dau[q.nhom] = i; });
  return qs.map((q, i) => ({ q, i, g: q.nhom ? dau[q.nhom] : i })).sort((a, b) => (a.q.chang || 0) - (b.q.chang || 0) || a.g - b.g || a.i - b.i).map((x) => x.q);
}
// [dau, cuoi] cua nhom ghep chua cau i (luot «giai thich tung cau»: tung cau rieng)
function thNhom(qz, i) {
  const q = qz.qs[i];
  if (!qz.th || qz.on || !q || q.loai !== "ghep" || !q.nhom) return [i, i];
  let a = i, b = i;
  while (a > 0 && qz.qs[a - 1].nhom === q.nhom) a--;
  while (b < qz.qs.length - 1 && qz.qs[b + 1].nhom === q.nhom) b++;
  return [a, b];
}
// Nut nghe to: doan trong file nghe (nghe_doan) -> may doc loi_nghe (chua co file)
function thNgheNut(holder, q) {
  const ds = holder.am_thanh || [], nd = q.nghe_doan;
  const i = nd ? ds.findIndex((f) => f.ten === nd.tep) : -1;
  if (i >= 0) return `<button type="button" class="nghe-to" data-act="ngheDoan" data-i="${i}" data-tu="${nd.tu_giay}" data-den="${nd.den_giay}" data-lan="${nd.so_lan || ""}" data-qi="${q.qi}">🎧 Nghe</button>`;
  const coFile = ds.some((f) => !(holder.doanTep && holder.doanTep.has(f.ten)) && (f.tu == null || (q.stt >= f.tu && q.stt <= f.den)));
  if (q.loi_nghe && !coFile) return `<button type="button" class="nghe-to" data-act="ngheMay" data-doc="${esc(q.loi_nghe)}">🎧 Nghe</button>`;
  return "";
}
// Than cau theo dang (de tieu hoc). cls(o): lop cua lua chon (sel / right / wrong); dis: khoa. null = dung kieu chung.
function thThan(qz, q, cls, dis) {
  const qt = `<div class="q-text">${fmtDe(q.question, q.stt)}</div>`;
  if (q.loai === "dung_sai") {
    return qt + `<div class="opts ds">${q.options.slice().sort((a, b) => a.k - b.k).map((o) => `<button class="opt ds-nut ${o.k === 0 ? "ds-dung" : "ds-sai"} ${cls(o)}" data-act="pick" data-k="${o.k}" ${dis ? "disabled" : ""}><span class="ds-hinh">${o.k === 0 ? "✓" : "✗"}</span><span>${esc(o.t)}</span></button>`).join("")}</div>`;
  }
  if (q.loai === "nghe_chu") {
    return qt + `<div class="opts chu-cai">${q.options.map((o) => `<button class="opt ${cls(o)}" data-act="pick" data-k="${o.k}" ${dis ? "disabled" : ""}>${o.a ? optND(o) : `<span class="chu-to">${esc(o.t)}</span>`}</button>`).join("")}</div>`;
  }
  if (q.loai === "dien_chu") return thChuHtml(qz, q, dis);
  if (q.loai === "go_tu") return thGoHtml(qz, q, dis);
  if (q.loai === "sap_xep") return thXepHtml(qz, q, dis);
  if (q.loai === "ghep" && !qz.on) { const [a, b] = thNhom(qz, qz.qs.indexOf(q)); return thGhepHtml(qz, a, b); }
  return null;
}
// Dien chu cai thieu: o trong + o chu cai cham (khong go phim). Trang thai = chi so o chu da cham (qz.chu[qi])
function thTu(q) { return ((q.options || []).find((o) => o.k === 0) || {}).t || ""; }
function thOChu(qz, q) {
  const tu = thTu(q), them = "aeiontsr".split("").filter((c) => !tu.includes(c)).slice(0, 2);
  return thTron((q.o_chu && q.o_chu.length ? q.o_chu : tu.split("").concat(them)).map((c, i) => ({ c, i })), qz.id + "c" + q.qi);
}
function thChuDa(qz, q) {
  qz.chu = qz.chu || {};
  if (!qz.chu[q.qi] && qz.answers[q.qi] === 0 && !qz.on) {  // da dung (luu tren may chu) -> ghep lai o chu
    const con = thOChu(qz, q).slice(), ds = [];
    for (const c of thTu(q)) { const j = con.findIndex((t) => t && t.c === c); if (j >= 0) { ds.push(con[j].i); con[j] = null; } }
    qz.chu[q.qi] = ds;
  }
  return qz.chu[q.qi] || [];
}
function thChuHtml(qz, q, dis) {
  const o = thOChu(qz, q), da = thChuDa(qz, q), chu = da.map((i) => (o.find((t) => t.i === i) || {}).c || "");
  let j = 0;
  const cau = esc(plain(q.question)).replace(/_/g, () => { const c = chu[j]; const h = `<span class="o-chu ${c ? "co" : ""} ${j === chu.length ? "dang" : ""}">${c ? esc(c) : "&nbsp;"}</span>`; j++; return h; });
  return `<div class="q-text dien-chu">${cau}</div>
    <div class="chu-o">${o.map((t) => `<button type="button" class="chu-nut" data-act="chuCai" data-i="${t.i}" ${dis || da.includes(t.i) ? "disabled" : ""}>${esc(t.c)}</button>`).join("")}
      <button type="button" class="chu-nut xoa" data-act="chuXoa" ${dis || !da.length ? "disabled" : ""} aria-label="Xoá chữ cuối">⌫</button></div>`;
}
// Noi cau - tranh: cham cau roi cham tranh. Moi cau = 1 cau hoi (dap an = k cua tranh)
function thGhepHtml(qz, a, b) {
  const ds = qz.qs.slice(a, b + 1), tranh = thTron(ds[0].options, qz.id + "g" + ds[0].nhom);
  const chon = qz.ghepChon, chu = !tranh.some((o) => o.a);   // ghep chu (hoi - dap, muc 29): cau tra loi la chu
  return `<p class="small muted center" style="margin:4px 0 10px">${chu ? "Chạm vào câu hỏi, rồi chạm vào câu trả lời đúng." : "Chạm vào câu, rồi chạm vào tranh đúng."}</p><div class="ghep${chu ? " chu" : ""}">
    <div class="ghep-cot">${ds.map((q, j) => { const o = q.options.find((x) => x.k === qz.answers[q.qi]);
      return `<button type="button" class="ghep-cau ${chon === q.qi ? "chon" : ""} ${o ? "co" : ""}" data-act="ghepCau" data-qi="${q.qi}"><span class="ghep-so">${j + 1}</span><span class="grow">${fmt(q.question)}</span>${o && o.a ? `<img src="${esc(urlAnh(o.a))}" alt="">` : ""}</button>`; }).join("")}</div>
    <div class="ghep-tranh">${tranh.map((o) => { const ai = ds.findIndex((q) => qz.answers[q.qi] === o.k);
      return `<button type="button" class="ghep-anh ${ai >= 0 ? "co" : ""}" data-act="ghepTranh" data-k="${o.k}">${o.a ? `<img src="${esc(urlAnh(o.a))}" alt="">` : `<span class="ghep-tl">${fmt(o.t)}</span>`}${ai >= 0 ? `<span class="ghep-so">${ai + 1}</span>` : ""}</button>`; }).join("")}</div></div>`;
}
// Muc 29 — go ca tu (go_tu) va sap xep thanh cau (sap_xep): may HS tu so khop roi chon k 0 (dung) / k 1 (sai) nhu dien_chu.
// Trang thai luu chung qz.chu: "g<qi>" = chu da go, "x<qi>" = chi so manh da xep.
function chuanGo(s) {
  return String(s || "").replace(/[’‘]/g, "'").toLowerCase().replace(/\s+/g, " ").trim().replace(/\s+([.,!?;:])/g, "$1").replace(/[.!?]+$/, "").trim();
}
function thGoKhop(q, s) { return chuanGo(s) !== "" && (q.dap_an_go || [thTu(q)]).some((d) => chuanGo(d) === chuanGo(s)); }
function thXepKhop(q, ds) {
  const cau = chuanGo(ds.join(" "));
  return [(q.manh || []).join(" ")].concat(q.dap_an_khac || []).some((d) => chuanGo(d) === cau);
}
function thGoDa(qz, q) {
  qz.chu = qz.chu || {};
  if (qz.chu["g" + q.qi] === undefined && qz.answers[q.qi] === 0 && !qz.on) qz.chu["g" + q.qi] = (q.dap_an_go || [thTu(q)])[0];  // da dung (luu tren may chu)
  return qz.chu["g" + q.qi] || "";
}
// Cau la chu cai / dau _ cach nhau (k _ _ _, s u c m i) -> chu to; con lai (nghe dien, viet sang Anh…) hien nhu cau thuong
function thGoHtml(qz, q, dis) {
  const goiY = plain(q.question).trim(), chuTo = /^[a-z_]([\s\-–]+[a-z_])+$/i.test(goiY);
  return `${goiY ? (chuTo ? `<div class="q-text go-goi-y">${esc(goiY)}</div>` : `<div class="q-text">${fmtDe(q.question, q.stt)}</div>`) : ""}
    ${q.goi_y ? `<div class="go-nghia">💡 ${esc(q.goi_y)}</div>` : ""}
    <div class="go-o"><input class="input go-nhap" type="text" data-in="goTu" data-qi="${q.qi}" value="${esc(thGoDa(qz, q))}" ${dis ? "disabled" : ""}
      autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="60" placeholder="Gõ cả từ vào đây" aria-label="Gõ đáp án">
      ${qz.on && !dis ? '<button type="button" class="btn btn-primary" data-act="goKiem">Kiểm tra</button>' : ""}</div>`;
}
function thXepManh(qz, q) { return thTron((q.manh || []).map((t, i) => ({ t, i })), qz.id + "x" + q.qi); }
function thXepDa(qz, q) {
  qz.chu = qz.chu || {};
  if (!qz.chu["x" + q.qi] && qz.answers[q.qi] === 0 && !qz.on) qz.chu["x" + q.qi] = (q.manh || []).map((_, i) => i);
  return qz.chu["x" + q.qi] || [];
}
function thXepHtml(qz, q, dis) {
  const ds = thXepManh(qz, q), da = thXepDa(qz, q), goiY = plain(q.question).trim();
  return `${goiY ? `<div class="q-text">${esc(goiY)}</div>` : ""}
    <div class="xep-cau ${da.length ? "" : "rong"}">${da.length ? da.map((i, j) => `<button type="button" class="xep-manh dat" data-act="xepBo" data-j="${j}" ${dis ? "disabled" : ""}>${esc(q.manh[i])}</button>`).join("") : '<span class="muted small">Chạm vào các từ bên dưới theo đúng thứ tự</span>'}</div>
    <div class="xep-kho">${ds.map((m) => `<button type="button" class="xep-manh" data-act="xepChon" data-i="${m.i}" ${dis || da.includes(m.i) ? "disabled" : ""}>${esc(m.t)}</button>`).join("")}</div>
    ${dis ? "" : `<button type="button" class="btn" data-act="xepLai" ${da.length ? "" : "disabled"}>↺ Làm lại</button>`}`;
}
// Het chang: phao hoa + sao
function thMung(chang, sau) {
  const hoa = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 5) * 0.15}s">${"🎉⭐✨🌟🎊"[i % 5]}</i>`).join("");
  openSheet(`<div class="mung"><div class="mung-hoa">${hoa}</div><div class="mung-sao">⭐⭐⭐</div>
    <h2>Giỏi quá! Em xong chặng ${chang} rồi! 🎉</h2><p class="muted">Nghỉ một chút rồi làm tiếp nhé.</p>
    <button type="button" class="btn btn-gold btn-block btn-lg" data-act="mungTiep">Làm tiếp ➜</button></div>`);
  ACT.mungTiep = () => { closeSheet(); sau(); };
}
// Ket qua cho phu huynh: sao + loi khen (diem / % van luu ben trong)
function thSao(dung, tong) {
  const p = tong ? dung / tong : 0, n = p >= 0.8 ? 3 : p >= 0.5 ? 2 : 1;
  return { n, html: "⭐".repeat(n) + "☆".repeat(3 - n), khen: n === 3 ? "Tuyệt vời! Con làm rất giỏi! 🎉" : n === 2 ? "Con làm tốt lắm! Cố thêm chút nữa nhé! 💪" : "Con đã cố gắng! Mình ôn lại rồi làm lại nhé! 🌱" };
}
// Phieu «I can…» sau khi nop: cham mat cuoi (khong tinh diem)
async function thICan(aid) {
  const el = document.getElementById("ican"); if (!el) return;
  let d; try { d = await api("student_i_can", { p_attempt_id: aid }); } catch (e) { return; }
  if (!d.ds || !d.ds.length) return;
  const MAT = [["1", "😟", "Chưa làm được"], ["2", "🙂", "Làm được"], ["3", "😄", "Làm rất tốt"]];
  const ve = () => {
    el.innerHTML = `<div class="card ican"><h2 style="margin-bottom:4px">🌈 Con tự đánh giá</h2><p class="small muted" style="margin-top:0">Con chạm vào mặt cười đúng với mình nhé (không tính điểm).</p>
      ${d.ds.map((t, i) => `<div class="ican-dong"><div class="ican-chu">${esc(t)}</div><div class="ican-mat">${MAT.map(([m, e, ten]) => `<button type="button" class="${String(d.da[i]) === m ? "chon" : ""}" data-act="iCan" data-i="${i}" data-m="${m}" aria-label="${ten}" title="${ten}">${e}</button>`).join("")}</div></div>`).join("")}</div>`;
  };
  ACT.iCan = async (b) => {
    const i = b.dataset.i, m = Number(b.dataset.m), cu = d.da[i];
    d.da[i] = m; ve();
    try { await api("student_luu_i_can", { p_attempt_id: aid, p_muc: { [i]: m } }); } catch (e) { d.da[i] = cu; ve(); toast(e.message, 3000); }
  };
  ve();
}
// Bai noi quay video (HS quay, GV cham) o bai_noi.js, chi tai khi mo
function taiNoiJs() {
  if (window.sNoi) return Promise.resolve();
  return new Promise((ok, loi) => {
    const s = document.createElement("script");
    s.src = "bai_noi.js?v=7";
    s.onload = () => ok(); s.onerror = () => loi(new Error("Không tải được phần bài nói."));
    document.head.appendChild(s);
  });
}
function moNoi(chay) {
  if (window.sNoi) return chay();
  app.innerHTML = (S.user && S.user.role === "teacher" ? tShell : sShell)("home", spinner());
  taiNoiJs().then(chay, () => { const m = app.querySelector("main"); if (m) m.innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); });
}
// Sau khi nop: bai co phan noi -> the «Con phan NOI»
async function noiVao(aid) {
  const el = document.getElementById("noiVao"); if (!el) return;
  let d; try { d = await api("student_bai_noi", { p_attempt_id: aid }); } catch (e) { return; }
  if (!d || !d.ds || !d.ds.length) return;
  const xong = d.ds.filter((_, i) => d.da[i]).length;
  el.innerHTML = `<a class="card noi-vao" href="#/noi/${aid}"><div class="noi-vao-icon">🎤</div><div class="grow"><b>${xong < d.ds.length ? "Còn phần NÓI nữa nhé!" : "Phần nói của em"}</b>
    <div class="small muted">${xong}/${d.ds.length} bài đã quay${xong < d.ds.length ? " · bấm vào để quay video" : " · xem cô chấm"}</div><div class="small" id="noiDem"></div></div><span class="noi-vao-mui">➜</span></a>`;
  // Lan dau thay ket qua cua luot nay: tu mo phan noi sau 5 giay (be lop 2 de bo qua the), co nut «De sau»
  const k = "noiTuMo_" + aid;
  let daMo = false; try { daMo = !!sessionStorage.getItem(k); sessionStorage.setItem(k, "1"); } catch (e) { /* bo */ }
  if (xong >= d.ds.length || daMo) return;
  let con = 5, hen = null;
  const dem = document.getElementById("noiDem");
  const ve = () => { if (dem) dem.innerHTML = `<b>Tự mở phần nói sau ${con} giây…</b> <button type="button" class="btn btn-sm" data-act="noiDeSau">Để sau</button>`; };
  ve();
  hen = setInterval(() => {
    if (!document.getElementById("noiDem")) { clearInterval(hen); return; }   // da roi trang
    con--; if (con <= 0) { clearInterval(hen); go("#/noi/" + aid); } else ve();
  }, 1000);
  ACT.noiDeSau = () => { clearInterval(hen); if (dem) dem.innerHTML = '<span class="muted">Em quay sau nhé — bài nói nằm ở trang chủ, mục bài này.</span>'; };
}
// Trinh soan de tieu hoc (GV) nam o tieu_hoc.js, chi tai khi mo
// Kho cau hoi (GV) o ngan_hang.js, chi tai khi mo
function moNH(chay) {
  if (window.tNganHang) return chay();
  app.innerHTML = tShell("quizzes", spinner());
  const s = document.createElement("script");
  s.src = "ngan_hang.js?v=6";
  s.onload = () => chay();
  s.onerror = () => { const m = app.querySelector("main"); if (m) m.innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}
function moTH(chay) {
  if (window.tEditorTH) return chay();
  app.innerHTML = tShell("quizzes", spinner());
  const s = document.createElement("script");
  s.src = "tieu_hoc.js?v=12";
  s.onload = () => chay();
  s.onerror = () => { const m = app.querySelector("main"); if (m) m.innerHTML = errBox("Không tải được trang. Kiểm tra mạng rồi thử lại."); };
  document.head.appendChild(s);
}

/* ---------------- bai nghe ---------------- */
function urlAmThanh(dd) { return String(CFG.SUPABASE_URL).replace(/\/$/, "") + "/storage/v1/object/public/am_thanh/" + dd.split("/").map(encodeURIComponent).join("/"); }
// Moi trang (lam bai / xem lai) giu 1 bo Audio: chuyen cau van nghe tiep. so lan nghe (GV gioi han) dem tren may theo luot lam.
function ngheChuanBi(holder, ds, key) {
  if (holder.au) return;
  holder.au = {}; holder.nkey = key;
  (ds || []).forEach((f, i) => {
    const a = new Audio(); a.preload = "none"; a.src = urlAmThanh(f.duong_dan);
    const ve = () => ngheVe(holder, i);
    ["timeupdate", "play", "pause", "ended", "loadedmetadata"].forEach((ev) => a.addEventListener(ev, ve));
    a.addEventListener("error", () => { const el = document.querySelector(`[data-nghe="${i}"] .nghe-tg`); if (el) el.textContent = "Không tải được âm thanh"; });
    holder.au[i] = { a, f };
  });
}
function ngheLan(holder, i) { return holder.nkey ? Number(LS.get(holder.nkey + "_" + i) || 0) : 0; }
function ngheHtml(holder, q) {
  const ds = holder.am_thanh || [];
  if (!ds.length) return "";
  ngheChuanBi(holder, ds, holder.nkey === undefined && holder.id ? "kt_nghe_" + holder.id : holder.nkey);
  return ds.map((f, i) => !(holder.doanTep && holder.doanTep.has(f.ten)) && (f.tu == null || (q.stt >= f.tu && q.stt <= f.den)) ? `<div class="nghe" data-nghe="${i}">
    <button class="nghe-nut" data-act="ngheBat" data-i="${i}" aria-label="Phát / tạm dừng">▶</button>
    <div class="grow"><div class="small"><b>🎧 ${esc(f.ten || "Bài nghe")}</b>${f.tu != null ? ` <span class="muted">· câu ${f.tu === f.den ? f.tu : f.tu + "–" + f.den}</span>` : ""}</div>
      <input type="range" class="nghe-tua" data-in="ngheTua" data-i="${i}" min="0" max="1000" value="0" aria-label="Tua">
      <div class="small muted"><span class="nghe-tg">0:00</span>${f.so_lan && holder.nkey ? ` · <span class="nghe-con"></span>` : ""}</div></div></div>` : "").join("");
}
function ngheVe(holder, i) {
  const x = holder.au && holder.au[i]; if (!x) return;
  const a = x.a, el = document.querySelector(`[data-nghe="${i}"]`); if (!el) return;
  const mm = (t) => isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "--:--";
  el.querySelector(".nghe-nut").textContent = a.paused ? "▶" : "⏸";
  el.querySelector(".nghe-tg").textContent = mm(a.currentTime) + " / " + mm(a.duration);
  const r = el.querySelector(".nghe-tua"); if (r && isFinite(a.duration) && a.duration > 0 && !r.matches(":active")) r.value = Math.round(a.currentTime / a.duration * 1000);
  const c = el.querySelector(".nghe-con"); if (c) { const con = x.f.so_lan - ngheLan(holder, i); c.textContent = con > 0 ? `còn ${con} lần nghe` : "đã nghe đủ số lần"; }
}
function ngheGanNut(holder) {
  ACT.ngheBat = (b) => {
    const i = b.dataset.i, x = holder.au[i]; if (!x) return;
    const a = x.a;
    if (!a.paused) { a.pause(); return; }
    Object.values(holder.au).forEach((y) => { if (y !== x) y.a.pause(); });
    const tuDau = a.currentTime < 0.5 || a.ended;
    if (tuDau && x.f.so_lan && holder.nkey) {
      const n = ngheLan(holder, i);
      if (n >= x.f.so_lan) { toast(`Em đã nghe đủ ${x.f.so_lan} lần bài này.`, 3000); return; }
      LS.set(holder.nkey + "_" + i, n + 1);
    }
    if (a.ended) a.currentTime = 0;
    a.play().catch(() => toast(LA_ZALO ? "Zalo chưa phát được âm thanh. Ba mẹ mở bài bằng Chrome hoặc Safari (dải vàng ở đầu bài) nhé." : "Chưa phát được âm thanh. Em kiểm tra mạng / âm lượng rồi bấm lại.", 6000));
  };
  ACT["in:ngheTua"] = (r) => { const x = holder.au[r.dataset.i]; if (x && isFinite(x.a.duration)) x.a.currentTime = r.value / 1000 * x.a.duration; };
}
function ngheDung(holder) { if (holder && holder.au) Object.values(holder.au).forEach((y) => { try { y.a.pause(); } catch (e) { /* bo */ } }); }

// GV: quan ly file nghe cua 1 de (tai len Supabase Storage bang ve 15 phut; ≤ 15 MB / file)
async function tBaiNghe(qid, ten) {
  openSheet(`<h2>🎧 Bài nghe — ${esc(ten)}</h2><div id="ngheDs">${spinner()}</div>`);
  const ve = async () => {
    let q; try { q = await api("t_get_quiz", { p_id: qid }); } catch (e) { document.getElementById("ngheDs").innerHTML = errBox(e); return; }
    const ds = q.am_thanh || [];
    document.getElementById("ngheDs").innerHTML = `${ds.length ? ds.map((f) => `<div class="card" style="padding:10px;margin:8px 0">
        <div class="row between"><b>${esc(f.ten)}</b><button class="btn btn-sm btn-ghost" data-act="ngheXoa" data-dd="${esc(f.duong_dan)}">Xoá</button></div>
        <div class="small muted">${f.tu != null ? (f.tu === f.den ? `Câu ${f.tu}` : `Câu ${f.tu}–${f.den}`) : "Cả đề"} · ${f.so_lan ? "nghe tối đa " + f.so_lan + " lần" : "nghe không giới hạn"}${f.kich_thuoc ? " · " + (f.kich_thuoc / 1048576).toFixed(1) + " MB" : ""}</div>
        <audio controls preload="none" src="${esc(urlAmThanh(f.duong_dan))}" style="width:100%;margin-top:6px"></audio></div>`).join("") : '<p class="muted small">Đề này chưa có file nghe.</p>'}
      <form data-submit="ngheTai" class="card" style="padding:12px;margin-top:10px"><b>+ Thêm file nghe</b>
        <div class="field"><input class="input" type="file" name="f" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg" required></div>
        <div class="field"><label class="f">Tên hiển thị</label><input class="input" name="ten" maxlength="120" placeholder="vd: Phần Nghe – Part 1"></div>
        <div class="row" style="gap:8px;flex-wrap:wrap"><label class="small">Từ câu <input class="input" name="tu" type="number" min="1" style="width:80px"></label>
          <label class="small">đến câu <input class="input" name="den" type="number" min="1" style="width:80px"></label>
          <label class="small">Số lần nghe <input class="input" name="lan" type="number" min="0" max="20" placeholder="0 = không giới hạn" style="width:150px"></label></div>
        <div class="small muted" style="margin:6px 0">Bỏ trống «từ câu / đến câu» = nghe cho cả đề. File mp3 / m4a / wav, tối đa 15 MB (mp3 64–96 kbps là đủ rõ).</div>
        <div id="ngheMsg"></div><button class="btn btn-primary btn-block">⬆ Tải lên</button></form>
      <button type="button" class="btn btn-ghost btn-block" data-act="closeSheet" style="margin-top:8px">Đóng</button>`;
  };
  const MIME = { mp3: "audio/mpeg", m4a: "audio/mp4", wav: "audio/wav", aac: "audio/aac", ogg: "audio/ogg" };
  ACT.ngheTai = (f) => busy(f.querySelector("button"), async () => {
    const file = f.f.files[0], msg = document.getElementById("ngheMsg");
    if (!file) return;
    const mime = file.type || MIME[(file.name.split(".").pop() || "").toLowerCase()] || "";
    sheetBan = "File nghe đang tải lên dở. Huỷ tải lên và đóng?";
    try {
      if (file.size > 15 * 1048576) throw new Error("File quá 15 MB. Cô nén lại (mp3 64–96 kbps) rồi tải lên.");
      const v = await api("t_tao_ve_am_thanh", { p_quiz_id: qid, p_ten: file.name, p_mime: mime, p_kich_thuoc: file.size });
      msg.innerHTML = `<p class="small">Đang tải lên ${(file.size / 1048576).toFixed(1)} MB…</p>`;
      // gui noi dung tho + dung loai file (File/Blob se thanh multipart, kho kiem loai)
      const up = await client().storage.from("am_thanh").upload(v.duong_dan, await file.arrayBuffer(), { contentType: mime, upsert: false });
      if (up.error) throw new Error("Tải lên không được: " + up.error.message);
      const tu = f.tu.value ? Number(f.tu.value) : null, den = f.den.value ? Number(f.den.value) : tu;
      await api("t_gan_am_thanh", { p_quiz_id: qid, p_duong_dan: v.duong_dan, p_ten: f.ten.value || file.name.replace(/\.[^.]+$/, ""), p_tu: tu, p_den: den, p_so_lan: Number(f.lan.value) || null, p_kich_thuoc: file.size });
      sheetBan = null; toast("Đã thêm file nghe"); ve();
    } catch (e) { msg.innerHTML = errBox(e); } finally { sheetBan = null; }
  });
  ACT.ngheXoa = (b) => {
    if (!confirm("Xoá file nghe này? Học sinh sẽ không nghe được nữa.")) return;
    busy(b, async () => {
      try {
        const r = await api("t_xoa_am_thanh", { p_quiz_id: qid, p_duong_dan: b.dataset.dd });
        if (r.xoa) await client().storage.from("am_thanh").remove([r.xoa]);  // file dung chung (kho cau hoi / de khac): chi go khoi de
        toast("Đã xoá"); ve();
      } catch (e) { toast(e.message, 4000); }
    });
  };
  ve();
}

/* ---------------- lam bai ---------------- */
let Q = null;
async function sQuiz(aid) {
  app.innerHTML = `<div class="center-screen"><div>${spinner()}<p class="muted">Đang mở bài…</p></div></div>`;
  ACT.retry = () => route();
  let d;
  try { d = await api("start_attempt", { p_assignment_id: aid }); } catch (e) {
    app.innerHTML = `<div class="center-screen"><div class="login-box">${pageError(e, "#/start/" + aid)}</div></div>`;
    return;
  }
  // Bai noi (muc 22): la cac cau cuoi ngay trong bai lam (ca luot «giai thich tung cau»)
  let noi = null;
  try { const b = await api("student_bai_noi", { p_attempt_id: d.attempt_id }); if (b && b.ds && b.ds.length) { await taiNoiJs(); noi = b; } }
  catch (e) { /* khong tai duoc phan noi: van lam trac nghiem, nop xong lam phan noi sau */ }
  let khoa = null;   // khoa bai khi roi trang (muc 36)
  if (d.mode === "exam") { try { khoa = await api("student_khoa", { p_attempt_id: d.attempt_id }); } catch (e) { /* may chu chua co chuc nang */ } }
  const key = "kt_att_" + d.attempt_id;
  const local = LS.get(key);
  d.questions = thXep(d.questions);
  const serverT = d.saved_at ? Date.parse(d.saved_at) : 0;
  const useLocal = local && local.t > serverT;
  // chu da cham / da go / da xep (local.chu) chi luu o may nay: luon lay lai; dap an van theo may chu neu moi hon
  Q = {
    aid, id: d.attempt_id, title: d.title, mode: d.mode, qs: d.questions, key,
    answers: Object.assign({}, d.answers || {}, useLocal ? local.answers : {}),
    leave: Math.max(d.leave_count || 0, (local && local.leave) || 0),
    idx: Math.min((local && local.idx) || 0, d.questions.length - 1 + (noi ? noi.ds.length : 0)), noi, khoa,
    deadline: d.deadline_at ? Date.parse(d.deadline_at) : null,
    offset: Date.parse(d.server_now) - Date.now(),
    dirty: !!useLocal, submitting: false, done: false, am_thanh: d.am_thanh || [], nkey: "kt_nghe_" + d.attempt_id, th: laTH(d.questions), c2: laC2(d.questions),
    on: d.kieu === "on" ? { xong: d.on_xong || {}, gt: d.on_giai_thich || {}, dap_an: d.on_dap_an || {}, chon: Object.assign({}, d.answers || {}) } : null,
    chu: (local && local.chu) || {}, doanTep: new Set(d.questions.filter((q) => q.nghe_doan).map((q) => q.nghe_doan.tep)),
  };
  if (Q.on) { Q.answers = {}; const i = Q.qs.findIndex((x) => !Q.on.xong[x.qi]); Q.idx = i < 0 ? 0 : i; }
  const qz = Q;
  const tick = setInterval(() => quizTick(qz), 1000);
  const autosave = setInterval(() => quizSave(qz), 20000);
  const onVis = () => {
    if (qz.done) return;
    if (document.visibilityState === "hidden") {
      if (qz.mode === "exam") { qz.leave++; qz.dirty = true; quizLocal(qz); }
      quizSave(qz);
    } else if (qz.mode === "exam" && qz.leave > 0) {
      if (qz.khoa && qz.khoa.moc) quizKhoa(qz);
      else toast(`Em vừa rời khỏi trang làm bài (lần ${qz.leave}). Cô sẽ thấy số lần này.`, 4000);
    }
  };
  const onUnload = (e) => { if (!qz.done) { quizLocal(qz); e.preventDefault(); e.returnValue = ""; } };
  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("beforeunload", onUnload);
  ngheGanNut(qz); thGanNut(qz);
  const dungQuay = noi ? noiGanQuay(noi, qz.id, () => quizDraw(qz)) : () => {};
  cleanup = () => {
    ngheDung(qz); thDungDoc(); dungQuay();
    clearInterval(tick); clearInterval(autosave);
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("beforeunload", onUnload);
    if (!qz.done) quizSave(qz);
    closeSheet();
  };
  ACT.pick = (el) => {
    if (qz.on) return onChon(qz, Number(el.dataset.k));
    const q = qz.qs[qz.idx];
    qz.answers[q.qi] = Number(el.dataset.k);
    qz.dirty = true; quizLocal(qz);
    app.querySelectorAll(".opt").forEach((b) => b.classList.toggle("sel", b === el));
    quizCounters(qz);
  };
  // cau ghep cung nhom = 1 man; het chang (de tieu hoc) -> phao hoa roi moi sang chang moi
  const den = (i) => { qz.idx = i; qz.ghepChon = null; thDungDoc(); quizDraw(qz); window.scrollTo(0, 0); };
  ACT.prev = () => { if (qz.idx > 0) den(thNhom(qz, qz.idx - 1)[0]); };
  ACT.next = () => {
    const i = thNhom(qz, qz.idx)[1] + 1; if (i >= quizTong(qz)) return;
    if (i >= qz.qs.length) { if (qz.th && qz.idx < qz.qs.length && qz.qs[qz.idx].chang) thMung(qz.qs[qz.idx].chang, () => den(i)); else den(i); return; }   // sang phan noi
    const c = qz.qs[qz.idx].chang, c2 = qz.qs[i].chang;
    if (qz.th && c && c2 && c2 !== c) thMung(c, () => den(i)); else den(i);
  };
  ACT.jump = (el) => { closeSheet(); den(thNhom(qz, Number(el.dataset.i))[0]); };
  ACT.ghepCau = (b) => { qz.ghepChon = Number(b.dataset.qi); quizDraw(qz); };
  ACT.ghepTranh = (b) => {
    if (qz.ghepChon == null) { toast("Em chạm vào một câu trước nhé!", 2500); return; }
    const k = Number(b.dataset.k), [a, z] = thNhom(qz, qz.idx), ds = qz.qs.slice(a, z + 1);
    ds.forEach((q) => { if (qz.answers[q.qi] === k) delete qz.answers[q.qi]; });
    qz.answers[qz.ghepChon] = k;
    const tiep = ds.find((q) => qz.answers[q.qi] === undefined);
    qz.ghepChon = tiep ? tiep.qi : null;
    qz.dirty = true; quizLocal(qz); quizDraw(qz);
  };
  // dien chu cai: du o -> chon k 0 (dung) / k 1 (sai); luot «giai thich tung cau» gui ngay
  const chuXong = (q) => {
    const o = thOChu(qz, q), da = qz.chu[q.qi] || [], tu = thTu(q);
    if (da.length < tu.length) { if (!qz.on) delete qz.answers[q.qi]; return null; }
    return da.map((i) => o.find((t) => t.i === i).c).join("").toLowerCase() === tu.toLowerCase() ? 0 : 1;
  };
  const chuDoi = (q) => {
    const k = chuXong(q);
    if (qz.on) { if (k !== null) return onChon(qz, k); quizDraw(qz); return; }
    if (k !== null) qz.answers[q.qi] = k;
    qz.dirty = true; quizLocal(qz); quizDraw(qz);
  };
  ACT.chuCai = (b) => { const q = qz.qs[qz.idx], da = thChuDa(qz, q); if (da.length >= thTu(q).length) return; qz.chu[q.qi] = da.concat(Number(b.dataset.i)); chuDoi(q); };
  ACT.chuXoa = () => { const q = qz.qs[qz.idx]; qz.chu[q.qi] = thChuDa(qz, q).slice(0, -1); chuDoi(q); };
  // go ca tu: go den dau luu den do (khong ve lai de giu con tro); luot «giai thich tung cau» bam «Kiem tra»
  ACT["in:goTu"] = (el) => {
    const q = qz.qs.find((x) => x.qi === Number(el.dataset.qi)); if (!q) return;
    qz.chu["g" + q.qi] = el.value;
    if (qz.on) return;
    if (el.value.trim()) qz.answers[q.qi] = thGoKhop(q, el.value) ? 0 : 1; else delete qz.answers[q.qi];
    qz.dirty = true; quizLocal(qz); quizCounters(qz);
  };
  ACT.goKiem = () => {
    const q = qz.qs[qz.idx], s = thGoDa(qz, q);
    if (!s.trim()) { toast("Em gõ từ vào ô trước nhé!", 2500); return; }
    onChon(qz, thGoKhop(q, s) ? 0 : 1);
  };
  // sap xep: du manh -> chon k 0 / 1; luot «giai thich tung cau» gui ngay khi xep du
  const xepDoi = (q) => {
    const da = qz.chu["x" + q.qi] || [], k = da.length === (q.manh || []).length ? (thXepKhop(q, da.map((i) => q.manh[i])) ? 0 : 1) : null;
    if (qz.on) { if (k !== null) return onChon(qz, k); quizDraw(qz); return; }
    if (k !== null) qz.answers[q.qi] = k; else delete qz.answers[q.qi];
    qz.dirty = true; quizLocal(qz); quizDraw(qz);
  };
  ACT.xepChon = (b) => { const q = qz.qs[qz.idx], da = thXepDa(qz, q), i = Number(b.dataset.i); if (da.includes(i)) return; qz.chu["x" + q.qi] = da.concat(i); xepDoi(q); };
  ACT.xepBo = (b) => { const q = qz.qs[qz.idx], da = thXepDa(qz, q).slice(); da.splice(Number(b.dataset.j), 1); qz.chu["x" + q.qi] = da; xepDoi(q); };
  ACT.xepLai = () => { const q = qz.qs[qz.idx]; qz.chu["x" + q.qi] = []; xepDoi(q); };
  ACT.closeSheet = () => closeSheet();
  ACT.noop = () => {};
  ACT.askSubmit = () => quizAskSubmit(qz);
  ACT.doSubmit = () => { closeSheet(); quizSubmit(qz, false); };
  ACT.khoaThu = (b) => busy(b, () => quizKhoa(qz, true));
  quizDraw(qz);
  if (khoa && (khoa.khoa || (khoa.moc && qz.leave >= khoa.moc))) quizKhoa(qz);
}
// Roi trang du so lan -> may chu khoa bai, em cho co mo hoac nop luon phan da lam
async function quizKhoa(qz, thuLai) {
  const con = qz.khoa.moc - qz.leave;
  if (!qz.khoa.khoa && con > 0) { toast(`⚠️ Em vừa rời trang (lần ${qz.leave}). Rời thêm ${con} lần nữa bài sẽ bị khoá!`, 5000); return; }
  if (!thuLai) openSheet(`<div style="text-align:center">${spinner()}<p>Đang kiểm tra…</p></div>`, { khoa: true });
  let loi = "";
  try {
    if (!qz.khoa.khoa) { const r = await api("save_progress", { p_attempt_id: qz.id, p_answers: qz.answers, p_leave_count: qz.leave }); if (r.submitted) return quizSubmit(qz, true); }
    const k = await api("student_khoa", { p_attempt_id: qz.id });
    if (qz.done) return;
    if (k.da_nop) return quizSubmit(qz, true);
    if (thuLai && k.khoa) toast("Cô chưa mở khoá. Em báo cô nhé.", 3000);
    qz.khoa = k;
    if (!k.khoa) { closeSheet(); toast("Bài đã mở, em làm tiếp nhé. Đừng rời trang nữa!", 4000); return; }
  } catch (e) { loi = errBox(e); }
  openSheet(`<div class="center"><div class="logo-emoji">🔒</div><h2>Bài đã bị khoá</h2><p>Em đã rời khỏi trang làm bài ${qz.leave} lần. Em giơ tay báo cô để cô mở khoá nhé.</p>
    <p class="small muted">Các câu em đã làm vẫn được lưu. Đồng hồ vẫn chạy.</p>${loi}</div>
    <button type="button" class="btn btn-primary btn-block btn-lg" data-act="khoaThu">Cô đã mở khoá, em làm tiếp</button>
    <button type="button" class="btn btn-block" data-act="doSubmit" style="margin-top:8px">Nộp luôn phần đã làm</button>`, { khoa: true });
}
function quizLocal(qz) { LS.set(qz.key, { answers: qz.answers, leave: qz.leave, idx: qz.idx, chu: qz.chu, t: Date.now() }); }
function quizRemain(qz) { return qz.deadline ? qz.deadline - (Date.now() + qz.offset) : null; }
function quizAnswered(qz) { return qz.on ? qz.qs.filter((q) => qz.on.xong[q.qi]).length : qz.qs.filter((q) => qz.answers[q.qi] !== undefined).length; }
// Tong so «cau» tren man lam bai = trac nghiem + bai noi; so bai noi da quay
function quizTong(qz) { return qz.qs.length + (qz.noi ? qz.noi.ds.length : 0); }
function quizNoiXong(qz) { return qz.noi ? qz.noi.ds.filter((_, i) => qz.noi.da[i]).length : 0; }
function quizDots(qz) {
  const xong = (x) => (qz.on ? qz.on.xong[x.qi] : qz.answers[x.qi] !== undefined);
  return `<div class="dots">${qz.qs.map((x, i) => `<button class="${xong(x) ? "done" : ""} ${i === qz.idx ? "cur" : ""}" data-act="jump" data-i="${i}">${i + 1}</button>`).join("")}${qz.noi ? qz.noi.ds.map((_, k) => { const i = qz.qs.length + k; return `<button class="${qz.noi.da[k] ? "done" : ""} ${i === qz.idx ? "cur" : ""}" data-act="jump" data-i="${i}" title="Bài nói ${k + 1}">🎤</button>`; }).join("") : ""}</div>`;
}
// Cau «🎤 Bài nói» trong bai lam: quay / xem lai / hoan thanh ngay tai day (noiGanQuay o bai_noi.js)
function quizDrawNoi(qz) {
  const n = quizTong(qz), k = qz.idx - qz.qs.length, t = qz.noi.ds[k], da = qz.noi.da[k], cuoi = qz.idx === n - 1;
  const coMay = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const nut = !qz.noi.mo ? '<div class="alert alert-warn" style="margin-top:10px">Đã quá hạn nộp bài nói.</div>'
    : !coMay ? '<div class="alert alert-warn" style="margin-top:10px">Máy này chưa quay được. Em mở bài bằng <b>Chrome</b> (Android, máy tính) hoặc <b>Safari</b> (iPhone) bản mới và cho phép dùng camera, micro nhé.</div>'
    : `<button type="button" class="btn ${da ? "" : "btn-gold"} btn-block btn-lg" data-act="noiQuay" data-i="${k}" style="margin-top:10px">${da ? "🔁 Quay lại" : t.ghi === "am_thanh" ? "🔴 Bấm để ghi âm" : "🔴 Bấm để quay"}</button>`;
  app.innerHTML = `<div class="page${qz.th ? " th" : ""}">
  <div class="sticky-top">
    <div class="top"><span class="ttl">${qz.mode === "exam" ? "📝" : "📘"} ${esc(qz.title)}</span>
      ${quizShowTimer(qz) ? '<span class="timer" id="timer">⏱ --:--</span>' : ""}</div>
    <div class="bar" style="margin-bottom:14px"><i id="prog"></i></div>
  </div>
  <div class="muted small" style="margin:0 0 8px"><span class="badge ${qz.mode === "exam" ? "exam" : "hw"}" style="margin-right:6px">${qz.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span>Câu ${qz.idx + 1} / ${n} · <span id="cnt"></span><span class="chang">🎤 Nói</span></div>
  <div class="th">${noiTheHtml(t, k, da, nut)}</div>
  <div class="card">
    <div class="nav">
      <button class="btn" data-act="prev">← Câu trước</button>
      ${cuoi ? '<button class="btn btn-gold" data-act="askSubmit">Nộp bài ✔</button>' : '<button class="btn btn-primary" data-act="next">Câu sau →</button>'}
    </div>
    ${quizDots(qz)}
  </div>
  ${cuoi ? "" : '<button class="btn btn-gold btn-block" data-act="askSubmit">Nộp bài ✔</button>'}
  </div>`;
  quizCounters(qz);
  quizTick(qz);
}
function fmtClock(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ":" + pad(m) : pad(m)) + ":" + pad(x);
}
function quizShowTimer(qz) {
  const r = quizRemain(qz);
  return r !== null && (qz.mode === "exam" || r < 3600e3);
}
// Luot on: 1 cau / man, chon xong phan hoi ngay; sai thi chon lai toi khi dung (diem = lan chon dau, server giu)
// «Giai thich tung cau»: moi cau chon 1 lan (khoa), hien ngay dung / sai + dap an + giai thich; diem = lua chon dau
async function onChon(qz, k) {
  const q = qz.qs[qz.idx], o = qz.on;
  if (o.xong[q.qi] || o.dang) return;
  o.dang = true;
  try {
    const r = await api("tra_loi_cau", { p_attempt_id: qz.id, p_qi: q.qi, p_k: k });
    o.xong[q.qi] = true; o.chon[q.qi] = r.chon; o.dap_an[q.qi] = r.dap_an; o.gt[q.qi] = r.giai_thich;
  } catch (e) {
    if (/hết giờ|hết hạn/.test(e.message)) { o.dang = false; quizSubmit(qz, true); return; }
    toast(e.message, 4000);
  } finally { o.dang = false; }
  quizDraw(qz);
}
function onPhanHoi(qz, q) {
  const o = qz.on, n = qz.qs.length, conLai = qz.qs.filter((x) => !o.xong[x.qi]).length, noiCon = qz.noi ? qz.noi.ds.findIndex((_, k) => !qz.noi.da[k]) : -1;
  if (!o.xong[q.qi]) return '<p class="small muted center" style="margin:8px 0 0">Chọn đáp án — mỗi câu chỉ chọn <b>1 lần</b>, chọn xong em biết ngay đúng hay chưa.</p>';
  const dung = o.chon[q.qi] === o.dap_an[q.qi];
  const L = q.options.findIndex((x) => x.k === o.dap_an[q.qi]);
  const tiep = qz.qs.findIndex((x, i) => i > qz.idx && !o.xong[x.qi]), vong = qz.qs.findIndex((x) => !o.xong[x.qi]);
  return `<div class="on-fb ${dung ? "dung" : "sai"}"><b>${dung ? "✅ Đúng rồi!" : "❌ Chưa đúng."}</b>
      ${dung || L < 0 ? "" : `<div style="margin-top:6px">Đáp án đúng: <b>${["dien_chu", "go_tu", "sap_xep"].includes(q.loai) ? "" : LETTERS[L] + ". "}${optNgan(q.options[L])}</b></div>`}
      ${o.gt[q.qi] ? `<div style="margin-top:6px">💡 ${fmt(o.gt[q.qi])}</div>` : ""}</div>
    ${conLai ? `<button class="btn btn-primary btn-block btn-lg" data-act="onTiep" data-i="${tiep >= 0 ? tiep : vong}">Câu tiếp →</button>`
      : noiCon >= 0 ? `<div class="on-fb dung" style="text-align:center"><b>🎉 Em đã làm xong ${n} câu trắc nghiệm!</b><div>Còn phần nói nữa nhé.</div></div><button class="btn btn-gold btn-block btn-lg" data-act="onTiep" data-i="${n + noiCon}">🎤 Sang bài nói →</button>`
      : `<div class="on-fb dung" style="text-align:center"><b>🎉 Em đã làm xong cả ${n} câu!</b></div><button class="btn btn-gold btn-block btn-lg" data-act="doSubmit">Nộp bài ✔</button>`}`;
}
// Dai vang: dang mo trong Zalo ma bai co phan nghe -> moi mo bang Chrome / Safari (Android: nut mo Chrome; iPhone: huong dan ⋯)
function zaloDai(holder) {
  const qs = holder.qs || holder.questions || [];
  if (!LA_ZALO || !((holder.am_thanh || []).length || qs.some((q) => q.loi_nghe || q.nghe_doan))) return "";
  const h = (location.hash || "#/").replace(/^#\/quiz\/(\d+)/, "#/start/$1"), url = location.origin + "/?mo_bai=" + encodeURIComponent(h);
  const android = /Android/i.test(navigator.userAgent || "");
  const nut = android ? `<a class="btn btn-sm btn-gold" href="intent://${location.host}/?mo_bai=${encodeURIComponent(h)}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end">Mở bằng Chrome</a>`
    : `<span>Bấm <b>⋯</b> ở góc trên → <b>Mở bằng trình duyệt</b>.</span>`;
  return `<div class="alert alert-warn zalo-dai">🎧 Bài có phần nghe. Nếu Zalo không phát được tiếng, mở bài bằng ${android ? "Chrome" : "Safari"}: ${nut}
    <button type="button" class="btn btn-sm" data-act="chepLink" data-link="${esc(url)}">📋 Chép link</button></div>`;
}
function quizDraw(qz) {
  if (qz.noi && qz.idx >= qz.qs.length) return quizDrawNoi(qz);
  if (qz.on) return onDraw(qz);
  const q = qz.qs[qz.idx], n = quizTong(qz), last = thNhom(qz, qz.idx)[1] === n - 1;
  const chang = qz.th && q.chang ? `<span class="chang">⭐ Chặng ${q.chang} / ${Math.max(...qz.qs.map((x) => x.chang || 0))}</span>` : "";
  app.innerHTML = `<div class="page${qz.th ? " th" : ""}">
  <div class="sticky-top">
    <div class="top"><span class="ttl">${qz.mode === "exam" ? "📝" : "📘"} ${esc(qz.title)}</span>
      ${quizShowTimer(qz) ? '<span class="timer" id="timer">⏱ --:--</span>' : ""}</div>
    <div class="bar" style="margin-bottom:14px"><i id="prog"></i></div>
  </div>
  ${zaloDai(qz)}<div class="card">
    <div class="muted small"><span class="badge ${qz.mode === "exam" ? "exam" : "hw"}" style="margin-right:6px">${qz.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span>Câu ${qz.idx + 1} / ${n} · <span id="cnt"></span>${chang}</div>
    ${qz.th ? thLenh(q) : q.instruction ? `<div class="q-instr" style="margin-top:10px">${fmt(q.instruction)}</div>` : ""}
    ${ngheHtml(qz, q)}${qz.th ? thNgheNut(qz, q) : ""}${thTruoc(q)}
    ${((qz.th || qz.c2) && thThan(qz, q, (o) => (qz.answers[q.qi] === o.k ? "sel" : ""), false)) || `<div class="q-text">${fmtDe(q.question, q.stt)}</div>
    <div class="${optsCls(q, "opts")}">${q.options.map((o, i) => `<button class="opt ${qz.answers[q.qi] === o.k ? "sel" : ""}" data-act="pick" data-k="${o.k}"><span class="L">${LETTERS[i]}</span><span>${optND(o)}</span></button>`).join("")}</div>`}
    <div class="nav">
      <button class="btn" data-act="prev" ${qz.idx === 0 ? "disabled" : ""}>← Câu trước</button>
      ${last ? '<button class="btn btn-gold" data-act="askSubmit">Nộp bài ✔</button>' : '<button class="btn btn-primary" data-act="next">Câu sau →</button>'}
    </div>
    ${quizDots(qz)}
  </div>
  ${last ? "" : '<button class="btn btn-gold btn-block" data-act="askSubmit">Nộp bài ✔</button>'}
  </div>`;
  quizCounters(qz);
  quizTick(qz);
  Object.keys(qz.au || {}).forEach((i) => ngheVe(qz, i));
}
function onDraw(qz) {
  const q = qz.qs[qz.idx], n = quizTong(qz), o = qz.on, xong = o.xong[q.qi];
  app.innerHTML = `<div class="page${qz.th ? " th" : ""}">
  <div class="sticky-top">
    <div class="top"><span class="ttl">💡 ${esc(qz.title)}</span>${quizShowTimer(qz) ? '<span class="timer" id="timer">⏱ --:--</span>' : ""}</div>
    <div class="bar" style="margin-bottom:14px"><i id="prog"></i></div>
  </div>
  ${zaloDai(qz)}<div class="card">
    <div class="muted small"><span class="badge gold" style="margin-right:6px">💡 Giải thích từng câu</span>Câu ${qz.idx + 1} / ${n} · <span id="cnt"></span></div>
    ${qz.th ? thLenh(q) : q.instruction ? `<div class="q-instr" style="margin-top:10px">${fmt(q.instruction)}</div>` : ""}
    ${ngheHtml(qz, q)}${qz.th ? thNgheNut(qz, q) : ""}${thTruoc(q)}
    ${((qz.th || qz.c2) && thThan(qz, q, (x) => (xong ? (x.k === o.dap_an[q.qi] ? "right" : x.k === o.chon[q.qi] ? "wrong" : "") : ""), xong)) || `<div class="q-text">${fmtDe(q.question, q.stt)}</div>
    <div class="${optsCls(q, "opts")}">${q.options.map((x, i) => {
      const cls = xong ? (x.k === o.dap_an[q.qi] ? "right" : x.k === o.chon[q.qi] ? "wrong" : "") : "";
      return `<button class="opt ${cls}" data-act="pick" data-k="${x.k}" ${xong ? "disabled" : ""}><span class="L">${LETTERS[i]}</span><span>${optND(x)}${xong && x.k === o.chon[q.qi] ? " <i class='small'>(em chọn)</i>" : ""}</span></button>`;
    }).join("")}</div>`}
    ${onPhanHoi(qz, q)}
    <div class="nav" style="margin-top:12px">
      <button class="btn" data-act="prev" ${qz.idx === 0 ? "disabled" : ""}>← Câu trước</button>
      <button class="btn" data-act="next" ${qz.idx === n - 1 ? "disabled" : ""}>Câu sau →</button>
    </div>
    ${quizDots(qz)}
  </div>
  <button class="btn btn-ghost btn-block" data-act="askSubmit">Nộp bài ✔</button>
  </div>`;
  ACT.onTiep = (b) => {
    const i = Number(b.dataset.i), c = q.chang, c2 = (qz.qs[i] || {}).chang;
    const di = () => { qz.idx = i; thDungDoc(); quizDraw(qz); window.scrollTo(0, 0); };
    if (qz.th && c && c2 && c2 !== c && i > qz.idx) thMung(c, di); else di();
  };
  quizCounters(qz);
  quizTick(qz);
  Object.keys(qz.au || {}).forEach((i) => ngheVe(qz, i));
}
function quizCounters(qz) {
  const a = quizAnswered(qz) + quizNoiXong(qz), n = quizTong(qz);
  const c = document.getElementById("cnt"), p = document.getElementById("prog");
  if (c) c.textContent = `đã làm ${a}/${n}`;
  if (p) p.style.width = (a / n) * 100 + "%";
  const dot = app.querySelectorAll(".dots button")[qz.idx];
  if (dot && qz.idx < qz.qs.length) dot.classList.toggle("done", qz.answers[qz.qs[qz.idx].qi] !== undefined);
}
function quizTick(qz) {
  if (qz.done) return;
  const r = quizRemain(qz);
  if (r === null) return;
  const el = document.getElementById("timer");
  if (el) { el.textContent = "⏱ " + fmtClock(r); el.classList.toggle("warn", r < 60e3); }
  if (r <= 0 && !qz.submitting) {
    closeSheet();
    toast("Hết giờ! Bài được nộp tự động.", 4000);
    quizSubmit(qz, true);
  }
}
async function quizSave(qz) {
  if (!qz.dirty || qz.submitting || qz.done || qz.saving) return;
  qz.saving = true;
  try {
    const r = await api("save_progress", { p_attempt_id: qz.id, p_answers: qz.answers, p_leave_count: qz.leave });
    qz.dirty = false;
    if (r.submitted) quizSubmit(qz, true);
  } catch (e) { /* lan sau luu tiep; da co ban luu tren may */ } finally { qz.saving = false; }
}
// Moi hop bat len: co nut ✕ (neu noi dung chua co), bam nen toi / phim Esc de dong. opt.khoa: khong cho dong (vd dang nop bai).
let sheetBan = null;  // chuoi hoi xac nhan khi dang tai do (vd tai file nghe)
function openSheet(html, opt) {
  closeSheet();
  const khoa = opt && opt.khoa;
  const div = document.createElement("div");
  div.className = "sheet-bg"; div.id = "sheet"; div.dataset.act = "closeSheet";
  if (khoa) div.dataset.khoa = "1";
  const coX = /data-act="closeSheet"[^>]*>\s*✕/.test(html);
  div.innerHTML = `<div class="sheet" data-act="noop" role="dialog" aria-modal="true">${khoa || coX ? "" : '<button type="button" class="icon-btn sheet-x" data-act="closeSheet" aria-label="Đóng">✕</button>'}${html}</div>`;
  document.body.appendChild(div);
  return div;
}
function closeSheet() { const s = document.getElementById("sheet"); if (s) s.remove(); sheetBan = null; }
// Dong do nguoi dung bam ✕ / nen / Esc / «Đóng»
function dongSheet() {
  const s = document.getElementById("sheet");
  if (!s || s.dataset.khoa) return;
  if (sheetBan && !confirm(sheetBan)) return;
  closeSheet();
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.getElementById("sheet")) { e.preventDefault(); dongSheet(); } });
function quizAskSubmit(qz) {
  const miss = qz.qs.length - quizAnswered(qz), noiCon = qz.noi ? qz.noi.ds.length - quizNoiXong(qz) : 0;
  openSheet(`<h2>Nộp bài?</h2>
    ${miss ? `<div class="alert alert-warn">Em còn <b>${miss} câu</b> chưa làm.</div>` : noiCon ? "" : '<p class="muted">Em đã làm hết tất cả các câu.</p>'}
    ${noiCon ? `<div class="alert alert-warn">🎤 Em chưa quay <b>${noiCon} bài nói</b>. Nộp luôn thì em vẫn quay được sau, ở trang kết quả.</div>` : ""}
    <p class="small muted">Sau khi nộp sẽ không sửa được nữa.</p>
    <div class="row" style="flex-wrap:nowrap"><button class="btn grow" data-act="closeSheet">Làm tiếp</button>
    <button class="btn btn-gold grow" data-act="doSubmit">Nộp bài</button></div>`);
}
async function quizSubmit(qz, auto) {
  if (qz.submitting || qz.done) return;
  qz.submitting = true;
  quizLocal(qz);
  openSheet(`<div style="text-align:center">${spinner()}<p>Đang nộp bài…</p></div>`, { khoa: true });
  try {
    const r = await api("submit_attempt", { p_attempt_id: qz.id, p_answers: qz.answers, p_leave_count: qz.leave });
    qz.done = true;
    LS.del(qz.key);
    r.auto = !!auto; r.th = qz.th;
    S.lastResult = r; S.home = null;
    closeSheet();
    go("#/result");
  } catch (e) {
    qz.submitting = false;
    openSheet(`<h2>Chưa nộp được bài</h2>${errBox(e)}
      <p class="small muted">Bài làm của em vẫn được lưu trên máy này. Hãy kiểm tra mạng rồi bấm nộp lại.</p>
      <button class="btn btn-gold btn-block btn-lg" data-act="doSubmit">Nộp lại</button>`);
    if (auto) setTimeout(() => { if (!qz.done && !qz.submitting) quizSubmit(qz, true); }, 10000);
  }
}

function sResult() {
  const r = S.lastResult;
  if (!r) return go("#/");
  const v = Number(r.score);
  const msg = v >= 9 ? "Xuất sắc! 🌟" : v >= 8 ? "Giỏi lắm! 👏" : v >= 6.5 ? "Khá tốt, cố gắng thêm nhé!" : v >= 5 ? "Đạt. Em xem lại các câu sai nhé." : "Em cần ôn lại bài này.";
  const sao = r.th ? thSao(r.correct, r.total) : null;
  app.innerHTML = sShell("home", (sao ? `<div class="card center sao-kq">${r.auto ? '<p><span class="badge gold">⏰ Hết giờ, bài đã được nộp tự động</span></p>' : ""}
      <div class="muted">${esc(r.title)}</div><div class="sao-to">${sao.html}</div><h2>${sao.khen}</h2>
      <p class="muted">Con đúng ${r.correct} / ${r.total} câu</p></div><div id="noiVao"></div><div id="ican"></div>` : '<div id="noiVao"></div>') + `<div class="card center ${sao ? "hidden" : ""}">
      ${r.auto ? '<p><span class="badge gold">⏰ Hết giờ, bài đã được nộp tự động</span></p>' : ""}
      <div class="logo-emoji">${v >= 8 ? "🏆" : v >= 5 ? "👍" : "📚"}</div>
      <div class="muted">${esc(r.title)}</div>
      <div class="big-score ${scoreCls(v)}" style="margin:12px 0 4px">${fmtScore(v)}</div>
      <div class="muted">điểm</div>
      <p><b>Đúng ${r.correct}/${r.total} câu</b></p>
      ${r.muc_dat ? "" : `<h2 style="margin-bottom:0">${msg}</h2>`}</div>
    ${r.kieu === "on" ? '<p class="small muted center">Điểm tính theo <b>lựa chọn đầu tiên</b> của mỗi câu.</p>' : ""}
    ${r.muc_dat ? (r.dat_lan_nay ? `<div class="alert alert-ok" style="font-size:17px;text-align:center">🎉 <b>Em đã đạt yêu cầu!</b> Em đúng ${r.correct}/${r.total} câu, đạt ${Math.round(r.correct * 100 / Math.max(r.total, 1))}% (cô yêu cầu ${r.muc_dat}%).</div>`
      : `<div class="alert alert-warn" style="font-size:17px;text-align:center">Em đúng <b>${r.correct}/${r.total}</b> câu, đạt <b>${Math.round(r.correct * 100 / Math.max(r.total, 1))}%</b> — cô yêu cầu <b>${r.muc_dat}%</b>.${r.dat ? "<br>Em đã đạt ở lần làm trước rồi." : r.can_retry ? "<br><b>Em hãy làm lại bài nhé!</b>" : "<br>Em đã <b>hết lượt làm</b> bài này. Em hỏi cô nhé."}</div>
        ${!r.dat && r.can_retry ? `<a class="btn btn-gold btn-block btn-lg" href="#/start/${r.assignment_id}" style="margin-bottom:12px">🔁 Làm lại bài</a>` : ""}`) : ""}
    ${r.muc_dat && !r.dat && r.khi_chua_dat === "diem" && r.kieu !== "on" ? '<p class="small muted center">Đạt yêu cầu rồi em sẽ xem được giải thích từng câu.</p>'
      : r.muc_dat && !r.dat && r.khi_chua_dat === "cau_sai" && !r.vao_nhanh ? `<a class="btn btn-primary btn-block btn-lg" href="#/review/${r.attempt_id}">📖 Xem câu nào em làm sai ➜</a>`
      : r.can_review ? `<a class="btn btn-primary btn-block btn-lg" href="#/review/${r.attempt_id}">📖 Xem lại bài làm + giải thích ➜</a>`
      : r.xem_mot_phan ? `<a class="btn btn-primary btn-block btn-lg" href="#/review/${r.attempt_id}">📖 Xem các câu em làm đúng ➜</a>
        <p class="small muted center" style="margin:6px 0 0">Đáp án đầy đủ cô mở sau hạn nộp${r.han ? " (" + fmtDT(r.han) + ")" : ""}.</p>`
      : r.vao_nhanh ? '<div class="alert alert-ok">Em đã nộp bài ✔ Muốn xem lại bài làm, em đăng nhập bằng mã và mật khẩu nhé.</div>'
      : '<div class="alert alert-ok">Cô sẽ mở đáp án sau. Em xem lại ở mục <b>📊 Kết quả</b> nhé.</div>'}
    ${r.can_retry && !(r.muc_dat && !r.dat) ? `<a class="btn btn-block btn-lg" href="#/start/${r.assignment_id}" style="margin-top:12px">🔁 Làm lại cả bài</a>` : ""}
    ${S.user && S.user.vao_nhanh ? "" : '<a class="btn btn-block btn-lg" href="#/luyen" style="margin-top:12px">⭐ Xem sao của em · ôn lại câu sai</a>'}
    <a class="btn btn-ghost btn-block" href="#/" style="margin-top:12px">Về trang chủ</a>`);
  if (r.th) thICan(r.attempt_id);
  noiVao(r.attempt_id);   // ca phien «vao nhanh» (lop nho hay dung) cung quay bai noi
}

function reviewHtml(d, onlyWrong) {
  if (d.am_thanh) ngheChuanBi(d, d.am_thanh, null);
  if (!d.doanTep) d.doanTep = new Set(d.questions.filter((q) => q.nghe_doan).map((q) => q.nghe_doan.tep));
  return d.questions.map((q, i) => {
    if (q.dung === true && q.options === undefined) {  // chua dat + «danh dau cau sai»: cau dung chi bao dung
      if (onlyWrong) return "";
      return `<div class="card review"><div class="row between" style="margin-bottom:6px"><b>Câu ${i + 1}</b><span class="badge hw">Đúng</span></div>
        ${q.instruction ? `<div class="q-instr">${fmt(q.instruction)}</div>` : ""}${thTruoc(q)}<div class="q-text" style="font-size:17px">${fmtDe(q.question, q.stt)}</div></div>`;
    }
    if (q.dung === false && q.options === undefined) {  // truoc han / chua dat: cau sai chi «chua dung», khong lo dap an
      if (onlyWrong === "dung") return "";
      return `<div class="card review wrong"><div class="row between" style="margin-bottom:6px"><b>Câu ${i + 1}</b><span class="badge exam">${q.trong ? "Bỏ trống" : "Chưa đúng"}</span></div>
        ${q.instruction ? `<div class="q-instr">${fmt(q.instruction)}</div>` : ""}${thTruoc(q)}
        <div class="q-text" style="font-size:17px">${fmtDe(q.question, q.stt)}</div>
        <div class="small muted">🔒 ${d.chua_dat ? "Em làm lại bài cho đạt yêu cầu rồi xem đáp án và giải thích nhé." : "Đáp án và giải thích câu này cô mở sau hạn nộp."}</div></div>`;
    }
    if (q.loai === "dien_chu") {
      const ok2 = q.chosen === q.correct, tu = thTu(q);
      if (onlyWrong && ok2) return "";
      let j = 0;
      const cau = esc(plain(q.question)).replace(/_/g, () => `<b class="dung">${esc(tu[j++] || "")}</b>`);
      return `<div class="card review ${ok2 ? "" : "wrong"}"><div class="row between" style="margin-bottom:6px"><b>Câu ${i + 1}</b>${ok2 ? '<span class="badge hw">Đúng</span>' : `<span class="badge exam">${q.chosen === null || q.chosen === undefined ? "Bỏ trống" : "Chưa đúng"}</span>`}</div>
        ${thLenh(q)}${thTruoc(q)}<div class="q-text">${cau}</div>${q.explanation ? `<div class="explain"><b>💡 Giải thích</b><div>${fmt(q.explanation)}</div></div>` : ""}</div>`;
    }
    if (q.loai === "go_tu" || q.loai === "sap_xep") {   // muc 29: chi hien dap an dung (chu em go / thu tu em xep khong luu tren may chu)
      const ok2 = q.chosen === q.correct, dung = q.loai === "go_tu" ? (q.dap_an_go || [thTu(q)]).join(" / ") : thTu(q);
      if (onlyWrong && ok2) return "";
      return `<div class="card review ${ok2 ? "" : "wrong"}"><div class="row between" style="margin-bottom:6px"><b>Câu ${i + 1}</b>${ok2 ? '<span class="badge hw">Đúng</span>' : `<span class="badge exam">${q.chosen === null || q.chosen === undefined ? "Bỏ trống" : "Chưa đúng"}</span>`}</div>
        ${thLenh(q)}${thNgheNut(d, q)}${thTruoc(q)}${plain(q.question).trim() ? `<div class="q-text">${esc(plain(q.question))}</div>` : ""}${q.goi_y ? `<div class="go-nghia">💡 ${esc(q.goi_y)}</div>` : ""}
        <div class="small">Đáp án đúng: <b class="dung">${esc(dung)}</b></div>${q.explanation ? `<div class="explain"><b>💡 Giải thích</b><div>${fmt(q.explanation)}</div></div>` : ""}</div>`;
    }
    const ok = q.chosen === q.correct;
    if (onlyWrong && ok) return "";
    return `<div class="card review ${ok ? "" : "wrong"}">
      <div class="row between" style="margin-bottom:6px"><b>Câu ${i + 1}</b>${ok ? '<span class="badge hw">Đúng</span>' : q.chosen === null || q.chosen === undefined ? '<span class="badge exam">Bỏ trống</span>' : '<span class="badge exam">Sai</span>'}</div>
      ${q.loai ? thLenh(q) : q.instruction ? `<div class="q-instr">${fmt(q.instruction)}</div>` : ""}
      ${d.am_thanh ? ngheHtml(d, q) : ""}${q.loai ? thNgheNut(d, q) : ""}${thTruoc(q)}
      <div class="q-text" style="font-size:17px">${fmtDe(q.question, q.stt)}</div>
      <div class="${optsCls(q, "review-opts")}">${q.options.map((o, j) => `<div class="opt static ${o.k === q.correct ? "right" : o.k === q.chosen ? "wrong" : ""}"><span class="L">${LETTERS[j]}</span><span>${optND(o)}${o.k === q.chosen ? " <i class='small'>(đã chọn)</i>" : ""}</span></div>`).join("")}</div>
      ${ok ? (q.explanation ? `<details class="explain-mo" open><summary>💡 Giải thích</summary><div class="explain">${fmt(q.explanation)}</div></details>` : "")
        : `<div class="explain"><div class="small" style="margin-bottom:4px">${q.chosen === null || q.chosen === undefined ? "Em <b>bỏ trống</b> câu này" : `Em chọn: <b class="sai">${LETTERS[q.options.findIndex((o) => o.k === q.chosen)]}. ${optNgan(q.options.find((o) => o.k === q.chosen))}</b>`}
          · Đáp án đúng: <b class="dung">${LETTERS[q.options.findIndex((o) => o.k === q.correct)]}. ${optNgan(q.options.find((o) => o.k === q.correct))}</b></div>
          ${q.explanation ? `<b>💡 Giải thích</b><div>${fmt(q.explanation)}</div>` : '<span class="small muted">Cô chưa thêm giải thích cho câu này.</span>'}</div>`}</div>`;
  }).map((h, i) => (h && d.questions[i].khong_tinh ? h.replace("</b>", "</b> <span class=\"badge\">🚫 Không tính điểm</span>") : h)).join("");   // muc 30
}
async function sReview(id) {
  app.innerHTML = sShell("results", spinner(), { left: backBtn("#/results") });
  ACT.retry = () => route();
  let d;
  try { d = await api("attempt_review", { p_attempt_id: id }); } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/results"); return; }
  let onlyWrong = false;
  const draw = () => {
    app.querySelector("main").innerHTML = `<div class="${laTH(d.questions) ? "th" : ""}"><div class="card center"><div class="logo-emoji">📖</div><h1>${esc(d.title)}</h1>
      <div class="big-score ${scoreCls(d.score)}" style="font-size:52px;margin:8px 0">${fmtScore(d.score)}</div>
      <div class="muted">Đúng ${d.correct}/${d.total} câu · nộp lúc ${fmtDT(d.submitted_at)}</div></div>
      ${d.chua_dat ? `<div class="alert alert-warn">Em chưa đạt yêu cầu ${d.muc_dat}%. Đây là các câu em làm <b>đúng</b> / <b>chưa đúng</b> — em làm lại bài cho đạt rồi xem giải thích nhé!</div>`
        : d.mot_phan ? `<div class="alert alert-ok">Trước hạn nộp em xem được <b>các câu em làm đúng</b> kèm 💡 giải thích. Câu chưa đúng cô mở đáp án sau hạn${d.han ? " (" + fmtDT(d.han) + ")" : ""} — em thử nghĩ lại nhé!</div>`
        : `<label class="check"><input type="checkbox" data-ch="ow" ${onlyWrong ? "checked" : ""}> Chỉ xem câu sai</label>`}
      ${reviewHtml(d, onlyWrong) || '<div class="empty">Không có câu sai nào. Tuyệt vời!</div>'}</div>`;
  };
  ACT["ch:ow"] = (el) => { onlyWrong = el.checked; draw(); Object.keys(d.au || {}).forEach((i) => ngheVe(d, i)); };
  ngheGanNut(d); thGanNut(d);
  cleanup = () => { ngheDung(d); thDungDoc(); };
  draw();
}

/* ---------------- cong hoc sinh: ket qua, tien bo, diem danh, hoc phi ---------------- */
const NGUON = {
  omr: { icon: "📄", nhan: "Phiếu chấm", mau: "#4f6df5" },
  tu_vung: { icon: "🔤", nhan: "Từ vựng", mau: "#1fa971" },
  online: { icon: "💻", nhan: "Online", mau: "#f59e0b" },
  mieng: { icon: "🎤", nhan: "Kiểm tra miệng", mau: "#e5487f" },
  noi: { icon: "🎥", nhan: "Bài nói (video)", mau: "#8b5cf6" },
};
// Tai khoan nhan hoc phi theo khoi (co duyet 11/10/2026)
const NGAN_HANG = {
  nho: { ten: "BIDV", bin: "970418", so: "8600010261", chu: "HKD ANH NGU MS NINH", qr: "qr_bidv.jpg" },
  lon: { ten: "Vietcombank", bin: "970436", so: "3976743002", chu: "TRAN HOAI NGOC", qr: "qr_vcb.jpg" },
};
function nganHang(khoi) { return khoi ? (khoi <= 6 ? NGAN_HANG.nho : NGAN_HANG.lon) : null; }
// Noi dung chuyen khoan: co ma HS de co doi chieu; ngan hang chi nhan chu khong dau, toi da 50 ky tu
function noiDungCK(ma, ten, thangs) {
  const t = thangs.length === 1 ? ` Thang ${Number(thangs[0].slice(5))} ${thangs[0].slice(0, 4)}` : " " + thangs.map((x) => "T" + Number(x.slice(5))).join(" ") + " " + thangs[thangs.length - 1].slice(0, 4);
  const dau = `Hoc phi ${ma} `, sach = boDau(ten).replace(/[^A-Za-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  return (dau + sach.slice(0, Math.max(0, 50 - dau.length - t.length)).trim() + t).slice(0, 50);
}
function boDau(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
}
function tien(n) { return n === null || n === undefined ? "—" : Number(n).toLocaleString("vi-VN") + "đ"; }
function thangVN(t) { const [y, m] = String(t).split("-"); return `Tháng ${Number(m)}/${y}`; }
function ngayVN(iso) { const d = new Date(iso); return `${WD[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; }
function ngayDate(s) { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); }
function diemHien(r) { return r.nguon === "mieng" || r.nguon === "noi" ? `${fmtScore(r.diem10)}<small>★</small>` : fmtScore(r.diem10); }

async function layDash(force) {
  if (!force && S.dash && Date.now() - S.dashAt < 60000) return S.dash;
  S.dash = await api("student_dashboard");
  S.dashAt = Date.now();
  S.user = S.dash.user; LS.set("kt_user", S.user);
  return S.dash;
}
// Khung chung cho 4 tab moi: tai du lieu 1 lan, nut tai lai
async function sDashPage(tab, draw) {
  const refresh = '<button class="btn btn-sm" data-act="refresh" title="Tải lại" aria-label="Tải lại" style="font-size:18px">↻</button>';
  app.innerHTML = sShell(tab, spinner(), { right: refresh });
  ACT.retry = () => route();
  ACT.refresh = async () => { S.dash = null; route(); };
  let d;
  try { d = await layDash(); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  draw(d, app.querySelector("main"));
}

function sResults() {
  let loc = "";
  return sDashPage("results", (d, main) => {
    const ve = () => {
      const all = d.ket_qua;
      const list = loc ? all.filter((r) => r.nguon === loc) : all;
      const tb = list.length ? list.reduce((s, r) => s + Number(r.diem10), 0) / list.length : null;
      const co = Object.keys(NGUON).filter((k) => all.some((r) => r.nguon === k));
      main.innerHTML = `<h1>🏆 Kết quả của em</h1>
        <div class="tiles"><div class="tile"><b>${list.length}</b><span>bài ${loc ? NGUON[loc].nhan.toLowerCase() : "đã làm"}</span></div>
          <div class="tile"><b>${tb === null ? "–" : fmtScore(Math.round(tb * 100) / 100)}</b><span>điểm trung bình (thang 10)</span></div></div>
        ${co.length > 1 ? `<div class="chips"><button class="chip ${loc ? "" : "on"}" data-act="loc" data-k="">Tất cả</button>${co.map((k) =>
          `<button class="chip ${loc === k ? "on" : ""}" data-act="loc" data-k="${k}">${NGUON[k].icon} ${NGUON[k].nhan}</button>`).join("")}</div>` : ""}
        ${list.map((r) => {
          const n = NGUON[r.nguon];
          const tap = r.nguon === "online" ? `data-act="rv" data-id="${r.attempt_id}" data-ok="${r.xem_lai ? 1 : 0}"` : "";
          const meta = [n.nhan + (r.ghi_chu && r.nguon === "online" ? " · " + r.ghi_chu : ""), ngayVN(r.ngay)];
          if (r.tong) meta.push(`đúng ${r.dung ?? "?"}/${r.tong}`);
          return `<div class="card kq ${tap ? "tap" : ""}" ${tap}>
            <span class="kq-ic" style="background:${n.mau}1f">${n.icon}</span>
            <div class="grow"><b>${esc(r.ten)}</b><div class="small muted">${meta.join(" · ")}</div>
              ${(r.nguon === "mieng" || r.nguon === "noi") && r.ghi_chu ? `<div class="quote">${r.nguon === "noi" ? "💬 Cô nhận xét: " : ""}“${esc(r.ghi_chu)}”</div>` : ""}</div>
            <span class="score ${scoreCls(r.diem10)}">${diemHien(r)}</span></div>`;
        }).join("") || '<div class="empty">🌱 Chưa có kết quả nào. Làm bài xong điểm sẽ hiện ở đây.</div>'}`;
    };
    ACT.loc = (el) => { loc = el.dataset.k; ve(); };
    ACT.rv = (el) => { if (el.dataset.ok === "1") go("#/review/" + el.dataset.id); else toast("Cô chưa mở đáp án bài này."); };
    ve();
  });
}

// Bieu do duong SVG tu ve: diem (thang 10) theo thoi gian, cham mau theo nguon
function bieuDo(list) {
  const W = 340, H = 190, L = 26, R = 10, T = 12, B = 26;
  const pts = list.slice(-20);
  if (pts.length < 2) return "";
  const x = (i) => L + (i * (W - L - R)) / (pts.length - 1);
  const y = (v) => T + ((10 - Number(v)) * (H - T - B)) / 10;
  const grid = [0, 5, 8, 10].map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 6}" y="${y(v) + 4}" class="gt" text-anchor="end">${v}</text>`).join("");
  const line = pts.map((p, i) => `${x(i).toFixed(1)},${y(p.diem10).toFixed(1)}`).join(" ");
  const area = `${L},${y(0)} ${line} ${x(pts.length - 1).toFixed(1)},${y(0)}`;
  const dots = pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.diem10).toFixed(1)}" r="5" fill="${NGUON[p.nguon].mau}" stroke="#fff" stroke-width="2"><title>${esc(p.ten)}: ${fmtScore(p.diem10)}</title></circle>`).join("");
  const nhan = [0, pts.length - 1].map((i) => `<text x="${x(i)}" y="${H - 6}" class="gt" text-anchor="${i ? "end" : "start"}">${ngayVN(pts[i].ngay).slice(3)}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Biểu đồ điểm theo thời gian">
    <defs><linearGradient id="gA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f6df5" stop-opacity=".25"/><stop offset="1" stop-color="#4f6df5" stop-opacity="0"/></linearGradient></defs>
    ${grid}<polygon points="${area}" fill="url(#gA)"/><polyline points="${line}" fill="none" stroke="#4f6df5" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${nhan}</svg>`;
}
function sTienBo() {
  return sDashPage("tienbo", (d, main) => {
    const list = d.ket_qua.slice().sort((a, b) => new Date(a.ngay) - new Date(b.ngay));
    const avg = (a) => (a.length ? a.reduce((s, r) => s + Number(r.diem10), 0) / a.length : null);
    const thang = (r) => String(r.ngay).slice(0, 7);
    const thangNay = d.thang_nay;
    const [y, m] = thangNay.split("-").map(Number);
    const thangTruoc = m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`;
    const a1 = avg(list.filter((r) => thang(r) === thangNay)), a0 = avg(list.filter((r) => thang(r) === thangTruoc));
    const xu = a1 !== null && a0 !== null ? a1 - a0 : null;
    const loai = Object.keys(NGUON).map((k) => ({ k, a: avg(list.filter((r) => r.nguon === k)), n: list.filter((r) => r.nguon === k).length })).filter((o) => o.n);
    const tot = list.length ? list.reduce((b, r) => (Number(r.diem10) > Number(b.diem10) ? r : b)) : null;
    main.innerHTML = `<h1>📈 Tiến bộ của em</h1>
      ${list.length < 2 ? '<div class="empty">🌱 Cần ít nhất 2 bài để vẽ biểu đồ. Cố lên nhé!</div>' : `
      <div class="tiles">
        <div class="tile"><b>${a1 === null ? "–" : fmtScore(Math.round(a1 * 10) / 10)}</b><span>điểm TB ${thangVN(thangNay).toLowerCase()}</span></div>
        <div class="tile"><b class="${xu === null ? "" : xu >= 0 ? "up" : "down"}">${xu === null ? "–" : (xu >= 0 ? "▲ " : "▼ ") + fmtScore(Math.abs(Math.round(xu * 10) / 10))}</b><span>so với tháng trước</span></div>
      </div>
      <div class="card"><h3 style="margin-top:0">Điểm 20 bài gần nhất</h3>${bieuDo(list)}
        <div class="legend">${loai.map((o) => `<span><i style="background:${NGUON[o.k].mau}"></i>${NGUON[o.k].nhan}</span>`).join("")}</div></div>
      <div class="card"><h3 style="margin-top:0">Điểm trung bình từng loại</h3>
        ${loai.map((o) => `<div class="hbar"><span class="hl">${NGUON[o.k].icon} ${NGUON[o.k].nhan} <small class="muted">(${o.n} bài)</small></span>
          <div class="bar"><i style="width:${o.a * 10}%;background:${NGUON[o.k].mau}"></i></div><b>${fmtScore(Math.round(o.a * 10) / 10)}</b></div>`).join("")}</div>
      ${tot ? `<div class="card cheer">🌟 Bài tốt nhất: <b>${esc(tot.ten)}</b> — <b>${diemHien(tot)}</b> điểm (${ngayVN(tot.ngay)})</div>` : ""}`}`;
  });
}

/* ---- Phieu nhan xet tuan (dung chung: HS xem, GV xem lich su / ho so). Du lieu do webcam gui, moi truong co the thieu ---- */
function nxNgay(d) { return d ? String(d).slice(8, 10) + "/" + String(d).slice(5, 7) : ""; }
function nxTheHtml(n, tieuDe) {
  const d = n.noi_dung || {}, tk = d.thong_ke || {}, di = d.diem || {};
  const ds = (a) => (Array.isArray(a) ? a.filter((x) => x !== null && x !== undefined && String(x).trim() !== "") : []);
  const so = (v) => (v === null || v === undefined || v === "" ? "—" : esc(v));
  const kq = ds(d.ket_qua);
  return `<div class="card nx">
    <div class="row between" style="gap:8px;flex-wrap:wrap"><h3 style="margin:0">${tieuDe ? esc(tieuDe) + " · " : ""}Tuần ${nxNgay(n.tuan_tu)} – ${nxNgay(n.tuan_den)}/${String(n.tuan_den || "").slice(0, 4)}</h3>
      <span>${d.thai_do === "tot" ? '<span class="badge hw">😊 Thái độ tốt</span>' : d.thai_do === "can_co_gang" ? '<span class="badge gold">💪 Cần cố gắng</span>' : ""}${n.cong_khai === false ? ' <span class="badge">Nháp (HS chưa thấy)</span>' : ""}</span></div>
    ${Object.keys(tk).length ? `<div class="nx-so">
      ${tk.tong_buoi !== undefined ? `<div><b>${so(tk.co_mat)}/${so(tk.tong_buoi)}</b><span>buổi có mặt</span></div>` : ""}
      ${tk.online_giao !== undefined ? `<div><b>${so(tk.online_giao - (tk.chua_lam || 0))}/${so(tk.online_giao)}</b><span>bài online đã làm</span></div>` : ""}
      ${tk.tren_lop !== undefined ? `<div><b>${so(tk.tren_lop)}</b><span>bài trên lớp</span></div>` : ""}
      ${di.chuyen_can !== undefined ? `<div><b>${so(di.chuyen_can)}</b><span>điểm chuyên cần</span></div>` : ""}
      ${di.bt_online !== undefined ? `<div><b>${so(di.bt_online)}</b><span>điểm BT online</span></div>` : ""}
      ${di.thai_do !== undefined ? `<div><b>${so(di.thai_do)}</b><span>điểm thái độ</span></div>` : ""}</div>` : ""}
    ${kq.length ? `<div class="section-title" style="margin-top:10px">Kết quả trong tuần</div>${kq.map((k) => `<div class="nx-kq"><div class="row between"><span><b>${esc(k.ten || "")}</b>${k.chuyen_de ? ` <span class="small muted">· ${esc(k.chuyen_de)}</span>` : ""}</span>
        <b class="score ${scoreCls(k.diem)}">${k.diem === null || k.diem === undefined ? "—" : fmtScore(k.diem)}</b></div>
        ${k.tong ? `<div class="small muted">Đúng ${so(k.dung)}/${so(k.tong)}${ds(k.phan).length ? " · " + ds(k.phan).map((x) => `${esc(x.ten || "")} ${so(x.dung)}/${so(x.tong)}`).join(" · ") : ""}</div>` : ""}</div>`).join("")}` : ""}
    ${ds(d.kien_thuc).length ? `<div class="section-title" style="margin-top:10px">Kiến thức đã học</div><ul class="nx-ds">${ds(d.kien_thuc).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${ds(d.bai_tap).length ? `<div class="section-title" style="margin-top:10px">Bài tập về nhà</div><ul class="nx-ds">${ds(d.bai_tap).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${ds(d.gop_y_thai_do).length ? `<div class="section-title" style="margin-top:10px">Góp ý thái độ</div><ul class="nx-ds">${ds(d.gop_y_thai_do).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${d.nhan_xet ? `<div class="explain" style="margin-top:10px">💬 <b>Cô nhắc nhở:</b> ${esc(d.nhan_xet).replace(/\n/g, "<br>")}</div>` : ""}
  </div>`;
}
function nxCss() {
  if (document.getElementById("nxCss")) return;
  const st = document.createElement("style");
  st.id = "nxCss";
  st.textContent = `.nx-so { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 8px; margin-top: 10px; }
    .nx-so div { background: #f4f7ff; border-radius: 12px; padding: 8px; text-align: center; } .nx-so b { display: block; font-size: 20px; color: var(--pri-d); } .nx-so span { font-size: 12.5px; color: var(--muted); }
    .nx-kq { padding: 6px 0; border-bottom: 1px solid #eef1f8; } .nx-ds { margin: 4px 0 0; padding-left: 20px; }`;
  document.head.appendChild(st);
}
// Bao cao thang (dung chung: HS xem, GV xem / in). b = ket qua _bao_cao_thang
// Bieu do diem trong thang (1 duong, thang 0-10). Bam / di chuot vao cham de xem bai
function bcBieuDo(ds) {
  if (!ds || ds.length < 2) return "";
  const W = 600, H = 190, L = 30, R = 34, T = 16, D = 34, X = (i) => L + (i * (W - L - R)) / (ds.length - 1), Y = (v) => T + ((10 - v) * (H - T - D)) / 10, cuoi = ds[ds.length - 1];
  const NG = { omr: "Phiếu giấy", tu_vung: "Từ vựng", online: "Online" };
  return `<div class="section-title" style="margin-top:10px">Điểm từng bài trong tháng</div><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Biểu đồ điểm ${ds.length} bài trong tháng">
    ${[0, 5, 10].map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e8f5"/><text x="${L - 8}" y="${Y(v) + 5}" text-anchor="end" font-size="14" fill="#6b7694">${v}</text>`).join("")}
    <polyline fill="none" stroke="#3a55d8" stroke-width="2.5" stroke-linejoin="round" points="${ds.map((d, i) => `${X(i)},${Y(d.diem)}`).join(" ")}"/>
    ${ds.map((d, i) => `<g><title>${nxNgay(d.ngay)} · ${NG[d.nguon] || ""}: ${fmtScore(d.diem)} điểm</title><circle cx="${X(i)}" cy="${Y(d.diem)}" r="14" fill="transparent"/><circle cx="${X(i)}" cy="${Y(d.diem)}" r="5" fill="#3a55d8" stroke="#fff" stroke-width="2"/></g>`).join("")}
    <text x="${W - R + 9}" y="${Y(cuoi.diem) + 5}" font-size="15" font-weight="700" fill="#1f2a44">${fmtScore(cuoi.diem)}</text>
    <text x="${L}" y="${H - 8}" font-size="13" fill="#6b7694">${nxNgay(ds[0].ngay)}</text><text x="${W - R}" y="${H - 8}" text-anchor="end" font-size="13" fill="#6b7694">${nxNgay(cuoi.ngay)}</text></svg>`;
}
// Thang chua ghi diem danh tren web: khong bao «0 buoi co mat» (phu huynh thac mac), lay so buoi hoc tu hoc phi
function bcCoDD(b) { const dd = b.diem_danh || {}; return !!((dd.co_mat || 0) + (dd.vang || 0)); }
function bcSoBuoi(b) { const n = b.hoc_phi && b.hoc_phi.so_buoi; return n === null || n === undefined ? null : n; }
// «Tang 0,8 diem so voi thang truoc»
function bcSoSanh(b) {
  if (b.diem_tb == null || b.diem_tb_truoc == null) return "";
  const c = Math.round((b.diem_tb - b.diem_tb_truoc) * 10) / 10;
  return c > 0 ? `📈 Tăng ${fmtScore(c)} điểm so với tháng trước` : c < 0 ? `Giảm ${fmtScore(-c)} điểm so với tháng trước` : "Giữ vững so với tháng trước";
}
function bcTheHtml(b, tieuDe) {
  const NG = { omr: "Phiếu chấm", tu_vung: "Từ vựng", online: "Online", mieng: "Kiểm tra miệng", noi: "Bài nói (video)" };
  const dd = b.diem_danh || {}, hp = b.hoc_phi, diem = b.diem || {};
  return `<div class="card nx bc">
    <h3 style="margin:0">${tieuDe ? esc(tieuDe) + " · " : ""}Báo cáo ${esc(thangVN(b.thang).toLowerCase())}</h3>
    <div class="nx-so">
      <div><b class="score ${b.diem_tb === null || b.diem_tb === undefined ? "" : scoreCls(b.diem_tb)}">${b.diem_tb === null || b.diem_tb === undefined ? "—" : fmtScore(b.diem_tb)}</b><span>điểm TB các bài</span></div>
      <div><b>${bcCoDD(b) ? dd.co_mat || 0 : bcSoBuoi(b) ?? "—"}</b><span>${bcCoDD(b) ? "buổi có mặt" : "buổi học"}</span></div>
      <div><b style="${dd.vang ? "color:var(--bad)" : ""}">${bcCoDD(b) ? dd.vang || 0 : "—"}</b><span>buổi vắng${dd.co_phep ? ` (${dd.co_phep} có phép)` : ""}</span></div>
      ${hp ? `<div><b style="font-size:16px">${hp.da_dong ? "✓ Đã đóng" : tien(hp.thanh_tien)}</b><span>học phí${hp.so_buoi !== null && hp.so_buoi !== undefined ? " · " + hp.so_buoi + " buổi" : ""}</span></div>` : ""}</div>
    ${bcSoSanh(b) ? `<p class="small" style="margin:8px 0 0">${bcSoSanh(b)}</p>` : ""}${b.sao || b.on_xong ? `<p class="small" style="margin:6px 0 0">⭐ ${b.sao || 0} sao chăm học · tự học ${b.ngay_hoc || 0} ngày${b.on_xong ? ` · sửa xong ${b.on_xong} câu sai` : ""}</p>` : ""}
    ${bcBieuDo(b.bieu_do)}
    ${Object.keys(diem).length ? `<div class="section-title" style="margin-top:10px">Điểm theo loại bài</div>${Object.entries(diem).map(([k, v]) => `<div class="row between nx-kq"><span>${esc(NG[k] || k)} <span class="small muted">(${v.so_bai} bài)</span></span><b>${k === "mieng" || k === "noi" ? fmtScore(v.tb) + "★" : fmtScore(v.tb)}</b></div>`).join("")}` : '<p class="small muted">Chưa có bài làm trong tháng.</p>'}
    ${dd.ngay_vang && dd.ngay_vang.length ? `<p class="small muted">Vắng: ${dd.ngay_vang.map((n) => esc(nxNgay(n))).join(", ")}</p>` : ""}
    ${(b.nhan_xet_tuan || []).length ? `<div class="section-title" style="margin-top:10px">Nhận xét các tuần</div>${b.nhan_xet_tuan.map((n) => `<div class="nx-kq"><b>Tuần ${nxNgay(n.tuan_tu)} – ${nxNgay(n.tuan_den)}</b>
        ${n.noi_dung && n.noi_dung.thai_do === "tot" ? ' <span class="badge hw">Thái độ tốt</span>' : n.noi_dung && n.noi_dung.thai_do === "can_co_gang" ? ' <span class="badge gold">Cần cố gắng</span>' : ""}${n.cong_khai === false ? ' <span class="badge">Nháp</span>' : ""}
        ${n.noi_dung && n.noi_dung.nhan_xet ? `<div class="small">💬 ${esc(n.noi_dung.nhan_xet)}</div>` : ""}</div>`).join("")}` : ""}
  </div>`;
}
function sNhanXet() {
  nxCss();
  let th = null, bc = null;
  return sDashPage("nhanxet", (d, main) => {
    const ds = d.nhan_xet_tuan || [];
    th = th || d.thang_nay;
    main.innerHTML = `<h1 style="margin-top:0">📝 Nhận xét</h1>
      <div class="section-title">Báo cáo tháng</div>
      <div class="filters"><input class="input" type="month" data-ch="bcThang" value="${esc(th)}" aria-label="Tháng"><button class="btn btn-sm" data-act="bcAnh">🖼 Lưu ảnh báo cáo</button></div><div id="bcKhung">${spinner()}</div>
      <div class="section-title" style="margin-top:14px">Nhận xét theo tuần</div>
      ${ds.length ? ds.map((n) => nxTheHtml(n)).join("") : '<div class="empty">Chưa có nhận xét tuần nào. Cô sẽ gửi nhận xét sau mỗi tuần học.</div>'}`;
    const veBc = async () => {
      const k = document.getElementById("bcKhung");
      bc = null;
      try { bc = await api("my_bao_cao_thang", { p_thang: th }); k.innerHTML = bcTheHtml(bc); } catch (e) { k.innerHTML = errBox(e); }
    };
    ACT.closeSheet = () => closeSheet(); ACT.noop = () => {}; cleanup = closeSheet;
    ACT.bcAnh = (b) => busy(b, async () => {
      if (!bc) return;
      try {
        await taiTep("phieu_anh.js?v=3");
        const bl = await phieuAnh.vePhieu("bao_cao_thang", { ho_ten: d.user.name, lop: d.user.class_name, ma_hs: d.user.code, bao_cao: bc }, th), u = URL.createObjectURL(bl);
        openSheet(`<h2>🖼 Báo cáo ${esc(thangVN(th).toLowerCase())}</h2><p class="small muted">Nhấn giữ vào ảnh để lưu hoặc gửi đi, hoặc bấm nút bên dưới.</p><img src="${u}" alt="Ảnh báo cáo tháng" style="width:100%;border-radius:12px"><a class="btn btn-gold btn-block" style="margin-top:10px" href="${u}" download="bao_cao_${esc(d.user.code)}_${th}.png">⬇ Tải ảnh</a>`);
      } catch (e) { toast(e.message, 4000); }
    });
    ACT["ch:bcThang"] = (el) => { if (el.value) { th = el.value; veBc(); } };
    veBc();
  });
}

function sDiemDanh() {
  let th = null;
  return sDashPage("diemdanh", (d, main) => {
    th = th || d.thang_nay;
    let phep = {};   // ngay -> ly do phu huynh da bao nghi
    main.innerHTML = '<h1>📅 Điểm danh</h1><div id="bvO"></div><div id="ddO"></div>';
    const ve = () => {
      const buoi = d.diem_danh.filter((b) => String(b.ngay).startsWith(th));
      const coMat = buoi.filter((b) => b.co_mat).length, vang = buoi.length - coMat;
      const [y, m] = th.split("-").map(Number);
      const dau = new Date(y, m - 1, 1), soNgay = new Date(y, m, 0).getDate();
      const lech = (dau.getDay() + 6) % 7; // T2 dau tuan
      const theoNgay = {};
      buoi.forEach((b) => { theoNgay[Number(String(b.ngay).slice(8, 10))] = b; });
      let o = '<div class="cal">' + ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => `<div class="cal-h">${t}</div>`).join("");
      for (let i = 0; i < lech; i++) o += "<div></div>";
      for (let n = 1; n <= soNgay; n++) {
        const b = theoNgay[n];
        o += `<div class="cal-d ${b ? (b.co_mat ? "co" : "vang") : ""}">${n}${b ? `<i>${b.co_mat ? "✓" : phep[b.ngay] ? "P" : "✗"}</i>` : ""}</div>`;
      }
      o += "</div>";
      const cach = { qr: "quét QR", tay: "cô điểm danh", khuon_mat: "nhận diện" };
      document.getElementById("ddO").innerHTML = `
        <div class="monthnav"><button class="btn btn-sm" data-act="th" data-d="-1">‹</button><b>${thangVN(th)}</b><button class="btn btn-sm" data-act="th" data-d="1">›</button></div>
        <div class="tiles"><div class="tile"><b style="color:var(--ok)">${coMat}</b><span>buổi có mặt</span></div>
          <div class="tile"><b style="color:${vang ? "var(--bad)" : "var(--pri-d)"}">${vang}</b><span>buổi vắng</span></div></div>
        <div class="card">${o}</div>
        ${buoi.length ? `<div class="card" style="padding:8px 16px">${buoi.slice().sort((a, b) => (a.ngay < b.ngay ? -1 : 1)).map((b) => `
          <div class="dd-row"><span>${b.co_mat ? "✅" : "❌"} <b>${ngayVN(b.ngay)}</b>${b.lop && b.lop !== d.user.class_name ? ` <span class="muted small">${esc(b.lop)}</span>` : ""}</span>
          <span class="small muted">${b.co_mat ? (b.gio_den ? "đến " + esc(b.gio_den) : "") + (b.cach ? " · " + (cach[b.cach] || esc(b.cach)) : "") : phep[b.ngay] ? "nghỉ có phép" : "vắng"}</span></div>`).join("")}</div>`
          : '<div class="empty">Chưa có buổi học nào được ghi trong tháng này.</div>'}`;
    };
    ACT.th = (el) => {
      let [y, m] = th.split("-").map(Number);
      m += Number(el.dataset.d);
      if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
      th = `${y}-${pad(m)}`; ve();
    };
    ve();
    taiTep("ren_luyen.js?v=2").then(() => { const el = document.getElementById("bvO"); if (el) bvKhoi(el, (p) => { phep = p; if (document.getElementById("ddO")) ve(); }); }).catch(() => {});
  });
}

function sHocPhi() {
  return sDashPage("hocphi", (d, main) => {
    const ds = d.hoc_phi;
    const cur = ds.find((f) => f.thang === d.thang_nay) || ds[0];
    let html = "<h1>💰 Học phí</h1>";
    if (!cur) {
      main.innerHTML = html + '<div class="empty">Chưa có thông tin học phí.</div>';
      return;
    }
    html += `<div class="card fee ${cur.da_dong ? "paid" : ""}">
      <div class="row between"><h2 style="margin:0">${thangVN(cur.thang)}</h2>
        ${cur.da_dong ? '<span class="badge hw">✓ Đã đóng</span>' : '<span class="badge exam">Chưa đóng</span>'}</div>
      ${cur.so_buoi !== null ? `<div class="fee-calc"><span>${cur.so_buoi} buổi</span><span>×</span><span>${tien(cur.don_gia)}</span></div>
      <div class="fee-total">${tien(cur.thanh_tien)}</div>` : '<p class="muted">Cô chưa cập nhật số buổi tháng này.</p>'}
      ${cur.da_dong ? `<p class="center muted small" style="margin:0">Cảm ơn ba mẹ! Cô đã nhận học phí${cur.ngay_dong ? " ngày " + ngayVN(cur.ngay_dong) : ""} 💙</p>` : ""}
      ${cur.ghi_chu ? `<p class="small muted">Ghi chú: ${esc(cur.ghi_chu)}</p>` : ""}</div>`;
    const no = ds.filter((f) => !f.da_dong && f.thanh_tien > 0).sort((x, y) => (x.thang < y.thang ? -1 : 1));   // cac thang con phai dong, cu truoc
    if (no.length) html += '<div id="hpCK"></div>';
    const cu = ds.filter((f) => f !== cur);
    if (cu.length) {
      html += `<div class="section-title">Các tháng trước</div><div class="card" style="padding:8px 16px">${cu.map((f) => `
        <div class="dd-row"><span><b>${thangVN(f.thang)}</b> <span class="small muted">${f.so_buoi ?? "?"} buổi</span></span>
        <span>${tien(f.thanh_tien)} ${f.da_dong ? '<span class="badge hw">✓</span>' : '<span class="badge exam">chưa</span>'}</span></div>`).join("")}</div>`;
    }
    main.innerHTML = html;
    ACT.cp = (el) => copyText(el.dataset.v);
    if (no.length) {
      // chon: 1 thang (mac dinh thang dang xem) hoac tat ca cac thang con no. QR tu ve, co san so tien + noi dung
      let chon = no.includes(cur) ? cur.thang : no[no.length - 1].thang;
      const veCK = () => {
        const lay = chon === "het" ? no : no.filter((f) => f.thang === chon), nh = nganHang(lay[lay.length - 1].khoi || d.khoi), k = document.getElementById("hpCK");
        if (!k) return;
        if (!nh) { k.innerHTML = '<div class="alert alert-warn">Chưa xác định được khối lớp của em. Ba mẹ vui lòng liên hệ cô để biết tài khoản nhận học phí.</div>'; return; }
        const soTien = lay.reduce((t, f) => t + Number(f.thanh_tien), 0), noiDung = noiDungCK(d.user.code, d.user.name, lay.map((f) => f.thang));
        k.innerHTML = `<div class="card pay"><h3 style="margin-top:0">Chuyển khoản</h3>
          ${no.length > 1 ? `<div class="chips">${no.map((f) => `<button class="chip ${chon === f.thang ? "on" : ""}" data-act="hpChon" data-t="${f.thang}">Tháng ${Number(f.thang.slice(5))}</button>`).join("")}<button class="chip ${chon === "het" ? "on" : ""}" data-act="hpChon" data-t="het">Cả ${no.length} tháng</button></div>` : ""}
          <div id="hpQR" class="center"></div>
          <div class="pay-row"><span>Số tiền</span><b>${tien(soTien)}</b><button class="btn btn-sm" data-act="cp" data-v="${soTien}">Chép</button></div>
          <div class="pay-row"><span>Nội dung</span><b>${esc(noiDung)}</b><button class="btn btn-sm" data-act="cp" data-v="${esc(noiDung)}">Chép</button></div>
          <div class="pay-row"><span>Ngân hàng</span><b>${nh.ten}</b></div>
          <div class="pay-row"><span>Số tài khoản</span><b>${nh.so}</b><button class="btn btn-sm" data-act="cp" data-v="${nh.so}">Chép</button></div>
          <div class="pay-row"><span>Chủ tài khoản</span><b>${nh.chu}</b></div>
          <p class="small muted" style="margin-bottom:0" id="hpNhac"></p></div>`;
        const q = document.getElementById("hpQR"), nhac = document.getElementById("hpNhac");
        taiTep("qr.js?v=1").then(() => {
          if (!q.isConnected) return;
          const anh = qrCanvas(vietQR(nh, soTien, noiDung), 640).toDataURL("image/png");
          q.innerHTML = `<img class="qr" src="${anh}" alt="Mã QR ${nh.ten} ${tien(soTien)}"><p style="margin:0 0 10px"><a class="btn btn-sm" href="${anh}" download="hoc_phi_${esc(d.user.code)}.png">⬇ Lưu ảnh QR</a></p>`;
          nhac.innerHTML = "Quét mã bằng ứng dụng ngân hàng: <b>số tiền và nội dung đã điền sẵn</b>. Ba mẹ kiểm tra tên chủ tài khoản rồi xác nhận. Đang dùng chính điện thoại này: bấm «Lưu ảnh QR» rồi chọn ảnh trong ứng dụng ngân hàng. Cô xác nhận trong 1–2 ngày.";
        }).catch(() => {   // khong tai duoc bo ve QR -> ma QR cu (khong kem so tien)
          if (!q.isConnected) return;
          q.innerHTML = `<img class="qr" src="${nh.qr}" alt="Mã QR ${nh.ten}">`; nhac.textContent = "Quét mã QR, nhập đúng số tiền và nội dung ở trên. Cô xác nhận trong 1–2 ngày.";
        });
      };
      ACT.hpChon = (b) => { chon = b.dataset.t; veCK(); };
      veCK();
    }
  });
}

function sAccount() {
  const u = S.user;
  app.innerHTML = sShell("account", `<h1>Tài khoản</h1>
    <div class="card"><div class="muted small">Họ và tên</div><b style="font-size:18px">${esc(u.name || "")}</b>
      <div class="grid2" style="margin-top:10px"><div><div class="muted small">Mã học sinh</div><b>${esc(u.code)}</b></div>
      <div><div class="muted small">Lớp</div><b>${esc(u.class_name || "—")}</b></div></div></div>
    ${u.default_password ? '<div class="alert alert-warn">Em đang dùng mật khẩu cô phát. Hãy đổi sang mật khẩu riêng mà em dễ nhớ.</div>' : ""}
    ${passwordForm()}
    <button class="btn btn-danger btn-block" data-act="logout">Đăng xuất</button>`);
  bindPasswordForm();
}

/* ================================================================
 *                           GIAO VIEN
 * ================================================================ */
const SHOW_LABEL = { after_submit: "Ngay sau khi nộp", after_due: "Sau hạn nộp (trước hạn: chỉ xem câu đúng)", never: "Không cho xem" };

// Giao vien bam link bai cua hoc sinh (dang dang nhap tai khoan GV tren may nay)
function tLinkHS(p) {
  const aid = p[0] === "start" && /^\d+$/.test(p[1] || "") ? +p[1] : null;
  app.innerHTML = tShell("home", `<div class="card" style="max-width:560px;margin:0 auto">
    <h2 style="margin-top:0">🔗 Đây là link làm bài của học sinh</h2>
    <p>Máy này đang đăng nhập <b>tài khoản giáo viên</b> nên không mở bài như học sinh được. Link vẫn đúng — học sinh bấm vào sẽ đăng nhập rồi vào thẳng bài.</p>
    <p class="small muted">Muốn tự thử như học sinh: bấm «Đăng xuất» rồi mở lại link (hoặc mở link trong cửa sổ ẩn danh / máy khác) và đăng nhập bằng mã một học sinh.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap">${aid ? `<a class="btn btn-primary" href="#/t/a/${aid}">📊 Xem kết quả bài này</a>` : ""}<a class="btn" href="#/t">▶️ Bài đã giao</a><button class="btn" data-act="tDangXuatThu">Đăng xuất để thử như học sinh</button></div></div>`);
  const h = location.hash;
  ACT.tDangXuatThu = () => { try { sessionStorage.setItem("kt_sau_dn", h); } catch (e) { /* bo */ } doLogout(); };
}
async function tHome() {
  app.innerHTML = tShell("home", spinner());
  ACT.retry = () => route();
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  S.ov = ov;
  datChepLink();
  const quizOf = (a) => ov.quizzes.find((q) => q.id === a.quiz_id);
  const active = ov.assignments.filter((a) => !a.archived), arch = ov.assignments.filter((a) => a.archived);
  const card = (a) => {
    const pct = a.n_target ? Math.round((a.n_done / a.n_target) * 100) : 0;
    return `<a class="card tap" href="#/t/a/${a.id}" style="display:block;text-decoration:none;color:inherit">
      <div class="row between"><span class="badge ${a.mode === "exam" ? "exam" : "hw"}">${a.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span>
        <span class="small muted">${esc(a.class_names || "")}</span></div>
      <h3 style="margin:8px 0 4px">${esc(a.title)}${a.vao_nhanh ? ' <span class="badge gold" title="Cho vào nhanh không mật khẩu">⚡ Vào nhanh</span>' : ""}</h3>
      <div class="small muted">${a.n_questions} câu${a.time_limit_min ? " · " + a.time_limit_min + " phút" : ""}${a.due_at ? " · Hạn " + fmtDT(a.due_at) + (Date.parse(a.due_at) < Date.now() ? " (đã hết)" : "") : ""}${Date.parse(a.open_at) > Date.now() ? " · Mở lúc " + fmtDT(a.open_at) : ""}</div>
      <div class="row" style="margin-top:8px;flex-wrap:nowrap"><div class="bar grow"><i style="width:${pct}%"></i></div><span class="small"><b>${a.n_done}</b>/${a.n_target} đã nộp</span></div>
      ${a.archived ? "" : linkHtml(linkBai(quizOf(a), a.id))}</a>`;
  };
  let html = `<div class="row between" style="margin-bottom:12px"><h1 style="margin:0">Bài đã giao</h1><a class="btn btn-primary" href="#/t/new">+ Giao bài mới</a></div><div id="noiChoDuyet"></div>`;
  if (!ov.classes.length || !ov.quizzes.length) {
    html += `<div class="card"><h2>Bắt đầu</h2><ol style="margin:0;padding-left:20px" class="stack">
      <li>${ov.classes.length ? "✅" : ""} <a href="#/t/classes">Tạo lớp và nhập danh sách học sinh</a></li>
      <li>${ov.quizzes.length ? "✅" : ""} <a href="#/t/q/new">Soạn đề đầu tiên</a></li>
      <li>Giao bài cho lớp</li></ol></div>`;
  }
  html += ov.assignments.length ? '<div class="khoi-o" id="khoiO"></div><div id="dsBai"></div>' : '<div class="empty">Chưa giao bài nào.</div>';
  app.querySelector("main").innerHTML = html;
  // Bai giao theo khoi cua de, giong Kho de: o Khoi 2…9 (+ khoi khac neu co) + «Chua xep khoi»; nho khoi bam lan truoc
  if (ov.assignments.length) {
    const khoaK = (a) => { const q = quizOf(a); return q && q.khoi ? String(q.khoi) : "0"; };
    const demK = {}, tongK = {};
    ov.assignments.forEach((a) => { const k = khoaK(a); tongK[k] = (tongK[k] || 0) + 1; if (!a.archived) demK[k] = (demK[k] || 0) + 1; });
    const dsK = [...new Set(["2", "3", "4", "5", "6", "7", "8", "9", ...Object.keys(tongK).filter((k) => k !== "0")])].sort((a, b) => a - b).concat("0");
    let chonK = LS.get("baiGiaoKhoi");
    if (!dsK.includes(chonK)) chonK = dsK.find((k) => demK[k]) || dsK.find((k) => tongK[k]);
    const veK = () => {
      LS.set("baiGiaoKhoi", chonK);
      document.getElementById("khoiO").innerHTML = dsK.map((k) => `<button type="button" class="khoi-nut ${k === chonK ? "chon" : ""} ${demK[k] ? "" : "rong"}" data-act="chonKhoi" data-k="${k}"><b>${k === "0" ? "Chưa xếp khối" : "Khối " + k}</b><span>${demK[k] || 0} bài</span></button>`).join("");
      const dang = active.filter((a) => khoaK(a) === chonK), luu = arch.filter((a) => khoaK(a) === chonK);
      document.getElementById("dsBai").innerHTML = (dang.map(card).join("") || `<div class="empty">${chonK === "0" ? "Không có bài nào chưa xếp khối." : `Khối ${chonK} chưa có bài đang giao.`}</div>`)
        + (luu.length ? `<details class="box"><summary>Đã lưu trữ (${luu.length})</summary><div style="margin-top:12px">${luu.map(card).join("")}</div></details>` : "");
    };
    ACT.chonKhoi = (b) => { chonK = b.dataset.k; veK(); };
    veK();
  }
  // The «bai noi cho duyet»: khong chan trang; loi hoac khong co bai thi khong hien
  api("t_bai_noi_cho_duyet").then((d) => {
    const o = document.getElementById("noiChoDuyet");
    if (o && d.tong) o.innerHTML = `<a class="card tap noi-cho-the" href="#/t/noi-duyet"><b>🎤 ${d.tong} bài nói chờ cô duyệt</b><span class="small muted">AI đã gợi ý điểm. Học sinh chỉ thấy sau khi cô duyệt ›</span></a>`;
  }).catch(() => {});
}

// Link lam bai de gui nhom lop: de co ma de (tu phan mem cham diem) -> /kiemtra/<ma>; de web -> /baivenha/khoi<X>/<ma_web>; con lai -> link rieng bai giao
function linkBai(quiz, aid) {
  const m = quiz && quiz.ma_de;
  if (m && /^[A-Za-z0-9._-]+$/.test(m)) return location.origin + "/kiemtra/" + m.toLowerCase();
  if (quiz && quiz.ma_web) return location.origin + "/baivenha/" + (quiz.khoi ? "khoi" + quiz.khoi + "/" : "") + quiz.ma_web;
  return location.origin + "/#/start/" + aid;
}
function linkHtml(link) {
  return `<div class="link-bai"><span class="small">🔗 <span class="code">${esc(link.replace(/^https?:\/\//, ""))}</span></span>
    <button class="btn btn-sm" data-act="chepLink" data-link="${esc(link)}">📋 Chép link</button></div>`;
}
function datChepLink() {
  ACT.chepLink = (el) => {
    const l = el.dataset.link;
    const ok = () => toast("Đã chép link — cô dán vào nhóm lớp nhé");
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(l).then(ok, () => prompt("Chép link này:", l));
    else prompt("Chép link này:", l);
  };
}

/* ---------------- giao bai / sua bai giao ---------------- */
async function tAssignForm(id, quizId, thoiGian) {
  app.innerHTML = tShell("home", spinner());
  ACT.retry = () => route();
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const a = id ? ov.assignments.find((x) => x.id === id) : null;
  if (id && !a) { app.querySelector("main").innerHTML = errBox("Không tìm thấy bài giao."); return; }
  if (!id && !ov.quizzes.length) { app.querySelector("main").innerHTML = `<div class="alert alert-warn">Chưa có đề nào. <a href="#/t/q/new">Soạn đề trước</a>.</div>`; return; }
  if (!ov.classes.length) { app.querySelector("main").innerHTML = `<div class="alert alert-warn">Chưa có lớp nào. <a href="#/t/classes">Tạo lớp trước</a>.</div>`; return; }
  const v = a || { mode: "homework", on_tung_cau: false, muc_dat: null, khi_chua_dat: "diem", time_limit_min: thoiGian || null, max_attempts: null, shuffle_questions: true, shuffle_options: true, show_answers: "after_submit", class_ids: [], open_at: new Date().toISOString(), due_at: null };
  const cls = v.class_ids || [];
  app.querySelector("main").innerHTML = `
    <a href="${id ? "#/t/a/" + id : "#/t"}" class="small">‹ Quay lại</a>
    <h1 style="margin-top:8px">${id ? "Sửa cài đặt bài giao" : "Giao bài mới"}</h1>
    <form data-submit="save" style="max-width:640px"><div id="err"></div>
      ${id ? "" : `<div class="field"><label class="f">Đề</label><select class="input" name="quiz" data-ch="quiz">
        ${ov.quizzes.map((q) => `<option value="${q.id}" ${String(q.id) === String(quizId) ? "selected" : ""}>${esc(q.title)} (${q.n_questions} câu)</option>`).join("")}</select></div>`}
      <div class="field"><label class="f">Tên bài (học sinh sẽ thấy)</label><input class="input" name="title" value="${esc(a ? a.title : "")}" placeholder="Để trống = dùng tên đề"></div>
      <div class="field"><label class="f">Chuyên đề (không bắt buộc)</label><input class="input" name="cd" maxlength="120" value="${esc(a && a.chuyen_de ? a.chuyen_de : "")}" placeholder="Ví dụ: Thì hiện tại hoàn thành; Unit 3 – Từ vựng"><div class="small muted">Hiện trên phiếu nhận xét tuần gửi phụ huynh.</div></div>
      ${id ? "" : `<div class="field"><label class="f">Hình thức</label><div class="seg">
        <label><input type="radio" name="mode" value="homework" data-ch="mode" checked>Bài tập về nhà</label>
        <label><input type="radio" name="mode" value="exam" data-ch="mode">Kiểm tra</label></div></div>`}
      <div class="field"><label class="f">Giao cho lớp</label><div class="row">
        ${ov.classes.map((c) => `<label class="check" style="margin-right:12px"><input type="checkbox" name="cls" value="${c.id}" ${cls.includes(c.id) ? "checked" : ""}>${esc(c.name)} <span class="faint small">(${c.n_students})</span></label>`).join("")}</div></div>
      <div class="grid2">
        <div class="field"><label class="f">Mở lúc</label><input class="input" type="datetime-local" name="open" value="${toLocalInput(v.open_at)}"></div>
        <div class="field"><label class="f">Hạn nộp (để trống = không hạn)</label><input class="input" type="datetime-local" name="due" value="${toLocalInput(v.due_at)}"></div>
        <div class="field"><label class="f">Thời gian làm (phút, 0 = không giới hạn)</label><input class="input" type="number" min="0" max="600" name="time" value="${v.time_limit_min || 0}"></div>
        <div class="field"><label class="f">Cho làm lại</label><select class="input" name="lamlai" data-ch="lamlai">
          <option value="khong" ${v.max_attempts === 1 ? "selected" : ""}>Không (làm 1 lần)</option>
          <option value="co" ${v.max_attempts !== 1 ? "selected" : ""}>Có — làm lại cả bài</option></select></div>
        <div class="field" id="attBox"><label class="f">Số lần được làm tối đa (0 = không giới hạn)</label><input class="input" type="number" min="0" max="50" name="att" value="${v.max_attempts && v.max_attempts !== 1 ? v.max_attempts : 0}"></div>
      </div>
      <div class="grid2">
        <div class="field"><label class="f">Mức đạt yêu cầu</label><select class="input" name="mucdat" data-ch="mucdat">
          <option value="">Không đặt mức</option>${[50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100].map((m) => `<option value="${m}" ${v.muc_dat === m ? "selected" : ""}>Đúng từ ${m}%</option>`).join("")}</select>
          <div class="small muted">Chưa đạt thì học sinh phải làm lại (không giới hạn số lần) đến khi đạt.</div></div>
        <div class="field" id="kcdBox"><label class="f">Khi chưa đạt, học sinh được xem</label><select class="input" name="kcd">
          <option value="diem" ${v.khi_chua_dat === "diem" ? "selected" : ""}>Chỉ điểm</option>
          <option value="cau_sai" ${v.khi_chua_dat === "cau_sai" ? "selected" : ""}>Điểm + đánh dấu câu sai (không lộ đáp án)</option>
          <option value="giai_thich" ${v.khi_chua_dat === "giai_thich" ? "selected" : ""}>Xem giải thích hết như lúc đạt</option></select></div>
      </div>
      <label class="check" style="margin:4px 0 6px"><input type="checkbox" name="gttc" ${v.on_tung_cau ? "checked" : ""}> 💡 <b>Giải thích từng câu</b> <span class="small muted">— học sinh làm từng câu, chọn xong hiện ngay đúng / sai + giải thích; mỗi câu chỉ chọn 1 lần, điểm theo lựa chọn đầu. Không tick: nộp xong mới xem giải thích.</span></label>
      <label class="check" style="margin:4px 0 10px"><input type="checkbox" name="nhanh" ${v.vao_nhanh ? "checked" : ""}> ⚡ <b>Cho vào nhanh không mật khẩu</b> <span class="small muted">— học sinh chọn lớp + tên (hoặc gõ mã) là vào làm, không cần đăng nhập. Bài làm sẽ có dấu ⚡.</span></label>
      <div class="field" id="khoaBox" style="display:none"><label class="f">🔒 Tự khoá bài khi học sinh rời trang</label><select class="input" name="khoa">
        <option value="">Không khoá, chỉ đếm số lần</option>${[1, 2, 3, 5].map((n) => `<option value="${n}">Khoá khi rời trang ${n} lần</option>`).join("")}</select>
        <div class="small muted">Bài bị khoá thì em phải chờ cô bấm «Mở khoá» ở trang kết quả, hoặc nộp luôn phần đã làm.</div></div>
      <div class="field"><label class="f">Xem kết quả &amp; đáp án</label><select class="input" name="show">
        ${Object.entries(SHOW_LABEL).map(([k, t]) => `<option value="${k}" ${v.show_answers === k ? "selected" : ""}>${t}</option>`).join("")}</select>
        <div class="small muted">«Sau hạn»: trước hạn em chỉ xem được các câu làm đúng (kèm giải thích), câu sai chưa lộ đáp án.</div></div>
      ${id ? `<label class="check"><input type="checkbox" name="arch" ${a.archived ? "checked" : ""}> Lưu trữ (ẩn khỏi học sinh)</label>` : `
      <label class="check"><input type="checkbox" name="shq" ${v.shuffle_questions ? "checked" : ""}> Xáo trộn thứ tự câu hỏi</label>
      <label class="check"><input type="checkbox" name="sho" ${v.shuffle_options ? "checked" : ""}> Xáo trộn thứ tự đáp án A/B/C/D</label>`}
      <div class="savebar"><button class="btn btn-primary btn-lg btn-block">${id ? "Lưu thay đổi" : "Giao bài"}</button></div>
    </form>`;
  const f = app.querySelector("form");
  const veAtt = () => { document.getElementById("attBox").style.display = f.lamlai.value === "khong" ? "none" : ""; };
  veAtt();
  ACT["ch:lamlai"] = veAtt;
  const veKcd = () => { document.getElementById("kcdBox").style.display = f.mucdat.value ? "" : "none"; };
  veKcd(); ACT["ch:mucdat"] = veKcd;
  // Khoa khi roi trang chi dung cho bai kiem tra
  let khoaCu = null;
  const veKhoa = (exam) => { document.getElementById("khoaBox").style.display = exam ? "" : "none"; };
  if (a && a.mode === "exam") api("t_ds_khoa", { p_assignment_id: id }).then((k) => { khoaCu = k.khoa_roi; if (f.isConnected) { if (khoaCu && ![...f.khoa.options].some((o) => o.value === String(khoaCu))) f.khoa.add(new Option(`Khoá khi rời trang ${khoaCu} lần`, khoaCu)); f.khoa.value = khoaCu || ""; veKhoa(true); } }).catch(() => {});
  ACT["ch:mode"] = (el) => {
    veKhoa(el.value === "exam");
    if (el.value === "exam") { f.time.value = f.time.value === "0" ? 15 : f.time.value; f.lamlai.value = "khong"; f.show.value = "after_due"; }
    else { f.time.value = 0; f.lamlai.value = "co"; f.att.value = 0; f.show.value = "after_submit"; }
    veAtt();
  };
  ACT.save = (form) => busy(form.querySelector(".savebar button"), async () => {
    const p = {
      title: form.title.value,
      chuyen_de: form.cd.value.trim(),
      class_ids: [...form.querySelectorAll("input[name=cls]:checked")].map((x) => Number(x.value)),
      open_at: fromLocalInput(form.open.value),
      due_at: fromLocalInput(form.due.value),
      time_limit_min: Number(form.time.value) || 0,
      max_attempts: form.lamlai.value === "khong" ? 1 : (Number(form.att.value) === 1 ? 2 : Number(form.att.value) || 0),
      on_tung_cau: form.gttc.checked,
      vao_nhanh: form.nhanh.checked,
      muc_dat: form.mucdat.value ? Number(form.mucdat.value) : null,
      khi_chua_dat: form.kcd.value,
      show_answers: form.show.value,
    };
    try {
      if (!p.class_ids.length) throw new Error("Chưa chọn lớp nào.");
      if (p.due_at && p.open_at && p.due_at <= p.open_at) throw new Error("Hạn nộp phải sau giờ mở bài.");
      if (id) {
        p.archived = form.arch.checked;
        await api("t_update_assignment", { p_id: id, p });
        if (a.mode === "exam" && (Number(form.khoa.value) || null) !== khoaCu) await api("t_dat_khoa", { p_assignment_id: id, p_so: Number(form.khoa.value) || null });
        toast("Đã lưu"); go("#/t/a/" + id);
      } else {
        p.quiz_id = Number(form.quiz.value);
        p.mode = form.querySelector("input[name=mode]:checked").value;
        p.shuffle_questions = form.shq.checked; p.shuffle_options = form.sho.checked;
        const r = await api("t_create_assignment", { p });
        if (p.mode === "exam" && form.khoa.value) { try { await api("t_dat_khoa", { p_assignment_id: r.id, p_so: Number(form.khoa.value) }); } catch (e) { toast("Đã giao bài nhưng chưa đặt được khoá: " + e.message, 5000); } }
        const qGiao = ov.quizzes.find((q) => q.id === p.quiz_id);
        LS.set("baiGiaoKhoi", qGiao && qGiao.khoi ? String(qGiao.khoi) : "0");  // ve Bai da giao thay ngay bai vua giao
        toast("Đã giao bài"); go("#/t/a/" + r.id);
      }
    } catch (e) { document.getElementById("err").innerHTML = errBox(e); window.scrollTo(0, 0); }
  });
}

/* ---------------- bang diem ---------------- */
async function tResults(id) {
  app.innerHTML = tShell("home", spinner());
  ACT.retry = () => route();
  let R;
  try { R = await api("t_results", { p_id: id }); } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/t"); return; }
  const A = R.assignment;
  datChepLink();
  ACT["ch:vaoNhanh"] = async (el) => {
    const bat = el.checked;
    if (bat && !confirm("Cho học sinh vào làm bài này KHÔNG cần mật khẩu (chọn tên hoặc gõ mã)?\nBài làm bằng cách này sẽ có dấu ⚡.")) { el.checked = false; return; }
    try { await api("t_update_assignment", { p_id: id, p: { vao_nhanh: bat } }); S.ov = null; toast(bat ? "Đã bật vào nhanh" : "Đã tắt vào nhanh"); } catch (e) { el.checked = !bat; toast(e.message, 4000); }
  };
  if (!S.ov) { try { S.ov = await api("t_overview"); } catch (e) { /* bo */ } }
  const aOv = S.ov && S.ov.assignments.find((x) => x.id === id);
  const linkA = linkBai(aOv && S.ov.quizzes.find((q) => q.id === aOv.quiz_id), id);
  const classes = [...new Set(R.students.map((s) => s.class_name || "—"))];
  let tab = "students", cls = "", sortQ = false;
  // Bai co phan noi (muc 22): nut «Cham bai noi (n cho)»
  let noiD = null;
  const noiNut = () => {
    if (!noiD) return "";
    const nop = new Set(noiD.rows.map((r) => r.user_id)).size;
    return `<a class="btn btn-sm ${noiD.cho_cham ? "btn-gold" : ""}" href="#/t/noi/${id}">🎤 Bài nói (${noiD.ds.length}): ${nop}/${R.students.length} em đã nộp${noiD.cho_cham ? ` · ${noiD.cho_cham} chờ chấm` : ""}</a>`;
  };
  api("t_bai_noi_ds", { p_assignment_id: id }).then((x) => { if (x && x.ds && x.ds.length) { noiD = x; const el = document.getElementById("noiNutGV"); if (el) el.innerHTML = noiNut(); } }, () => {});
  // Bai dang bi khoa vi roi trang (muc 36): tu xem lai moi 15 giay
  let khoaD = null;
  const khoaHtml = () => (khoaD && khoaD.ds.length ? `<div class="card" style="border:2px solid var(--bad)"><b>🔒 ${khoaD.ds.length} em đang bị khoá bài</b>${khoaD.ds.map((x) => `<div class="row between" style="margin-top:8px"><span>${esc(x.ma_hs)} ${esc(x.ho_ten)} · ${esc(x.lop || "")} <span class="small muted">rời trang ${x.so_lan_roi} lần, lúc ${fmtDT(x.khoa_luc)}</span></span><button class="btn btn-sm btn-gold" data-act="moKhoa" data-id="${x.attempt_id}">🔓 Mở khoá</button></div>`).join("")}</div>`
    : khoaD && khoaD.khoa_roi ? `<p class="small muted">🔒 Bài tự khoá khi học sinh rời trang ${khoaD.khoa_roi} lần. Hiện không có em nào bị khoá.</p>` : "");
  const taiKhoa = () => api("t_ds_khoa", { p_assignment_id: id }).then((x) => { khoaD = x; const el = document.getElementById("khoaDs"); if (el) el.innerHTML = khoaHtml(); }, () => {});
  if (A.mode === "exam") { taiKhoa(); const t = setInterval(() => { if (document.visibilityState === "visible" && khoaD && khoaD.khoa_roi) taiKhoa(); }, 15000); cleanup = () => { clearInterval(t); closeSheet(); }; }
  ACT.moKhoa = (b) => busy(b, async () => { try { await api("t_mo_khoa", { p_attempt_id: Number(b.dataset.id) }); toast("Đã mở khoá. Em bấm «làm tiếp» là vào lại bài."); } catch (e) { toast(e.message, 4000); } await taiKhoa(); });
  const draw = () => {
    const list = R.students.filter((s) => !cls || (s.class_name || "—") === cls);
    const done = list.filter((s) => s.used > 0);
    const bests = done.map((s) => Number(s.best));
    const avg = bests.length ? bests.reduce((a, b) => a + b, 0) / bests.length : null;
    let body;
    if (tab === "students") {
      body = `<div class="table-wrap"><table class="t"><thead><tr><th>#</th><th>Mã</th><th>Họ tên</th><th>Lớp</th>${A.muc_dat ? `<th>Đạt ${A.muc_dat}%</th>` : ""}<th>Điểm cao nhất</th><th>Lần làm</th><th>Nộp gần nhất</th>${A.mode === "exam" ? "<th>Rời trang</th>" : ""}</tr></thead><tbody>
        ${list.map((s, i) => `<tr class="click" data-act="stu" data-id="${s.id}">
          <td>${i + 1}</td><td>${esc(s.code)}</td><td class="wrap">${esc(s.name)}${s.vao_nhanh ? ' <span title="Có lần làm bằng «vào nhanh» không mật khẩu">⚡</span>' : ""}</td><td>${esc(s.class_name || "")}</td>
          ${A.muc_dat ? `<td>${s.used ? (s.dat ? '<span class="badge hw">✅ Đạt</span>' : '<span class="badge exam">Chưa đạt</span>') : ""}</td>` : ""}
          <td>${s.used ? `<span class="score ${scoreCls(s.best)}" style="font-size:16px">${fmtScore(s.best)}</span>` : s.doing ? '<span class="badge gold">Đang làm</span>' : '<span class="badge">Chưa nộp</span>'}</td>
          <td>${s.used || 0}${s.doing && s.used ? " <span class='faint small'>(+1 đang làm)</span>" : ""}</td>
          <td class="small">${s.last_at ? fmtDT(s.last_at) : ""}</td>
          ${A.mode === "exam" ? `<td>${s.leaves ? `<b style="color:var(--bad)">${s.leaves}</b>` : s.used ? "0" : ""}</td>` : ""}</tr>`).join("")}
        </tbody></table></div>`;
    } else {
      const qs = R.questions.slice();
      if (sortQ) qs.sort((a, b) => (a.n ? a.n_right / a.n : 1) - (b.n ? b.n_right / b.n : 1));
      body = `<p class="small muted">Tính theo <b>lần làm đầu tiên</b> của mỗi học sinh (tất cả các lớp). <label class="check" style="display:inline-flex;min-height:0"><input type="checkbox" data-ch="sortq" ${sortQ ? "checked" : ""}> Câu sai nhiều lên đầu</label></p>`
        + qs.map((q) => {
          const pct = q.n ? Math.round((q.n_right / q.n) * 100) : 0;
          return `<div class="card"><div class="row between" style="flex-wrap:nowrap"><b>Câu ${q.qi + 1}</b>
            <span class="score ${pct >= 80 ? "" : pct >= 50 ? "mid" : "low"}" style="font-size:16px">${q.n ? pct + "% đúng" : "chưa có bài"}</span></div>
            <div style="margin:6px 0">${fmt(q.question)}</div>
            ${q.options.map((o, j) => `<div class="row small" style="flex-wrap:nowrap;margin-bottom:4px"><span style="width:18px;font-weight:700;${j === q.correct ? "color:var(--ok)" : ""}">${LETTERS[j]}</span>
              <span class="grow" style="${j === q.correct ? "color:var(--ok);font-weight:600" : ""}">${fmt(o)}${j === q.correct ? " ✓" : ""}</span>
              <span class="faint">${q.dist[j]} HS</span></div>`).join("")}</div>`;
        }).join("");
    }
    app.querySelector("main").innerHTML = `
      <a href="#/t" class="small">‹ Bài đã giao</a>
      <div class="row between" style="margin:8px 0 4px"><h1 style="margin:0">${esc(A.title)}</h1>
        <span class="badge ${A.mode === "exam" ? "exam" : "hw"}">${A.mode === "exam" ? "Kiểm tra" : "Bài tập"}</span></div>
      <div class="small muted">${A.n_questions} câu${A.time_limit_min ? " · " + A.time_limit_min + " phút" : ""} · ${A.max_attempts ? A.max_attempts + " lần" : "không giới hạn số lần"}${A.due_at ? " · Hạn " + fmtDT(A.due_at) : ""} · Xem đáp án: ${SHOW_LABEL[A.show_answers]}${A.muc_dat ? ` · <b>Mức đạt ${A.muc_dat}%</b> (${(R.students.filter((x) => x.dat).length)} em đạt / ${R.students.filter((x) => x.used && !x.dat).length} em chưa đạt)` : ""}${A.archived ? " · <b>Đã lưu trữ</b>" : ""}</div>
      ${A.archived ? "" : linkHtml(linkA)}
      ${A.archived ? "" : `<label class="check small" style="margin-top:8px"><input type="checkbox" data-ch="vaoNhanh" ${aOv && aOv.vao_nhanh ? "checked" : ""}> ⚡ Cho vào nhanh không mật khẩu</label>`}
      ${R.students.some((x) => x.vao_nhanh) ? '<p class="small muted">⚡ = có lần làm bằng «vào nhanh» (không mật khẩu) — cô để ý nếu nghi làm hộ.</p>' : ""}
      <div class="row no-print" style="margin:12px 0">
        <button class="btn btn-sm" data-act="retry">↻ Làm mới</button>
        <a class="btn btn-sm" href="#/t/a/${id}/edit">⚙ Cài đặt</a>
        <span id="noiNutGV">${noiNut()}</span>
        ${A.show_answers !== "after_submit" ? '<button class="btn btn-sm" data-act="reveal">🔓 Mở đáp án cho HS</button>' : ""}
        <button class="btn btn-sm" data-act="xls">⬇ Xuất Excel</button>
        <button class="btn btn-sm btn-danger" data-act="del">Xoá bài giao</button></div>
      <div id="khoaDs">${khoaHtml()}</div>
      <div class="tiles">
        <div class="tile"><b>${done.length}/${list.length}</b><span>đã nộp</span></div>
        <div class="tile"><b>${fmtScore(avg === null ? null : Math.round(avg * 100) / 100)}</b><span>điểm TB (cao nhất mỗi em)</span></div>
        <div class="tile"><b>${bests.length ? fmtScore(Math.max(...bests)) : "–"}</b><span>cao nhất</span></div>
        <div class="tile"><b>${bests.length ? fmtScore(Math.min(...bests)) : "–"}</b><span>thấp nhất</span></div></div>
      <div class="row" style="margin-bottom:12px">
        <div class="seg" style="flex:1;max-width:360px"><label><input type="radio" name="tab" value="students" data-ch="tab" ${tab === "students" ? "checked" : ""}>Học sinh</label><label><input type="radio" name="tab" value="questions" data-ch="tab" ${tab === "questions" ? "checked" : ""}>Từng câu</label></div>
        ${classes.length > 1 && tab === "students" ? `<select class="input" style="width:auto" data-ch="cls"><option value="">Tất cả lớp</option>${classes.map((c) => `<option ${c === cls ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>` : ""}
      </div>${body}`;
  };
  ACT["ch:tab"] = (el) => { tab = el.value; draw(); };
  ACT["ch:cls"] = (el) => { cls = el.value; draw(); };
  ACT["ch:sortq"] = (el) => { sortQ = el.checked; draw(); };
  ACT.reveal = (btn) => busy(btn, async () => {
    try { await api("t_update_assignment", { p_id: id, p: { show_answers: "after_submit" } }); toast("Học sinh đã xem được đáp án"); route(); } catch (e) { toast(e.message); }
  });
  ACT.del = (btn) => {
    const done = R.students.filter((s) => s.used > 0).length;
    if (!confirm(`Xoá bài giao "${A.title}"?${done ? `\n\nSẽ mất luôn bài làm của ${done} học sinh. Không khôi phục được.` : ""}\n\nNếu chỉ muốn ẩn đi, hãy dùng "Cài đặt" > Lưu trữ.`)) return;
    busy(btn, async () => { try { await api("t_delete_assignment", { p_id: id }); toast("Đã xoá"); go("#/t"); } catch (e) { toast(e.message); } });
  };
  ACT.xls = () => exportResults(R);
  ACT.stu = async (el) => {
    const s = R.students.find((x) => String(x.id) === el.dataset.id);
    openSheet(spinner());
    try {
      const list = await api("t_student_attempts", { p_user_id: s.id, p_assignment_id: id });
      openSheet(`<div class="row between"><h2 style="margin:0">${esc(s.name)}</h2><button class="icon-btn" data-act="closeSheet">✕</button></div>
        <p class="small muted">Mã ${esc(s.code)} · Lớp ${esc(s.class_name || "")}</p>
        ${list.map((t, i) => `<div class="card"><div class="row between"><b>Lần ${list.length - i}${t.vao_nhanh ? ' <span class="badge gold" title="Làm bằng «vào nhanh» không mật khẩu">⚡ Vào nhanh</span>' : ""}</b>${t.submitted_at ? `<span class="score ${scoreCls(t.score)}">${fmtScore(t.score)}</span>` : '<span class="badge gold">Đang làm</span>'}</div>
          <div class="small muted">Bắt đầu ${fmtDT(t.started_at)}${t.submitted_at ? " · nộp " + fmtDT(t.submitted_at) + " · đúng " + t.correct_count + "/" + t.total : ""}${A.mode === "exam" ? " · rời trang " + t.leave_count + " lần" : ""}</div>
          <div class="row" style="margin-top:8px">${t.submitted_at ? `<a class="btn btn-sm" href="#/t/at/${t.id}">Xem bài làm</a>` : ""}
          <button class="btn btn-sm btn-danger" data-act="delat" data-id="${t.id}">Xoá lần này (cho làm lại)</button></div></div>`).join("") || '<div class="empty">Học sinh chưa làm bài này.</div>'}`);
    } catch (e) { openSheet(errBox(e)); }
  };
  ACT.delat = (btn) => {
    if (!confirm("Xoá lần làm này? Học sinh sẽ được làm lại. Điểm của lần này sẽ mất.")) return;
    busy(btn, async () => { try { await api("t_delete_attempt", { p_attempt_id: Number(btn.dataset.id) }); closeSheet(); toast("Đã xoá"); route(); } catch (e) { toast(e.message); } });
  };
  ACT.closeSheet = () => closeSheet();
  ACT.noop = () => {};
  cleanup = closeSheet;
  draw();
}

// Xuat file Excel (UTF-16 + tab: Excel mo dung tieng Viet o moi may)
function exportResults(R) {
  const A = R.assignment;
  const num = (x) => (x === null || x === undefined ? "" : Number(x).toLocaleString(undefined, { maximumFractionDigits: 2 }));
  const rows = [[A.title], [], ["STT", "Mã học sinh", "Họ và tên", "Lớp", "Điểm cao nhất", "Điểm lần cuối", "Số lần làm", "Nộp gần nhất", "Rời trang (lần)"]];
  // ="0201" de Excel giu so 0 o dau ma
  R.students.forEach((s, i) => rows.push([i + 1, `="${String(s.code).replace(/"/g, "")}"`, s.name, s.class_name || "", num(s.best), num(s.last_score), s.used || 0, s.last_at ? fmtDT(s.last_at) : "", s.leaves || 0]));
  const txt = rows.map((r) => r.map((c) => String(c).replace(/[\t\r\n]+/g, " ")).join("\t")).join("\r\n");
  const buf = new Uint16Array(txt.length + 1);
  buf[0] = 0xFEFF;
  for (let i = 0; i < txt.length; i++) buf[i + 1] = txt.charCodeAt(i);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([buf], { type: "text/csv;charset=utf-16le" }));
  a.download = `bang_diem_${A.title.replace(/[^\p{L}\p{N}]+/gu, "_").slice(0, 40)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
}

async function tAttempt(id) {
  app.innerHTML = tShell("home", spinner());
  ACT.retry = () => route();
  let d;
  try { d = await api("t_attempt_detail", { p_attempt_id: id }); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  app.querySelector("main").innerHTML = `<a href="javascript:history.back()" class="small">‹ Quay lại</a>
    <h1 style="margin-top:8px">${esc(d.student.name)} — ${esc(d.title)}</h1>
    <div class="card row between"><div><b>Đúng ${d.correct}/${d.total}</b><div class="small muted">Mã ${esc(d.student.code)} · Lớp ${esc(d.student.class_name || "")} · nộp ${fmtDT(d.submitted_at)} · rời trang ${d.leave_count} lần</div></div>
    <span class="score ${scoreCls(d.score)}" style="font-size:28px">${fmtScore(d.score)}</span></div>
    <div style="max-width:760px">${reviewHtml(d, false)}</div>`;
  thGanNut(d); cleanup = () => thDungDoc();
}

/* ---------------- kho de ---------------- */
// O chon khoi trong trinh soan de (muc 21): de moi lay khoi dang mo o Kho de; luu xong goi t_dat_khoi_de
function khoiDeHtml(k) {
  const v = k || (/^\d+$/.test(LS.get("khoDeKhoi") || "") && LS.get("khoDeKhoi") !== "0" ? Number(LS.get("khoDeKhoi")) : "");
  return `<div class="field"><label class="f">Khối <span class="faint">(để xếp đề trong Kho đề)</span></label><select class="input" id="khoiDe" style="width:auto">${["", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((x) => `<option value="${x}" ${String(v) === String(x) ? "selected" : ""}>${x ? "Khối " + x : "— Chưa xếp —"}</option>`).join("")}</select></div>`;
}
async function luuKhoiDe(id) {
  const el = document.getElementById("khoiDe");
  if (el && el.value) await api("t_dat_khoi_de", { p_quiz_id: id, p_khoi: Number(el.value) });
}
async function tQuizzes() {
  app.innerHTML = tShell("quizzes", spinner());
  ACT.retry = () => route();
  let ov, bt;
  try { [ov, bt] = await Promise.all([api("t_overview"), api("t_ds_bai_thu")]); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  app.querySelector("main").innerHTML = `<div class="row between" style="margin-bottom:12px"><h1 style="margin:0">Kho đề</h1><div class="row"><a class="btn" href="#/t/nh">📚 Kho câu hỏi</a><a class="btn" href="#/t/qth/new">🧒 + Đề tiểu học</a><button type="button" class="btn" data-act="aiDe">🤖 Tạo đề từ đoạn văn (AI)</button><a class="btn btn-primary" href="#/t/q/new">+ Soạn đề mới</a></div></div>
    ${baiThuHtml(ov.quizzes, bt)}
    <div class="khoi-o" id="khoiO"></div>
    <div id="dsDe"></div>
    <p class="small muted">Sửa đề không ảnh hưởng tới các bài đã giao trước đó (mỗi bài giao giữ bản sao của đề lúc giao) — riêng <b>giải thích</b> được cập nhật luôn cho bài đã giao. Sửa đáp án trên web là <b>chuẩn</b>: web tự chấm lại bài online + bài giấy đã chấm trên web; phần mềm chấm điểm đăng lại sẽ không ghi đè bản cô đã sửa.</p>`;
  // Kho de theo khoi (muc 21): o Khoi 2…9 (+ khoi khac neu co) + «Chua xep khoi»; nho khoi bam lan truoc
  const khoaK = (q) => (q.khoi ? String(q.khoi) : "0");
  const demK = {}; ov.quizzes.forEach((q) => { demK[khoaK(q)] = (demK[khoaK(q)] || 0) + 1; });
  const dsK = [...new Set(["2", "3", "4", "5", "6", "7", "8", "9", ...Object.keys(demK).filter((k) => k !== "0")])].sort((a, b) => a - b).concat("0");
  let chonK = LS.get("khoDeKhoi");
  if (!dsK.includes(chonK)) chonK = dsK.find((k) => demK[k]) || "2";
  const veDe = (q) => `<div class="card row between">
      <div class="grow"><b>${esc(q.title)}</b>${q.nguon === "may_cham" ? ` <span class="badge" title="Đăng từ phần mềm chấm điểm">📥 Mã đề ${esc(q.ma_de)}</span>` : ""}${q.nguon === "he_cu" ? ' <span class="badge" title="Chuyển từ hệ ôn tập cũ (Apps Script)">🗂 Hệ cũ</span>' : ""}${q.tieu_hoc ? ' <span class="badge gold" title="Đề tiểu học: hình to, nút đọc đề">🧒 Tiểu học</span>' : ""}${q.so_noi ? ` <span class="badge" title="Học sinh quay video sau phần trắc nghiệm, cô chấm sao">🎤 ${q.so_noi} bài nói</span>` : ""}<div class="small muted">${q.n_questions} câu${q.chuyen_de ? " · " + esc(q.chuyen_de) : ""} · 💡 ${q.n_giai_thich}/${q.n_questions} câu có giải thích · sửa lần cuối ${fmtDT(q.updated_at)}</div></div>
      ${q.ma_de && /^[A-Za-z0-9._-]+$/.test(q.ma_de) ? linkHtml(linkBai(q, 0)) : q.ma_web ? `<div class="row" style="gap:4px;flex-wrap:nowrap">${linkHtml(linkBai(q, 0))}<button class="btn btn-sm" data-act="doiMa" data-id="${q.id}" data-ma="${esc(q.ma_web)}" title="Đổi mã trong link">✏️ Mã</button></div>` : ""}
      <div class="row"><button class="btn btn-sm" data-act="nghe" data-id="${q.id}" data-t="${esc(q.title)}">🎧 Bài nghe${q.n_am_thanh ? " (" + q.n_am_thanh + ")" : ""}</button><a class="btn btn-sm" href="#/t/de/${q.id}">📊 Lần chấm</a><button class="btn btn-sm" data-act="word" data-id="${q.id}">📄 Word</button><a class="btn btn-sm" href="#/t/${q.tieu_hoc ? "qth" : "q"}/${q.id}">Sửa</a><a class="btn btn-sm btn-primary" href="#/t/new?quiz=${q.id}">Giao bài</a>
      <select class="input khoi-chon" data-khoi-de="${q.id}" title="${q.khoi_chot ? "Khối cô đã chọn" : q.khoi ? "Web tự đoán khối — chọn để chốt" : "Chưa xếp khối"}">${["", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((k) => `<option value="${k}" ${String(q.khoi || "") === String(k) ? "selected" : ""}>${k ? "Khối " + k : "— Khối —"}${k && k === q.khoi && !q.khoi_chot ? " (đoán)" : ""}</option>`).join("")}</select>
      <button class="btn btn-sm btn-danger" data-act="del" data-id="${q.id}" data-t="${esc(q.title)}">Xoá</button></div></div>`;
  ACT.doiMa = async (b) => {
    const moi = prompt("Mã trong link bài (vd 3010A, ONTAP2). Chỉ chữ không dấu, số, dấu gạch ngang:", b.dataset.ma);
    if (moi == null || moi.trim().toUpperCase() === b.dataset.ma) return;
    try { const r = await api("t_dat_ma_web", { p_quiz_id: Number(b.dataset.id), p_ma: moi }); const q = S.ov && S.ov.quizzes.find((x) => x.id === Number(b.dataset.id)); if (q) q.ma_web = r.ma_web; toast("Đã đổi mã: " + r.ma_web + ". Link cũ không dùng được nữa."); veK(); }
    catch (e) { toast(e.message, 5000); }
  };
  ACT.aiDe = () => aiMoForm(chonK);
  const veK = () => {
    LS.set("khoDeKhoi", chonK);
    document.getElementById("khoiO").innerHTML = dsK.map((k) => `<button type="button" class="khoi-nut ${k === chonK ? "chon" : ""} ${demK[k] ? "" : "rong"}" data-act="chonKhoi" data-k="${k}"><b>${k === "0" ? "Chưa xếp khối" : "Khối " + k}</b><span>${demK[k] || 0} đề</span></button>`).join("");
    const ds = ov.quizzes.filter((q) => khoaK(q) === chonK);
    document.getElementById("dsDe").innerHTML = ds.map(veDe).join("")
      || `<div class="empty">${ov.quizzes.length ? (chonK === "0" ? "Mọi đề đều đã có khối." : `Khối ${chonK} chưa có đề nào.`) : "Chưa có đề nào."}</div>`;
    datChepLink();
    app.querySelectorAll("[data-khoi-de]").forEach((sel) => { sel.onchange = async () => {
      const q = ov.quizzes.find((x) => x.id === Number(sel.dataset.khoiDe)); sel.disabled = true;
      try {
        const r = await api("t_dat_khoi_de", { p_quiz_id: q.id, p_khoi: sel.value ? Number(sel.value) : null });
        demK[khoaK(q)]--; q.khoi = r.khoi; q.khoi_chot = r.khoi_chot; demK[khoaK(q)] = (demK[khoaK(q)] || 0) + 1;
        toast(r.khoi ? `Đã xếp «${q.title}» vào Khối ${r.khoi}` : "Đã bỏ khối của đề"); veK();
      } catch (e) { toast(e.message); sel.disabled = false; }
    }; });
  };
  ACT.chonKhoi = (b) => { chonK = b.dataset.k; veK(); };
  veK();
  ACT.nghe = (btn) => tBaiNghe(Number(btn.dataset.id), btn.dataset.t);
  ACT.word = async (btn) => { btn.disabled = true; try { const q = await api("t_get_quiz", { p_id: Number(btn.dataset.id) }); moDe(() => moWord(q)); } catch (e) { toast(e.message || String(e)); } finally { btn.disabled = false; } };
  ACT.luuThu = (btn) => {
    const k = btn.dataset.khoi, sel = app.querySelector(`[data-thu-de="${k}"]`), sc = app.querySelector(`[data-thu-so="${k}"]`);
    busy(btn, async () => {
      try { await api("t_dat_bai_thu", { p_khoi: k, p_quiz_id: sel.value ? Number(sel.value) : null, p_so_cau: Number(sc.value) || 15 }); toast("Đã lưu bài kiểm tra thử"); route(); } catch (e) { toast(e.message); }
    });
  };
  ACT.del = (btn) => {
    if (!confirm(`Xoá đề "${btn.dataset.t}"?\n(Các bài đã giao từ đề này vẫn giữ nguyên.)`)) return;
    busy(btn, async () => { try { await api("t_delete_quiz", { p_id: Number(btn.dataset.id) }); toast("Đã xoá"); route(); } catch (e) { toast(e.message); } });
  };
}

// The "Kiem tra thu tren website": moi khoi chon 1 de trong kho
function baiThuHtml(quizzes, bt) {
  const ten = { tieu_hoc: "Tiểu học (lớp 2–5)", thcs: "THCS (lớp 6–9)" };
  return `<div class="card"><b>🌐 Bài kiểm tra thử trên website</b>
    <div class="small muted" style="margin-bottom:8px">Khách chưa có tài khoản làm thử ở trang «Kiểm tra thử». Mỗi lần làm lấy ngẫu nhiên số câu dưới đây từ đề cô chọn, đảo đáp án, chấm và hiện đáp án ngay.</div>
    ${Object.entries(ten).map(([k, t]) => {
      const b = (bt.bai || []).find((x) => x.khoi === k) || {}, l = (bt.luot || {})[k];
      return `<div class="row" style="gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap">
        <b style="min-width:150px">${t}</b>
        <select data-thu-de="${k}" style="flex:1;min-width:180px"><option value="">— Tắt (chưa mở) —</option>${quizzes.map((q) => `<option value="${q.id}" ${q.id === b.quiz_id ? "selected" : ""}>${esc(q.title)} (${q.n_questions} câu)</option>`).join("")}</select>
        <label class="small">Số câu <input type="number" data-thu-so="${k}" min="5" max="40" value="${b.so_cau || 15}" style="width:64px"></label>
        <button class="btn btn-sm btn-primary" data-act="luuThu" data-khoi="${k}">Lưu</button></div>
        <div class="small muted">${l ? `30 ngày qua: ${l.so} lượt làm thử · điểm trung bình ${l.tb}` : "Chưa có lượt làm thử."}</div>`;
    }).join("")}</div>`;
}

/* ---- doc cau hoi tu chu dan vao ---- */
function letterIndex(x) {
  if (typeof x === "number") return x;
  const s = String(x || "").trim().toUpperCase();
  if (/^\d+$/.test(s)) return Number(s);
  const i = LETTERS.indexOf(s.charAt(0));
  return i >= 0 ? i : null;
}
// Ho tro: {"questions":[...]} hoac [...]; options la mang hoac {"A":..}; dap an la so hoac chu cai
function parseJsonQuestions(raw) {
  let clean = String(raw).replace(/```json/gi, "").replace(/```/g, "").trim();
  let parsed = null;
  const s1 = clean.search(/[[{]/);
  if (s1 > 0) clean = clean.slice(s1);
  try { parsed = JSON.parse(clean); } catch (e) {
    // Cuu cac cau hoi con nguyen ven neu JSON bi cat ngang
    const objs = []; let depth = 0, start = -1;
    const body = clean.slice(clean.indexOf("[") + 1);
    for (let i = 0; i < body.length; i++) {
      const c = body[i];
      if (c === "{") { if (depth === 0) start = i; depth++; } else if (c === "}") { depth--; if (depth === 0 && start >= 0) { objs.push(body.slice(start, i + 1)); start = -1; } }
    }
    const rec = []; objs.forEach((o) => { try { rec.push(JSON.parse(o)); } catch (e2) { /* bo */ } });
    if (rec.length) parsed = rec;
  }
  if (!parsed) throw new Error("Không đọc được nội dung. Hãy dán đúng nguyên văn phần JSON Claude trả lời.");
  const arr = Array.isArray(parsed) ? parsed : parsed.questions || [];
  return arr.map((q) => {
    let opts = q.options || q.choices || [];
    if (!Array.isArray(opts)) opts = LETTERS.split("").map((L) => opts[L]).filter((x) => x !== undefined && x !== null && x !== "");
    let cor = q.correct;
    if (cor === undefined) cor = q.correctIndex;
    if (cor === undefined) cor = q.answer;
    return {
      question: String(q.question || q.q || q.text || q.stem || ""), options: opts.map(String),
      correct: letterIndex(cor), explanation: String(q.explanation || ""), instruction: String(q.instruction || ""),
    };
  }).filter((q) => q.question && q.options.length >= 2);
}
// Dang chu: "1. cau hoi" + cac dong "A. ..." ; danh dau dap an dung bang * (vd "*B. goes" hoac "B. goes*")
// hoac dong "Đáp án: B". Dong khac nam ngoai cau hoi = dong huong dan cua muc.
function parseTextQuestions(txt) {
  const lines = String(txt).replace(/\r/g, "").split("\n");
  const out = []; let cur = null; let instr = ""; let instrOpen = true;
  const qRe = /^\s*(?:câu|cau|question|q)?\s*(\d{1,3})\s*[.):]\s*(.*)$/i;
  const optRe = /^\s*(\*?)\s*([A-Ha-h])\s*[.)]\s+(.*)$/;
  const ansRe = /^\s*(?:đáp án|dap an|answer|key)\s*[:：]?\s*([A-Ha-h])\b/i;
  const expRe = /^\s*(?:giải thích|giai thich|explanation)\s*[:：]\s*(.*)$/i;
  const addOpt = (raw) => {
    let t = raw.trim(); let star = false;
    if (t.startsWith("*")) { star = true; t = t.slice(1).trim(); }
    if (t.endsWith("*")) { star = true; t = t.slice(0, -1).trim(); }
    if (star) cur.correct = cur.options.length;
    cur.options.push(t);
  };
  // "A. go   B. goes   C. went" tren cung mot dong
  const splitInline = (line) => {
    const re = /(^|\s)(\*?)([A-H])[.)]\s+/g; const marks = []; let m;
    while ((m = re.exec(line))) marks.push({ at: m.index + m[1].length, len: m[0].length - m[1].length, L: m[3], star: m[2] });
    if (marks.length < 2 || marks[0].L !== "A" || marks[0].at > 1) return null;
    for (let i = 0; i < marks.length; i++) if (marks[i].L !== LETTERS[i]) return null;
    return marks.map((mk, i) => mk.star + line.slice(mk.at + mk.len, i + 1 < marks.length ? marks[i + 1].at : undefined).trim());
  };
  for (const line of lines) {
    if (!line.trim()) continue;
    let m;
    const inl = cur ? splitInline(line.trim()) : null;
    if (inl) { inl.forEach(addOpt); continue; }
    if (cur && (m = line.match(optRe))) { addOpt(m[1] + m[3]); continue; }
    if (cur && (m = line.match(ansRe))) { cur.correct = letterIndex(m[1]); continue; }
    if (cur && (m = line.match(expRe))) { cur.explanation = m[1].trim(); continue; }
    if ((m = line.match(qRe))) {
      if (cur) out.push(cur);
      cur = { question: m[2].trim(), options: [], correct: null, explanation: "", instruction: instr };
      instrOpen = false;
      continue;
    }
    if (cur && !cur.options.length) { cur.question += "\n" + line.trim(); continue; }
    // dong huong dan moi cho cac cau phia sau
    instr = instrOpen ? (instr ? instr + "\n" : "") + line.trim() : line.trim();
    instrOpen = true;
    if (cur) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out.filter((q) => q.question);
}
function buildPrompt(o) {
  let t = `Bạn là giáo viên tiếng Anh THCS/THPT tại Việt Nam. Hãy soạn đúng ${o.n} câu hỏi trắc nghiệm tiếng Anh`;
  t += o.grade ? ` cho học sinh ${o.grade}` : "";
  t += o.topic ? `, chủ đề: ${o.topic}` : "";
  t += ".\n";
  if (o.passage) t += `Bám sát nội dung sau, không bịa thông tin ngoài:\n"""\n${o.passage}\n"""\n`;
  if (o.kinds) t += `Dạng câu hỏi cần có: ${o.kinds}.\n`;
  t += "Yêu cầu:\n- Câu hỏi và các lựa chọn viết bằng TIẾNG ANH; mỗi câu 4 lựa chọn (có thể 2-6 nếu cần).\n";
  t += "- \"instruction\": dòng hướng dẫn của dạng bài (vd: Choose the word whose underlined part is pronounced differently.). Từ cần gạch chân đặt trong <u>...</u>.\n";
  t += "- \"correct\": chỉ số đáp án đúng, bắt đầu từ 0.\n- \"explanation\": giải thích ngắn bằng TIẾNG VIỆT.\n- Đáp án nhiễu hợp lý, không đoán mò được; vị trí đáp án đúng phân bổ đều.\n";
  t += 'CHỈ trả lời bằng một JSON hợp lệ, không thêm chữ nào khác, theo cấu trúc:\n{"questions":[{"instruction":"...","question":"...","options":["...","...","...","..."],"correct":0,"explanation":"..."}]}';
  return t;
}

/* ---- trang soan de ---- */
async function tEditor(id) {
  app.innerHTML = tShell("quizzes", spinner());
  ACT.retry = () => route();
  const E = { id, title: "", qs: [], dirty: false };
  if (!id && S.deMoi) { Object.assign(E, S.deMoi, { dirty: true }); S.deMoi = null; }   // de AI vua tao: chua luu
  if (id) {
    try {
      const q = await api("t_get_quiz", { p_id: id });
      if (!q) throw new Error("Không tìm thấy đề.");
      // De tieu hoc: trinh soan nay se lam mat anh / doan van -> mo trinh soan tieu hoc
      if (laTieuHoc(q.questions)) { skipRoute = true; location.hash = "#/t/qth/" + id; prevHash = location.hash; return moTH(() => tEditorTH(id)); }
      E.title = q.title; E.qs = q.questions; E.khoi = q.khoi;
    } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/t/quizzes"); return; }
  }
  leaveGuard = () => !E.dirty || confirm("Đề chưa lưu. Rời trang và bỏ các thay đổi?");
  const onUnload = (e) => { if (E.dirty) { e.preventDefault(); e.returnValue = ""; } };
  window.addEventListener("beforeunload", onUnload);
  cleanup = () => window.removeEventListener("beforeunload", onUnload);
  const mark = () => { E.dirty = true; };

  // Doan van dung chung: moi cau cung 1 doan_van (de doc hieu / de AI) -> sua 1 lan cho ca de; null = khong co
  const dvChung = () => { const d = E.qs.length && E.qs[0].doan_van; return d && E.qs.every((q) => q.doan_van === d) ? d : null; };
  ACT["in:dvChung"] = (el) => { E.qs.forEach((q) => { q.doan_van = el.value; }); mark(); };
  const AI_TEN = { "so-lieu": "Số liệu", "suy-luan": "Suy luận", "tu-vung": "Từ vựng", "cau-truc": "Cấu trúc", "y-chinh": "Ý chính" };
  const qCard = (q, i) => `<div class="card qedit" id="q${i}">
    <div class="row between"><b>Câu ${i + 1}${q.skill && AI_TEN[q.skill] ? ` <span class="badge">${AI_TEN[q.skill]}</span>` : ""}</b><div class="row" style="gap:2px">
      <button type="button" class="icon-btn" data-act="up" data-i="${i}" title="Lên" ${i === 0 ? "disabled" : ""}>↑</button>
      <button type="button" class="icon-btn" data-act="down" data-i="${i}" title="Xuống" ${i === E.qs.length - 1 ? "disabled" : ""}>↓</button>
      <button type="button" class="icon-btn" data-act="qdel" data-i="${i}" title="Xoá câu" style="color:var(--bad)">🗑</button></div></div>
    <div class="field"><label class="f">Hướng dẫn của dạng bài (không bắt buộc)</label><input class="input" data-in="qf" data-i="${i}" data-f="instruction" value="${esc(q.instruction || "")}"></div>
    <div class="field"><label class="f">Câu hỏi <span class="faint">(dùng &lt;b&gt; &lt;u&gt; &lt;i&gt; để in đậm, gạch chân, in nghiêng)</span></label><textarea class="input" rows="2" data-in="qf" data-i="${i}" data-f="question">${esc(q.question || "")}</textarea></div>
    <label class="f">Các lựa chọn — bấm ◉ để chọn đáp án đúng</label>
    ${q.options.map((o, j) => `<div class="opt-row"><input type="radio" name="c${i}" data-ch="cor" data-i="${i}" data-j="${j}" ${q.correct === j ? "checked" : ""} aria-label="Đáp án đúng ${LETTERS[j]}">
      <span class="L">${LETTERS[j]}</span><input class="input" data-in="qo" data-i="${i}" data-j="${j}" value="${esc(o)}">
      <button type="button" class="icon-btn" data-act="odel" data-i="${i}" data-j="${j}" title="Xoá lựa chọn" ${q.options.length <= 2 ? "disabled" : ""}>✕</button></div>`).join("")}
    ${q.options.length < 8 ? `<button type="button" class="btn btn-sm" data-act="oadd" data-i="${i}">+ Thêm lựa chọn</button>` : ""}
    <div class="field" style="margin-top:10px"><label class="f">Giải thích (học sinh thấy khi xem lại)</label><textarea class="input" rows="2" data-in="qf" data-i="${i}" data-f="explanation">${esc(q.explanation || "")}</textarea></div>
    <label class="check small"><input type="checkbox" data-ch="khongTinh" data-i="${i}" ${q.khong_tinh ? "checked" : ""}> 🚫 Không tính điểm câu này <span class="faint">(câu lỗi: bỏ khỏi tổng điểm; lưu xong web tự chấm lại các bài đã nộp)</span></label>
  </div>`;

  const drawList = () => {
    document.getElementById("qlist").innerHTML = E.qs.map(qCard).join("") || '<div class="empty">Chưa có câu hỏi. Dùng một trong các cách ở trên, hoặc bấm "+ Thêm câu hỏi".</div>';
    document.getElementById("qcount").textContent = E.qs.length;
  };
  app.querySelector("main").innerHTML = `<a href="#/t/quizzes" class="small">‹ Kho đề</a>
    <h1 style="margin-top:8px">${id ? "Sửa đề" : "Soạn đề mới"}</h1>
    <div style="max-width:820px">
    <div class="field"><label class="f">Tên đề</label><input class="input" id="title" data-in="title" value="${esc(E.title)}" placeholder="Ví dụ: Unit 3 – Grade 8 – Vocabulary"></div>
    ${khoiDeHtml(E.khoi)}
    ${E.ai ? `<div class="alert alert-ok">🤖 Claude đã soạn <b>${E.qs.length} câu</b>${E.ai.bo ? ` (bỏ ${E.ai.bo} câu lỗi)` : ""}. Cô đọc lại từng câu, sửa nếu cần, rồi bấm <b>Lưu &amp; giao bài</b>${E.thoi_gian ? ` (thời gian ${E.thoi_gian} phút đã điền sẵn)` : ""}. Hôm nay còn ${E.ai.con_lai} lần tạo bằng AI.</div>` : ""}
    ${dvChung() !== null ? `<div class="field"><label class="f">📄 Đoạn văn dùng chung <span class="faint">(học sinh thấy phía trên mỗi câu)</span></label><textarea class="input" rows="8" data-in="dvChung">${esc(dvChung())}</textarea></div>` : ""}
    <details class="box"><summary>📋 Cách 1: Dán câu hỏi dạng chữ</summary>
      <p class="small muted">Mỗi câu bắt đầu bằng số (<b>1.</b> hoặc <b>Câu 1:</b>), các lựa chọn bắt đầu bằng <b>A.</b> <b>B.</b> … (một dòng hoặc nhiều dòng). Đánh dấu đáp án đúng bằng dấu <b>*</b> trước chữ cái (vd <b>*B. goes</b>) hoặc thêm dòng <b>Đáp án: B</b>. Dòng không đánh số được coi là hướng dẫn cho các câu sau nó.</p>
      <pre class="prompt">Choose the best answer.
1. She ___ to school every day.
A. go    *B. goes    C. going    D. gone
2. They ___ football yesterday.
A. play
B. plays
C. played
D. playing
Đáp án: C</pre>
      <textarea class="input" id="txtin" rows="8" placeholder="Dán câu hỏi vào đây…"></textarea>
      <button type="button" class="btn btn-primary" data-act="addtxt" style="margin-top:8px">Thêm vào đề</button></details>
    <details class="box"><summary>✨ Cách 2: Nhờ Claude soạn câu hỏi</summary>
      <div class="grid2" style="margin-top:10px">
        <div class="field"><label class="f">Lớp / trình độ</label><input class="input" id="pgrade" placeholder="lớp 8"></div>
        <div class="field"><label class="f">Số câu</label><input class="input" id="pn" type="number" value="20" min="1" max="100"></div></div>
      <div class="field"><label class="f">Chủ đề</label><input class="input" id="ptopic" placeholder="Unit 3 – Teenagers"></div>
      <div class="field"><label class="f">Dạng câu hỏi (không bắt buộc)</label><input class="input" id="pkinds" placeholder="phát âm, trọng âm, từ vựng, ngữ pháp, tìm lỗi sai, đọc hiểu"></div>
      <div class="field"><label class="f">Nội dung / bài đọc / danh sách từ vựng (không bắt buộc)</label><textarea class="input" id="ppass" rows="4"></textarea></div>
      <button type="button" class="btn" data-act="mkprompt">1. Tạo lời nhắn cho Claude</button>
      <div id="promptbox"></div>
      <div class="field" style="margin-top:12px"><label class="f">3. Dán câu trả lời của Claude (JSON) vào đây</label><textarea class="input" id="jsonin" rows="5"></textarea></div>
      <button type="button" class="btn btn-primary" data-act="addjson">Thêm vào đề</button></details>
    <div class="row between" style="margin:18px 0 8px"><h2 style="margin:0"><span id="qcount">0</span> câu hỏi</h2>
      <button type="button" class="btn btn-sm btn-danger" data-act="clear">Xoá hết câu</button></div>
    <div id="msg"></div>
    <div id="qlist"></div>
    <button type="button" class="btn btn-block" data-act="qadd">+ Thêm câu hỏi</button>
    <div class="savebar row" style="margin-top:16px;flex-wrap:nowrap"><button type="button" class="btn btn-primary btn-lg grow" data-act="save">💾 Lưu đề</button>
      <button type="button" class="btn btn-lg" data-act="saveassign">Lưu &amp; giao bài</button></div>
    </div>`;
  drawList();

  const addQs = (qs, srcBox) => {
    if (!qs.length) { toast("Không tìm thấy câu hỏi nào. Hãy kiểm tra lại định dạng."); return; }
    const noAns = qs.filter((q) => q.correct === null || q.correct === undefined || q.correct >= q.options.length).length;
    qs.forEach((q) => { if (q.correct === null || q.correct === undefined || q.correct >= q.options.length) q.correct = null; });
    E.qs = E.qs.concat(qs); mark(); drawList();
    if (srcBox) srcBox.value = "";
    document.getElementById("msg").innerHTML = `<div class="alert ${noAns ? "alert-warn" : "alert-ok"}">Đã thêm ${qs.length} câu.${noAns ? ` <b>${noAns} câu chưa có đáp án đúng</b> — hãy chọn ◉ trước khi lưu.` : ""}</div>`;
    document.getElementById("msg").scrollIntoView({ behavior: "smooth", block: "center" });
  };
  ACT["in:title"] = (el) => { E.title = el.value; mark(); };
  ACT["in:qf"] = (el) => { E.qs[+el.dataset.i][el.dataset.f] = el.value; mark(); };
  ACT["in:qo"] = (el) => { E.qs[+el.dataset.i].options[+el.dataset.j] = el.value; mark(); };
  ACT["ch:cor"] = (el) => { E.qs[+el.dataset.i].correct = +el.dataset.j; mark(); };
  ACT["ch:khongTinh"] = (el) => { E.qs[+el.dataset.i].khong_tinh = el.checked; mark(); };
  ACT.up = (el) => { const i = +el.dataset.i; [E.qs[i - 1], E.qs[i]] = [E.qs[i], E.qs[i - 1]]; mark(); drawList(); };
  ACT.down = (el) => { const i = +el.dataset.i; [E.qs[i + 1], E.qs[i]] = [E.qs[i], E.qs[i + 1]]; mark(); drawList(); };
  ACT.qdel = (el) => { if (confirm(`Xoá câu ${+el.dataset.i + 1}?`)) { E.qs.splice(+el.dataset.i, 1); mark(); drawList(); } };
  ACT.oadd = (el) => { E.qs[+el.dataset.i].options.push(""); mark(); drawList(); };
  ACT.odel = (el) => {
    const q = E.qs[+el.dataset.i], j = +el.dataset.j;
    q.options.splice(j, 1);
    if (q.correct === j) q.correct = null; else if (q.correct > j) q.correct--;
    mark(); drawList();
  };
  ACT.qadd = () => {
    const last = E.qs[E.qs.length - 1];
    E.qs.push({ question: "", options: ["", "", "", ""], correct: null, explanation: "", instruction: last ? last.instruction || "" : "" });
    mark(); drawList();
    document.getElementById("q" + (E.qs.length - 1)).scrollIntoView({ behavior: "smooth" });
  };
  ACT.clear = () => { if (E.qs.length && confirm("Xoá hết câu hỏi trong đề này?")) { E.qs = []; mark(); drawList(); } };
  ACT.addtxt = () => { const box = document.getElementById("txtin"); addQs(parseTextQuestions(box.value), box); };
  ACT.addjson = () => {
    const box = document.getElementById("jsonin");
    try { addQs(parseJsonQuestions(box.value), box); } catch (e) { toast(e.message, 4000); }
  };
  ACT.mkprompt = () => {
    const t = buildPrompt({
      n: Number(document.getElementById("pn").value) || 20, grade: document.getElementById("pgrade").value.trim(),
      topic: document.getElementById("ptopic").value.trim(), kinds: document.getElementById("pkinds").value.trim(),
      passage: document.getElementById("ppass").value.trim(),
    });
    document.getElementById("promptbox").innerHTML = `<pre class="prompt" style="margin-top:10px">${esc(t)}</pre>
      <button type="button" class="btn btn-sm" data-act="cp">📋 Sao chép</button>
      <span class="small muted">2. Dán vào claude.ai, đợi Claude trả lời, rồi sao chép toàn bộ câu trả lời.</span>`;
    ACT.cp = () => copyText(t);
  };
  const save = async (btn, thenAssign) => busy(btn, async () => {
    const msg = document.getElementById("msg");
    E.title = document.getElementById("title").value;
    const bad = E.qs.findIndex((q) => q.correct === null || q.correct === undefined);
    if (bad >= 0) {
      msg.innerHTML = errBox(`Câu ${bad + 1} chưa chọn đáp án đúng.`);
      document.getElementById("q" + bad).scrollIntoView({ behavior: "smooth" });
      return;
    }
    try {
      // giu doan van chung (de doc hieu) — trinh soan chua sua doan van, nhung khong duoc lam mat
      const qs = E.qs.map((q) => Object.assign({ stt: q.stt, question: q.question.trim(), options: q.options.map((o) => String(o).trim()), correct: q.correct, explanation: (q.explanation || "").trim(), instruction: (q.instruction || "").trim() }, q.doan_van ? { doan_van: q.doan_van } : {}, q.khong_tinh ? { khong_tinh: true } : {}));
      const r = await api("t_save_quiz", { p_id: E.id, p_title: E.title, p_questions: qs });
      E.id = r.id; E.dirty = false;
      await luuKhoiDe(r.id);
      msg.innerHTML = "";
      toast("Đã lưu đề");
      if (r.cham_lai && r.cham_lai.thay_doi) moDe(() => baoChamLai(r.cham_lai));
      if (thenAssign) go("#/t/new?quiz=" + r.id + (E.thoi_gian ? "&tg=" + E.thoi_gian : ""));   // de AI: dien san thoi gian
      else if (!id) { skipRoute = true; location.hash = "#/t/q/" + r.id; prevHash = location.hash; }
    } catch (e) { msg.innerHTML = errBox(e); msg.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  ACT.save = (btn) => save(btn, false);
  ACT.saveassign = (btn) => save(btn, true);
}

/* ---------------- lop & hoc sinh ---------------- */
async function tClasses() {
  app.innerHTML = tShell("classes", spinner());
  ACT.retry = () => route();
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  app.querySelector("main").innerHTML = `<h1>Lớp &amp; học sinh</h1>
    <form class="card row" data-submit="add" style="max-width:520px;flex-wrap:nowrap"><input class="input grow" name="name" placeholder="Tên lớp mới, vd 8A1" required>
      <button class="btn btn-primary">+ Thêm lớp</button></form>
    ${ov.classes.map((c) => `<a class="card tap row between" href="#/t/c/${c.id}" style="text-decoration:none;color:inherit;max-width:520px"><b>Lớp ${esc(c.name)}</b><span class="muted">${c.n_students} học sinh ›</span></a>`).join("") || '<div class="empty">Chưa có lớp nào.</div>'}`;
  ACT.add = (f) => busy(f.querySelector("button"), async () => {
    try { await api("t_save_class", { p_id: null, p_name: f.name.value }); toast("Đã thêm lớp"); route(); } catch (e) { toast(e.message); }
  });
}

// Doc danh sach dan tu Excel: "ma <tab> ho ten" hoac "ma, ho ten" hoac "ma ho ten"
function parseRoster(txt) {
  const rows = [];
  String(txt).replace(/\r/g, "").split("\n").forEach((line) => {
    if (!line.trim()) return;
    let parts = line.includes("\t") ? line.split("\t") : /[,;]/.test(line) ? line.split(/[,;]/) : null;
    if (!parts) { const m = line.trim().match(/^(\S+)\s+(.*)$/); parts = m ? [m[1], m[2]] : [line.trim(), ""]; }
    parts = parts.map((x) => x.trim()).filter((x, i) => x || i > 0);
    // Bo cot STT neu dong bat dau bang "so thu tu" roi moi den ma
    if (parts.length >= 3 && /^\d{1,3}$/.test(parts[0]) && /\d/.test(parts[1])) parts = parts.slice(1);
    const code = parts[0] || "", name = parts.slice(1).filter(Boolean).join(" ");
    if (/^(mã|ma|stt|mã học sinh|mã hs)/i.test(code)) return; // dong tieu de
    if (code) rows.push({ code, name });
  });
  return rows;
}

async function tClass(id) {
  app.innerHTML = tShell("classes", spinner());
  ACT.retry = () => route();
  let ov, list;
  try {
    [ov, list] = await Promise.all([api("t_overview"), api("t_list_students", { p_class_id: id })]);
  } catch (e) { app.querySelector("main").innerHTML = pageError(e, "#/t/classes"); return; }
  const c = ov.classes.find((x) => x.id === id);
  if (!c) { app.querySelector("main").innerHTML = errBox("Không tìm thấy lớp."); return; }
  app.querySelector("main").innerHTML = `<a href="#/t/classes" class="small">‹ Lớp &amp; học sinh</a>
    <div class="row between" style="margin:8px 0"><h1 style="margin:0">Lớp ${esc(c.name)} <span class="muted" style="font-size:16px;font-weight:400">· ${list.length} học sinh</span></h1>
      <div class="row"><a class="btn btn-sm btn-primary" href="#/t/c/${id}/tq">📋 Tổng quan lớp</a><a class="btn btn-sm btn-primary" href="#/t/c/${id}/bd">📊 Bảng điểm</a><a class="btn btn-sm" href="#/t/c/${id}/print">🖨 In phiếu tài khoản</a>
      <button class="btn btn-sm" data-act="rename">Đổi tên lớp</button>
      ${list.length ? "" : '<button class="btn btn-sm btn-danger" data-act="delclass">Xoá lớp</button>'}</div></div>
    <details class="box" ${list.length ? "" : "open"}><summary>➕ Nhập danh sách học sinh</summary>
      <p class="small muted">Sao chép 2 cột <b>Mã học sinh</b> và <b>Họ và tên</b> từ Excel / Google Sheet rồi dán vào đây (mỗi em một dòng).
      Em nào đã có mã sẽ được cập nhật tên và chuyển vào lớp này, <b>giữ nguyên mật khẩu</b>. Em mới được mật khẩu 6 số (in trên phiếu); lần đầu đăng nhập em phải tự đặt mật khẩu mới.</p>
      <textarea class="input" id="roster" rows="8" placeholder="057&#9;Nguyễn Văn An&#10;058&#9;Trần Thị Bình"></textarea>
      <div id="rprev" class="small muted" style="margin:6px 0"></div>
      <button class="btn btn-primary" data-act="import">Nhập vào lớp ${esc(c.name)}</button></details>
    ${list.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Mã</th><th>Họ và tên</th><th>Mật khẩu ban đầu</th><th>Đăng nhập gần nhất</th><th></th></tr></thead><tbody>
      ${list.map((s) => `<tr${s.active ? "" : ' style="opacity:.5"'}><td>${esc(s.code)}</td><td class="wrap">${esc(s.name)}${s.active ? "" : " <span class='badge'>Đã khoá</span>"}${s.locked ? " <span class='badge exam'>Tạm khoá do nhập sai</span>" : ""}</td>
        <td>${s.initial_pin ? `<code style="font-size:15px">${esc(s.initial_pin)}</code> <span class="small faint">chưa đổi</span>` : '<span class="faint small">Em đã tự đặt</span>'}</td>
        <td class="small">${s.last_login ? fmtDT(s.last_login) : '<span class="faint">Chưa</span>'}</td>
        <td><button class="btn btn-sm" data-act="reset" data-id="${s.id}" data-n="${esc(s.name)}">Đặt lại MK</button>
        <button class="btn btn-sm" data-act="edit" data-id="${s.id}">Sửa</button></td></tr>`).join("")}
      </tbody></table></div>` : ""}`;
  ACT["in:roster"] = () => {};
  document.getElementById("roster").addEventListener("input", (e) => {
    const r = parseRoster(e.target.value);
    document.getElementById("rprev").textContent = r.length ? `Đọc được ${r.length} học sinh. Ví dụ: ${r.slice(0, 3).map((x) => x.code + " – " + (x.name || "(chưa có tên)")).join("; ")}` : "";
  });
  ACT.import = (btn) => busy(btn, async () => {
    const rows = parseRoster(document.getElementById("roster").value);
    if (!rows.length) { toast("Chưa có dòng nào hợp lệ."); return; }
    try {
      const r = await api("t_import_students", { p_class_id: id, p_rows: rows });
      toast(`Thêm mới ${r.added}, cập nhật ${r.updated}${r.skipped.length ? `, bỏ qua ${r.skipped.length} (trùng tài khoản giáo viên)` : ""}`, 4500);
      route();
    } catch (e) { toast(e.message, 4000); }
  });
  ACT.reset = (btn) => {
    if (!confirm(`Đặt lại mật khẩu cho ${btn.dataset.n}?\nEm đăng nhập bằng mật khẩu 6 số mới rồi phải đặt mật khẩu riêng ngay.`)) return;
    busy(btn, async () => {
      try { const r = await api("t_reset_password", { p_user_id: Number(btn.dataset.id) }); alert(`Mật khẩu mới của ${btn.dataset.n}: ${r.pin}\n(Lần đăng nhập đầu em sẽ phải đặt mật khẩu riêng.)`); route(); } catch (e) { toast(e.message); }
    });
  };
  ACT.edit = (btn) => {
    const s = list.find((x) => String(x.id) === btn.dataset.id);
    openSheet(`<form data-submit="saveStu"><div class="row between"><h2 style="margin:0">Sửa học sinh</h2><button type="button" class="icon-btn" data-act="closeSheet">✕</button></div>
      <p class="muted small">Mã ${esc(s.code)}</p>
      <div class="field"><label class="f">Họ và tên</label><input class="input" name="name" value="${esc(s.name)}"></div>
      <div class="field"><label class="f">Lớp</label><select class="input" name="cls">${ov.classes.map((x) => `<option value="${x.id}" ${x.id === id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></div>
      <label class="check"><input type="checkbox" name="active" ${s.active ? "checked" : ""}> Cho phép đăng nhập</label>
      <button class="btn btn-primary btn-block" style="margin-top:10px">Lưu</button></form>`);
    ACT.saveStu = (f) => busy(f.querySelector("button.btn-primary"), async () => {
      try {
        await api("t_update_student", { p_user_id: s.id, p_name: f.name.value, p_class_id: Number(f.cls.value), p_active: f.active.checked });
        closeSheet(); toast("Đã lưu"); route();
      } catch (e) { toast(e.message); }
    });
  };
  ACT.rename = () => {
    const nm = prompt("Tên lớp mới:", c.name);
    if (!nm) return;
    api("t_save_class", { p_id: id, p_name: nm }).then(() => route(), (e) => toast(e.message));
  };
  ACT.delclass = () => {
    if (!confirm(`Xoá lớp ${c.name}?`)) return;
    api("t_delete_class", { p_id: id }).then(() => go("#/t/classes"), (e) => toast(e.message));
  };
  ACT.closeSheet = () => closeSheet();
  ACT.noop = () => {};
  cleanup = closeSheet;
}

async function tPrint(id) {
  app.innerHTML = tShell("classes", spinner());
  ACT.retry = () => route();
  let ov, list;
  try { [ov, list] = await Promise.all([api("t_overview"), api("t_list_students", { p_class_id: id })]); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const c = ov.classes.find((x) => x.id === id) || { name: "" };
  const site = location.origin + location.pathname;
  list = list.filter((s) => s.active);
  app.querySelector("main").innerHTML = `<div class="no-print"><a href="#/t/c/${id}" class="small">‹ Lớp ${esc(c.name)}</a>
    <div class="row between" style="margin:8px 0 12px"><h1 style="margin:0">Phiếu tài khoản lớp ${esc(c.name)}</h1><button class="btn btn-primary" data-act="print">🖨 In</button></div>
    <p class="small muted">Cắt theo đường nét đứt và phát cho từng em. Em nào đã tự đặt mật khẩu thì phiếu không ghi mật khẩu.</p></div>
    <div class="slips">${list.map((s) => `<div class="slip"><div class="slip-brand">ANH NGỮ MS.NINH</div><div class="small muted">Kiểm tra &amp; bài tập online</div>
      <b>${esc(s.name)}</b> <span class="small">· Lớp ${esc(c.name)}</span>
      <div style="margin-top:6px">Mã học sinh: <b>${esc(s.code)}</b></div>
      <div>Mật khẩu lần đầu: ${s.initial_pin ? `<span class="pw">${esc(s.initial_pin)}</span>` : "<i>(em đã tự đặt)</i>"}</div>
      <div class="small">Đăng nhập lần đầu xong em phải đặt mật khẩu riêng.</div>
      <div class="small" style="margin-top:4px;word-break:break-all">${esc(site)}</div></div>`).join("")}</div>`;
  ACT.print = () => window.print();
}

// "Ma ket noi": 1 chuoi gom dia chi may chu + khoa cong khai + khoa may, phan mem tren may chi can dan 1 o
function maKetNoi(khoa) {
  const json = JSON.stringify({ v: 1, u: new URL(CFG.SUPABASE_URL, location.href).href.replace(/\/$/, ""), k: CFG.SUPABASE_KEY, m: khoa });
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return "MSNINH1." + b64;
}
function tAccount() {
  app.innerHTML = tShell("account", `<div style="max-width:640px"><h1>Tài khoản giáo viên</h1>
    <div class="card"><div class="muted small">Tên đăng nhập</div><b>${esc(S.user.code)}</b></div>
    <div class="card"><h2>🔑 Khoá máy cho phần mềm trên máy cô</h2>
      <p class="small muted">Phần mềm chấm điểm và webcam cần «mã kết nối» để gửi điểm, điểm danh, học phí lên đây. Mỗi máy / phần mềm nên có một khoá riêng; máy mất hoặc bán thì bấm «Thu hồi».</p>
      <form class="row" data-submit="taoKhoa" style="flex-wrap:nowrap"><input class="input grow" name="ten" placeholder="Tên khoá, vd: Máy chấm điểm phòng 1" required>
        <button class="btn btn-primary">+ Tạo khoá</button></form>
      <div id="makn"></div>
      <div id="khoamay" style="margin-top:12px">${spinner()}</div></div>
    ${passwordForm()}
    <button class="btn btn-danger btn-block" data-act="logout">Đăng xuất</button></div>`);
  bindPasswordForm();
  ACT.taoKhoa = (f) => busy(f.querySelector("button"), async () => {
    try {
      const r = await api("t_tao_khoa_may", { p_ten: f.ten.value });
      const ma = maKetNoi(r.khoa);
      f.reset();
      document.getElementById("makn").innerHTML = `<div class="alert alert-ok" style="margin-top:12px">
        <b>Mã kết nối</b> — sao chép rồi dán vào ô «Mã kết nối» trong Cài đặt của phần mềm.<br>
        <b style="color:var(--bad)">Mã chỉ hiện MỘT lần</b>, đóng trang là không xem lại được (khi cần thì tạo khoá mới).
        <textarea class="input mono" readonly rows="3" style="margin-top:8px">${esc(ma)}</textarea>
        <button class="btn btn-primary btn-sm" data-act="cpMa" style="margin-top:6px">📋 Sao chép mã kết nối</button></div>`;
      ACT.cpMa = () => copyText(ma);
      veKhoaMay();
    } catch (e) { toast(e.message, 4000); }
  });
  ACT["ch:khoaSaoLuu"] = async (el) => {
    const bat = el.checked;
    if (bat && !confirm(`Cho phép khoá «${el.dataset.t}» tải TOÀN BỘ dữ liệu (tên, điểm, học phí, SĐT phụ huynh, mật khẩu đã mã hoá) để sao lưu?
Chỉ bật cho phần mềm trên máy của cô (vd webcam sao lưu mỗi ngày). Mỗi lần sao lưu đều được ghi lại.`)) { el.checked = false; return; }
    el.disabled = true;
    try { await api("t_dat_quyen_sao_luu", { p_id: Number(el.dataset.id), p_bat: bat }); toast(bat ? "Đã cho phép sao lưu" : "Đã tắt quyền sao lưu"); veKhoaMay(); }
    catch (e) { el.checked = !bat; toast(e.message, 4000); } finally { el.disabled = false; }
  };
  ACT["ch:khoaSdt"] = async (el) => {
    const bat = el.checked;
    if (bat && !confirm(`Cho phép khoá «${el.dataset.t}» đọc SĐT phụ huynh?\nChỉ bật cho phần mềm trên máy của cô (vd phần mềm điểm danh gửi Zalo). Mỗi lần đọc đều được ghi lại.`)) { el.checked = false; return; }
    el.disabled = true;
    try { await api("t_dat_quyen_khoa", { p_id: Number(el.dataset.id), p_doc_sdt: bat }); toast(bat ? "Đã cho phép đọc SĐT" : "Đã tắt quyền đọc SĐT"); veKhoaMay(); }
    catch (e) { el.checked = !bat; toast(e.message, 4000); } finally { el.disabled = false; }
  };
  ACT.thuhoi = (btn) => {
    if (!confirm(`Thu hồi khoá «${btn.dataset.t}»? Phần mềm đang dùng khoá này sẽ không gửi được dữ liệu nữa.`)) return;
    busy(btn, async () => { try { await api("t_thu_hoi_khoa_may", { p_id: Number(btn.dataset.id) }); toast("Đã thu hồi"); veKhoaMay(); } catch (e) { toast(e.message); } });
  };
  veKhoaMay();
}

/* ---------------- giao vien: hoc phi, tong quan lop, khoa may ---------------- */
function thangNayVN() { return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" }).slice(0, 7); }

async function tHocPhi(query) {
  app.innerHTML = tShell("hocphi", spinner());
  ACT.retry = () => route();
  const st = { thang: thangHopLe(query.get("thang")), cls: query.get("lop") || "", chua: query.get("chua") === "1" };
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const main = app.querySelector("main");
  const ve = async () => {
    main.innerHTML = `<h1>💰 Học phí</h1>
      <div class="filters">
        <input class="input" type="month" data-ch="thang" value="${esc(st.thang)}" aria-label="Tháng">
        <select class="input" data-ch="lop" aria-label="Lớp"><option value="">Tất cả lớp</option>${ov.classes.map((c) => `<option value="${c.id}" ${String(c.id) === st.cls ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
        <label class="check"><input type="checkbox" data-ch="chua" ${st.chua ? "checked" : ""}> Chỉ em chưa đóng</label>
      </div><div id="hp">${spinner()}</div>`;
    let d;
    try { d = await api("t_hoc_phi", { p: { thang: st.thang, class_id: st.cls ? Number(st.cls) : null, chua_dong: st.chua } }); }
    catch (e) { document.getElementById("hp").innerHTML = errBox(e); return; }
    const t = d.tong;
    document.getElementById("hp").innerHTML = `<div class="tiles">
        <div class="tile"><b>${t.so_da_dong}/${t.co_hoc_phi}</b><span>em đã đóng (có học phí)</span></div>
        <div class="tile"><b>${tien(t.phai_thu)}</b><span>phải thu</span></div>
        <div class="tile"><b style="color:var(--ok)">${tien(t.da_thu)}</b><span>đã thu</span></div>
        <div class="tile"><b style="color:var(--bad)">${tien(t.phai_thu - t.da_thu)}</b><span>còn lại</span></div>
        ${t.so_no_truoc ? `<div class="tile"><b style="color:var(--bad)">${tien(t.no_truoc)}</b><span>${t.so_no_truoc} em còn nợ tháng trước</span></div>` : ""}</div>
      ${d.rows.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Đã đóng</th><th>Mã</th><th>Họ tên</th><th>Lớp</th><th>Số buổi</th><th>Đơn giá</th><th>Thành tiền</th><th>Ngày đóng</th><th>Nợ tháng trước</th></tr></thead><tbody>
        ${d.rows.map((r) => `<tr class="${r.da_dong ? "row-ok" : ""}">
          <td><label class="tick"><input type="checkbox" data-ch="dong" data-u="${r.user_id}" ${r.da_dong ? "checked" : ""} aria-label="Đã đóng học phí ${esc(r.ho_ten)}"><span></span></label></td>
          <td>${esc(r.ma_hs)}</td><td class="wrap">${esc(r.ho_ten)}</td><td>${esc(r.lop || "")}</td>
          <td style="white-space:nowrap"><input class="input" type="number" min="0" max="99" inputmode="numeric" style="width:64px;padding:4px 6px" data-ch="buoi" data-u="${r.user_id}" value="${r.so_buoi ?? ""}" aria-label="Số buổi ${esc(r.ho_ten)}" title="${r.so_buoi_nguon === "tay" ? "Cô đã gõ tay. Xoá trống để quay về số buổi theo điểm danh" : r.so_buoi_nguon === "diem_danh" ? "Tự tính từ điểm danh. Gõ số khác để sửa" : "Gõ số buổi tháng này"}">${r.so_buoi_nguon === "diem_danh" ? ' <span class="faint small">(điểm danh)</span>' : r.so_buoi_nguon === "may_gui" ? ' <span class="faint small">(máy gửi)</span>' : ""}</td>
          <td><button class="btn btn-sm btn-ghost" data-act="hpGia" data-u="${r.user_id}" data-n="${esc(r.ho_ten)}" data-g="${r.don_gia_rieng ? r.don_gia : ""}" title="Sửa đơn giá riêng em này">${r.don_gia === null ? "—" : tien(r.don_gia)}${r.don_gia_rieng ? " ✱" : ""}</button></td>
          <td><b id="tt${r.user_id}">${r.thanh_tien === null ? '<span class="faint">—</span>' : tien(r.thanh_tien)}</b></td>
          <td class="small" id="nd${r.user_id}">${r.ngay_dong ? ngayVN(r.ngay_dong) : ""}</td>
          <td class="small">${r.no_truoc ? `<b style="color:var(--bad)">${tien(r.no_truoc)}</b><br><span class="muted">tháng ${esc(r.thang_no)}</span>` : ""}</td></tr>`).join("")}
      </tbody></table></div>` : `<div class="empty">${st.chua ? "🎉 Tất cả đã đóng học phí." : "Không có học sinh."}</div>`}
      <p class="small muted">Gõ số buổi vào ô rồi bấm ra ngoài là lưu ngay (thành tiền = số buổi × đơn giá). Ô để trống = chưa tính tháng đó (chưa dùng điểm danh webcam). «Nợ tháng trước» = các tháng trước chưa tích «Đã đóng»; phần mềm xuất phiếu tự cộng vào phiếu.</p>
      <p class="small muted">Số buổi theo điểm danh = số ngày có mặt trong tháng (đối soát ở mục <a href="#/t/buoi-hoc?thang=${esc(st.thang)}${st.cls ? "&lop=" + esc(st.cls) : ""}">📅 Buổi học</a>). Đơn giá theo khối đặt ở mục Buổi học; bấm vào đơn giá một em để đặt giá riêng (✱). Tích ô «Đã đóng» là lưu ngay.</p>`;
  };
  ACT["ch:thang"] = (el) => { if (el.value) { st.thang = el.value; ve(); } };
  ACT["ch:lop"] = (el) => { st.cls = el.value; ve(); };
  ACT["ch:chua"] = (el) => { st.chua = el.checked; ve(); };
  ACT.hpGia = (b) => {
    const v = prompt(`Đơn giá riêng 1 buổi của ${b.dataset.n} (tháng ${st.thang}).
Để trống = dùng giá theo khối.`, b.dataset.g);
    if (v === null) return;
    const so = v.replace(/[^0-9]/g, "");
    busy(b, async () => {
      try { await api("t_dat_don_gia_hs", { p_user_id: Number(b.dataset.u), p_thang: st.thang, p_don_gia: so === "" ? null : Number(so) }); toast("Đã lưu đơn giá"); ve(); }
      catch (e) { toast(e.message, 4500); }
    });
  };
  ACT["ch:buoi"] = async (el) => {
    const v = el.value.trim();
    if (v !== "" && !/^\d{1,2}$/.test(v)) { toast("Số buổi phải là số từ 0 đến 99", 3500); return; }
    el.disabled = true;
    try {
      const r = await api("t_dat_so_buoi", { p: { thang: st.thang, rows: [{ user_id: Number(el.dataset.u), so_buoi: v === "" ? null : Number(v) }] } });
      const x = r.rows[0];
      const tt = document.getElementById("tt" + el.dataset.u);
      if (tt) tt.innerHTML = x.thanh_tien === null ? '<span class="faint">—</span>' : tien(x.thanh_tien);
      el.value = x.so_buoi ?? "";
      toast(x.thanh_tien === null && x.so_buoi ? "Đã lưu số buổi — chưa có đơn giá khối, đặt ở mục Buổi học" : "Đã lưu số buổi", 3500);
    } catch (e) { toast(e.message, 4500); }
    finally { el.disabled = false; }
  };
  ACT["ch:dong"] = async (el) => {
    const want = el.checked;
    el.disabled = true;
    try {
      const r = await api("t_dat_da_dong", { p_user_id: Number(el.dataset.u), p_thang: st.thang, p_da_dong: want });
      el.closest("tr").classList.toggle("row-ok", r.da_dong);
      const nd = document.getElementById("nd" + el.dataset.u);
      if (nd) nd.textContent = r.ngay_dong ? ngayVN(r.ngay_dong) : "";
      toast(want ? "Đã ghi: đã đóng học phí ✓" : "Đã bỏ đánh dấu");
    } catch (e) { el.checked = !want; toast(e.message, 4000); }
    finally { el.disabled = false; }
  };
  ve();
}

async function tTongQuan(id, query) {
  app.innerHTML = tShell("classes", spinner());
  ACT.retry = () => route();
  let thang = thangHopLe(query.get("thang"));
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const c = ov.classes.find((x) => x.id === id) || { name: "" };
  const main = app.querySelector("main");
  const ve = async () => {
    main.innerHTML = `<a href="#/t/c/${id}" class="small">‹ Lớp ${esc(c.name)}</a>
      <div class="row between" style="margin:8px 0"><h1 style="margin:0">📋 Tổng quan lớp ${esc(c.name)}</h1>
      <input class="input" type="month" data-ch="thang" value="${esc(thang)}" style="width:auto" aria-label="Tháng"></div><div id="tq">${spinner()}</div>`;
    let d;
    try { d = await api("t_tong_quan_lop", { p: { class_id: id, thang } }); } catch (e) { document.getElementById("tq").innerHTML = errBox(e); return; }
    const s = (v) => (v === null || v === undefined ? '<span class="faint">—</span>' : `<span class="score ${scoreCls(v)}" style="font-size:15px">${fmtScore(v)}</span>`);
    document.getElementById("tq").innerHTML = d.rows.length ? `<div class="table-wrap"><table class="t"><thead><tr>
        <th>Mã</th><th>Họ tên</th><th>📄 Phiếu chấm TB</th><th>Bài gần nhất</th><th>🔤 Từ vựng</th><th>💻 Online</th><th>🎤 Miệng</th><th>Có mặt / vắng</th><th>Học phí</th></tr></thead><tbody>
      ${d.rows.map((r) => `<tr><td>${esc(r.ma_hs)}</td><td class="wrap">${esc(r.ho_ten)}</td>
        <td>${s(r.omr_tb)} <span class="faint small">${r.omr_so_bai ? "(" + r.omr_so_bai + " bài)" : ""}</span></td><td>${s(r.omr_gan_nhat)}</td>
        <td>${s(r.tu_vung_tb)}</td><td>${s(r.online_tb)}</td><td>${r.mieng_tb === null ? '<span class="faint">—</span>' : fmtScore(r.mieng_tb) + "★"}</td>
        <td><b style="color:var(--ok)">${r.co_mat}</b> / <b style="color:${r.vang ? "var(--bad)" : "inherit"}">${r.vang}</b></td>
        <td>${r.hoc_phi === null ? '<span class="faint">—</span>' : tien(r.hoc_phi) + (r.da_dong ? ' <span class="badge hw">✓</span>' : ' <span class="badge exam">chưa</span>')}</td></tr>`).join("")}
      </tbody></table></div><p class="small muted">Điểm quy về thang 10. Có mặt / vắng và học phí tính trong ${thangVN(thang).toLowerCase()}.</p>`
      : '<div class="empty">Lớp chưa có học sinh.</div>';
  };
  ACT["ch:thang"] = (el) => { if (el.value) { thang = el.value; ve(); } };
  ve();
}

/* ---------------- Bang diem kieu Google Sheet (muc 31, 22/12/2026): moi em 1 hang, moi de giay 1 cot ---------------- */
function taiXlsxMini() {
  if (window.xlsxMini) return Promise.resolve();
  return new Promise((ok, loi) => { const s = document.createElement("script"); s.src = "xlsx_mini.js?v=3"; s.onload = ok; s.onerror = () => loi(new Error("Không tải được bộ ghi Excel.")); document.head.appendChild(s); });
}
function ngayNgan(iso) { const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; }
async function tBangDiem(id, query) {
  app.innerHTML = tShell("classes", spinner());
  ACT.retry = () => route();
  let ov;
  try { ov = await api("t_overview"); } catch (e) { app.querySelector("main").innerHTML = pageError(e); return; }
  const c = ov.classes.find((x) => x.id === id) || { name: "" };
  const main = app.querySelector("main");
  const F = { tu: query.get("tu") || "", den: query.get("den") || "", ca_khoi: query.get("khoi") === "1", online: query.get("on") === "1" };
  let d = null;
  main.innerHTML = `<a href="#/t/c/${id}" class="small">‹ Lớp ${esc(c.name)}</a>
    <h1 style="margin:8px 0">📊 Bảng điểm lớp ${esc(c.name)}</h1>
    <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
      <label class="small">Từ <input class="input" type="date" data-ch="bdTu" value="${esc(F.tu)}" style="width:auto"></label>
      <label class="small">đến <input class="input" type="date" data-ch="bdDen" value="${esc(F.den)}" style="width:auto"></label>
      <label class="check small"><input type="checkbox" data-ch="bdKhoi" ${F.ca_khoi ? "checked" : ""}> Cả khối</label>
      <label class="check small"><input type="checkbox" data-ch="bdOnline" ${F.online ? "checked" : ""}> Kèm bài online</label>
      <button class="btn btn-sm" data-act="bdExcel">⬇ Tải Excel</button></div>
    <div id="bd">${spinner()}</div>`;
  const o = (x) => {
    if (!x) return '<td class="faint">—</td>';
    return `<td class="nowrap" title="${esc(fmtDT(x.luc))}"><span class="score ${scoreCls(x.d)}" style="font-size:15px">${fmtScore(x.d)}</span>${x.tong ? `<span class="faint small"> ${x.dung}/${x.tong}</span>` : ""}</td>`;
  };
  const ve = async () => {
    const box = document.getElementById("bd");
    box.innerHTML = spinner();
    try { d = await api("t_bang_diem", { p: { class_id: id, tu: F.tu, den: F.den, ca_khoi: F.ca_khoi, kem_online: F.online } }); } catch (e) { box.innerHTML = errBox(e); return; }
    if (!d.rows.length) { box.innerHTML = '<div class="empty">Chưa có học sinh.</div>'; return; }
    if (!d.de.length) { box.innerHTML = `<div class="empty">Chưa có bài kiểm tra ${F.online ? "" : "giấy "}nào trong khoảng này.${F.online ? "" : " Tích «Kèm bài online» để xem cả bài làm trên web."}</div>`; return; }
    box.innerHTML = `<div class="table-wrap"><table class="t bd"><thead><tr><th>Mã</th><th>Họ tên</th>${F.ca_khoi ? "<th>Lớp</th>" : ""}<th>TB</th>
        ${d.de.map((x) => `<th class="wrap" style="min-width:90px" title="${esc(x.ten)} (${esc(x.ma_de)}) · ${x.so_hs} em · TB ${fmtScore(x.tb)}">${esc(x.ten.length > 28 ? x.ten.slice(0, 27) + "…" : x.ten)}<br><span class="faint small">${/^ON\d+$/.test(x.ma_de) ? "🌐 online" : esc(x.ma_de)} · ${ngayNgan(x.ngay)}</span></th>`).join("")}</tr></thead><tbody>
      ${d.rows.map((r) => `<tr><td>${esc(r.ma_hs)}</td><td class="wrap">${esc(r.ho_ten)}</td>${F.ca_khoi ? `<td>${esc(r.lop || "")}</td>` : ""}
        <td>${r.tb === null ? '<span class="faint">—</span>' : `<b>${fmtScore(r.tb)}</b>`}</td>${d.de.map((x) => o(r.d[x.ma_de])).join("")}</tr>`).join("")}
      </tbody></table></div><p class="small muted">${d.rows.length} học sinh · ${d.de.length} bài · điểm thang 10, số nhỏ là câu đúng/tổng. Mỗi đề lấy lần chấm mới nhất${F.online ? " (bài online: kiểm tra lấy lần nộp đầu, bài tập về nhà lấy điểm cao nhất)" : ""}. Em nghỉ học không hiện.</p>`;
  };
  const doiLoc = () => { const q = new URLSearchParams(); if (F.tu) q.set("tu", F.tu); if (F.den) q.set("den", F.den); if (F.ca_khoi) q.set("khoi", "1"); if (F.online) q.set("on", "1");
    history.replaceState(null, "", `#/t/c/${id}/bd` + (q.toString() ? "?" + q : "")); ve(); };
  ACT["ch:bdTu"] = (el) => { F.tu = el.value; doiLoc(); };
  ACT["ch:bdDen"] = (el) => { F.den = el.value; doiLoc(); };
  ACT["ch:bdKhoi"] = (el) => { F.ca_khoi = el.checked; doiLoc(); };
  ACT["ch:bdOnline"] = (el) => { F.online = el.checked; doiLoc(); };
  ACT.bdExcel = async () => {
    if (!d || !d.rows.length) return toast("Chưa có dữ liệu.");
    try { await taiXlsxMini(); } catch (e) { return toast(e.message, 4000); }
    const rows = [["Mã học sinh", "Họ và tên", "Lớp", "Điểm TB", ...d.de.flatMap((x) => [`${x.ten} (${/^ON\d+$/.test(x.ma_de) ? "online" : x.ma_de}) ${ngayNgan(x.ngay)}`, "Đúng/tổng"])]];
    for (const r of d.rows) rows.push([r.ma_hs, r.ho_ten, r.lop || "", r.tb === null ? "" : Number(r.tb),
      ...d.de.flatMap((x) => { const v = r.d[x.ma_de]; return v ? [Number(v.d), v.tong ? `${v.dung}/${v.tong}` : ""] : ["", ""]; })]);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(xlsxMini.taoXlsx(rows, "Bảng điểm"));
    a.download = `bang_diem_${(F.ca_khoi ? "khoi_" : "lop_") + c.name.replace(/[^\p{L}\p{N}]+/gu, "_")}.xlsx`;
    a.click();
  };
  ve();
}

async function veKhoaMay() {
  const box = document.getElementById("khoamay");
  if (!box) return;
  let ds;
  try { ds = await api("t_ds_khoa_may"); } catch (e) { box.innerHTML = errBox(e); return; }
  box.innerHTML = ds.length ? ds.map((k) => `<div class="dd-row">
      <span><b>${esc(k.ten)}</b><br><span class="small muted"><span class="code">${esc(k.key_prefix)}…</span> · tạo ${ngayVN(k.created_at)}${k.last_used_at ? " · dùng lần cuối " + fmtDT(k.last_used_at) : " · chưa dùng"}</span></span>
      ${k.revoked_at ? "" : `<br><label class="check small" style="margin-top:4px"><input type="checkbox" data-ch="khoaSdt" data-id="${k.id}" data-t="${esc(k.ten)}" ${k.doc_sdt ? "checked" : ""}> 📞 Cho phép đọc SĐT phụ huynh</label>
        ${Number(k.doc_sdt_lan) ? `<span class="small muted"> · đã đọc ${k.doc_sdt_lan} lần, gần nhất ${fmtDT(k.doc_sdt_luc)}</span>` : ""}
        <br><label class="check small" style="margin-top:4px"><input type="checkbox" data-ch="khoaSaoLuu" data-id="${k.id}" data-t="${esc(k.ten)}" ${k.sao_luu ? "checked" : ""}> 💾 Cho phép sao lưu toàn bộ dữ liệu</label>
        ${Number(k.sao_luu_lan) ? `<span class="small muted"> · đã sao lưu ${k.sao_luu_lan} lần, gần nhất ${fmtDT(k.sao_luu_luc)}</span>` : ""}`}</span>
      ${k.revoked_at ? '<span class="badge">Đã thu hồi</span>' : `<button class="btn btn-sm btn-danger" data-act="thuhoi" data-id="${k.id}" data-t="${esc(k.ten)}">Thu hồi</button>`}</div>`).join("")
    : '<p class="muted small">Chưa có khoá nào.</p>';
}

/* ---------------- chuong thong bao (goc tren trang GV) ---------------- */
// Hien so phieu dang ky moi (chua xem, chua xu ly). Tu cap nhat moi 90 giay khi trang dang mo.
// Sau nay them loai thong bao khac: t_thong_bao tra them dong co 'loai' khac, them nhanh trong tbDong().
const ACT_CHUNG = {};
const TB = { so: 0, luc: 0, timer: null };
function tbChu(n) { return n > 99 ? "99+" : String(n); }
function chuongHtml() {
  return `<span class="tb-o"><button class="btn btn-sm tb-nut" id="tbNut" data-act="tbMo" aria-label="Thông báo" title="Thông báo">🔔<b class="tb-so" id="tbSo"${TB.so ? "" : " hidden"}>${tbChu(TB.so)}</b></button>
    <div class="tb-ds" id="tbDs" hidden></div></span>`;
}
function tbVeSo() {
  const b = document.getElementById("tbSo");
  if (b) { b.hidden = !TB.so; b.textContent = tbChu(TB.so); }
}
async function tbCapNhat() {
  if (!S.token || !S.user || S.user.role !== "teacher") return;
  TB.luc = Date.now();
  try { TB.so = (await api("t_thong_bao", { p_gon: true })).so_moi || 0; tbVeSo(); } catch (e) { TB.luc = 0; /* mang loi: lan sau thu lai */ }
}
function tbBatDau() {
  if (Date.now() - TB.luc > 60000) setTimeout(tbCapNhat, 0);
  if (TB.timer) return;
  const dangMo = () => document.visibilityState === "visible" && document.getElementById("tbNut");
  TB.timer = setInterval(() => { if (dangMo()) tbCapNhat(); }, 90000);
  document.addEventListener("visibilitychange", () => { if (dangMo() && Date.now() - TB.luc > 60000) tbCapNhat(); });
  document.addEventListener("click", (e) => {
    const ds = document.getElementById("tbDs");
    if (ds && !ds.hidden && !e.target.closest(".tb-o")) ds.hidden = true;
  });
}
function tbDong(x) {
  // Bam so dien thoai thi goi luon (data-act="noop": khong mo phieu, khong chan lien ket tel:)
  return `<div class="tb-dong${x.moi ? " moi" : ""}" data-act="tbMot" data-id="${x.id}">
    <div class="row between" style="flex-wrap:nowrap;gap:6px"><b>${esc(x.ten)}</b><span class="small muted" style="white-space:nowrap">${fmtDT(x.luc)}</span></div>
    <div class="small"><a href="tel:${esc(x.sdt)}" data-act="noop">📞 ${esc(x.sdt)}</a> · ${esc(x.khoi)}</div>
    ${x.loi_nhan ? `<div class="small muted tb-nhan">“${esc(x.loi_nhan)}”</div>` : ""}</div>`;
}
ACT_CHUNG.tbMo = async () => {
  const ds = document.getElementById("tbDs");
  if (!ds) return;
  if (!ds.hidden) { ds.hidden = true; return; }
  ds.hidden = false;
  ds.innerHTML = spinner();
  let r;
  try { r = await api("t_thong_bao", { p_gon: false }); } catch (e) { ds.innerHTML = `<p class="small" style="padding:12px">${esc(e.message)}</p>`; return; }
  TB.so = r.so_moi || 0; TB.luc = Date.now(); tbVeSo();
  const vang = r.vang || [];
  ds.innerHTML = `${vang.length ? `<div class="tb-dau"><b>🙋 Báo nghỉ học (${vang.length})</b></div>${vang.map((v) => `<div class="tb-dong${v.moi ? " moi" : ""}" data-act="noop"><div class="row between" style="flex-wrap:nowrap;gap:6px"><b>${esc(v.ho_ten)}</b><span class="small" style="white-space:nowrap">${ngayVN(v.ngay)}</span></div>
    <div class="small muted">${esc(v.lop || "")} · ${esc(v.ly_do)}</div></div>`).join("")}` : ""}<div class="tb-dau"><b>📩 Phiếu đăng ký</b>${r.so_dang_ky ? '<button class="btn btn-sm" data-act="tbHet">✓ Đã xem tất cả</button>' : ""}</div>
    ${r.ds.length ? r.ds.map(tbDong).join("") : '<p class="small muted" style="padding:12px">Chưa có phiếu nào.</p>'}
    <a class="tb-cuoi" href="#/t/dang-ky">Xem tất cả phiếu →</a>`;
  if (r.so_vang) api("t_da_xem_thong_bao", { p_loai: "bao_vang", p_id: null }).then(() => { TB.so = Math.max(0, TB.so - r.so_vang); tbVeSo(); }, () => {});   // mo chuong = da xem bao nghi
};
ACT_CHUNG.tbMot = async (el) => {
  const id = Number(el.dataset.id);
  document.getElementById("tbDs").hidden = true;
  if (el.classList.contains("moi")) {
    try { await api("t_da_xem_thong_bao", { p_loai: "dang_ky", p_id: id }); TB.so = Math.max(0, TB.so - 1); } catch (e) { /* van mo phieu */ }
  }
  go("#/t/dang-ky?id=" + id);
};
ACT_CHUNG.tbHet = async () => {
  try { await api("t_da_xem_thong_bao", { p_loai: "dang_ky", p_id: null }); } catch (e) { return toast(e.message, 4000); }
  TB.so = 0; tbVeSo(); tbCapNhat();
  document.querySelectorAll(".tb-dong.moi").forEach((d) => d.classList.remove("moi"));
  const b = document.querySelector('[data-act="tbHet"]'); if (b) b.remove();
  toast("Đã đánh dấu đã xem tất cả");
};

/* ---------------- 🤖 Tao de tu doan van bang AI (muc 25) ---------------- */
// Goi Edge Function «tao-de-ai» (khoa Claude nam o Supabase, khong o trinh duyet) -> mo trinh soan de moi da dien san
const AI_DANG = [["so-lieu", "Số liệu"], ["suy-luan", "Suy luận"], ["tu-vung", "Từ vựng"], ["cau-truc", "Cấu trúc"], ["y-chinh", "Ý chính"]];
function aiMoForm(khoi) {
  openSheet(`<h2 style="margin-top:0">🤖 Tạo đề từ đoạn văn (AI)</h2>
    <p class="small muted" style="margin-top:0">Cô dán bài đọc / hội thoại → Claude soạn câu hỏi ABCD, đáp án, giải thích tiếng Việt → cô xem lại, sửa rồi mới lưu. Câu hỏi chỉ hỏi trong đoạn văn.</p>
    <div class="field"><label class="f">Đoạn văn <span class="faint" id="aiDem">0 / 6000 ký tự</span></label>
      <textarea class="input" id="aiDoan" rows="9" maxlength="6000" data-in="aiDem" placeholder="Dán bài đọc hoặc đoạn hội thoại (tiếng Anh) vào đây…"></textarea></div>
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <label class="small">Khối <select class="input" id="aiKhoi" style="width:auto">${[2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<option ${String(k) === String(khoi) ? "selected" : ""}>${k}</option>`).join("")}</select></label>
      <label class="small">Số câu <input class="input" id="aiSo" type="number" min="5" max="40" value="20" style="width:80px"></label>
      <label class="small">Thời gian <input class="input" id="aiTg" type="number" min="0" max="180" value="20" style="width:80px"> phút</label>
      <label class="small grow">Chủ đề <input class="input" id="aiChuDe" maxlength="120" placeholder="vd: Unit 4 – My neighbourhood"></label></div>
    <div class="small" style="margin:8px 0">Dạng câu hỏi (chia đều): ${AI_DANG.map(([k, t]) => `<label class="check" style="display:inline-flex;margin-right:10px"><input type="checkbox" class="aiDang" value="${k}" checked> ${t}</label>`).join("")}</div>
    <div id="aiMsg"></div>
    <div class="row" style="flex-wrap:nowrap"><button type="button" class="btn grow" data-act="closeSheet">Huỷ</button>
      <button type="button" class="btn btn-gold grow" data-act="aiTao">🤖 Tạo câu hỏi</button></div>`);
  ACT["in:aiDem"] = (el) => { document.getElementById("aiDem").textContent = `${el.value.length} / 6000 ký tự`; };
  ACT.aiTao = (b) => busy(b, async () => {
    const msg = document.getElementById("aiMsg");
    const p = { p_token: S.token, doan_van: document.getElementById("aiDoan").value, khoi: document.getElementById("aiKhoi").value,
      so_cau: Number(document.getElementById("aiSo").value) || 20, chu_de: document.getElementById("aiChuDe").value,
      dang: [...document.querySelectorAll(".aiDang:checked")].map((x) => x.value) };
    msg.innerHTML = `<p class="small muted">⏳ Claude đang soạn ${p.so_cau} câu… thường mất 30 giây – 2 phút, cô đợi chút nhé.</p>`;
    let r;
    try {
      const res = await fetch(String(CFG.SUPABASE_URL).replace(/\/$/, "") + "/functions/v1/tao-de-ai", {
        method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.SUPABASE_KEY, Authorization: "Bearer " + CFG.SUPABASE_KEY }, body: JSON.stringify(p) });
      r = await res.json().catch(() => ({ error: "Máy chủ trả kết quả lạ (" + res.status + ")." }));
    } catch (e) { r = { error: NET_ERR }; }
    if (!r || r.error || !r.ok) { msg.innerHTML = errBox(r && r.error ? r.error : "Không tạo được đề."); return; }
    S.deMoi = { title: r.tieu_de || (p.chu_de ? p.chu_de + " – Grade " + p.khoi : "Reading – Grade " + p.khoi), khoi: Number(p.khoi), qs: r.cau_hoi,
      thoi_gian: Number(document.getElementById("aiTg").value) || 0, ai: { bo: r.bo, con_lai: r.con_lai } };
    closeSheet(); go("#/t/q/new");
  });
}

/* ---------------- phieu dang ky tu van (tu website) ---------------- */
async function tDangKy(query) {
  app.innerHTML = tShell("dangky", spinner());
  ACT.retry = () => route();
  const moId = Number(query && query.get("id")) || 0; // mo tu chuong thong bao: hien ca phieu da xu ly
  let chua = !moId;
  const main = app.querySelector("main");
  const ve = async () => {
    main.innerHTML = `<div class="row between" style="margin-bottom:10px"><h1 style="margin:0">📩 Phiếu đăng ký tư vấn</h1>
      <label class="check"><input type="checkbox" data-ch="chua" ${chua ? "checked" : ""}> Chỉ phiếu chưa xử lý</label></div>
      <p class="small muted">Phụ huynh gửi từ website msninh.vn. Phiếu tự xoá sau 12 tháng. Số điện thoại chỉ dùng để tư vấn.</p><div id="ds">${spinner()}</div>`;
    let ds;
    try { ds = await api("t_ds_dang_ky", { p: { chua_xu_ly: chua } }); } catch (e) { document.getElementById("ds").innerHTML = pageError(e); return; }
    document.getElementById("ds").innerHTML = ds.length ? ds.map((r) => `<div class="card dk-card ${r.da_xu_ly ? "dk-xong" : ""} ${r.id === moId ? "dk-mo" : ""}" id="dk${r.id}">
        <div class="row between"><div><b style="font-size:17px">${esc(r.ten_phu_huynh)}</b> <span class="badge">${esc(r.khoi)}</span></div>
          <span class="small muted">${fmtDT(r.created_at)}</span></div>
        <div style="margin:6px 0"><a class="btn btn-sm btn-gold" href="tel:${esc(r.sdt)}">📞 ${esc(r.sdt)}</a>
          <a class="btn btn-sm" href="https://zalo.me/${esc(r.sdt)}" target="_blank" rel="noopener">Zalo</a></div>
        ${r.loi_nhan ? `<p class="quote" style="color:var(--ink);background:#f5f7ff">“${esc(r.loi_nhan)}”</p>` : ""}
        <div class="row" style="flex-wrap:nowrap"><label class="tick"><input type="checkbox" data-ch="xl" data-id="${r.id}" ${r.da_xu_ly ? "checked" : ""}><span></span></label>
          <span class="small">Đã gọi / đã xử lý</span>
          <input class="input grow" data-ch="gc" data-id="${r.id}" value="${esc(r.ghi_chu_gv || "")}" placeholder="Ghi chú (vd: hẹn học thử thứ 7)" maxlength="300" style="min-height:38px;padding:6px 10px"></div>
      </div>`).join("") : `<div class="empty">${chua ? "🎉 Không còn phiếu nào chưa xử lý." : "Chưa có phiếu đăng ký nào."}</div>`;
    const the = moId && document.getElementById("dk" + moId);
    if (the) the.scrollIntoView({ block: "center" });
  };
  const luu = async (id, p) => {
    try { await api("t_xu_ly_dang_ky", { p_id: id, p_da_xu_ly: p.xl, p_ghi_chu: p.gc }); toast("Đã lưu"); }
    catch (e) { toast(e.message, 4000); }
  };
  ACT["ch:chua"] = (el) => { chua = el.checked; ve(); };
  ACT["ch:xl"] = (el) => { el.closest(".dk-card").classList.toggle("dk-xong", el.checked); luu(Number(el.dataset.id), { xl: el.checked, gc: null }); };
  ACT["ch:gc"] = (el) => luu(Number(el.dataset.id), { xl: null, gc: el.value });
  ve();
}

/* ================= khoi dong ================= */
// Link «Mở bằng Chrome» tu Zalo: /?mo_bai=#/start/12 -> ve dung trang
{ const mo = new URLSearchParams(location.search).get("mo_bai"); if (mo && /^#\/[\w/.-]*$/.test(mo)) history.replaceState(null, "", "/" + mo); }
route();
demBatDau();
