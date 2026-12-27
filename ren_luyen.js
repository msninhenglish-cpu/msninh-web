/* «Luyen tap» cua HS (#/luyen): on cau sai, tu vung ngat quang, sao + huy hieu + bang vang; phu huynh bao vang (trong tab Diem danh);
 * trang GV «Sao & qua» (#/t/sao). Muc 35, 23/12/2026. Chi tai khi mo. */
(function () {
  const css = `
  .rl-sao { background: linear-gradient(135deg, #fff3c4, #ffe08a); border-radius: 20px; padding: 18px; margin-bottom: 14px; box-shadow: var(--shadow); color: #6b4700; }
  .rl-sao .so { font-size: 40px; font-weight: 700; line-height: 1.1; } .rl-sao .hang { display: flex; justify-content: space-between; gap: 12px; align-items: center; }
  .rl-tuan { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-top: 14px; }
  .rl-tuan div { text-align: center; font-size: 12px; background: rgba(255,255,255,.55); border-radius: 10px; padding: 6px 0; } .rl-tuan b { display: block; font-size: 19px; line-height: 1.3; }
  .rl-tuan .co { background: #fff; font-weight: 700; } .rl-tuan .nay { outline: 2px solid #f59e0b; }
  .rl-viec { display: flex; align-items: center; gap: 14px; text-decoration: none; color: inherit; } .rl-viec .ic { font-size: 34px; flex: none; } .rl-viec .mui { color: var(--pri); font-weight: 700; font-size: 20px; }
  .rl-hh { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; }
  .rl-hh div { text-align: center; font-size: 13px; padding: 10px 4px; border-radius: 14px; background: var(--warnbg); } .rl-hh b { display: block; font-size: 30px; line-height: 1.25; }
  .rl-hh .chua { background: #f1f3f9; color: var(--muted); } .rl-hh .chua b { filter: grayscale(1); opacity: .45; }
  .rl-bang { display: flex; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 10px; } .rl-bang.toi { background: var(--pri-t); font-weight: 700; }
  .rl-the { text-align: center; padding: 26px 16px; } .rl-the .tu { font-size: 36px; font-weight: 700; color: var(--pri-d); overflow-wrap: anywhere; } .rl-the .nghia { font-size: 21px; margin-top: 8px; }
  .rl-loa { font-size: 28px; border: 0; background: var(--pri-t); border-radius: 50%; width: 62px; height: 62px; cursor: pointer; margin: 12px 0; }
  .rl-cham { display: inline-flex; gap: 4px; vertical-align: middle; } .rl-cham i { width: 10px; height: 10px; border-radius: 50%; background: #dfe5f5; } .rl-cham i.co { background: var(--ok); }
  .rl-gv td, .rl-gv th { padding: 8px 6px; border-bottom: 1px solid var(--line); text-align: left; } .rl-gv table { width: 100%; border-collapse: collapse; } .rl-gv .so { text-align: right; white-space: nowrap; } .rl-gv { overflow-x: auto; }
  .bv-dong { display: flex; justify-content: space-between; gap: 8px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); }`;
  if (!document.getElementById("rlCss")) { const s = document.createElement("style"); s.id = "rlCss"; s.textContent = css; document.head.appendChild(s); }

  const main = () => app.querySelector("main");
  const ngayIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const congNgay = (iso, n) => { const d = ngayDate(iso); d.setDate(d.getDate() + n); return ngayIso(d); };
  const tron = (ds) => { const a = ds.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cham = (n, tong) => `<span class="rl-cham">${Array.from({ length: tong }, (_, i) => `<i class="${i < n ? "co" : ""}"></i>`).join("")}</span>`;

  /* ---------------- trang chinh ---------------- */
  const HUY_HIEU = [
    ["🌱", "Khởi động", "nộp 1 bài", (d) => d.dem.bai >= 1], ["📚", "Chăm chỉ", "nộp 10 bài", (d) => d.dem.bai >= 10], ["🏅", "Siêu chăm", "nộp 30 bài", (d) => d.dem.bai >= 30],
    ["💯", "Điểm 10", "được 1 điểm 10", (d) => d.dem.diem10 >= 1], ["👑", "Vua điểm 10", "được 5 điểm 10", (d) => d.dem.diem10 >= 5],
    ["🔥", "Chuỗi 3 ngày", "học 3 ngày liền", (d) => d.chuoi_max >= 3], ["⚡", "Chuỗi 7 ngày", "học 7 ngày liền", (d) => d.chuoi_max >= 7], ["🚀", "Chuỗi 30 ngày", "học 30 ngày liền", (d) => d.chuoi_max >= 30],
    ["🩹", "Sửa sai", "ôn xong 10 câu sai", (d) => d.dem.on >= 10], ["🛡️", "Hết sợ sai", "ôn xong 50 câu sai", (d) => d.dem.on >= 50],
    ["🗝️", "Kho từ", "nhớ lâu 20 từ", (d) => d.dem.tu >= 20], ["💎", "Vua từ vựng", "nhớ lâu 100 từ", (d) => d.dem.tu >= 100]];
  const LOAI = { bai: "Nộp bài", tot: "Đạt từ 8 điểm", lop_tu: "Từ vựng tại lớp", on: "Ôn câu sai", tu: "Ôn từ vựng", chuoi: "Thưởng chuỗi", tang: "Cô tặng", doi: "Đổi quà" };

  window.sLuyen = async function () {
    app.innerHTML = sShell("luyen", spinner());
    ACT.retry = () => route();
    let d, s;
    try { [d, s] = await Promise.all([api("student_sao"), api("student_on_sai")]); } catch (e) { if (main()) main().innerHTML = pageError(e); return; }
    if (!location.hash.startsWith("#/luyen")) return;
    const hoc = new Set(d.ngay_hoc), tuan = Array.from({ length: 7 }, (_, i) => congNgay(d.hom_nay, i - 6)), coNay = hoc.has(d.hom_nay);
    main().innerHTML = `<h1>🎯 Luyện tập</h1>
      <div class="rl-sao"><div class="hang"><div><div class="so">⭐ ${d.tong}</div><div class="small">sao em đang có · tháng này +${d.thang}</div></div>
          <div class="center"><div class="so">🔥 ${d.chuoi}</div><div class="small">ngày học liền</div></div></div>
        <div class="rl-tuan">${tuan.map((n) => `<div class="${hoc.has(n) ? "co" : ""} ${n === d.hom_nay ? "nay" : ""}">${["CN", "T2", "T3", "T4", "T5", "T6", "T7"][ngayDate(n).getDay()]}<b>${hoc.has(n) ? "⭐" : "·"}</b></div>`).join("")}</div>
        <p class="small" style="margin:12px 0 0">${coNay ? "Hôm nay em đã học rồi. Giỏi lắm! 🎉" : d.chuoi ? "Hôm nay em học một chút để giữ chuỗi nhé!" : "Học một chút mỗi ngày để bắt đầu chuỗi 🔥 nhé!"}</p></div>
      <a class="card tap rl-viec" href="#/luyen/cau-sai"><span class="ic">🩹</span><span class="grow"><b>Ôn lại câu sai</b><br><span class="small muted">${s.hom_nay ? `Hôm nay có <b>${s.hom_nay}</b> câu chờ em` : s.con ? `Xong phần hôm nay rồi · còn ${s.con} câu, mai ôn tiếp` : "Chưa có câu sai nào cần ôn"}${s.xong ? ` · đã sửa được ${s.xong} câu` : ""}</span></span><span class="mui">➜</span></a>
      <a class="card tap rl-viec" href="#/luyen/tu-vung"><span class="ic">🗝️</span><span class="grow"><b>Từ vựng mỗi ngày</b><br><span class="small muted">Khoảng 5 phút, có đọc mẫu. Từ nào quên sẽ gặp lại sớm hơn.</span></span><span class="mui">➜</span></a>
      <div id="gcVao"></div>
      <div class="section-title">🏆 Bảng vàng của lớp tháng này</div>
      <div class="card">${d.bang.length ? d.bang.map((b) => `<div class="rl-bang ${b.toi ? "toi" : ""}"><span>${["🥇", "🥈", "🥉"][b.hang - 1] || b.hang + "."} ${esc(b.ten)}${b.toi ? " (em)" : ""}</span><b>${b.sao} ⭐</b></div>`).join("") : '<p class="muted small" style="margin:0">Tháng này chưa bạn nào có sao. Em mở hàng nhé!</p>'}
        <p class="small muted" style="margin:10px 0 0">Bảng tính theo sao chăm học, không tính theo điểm số.</p></div>
      <div class="section-title">🎁 Đổi quà</div>
      <div class="card">${d.qua.length ? d.qua.map((q) => `<div class="rl-bang"><span>${esc(q.ten)}</span><b style="color:${d.tong >= q.sao ? "var(--ok)" : "var(--muted)"}">${q.sao} ⭐ ${d.tong >= q.sao ? "· đủ rồi!" : ""}</b></div>`).join("") + '<p class="small muted" style="margin:10px 0 0">Đủ sao, em nói với cô ở lớp để đổi quà nhé.</p>' : '<p class="muted small" style="margin:0">Cô chưa mở quà. Em cứ gom sao trước nhé!</p>'}</div>
      <div class="section-title">🏅 Huy hiệu</div>
      <div class="card rl-hh">${HUY_HIEU.map(([i, t, dk, f]) => `<div class="${f(d) ? "" : "chua"}"><b>${i}</b>${t}<br><span class="small">${f(d) ? "Đã đạt ✓" : dk}</span></div>`).join("")}</div>
      <details class="card"><summary><b>Cách được sao</b></summary><ul class="small" style="padding-left:20px"><li>Nộp 1 bài online (làm ít nhất nửa số câu): +5</li><li>Bài đạt từ 8 điểm: +3</li><li>Làm từ vựng tại lớp: +3</li><li>Mỗi câu sai ôn đúng: +1 (tối đa 10 mỗi ngày)</li><li>Ôn từ vựng trong ngày: +3</li><li>Học liền 7 ngày: thưởng +10</li></ul>
        ${d.lich_su.length ? `<b class="small">Sao gần đây</b>${d.lich_su.map((l) => `<div class="rl-bang small"><span>${ngayVN(l.ngay)} · ${LOAI[l.loai] || ""}${l.ly_do && !["on", "tu", "chuoi"].includes(l.loai) ? `: ${esc(l.ly_do)}` : ""}</span><b>${l.so > 0 ? "+" : ""}${l.so}</b></div>`).join("")}` : ""}</details>`;
    // Goc tro choi (muc 36): chi hien khi co mo
    api("student_tro_choi").then((g) => { const el = document.getElementById("gcVao"); if (el && g.bat) el.innerHTML = '<a class="card tap rl-viec" href="#/tro-choi"><span class="ic">🎮</span><span class="grow"><b>Góc trò chơi</b><br><span class="small muted">Lật thẻ, 60 giây thần tốc, xếp chữ</span></span><span class="mui">➜</span></a>'; }).catch(() => {});
  };

  /* ---------------- on cau sai ---------------- */
  window.sOnSai = async function () {
    app.innerHTML = sShell("luyen", spinner(), { left: backBtn("#/luyen") });
    ACT.retry = () => route();
    let d;
    try { d = await api("student_on_sai"); } catch (e) { main().innerHTML = pageError(e, "#/luyen"); return; }
    if (!d.ds.length) {
      main().innerHTML = `<div class="card center"><div class="logo-emoji">${d.con ? "🌙" : "🎉"}</div><h2>${d.con ? "Hôm nay em ôn xong rồi!" : "Không có câu sai nào cần ôn!"}</h2>
        <p class="muted">${d.con ? `Còn ${d.con} câu, mai em quay lại ôn lần 2 để nhớ thật lâu nhé.` : "Câu nào em làm sai trong bài online hoặc phiếu giấy sẽ tự vào đây để em ôn lại."}</p><a class="btn btn-primary" href="#/luyen/tu-vung">🗝️ Sang ôn từ vựng</a></div>`;
      return;
    }
    // «on» de thThan ve tung cau rieng (ke ca cau ghep); th / c2 nhu man lam bai
    const qz = { id: "on", qs: d.ds, answers: {}, chu: {}, on: true, idx: 0, am_thanh: [], doanTep: new Set() };
    let kq = null, dang = false, dungSo = 0, xongSo = 0;
    const ve = () => {
      const q = qz.qs[qz.idx], xong = !!kq, coDang = !!q.loai, cls = (o) => (xong ? (o.k === kq.dap_an ? "right" : o.k === kq.k ? "wrong" : "") : "");
      const L = xong ? q.options.findIndex((o) => o.k === kq.dap_an) : -1;
      main().innerHTML = `<div class="${laTH([q]) ? "th" : ""}"><div class="bar" style="margin-bottom:12px"><i style="width:${Math.round((qz.idx + (xong ? 1 : 0)) * 100 / qz.qs.length)}%"></i></div>
        <div class="card"><div class="row between small muted"><span>Câu ${qz.idx + 1} / ${qz.qs.length} · ${esc(q.ten)}</span><span>Đã đúng ${cham(xong ? kq.dung_lien : q.dung_lien, 2)}</span></div>
          ${coDang ? thLenh(q) : q.instruction ? `<div class="q-instr" style="margin-top:10px">${fmt(q.instruction)}</div>` : ""}${thNgheNut(qz, q)}${thTruoc(q)}
          ${(coDang && thThan(qz, q, cls, xong)) || `<div class="q-text">${fmtDe(q.question, q.stt)}</div><div class="${optsCls(q, "opts")}">${q.options.map((o, i) => `<button class="opt ${cls(o)}" data-act="pick" data-k="${o.k}" ${xong ? "disabled" : ""}><span class="L">${LETTERS[i]}</span><span>${optND(o)}</span></button>`).join("")}</div>`}
          ${xong ? `<div class="on-fb ${kq.dung ? "dung" : "sai"}"><b>${kq.dung ? (kq.xong ? "🎉 Tuyệt vời! Em đã sửa xong câu này." : "✅ Đúng rồi! Mai ôn thêm 1 lần nữa là xong.") : "❌ Chưa đúng. Em xem lại nhé."}</b>
              ${kq.dung || L < 0 ? "" : `<div style="margin-top:6px">Đáp án đúng: <b>${["dien_chu", "go_tu", "sap_xep"].includes(q.loai) ? "" : LETTERS[L] + ". "}${optNgan(q.options[L])}</b></div>`}
              ${kq.giai_thich ? `<div style="margin-top:6px">💡 ${fmt(kq.giai_thich)}</div>` : ""}</div>
            <button class="btn btn-primary btn-block btn-lg" data-act="rlTiep">${qz.idx < qz.qs.length - 1 ? "Câu tiếp →" : "Xem kết quả"}</button>` : ""}</div></div>`;
    };
    const tra = async (k) => {
      if (kq || dang) return; dang = true;
      try { kq = Object.assign(await api("student_tra_loi_on", { p_khoa: qz.qs[qz.idx].khoa, p_k: k }), { k }); if (kq.dung) dungSo++; if (kq.xong) xongSo++; } catch (e) { toast(e.message, 4000); } finally { dang = false; }
      if (location.hash.startsWith("#/luyen/cau-sai")) ve();
    };
    const q = () => qz.qs[qz.idx];
    thGanNut(qz); cleanup = () => { thDungDoc(); };
    ACT.pick = (b) => tra(Number(b.dataset.k));
    const chuDoi = () => { const c = q(), o = thOChu(qz, c), da = qz.chu[c.qi] || [], tu = thTu(c); if (da.length < tu.length) return ve(); tra(da.map((i) => o.find((t) => t.i === i).c).join("").toLowerCase() === tu.toLowerCase() ? 0 : 1); };
    ACT.chuCai = (b) => { const c = q(), da = thChuDa(qz, c); if (kq || da.length >= thTu(c).length) return; qz.chu[c.qi] = da.concat(Number(b.dataset.i)); chuDoi(); };
    ACT.chuXoa = () => { if (kq) return; const c = q(); qz.chu[c.qi] = thChuDa(qz, c).slice(0, -1); ve(); };
    ACT["in:goTu"] = (el) => { qz.chu["g" + el.dataset.qi] = el.value; };
    ACT.goKiem = () => { const s = thGoDa(qz, q()); if (!s.trim()) { toast("Em gõ từ vào ô trước nhé!", 2500); return; } tra(thGoKhop(q(), s) ? 0 : 1); };
    const xepDoi = () => { const c = q(), da = qz.chu["x" + c.qi] || []; if (da.length === (c.manh || []).length) tra(thXepKhop(c, da.map((i) => c.manh[i])) ? 0 : 1); else ve(); };
    ACT.xepChon = (b) => { const c = q(), da = thXepDa(qz, c), i = Number(b.dataset.i); if (kq || da.includes(i)) return; qz.chu["x" + c.qi] = da.concat(i); xepDoi(); };
    ACT.xepBo = (b) => { if (kq) return; const c = q(), da = thXepDa(qz, c).slice(); da.splice(Number(b.dataset.j), 1); qz.chu["x" + c.qi] = da; ve(); };
    ACT.xepLai = () => { if (kq) return; qz.chu["x" + q().qi] = []; ve(); };
    ACT.rlTiep = () => {
      kq = null; thDungDoc();
      if (qz.idx < qz.qs.length - 1) { qz.idx++; ve(); window.scrollTo(0, 0); return; }
      main().innerHTML = `<div class="card center"><div class="logo-emoji">${dungSo * 2 >= qz.qs.length ? "🎉" : "🌱"}</div><h2>Em đúng ${dungSo}/${qz.qs.length} câu</h2>
        <p class="muted">${xongSo ? `Đã sửa xong hẳn ${xongSo} câu. ` : ""}${dungSo ? `Em được thêm sao ⭐. ` : ""}Câu nào chưa đúng vẫn ở đây để em thử lại.</p>
        <button class="btn btn-gold btn-block btn-lg" data-act="rlNua">Ôn tiếp</button><a class="btn btn-ghost btn-block" href="#/luyen" style="margin-top:8px">Về Luyện tập</a></div>`;
      ACT.rlNua = () => route();
    };
    ve();
  };

  /* ---------------- tu vung ngat quang ---------------- */
  const taiTu = () => (window.TU_VUNG ? Promise.resolve() : taiTep("tu_vung.js?v=1"));
  window.sTuVung = async function () {
    app.innerHTML = sShell("luyen", spinner(), { left: backBtn("#/luyen") });
    ACT.retry = () => route();
    let d;
    try { [d] = await Promise.all([api("my_tu_vung"), taiTu()]); } catch (e) { main().innerHTML = pageError(e, "#/luyen"); return; }
    if (!location.hash.startsWith("#/luyen/tu-vung")) return;
    const khoiHs = TU_VUNG[d.khoi] ? d.khoi : 2;
    const LK = "kt_tv_" + ((S.user && S.user.code) || "");
    const luu = LS.get(LK) || {}; let khoi = TU_VUNG[luu.khoi] ? luu.khoi : khoiHs, unit = luu.unit;
    const tra = {}; Object.values(TU_VUNG).forEach((us) => us.forEach((u) => u.w.forEach(([t, n]) => { const k = t.toLowerCase(); if (!tra[k]) tra[k] = [t, n]; })));
    TU_VUNG[khoiHs].forEach((u) => u.w.forEach(([t, n]) => { tra[t.toLowerCase()] = [t, n]; }));   // nghia theo sach khoi cua em uu tien
    const sai = new Set(d.sai_lop);
    const den = Object.keys(d.tu).filter((k) => tra[k] && d.tu[k][1] <= d.hom_nay).sort((a, b) => (d.tu[a][1] < d.tu[b][1] ? -1 : 1));
    const nho = Object.values(d.tu).filter((x) => x[0] >= 4).length;
    const chon = () => {
      const us = TU_VUNG[khoi]; if (!us.some((u) => u.u === unit)) unit = (us.find((u) => u.w.some(([t]) => !d.tu[t.toLowerCase()])) || us[0]).u;
      const u = us.find((x) => x.u === unit), moi = u.w.filter(([t]) => !d.tu[t.toLowerCase()]);
      main().innerHTML = `<h1>🗝️ Từ vựng mỗi ngày</h1>
        <div class="tiles"><div class="tile"><b>${den.length}</b><span>từ cần ôn hôm nay</span></div><div class="tile"><b>${Object.keys(d.tu).length}</b><span>từ đã học</span></div><div class="tile"><b>${nho}</b><span>từ đã nhớ lâu</span></div></div>
        <div class="card"><b>Học từ mới ở</b><div class="grid2" style="margin:10px 0">
          <select class="input" data-ch="tvKhoi" aria-label="Lớp">${Object.keys(TU_VUNG).map((k) => `<option value="${k}" ${String(k) === String(khoi) ? "selected" : ""}>Lớp ${k}</option>`).join("")}</select>
          <select class="input" data-ch="tvUnit" aria-label="Unit">${us.map((x) => { const da = x.w.filter(([t]) => d.tu[t.toLowerCase()]).length; return `<option value="${esc(x.u)}" ${x.u === unit ? "selected" : ""}>${/^\d+$/.test(x.u) ? "Unit " + x.u + ": " : ""}${esc(x.t)} (${da}/${x.w.length})</option>`; }).join("")}</select></div>
          <p class="small muted">${moi.length ? `Unit này còn ${moi.length} từ mới. Mỗi lượt học tối đa 6 từ mới${den.length ? ` và ôn ${Math.min(den.length, 12)} từ cũ` : ""}.` : den.length ? "Em đã học hết từ mới Unit này. Lượt này ôn từ cũ." : "Em đã học hết từ Unit này. Chọn Unit khác nhé!"}</p>
          <button class="btn btn-gold btn-block btn-lg" data-act="tvHoc" ${moi.length || den.length ? "" : "disabled"}>Bắt đầu ➜</button></div>`;
      ACT["ch:tvKhoi"] = (el) => { khoi = el.value; unit = null; chon(); };
      ACT["ch:tvUnit"] = (el) => { unit = el.value; chon(); };
      ACT.tvHoc = () => { LS.set(LK, { khoi, unit }); hoc(moi); };
    };
    const hoc = (moi) => {
      const uuTien = moi.slice().sort((a, b) => sai.has(b[0].toLowerCase()) - sai.has(a[0].toLowerCase())).slice(0, 6);
      const kho = [...new Map(TU_VUNG[khoi].flatMap((u) => u.w).map((w) => [w[1].toLowerCase(), w])).values()];
      const cu = den.slice(0, 12).map((k) => ({ t: tra[k][0], n: tra[k][1], hop: d.tu[k][0] })), mo = uuTien.map(([t, n]) => ({ t, n, hop: 0 }));
      const hang = mo.map((w) => ({ w, kieu: "the" })).concat(tron(cu.concat(mo)).map((w) => ({ w, kieu: w.hop >= 4 ? "go" : w.hop >= 2 ? "anh" : "viet" })));
      const lanDau = {}; let i = 0, da = null, dangLuu = false, saiLai = {};
      const doc = (t) => { if (window.speechSynthesis) docTo([t]); };
      const luaChon = (b) => {   // 3 nghia / tu nhieu khac han
        const { w, kieu } = b; if (b.lc) return b.lc;
        const khac = tron(kho.filter(([t, n]) => t.toLowerCase() !== w.t.toLowerCase() && n.toLowerCase() !== w.n.toLowerCase())).slice(0, 3);
        return (b.lc = tron([[w.t, w.n]].concat(khac)).map(([t, n]) => ({ t: kieu === "viet" ? n : t, ok: t === w.t && n === w.n })));
      };
      const khopTu = (a, b) => chuanGo(a).replace(/[-\s]+/g, " ") === chuanGo(b).replace(/[-\s]+/g, " ");
      const ve = () => {
        const b = hang[i], w = b.w, xong = da !== null;
        const loa = `<button type="button" class="rl-loa" data-act="tvDoc" aria-label="Nghe đọc">🔊</button>`;
        let than;
        if (b.kieu === "the") than = `<div class="card rl-the"><span class="badge gold">Từ mới</span><div class="tu" style="margin-top:12px">${esc(w.t)}</div>${loa}<div class="nghia">${esc(w.n)}</div>
          <p class="small muted">Em nghe, đọc to theo 2 lần rồi bấm tiếp.</p><button class="btn btn-primary btn-block btn-lg" data-act="tvTiep">Em nhớ rồi →</button></div>`;
        else {
          const de = b.kieu === "viet" ? `<div class="tu">${esc(w.t)}</div>${loa}<p class="muted" style="margin:0">Từ này nghĩa là gì?</p>` : `<div class="tu">${esc(w.n)}</div><p class="muted">${b.kieu === "go" ? "Em gõ từ tiếng Anh" : "Từ tiếng Anh nào đúng?"}</p>${xong ? loa : ""}`;
          than = `<div class="card rl-the">${de}
            ${b.kieu === "go" ? `<form data-submit="tvGo" class="go-o"><input class="input go-nhap" name="go" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" ${xong ? `disabled value="${esc(b.go || "")}"` : ""} aria-label="Gõ từ tiếng Anh" placeholder="Bắt đầu bằng «${esc(w.t[0])}»">${xong ? "" : '<button class="btn btn-primary">Kiểm tra</button>'}</form>`
              : `<div class="opts" style="margin-top:14px;text-align:left">${luaChon(b).map((o, j) => `<button class="opt ${xong ? (o.ok ? "right" : da.j === j ? "wrong" : "") : ""}" data-act="tvChon" data-j="${j}" ${xong ? "disabled" : ""}><span class="L">${LETTERS[j]}</span><span>${esc(o.t)}</span></button>`).join("")}</div>`}
            ${xong ? `<div class="on-fb ${da.dung ? "dung" : "sai"}"><b>${da.dung ? "✅ Đúng rồi!" : "❌ Chưa đúng, lát nữa mình gặp lại nhé."}</b><div><b>${esc(w.t)}</b> = ${esc(w.n)}</div></div><button class="btn btn-primary btn-block btn-lg" data-act="tvTiep">Tiếp →</button>` : ""}</div>`;
        }
        main().innerHTML = `<div class="bar" style="margin-bottom:12px"><i style="width:${Math.round(i * 100 / hang.length)}%"></i></div>${than}`;
        const o = main().querySelector(".go-nhap:not([disabled])"); if (o) o.focus();
      };
      const cham1 = (dung, them) => {
        const b = hang[i], k = b.w.t.toLowerCase();
        if (lanDau[k] === undefined) lanDau[k] = dung;
        if (!dung && (saiLai[k] = (saiLai[k] || 0) + 1) <= 3) hang.push({ w: b.w, kieu: b.kieu === "go" ? "anh" : b.kieu });   // gap lai toi da 3 lan trong luot
        da = Object.assign({ dung }, them); doc(b.w.t); ve();
      };
      ACT.tvDoc = () => { if (window.speechSynthesis) doc(hang[i].w.t); else khongDocDuoc(); };
      ACT.tvChon = (el) => { if (da) return; const j = Number(el.dataset.j); cham1(luaChon(hang[i])[j].ok, { j }); };
      ACT.tvGo = (f) => { if (da) return; const s = f.go.value; if (!s.trim()) return; hang[i].go = s; cham1(khopTu(s, hang[i].w.t)); };
      const ket = async () => {
        const ds = Object.entries(lanDau).map(([tu, dung]) => ({ tu, dung })), dung = ds.filter((x) => x.dung).length;
        if (dangLuu) return; dangLuu = true;
        main().innerHTML = spinner();
        try {
          const r = await api("student_luu_tu", { p_ds: ds });
          main().innerHTML = `<div class="card center"><div class="logo-emoji">🎉</div><h2>Xong lượt học!</h2><p>Em nhớ ngay lần đầu <b>${dung}/${ds.length}</b> từ.${r.sao ? ` Được cộng <b>${r.sao} ⭐</b>!` : ""}</p>
            <p class="small muted">Từ đúng sẽ gặp lại thưa dần (3, 7, 14, 30 ngày). Từ sai ngày mai gặp lại.</p><button class="btn btn-gold btn-block btn-lg" data-act="tvNua">Học tiếp</button><a class="btn btn-ghost btn-block" href="#/luyen" style="margin-top:8px">Về Luyện tập</a></div>`;
          ACT.tvNua = () => route();
        } catch (e) { dangLuu = false; main().innerHTML = `${errBox(e)}<button class="btn btn-gold btn-block" data-act="tvLuu">Lưu lại</button>`; ACT.tvLuu = ket; }
      };
      ACT.tvTiep = () => { da = null; thDungDoc(); i++; if (i >= hang.length) return ket(); ve(); if (hang[i].kieu !== "go" && hang[i].kieu !== "anh") doc(hang[i].w.t); window.scrollTo(0, 0); };
      cleanup = () => thDungDoc();
      ve(); if (hang[0].kieu !== "go" && hang[0].kieu !== "anh") doc(hang[0].w.t);
    };
    chon();
  };

  /* ---------------- phu huynh bao vang: khoi trong tab Diem danh. sau(ds): bao cho trang biet cac ngay co phep ---------------- */
  window.bvKhoi = async function (el, sau) {
    let d;
    try { d = await api("my_bao_vang"); } catch (e) { el.innerHTML = errBox(e); return; }
    const toi = d.ds.filter((x) => x.huy_duoc).reverse();
    el.innerHTML = `<div class="card"><div class="row between"><b>🙋 Báo nghỉ học</b><button class="btn btn-sm btn-primary" data-act="bvMo">＋ Báo nghỉ</button></div>
      ${toi.length ? toi.map((x) => `<div class="bv-dong"><span><b>${ngayVN(x.ngay)}</b> <span class="small muted">${esc(x.ly_do)}</span>${x.da_xem ? ' <span class="badge hw">Cô đã xem</span>' : ""}</span><button class="btn btn-sm" data-act="bvHuy" data-id="${x.id}" data-n="${esc(ngayVN(x.ngay))}">Huỷ</button></div>`).join("")
        : '<p class="small muted" style="margin:8px 0 0">Con bận hoặc ốm, ba mẹ báo ở đây để cô biết trước giờ học.</p>'}</div>`;
    ACT.bvMo = () => {
      openSheet(`<form data-submit="bvGui"><h2>🙋 Báo nghỉ học</h2><div id="bvLoi"></div>
        <div class="field"><label class="f" for="bvNgay">Ngày nghỉ</label><input class="input" id="bvNgay" type="date" name="ngay" min="${d.hom_nay}" max="${congNgay(d.hom_nay, 60)}" value="${d.hom_nay}" required></div>
        <div class="field"><span class="f">Lý do</span><div class="chips" style="flex-wrap:wrap">${["Con bị ốm", "Gia đình có việc", "Trùng lịch học ở trường", "Đi thi / hoạt động trường"].map((t) => `<button type="button" class="chip" data-act="bvLyDo" data-t="${t}">${t}</button>`).join("")}</div>
          <input class="input" name="ly_do" maxlength="200" placeholder="Ghi lý do" required aria-label="Lý do"></div>
        <button class="btn btn-gold btn-block btn-lg">Gửi cô</button></form>`);
      ACT.closeSheet = () => closeSheet(); ACT.noop = () => {};
      ACT.bvLyDo = (b) => { b.closest("form").ly_do.value = b.dataset.t; b.parentElement.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b)); };
      ACT.bvGui = (f) => busy(f.querySelector("button.btn-gold"), async () => {
        try { await api("student_bao_vang", { p: { ngay: f.ngay.value, ly_do: f.ly_do.value } }); closeSheet(); toast("Đã báo cô. Cảm ơn ba mẹ!"); bvKhoi(el, sau); }
        catch (e) { document.getElementById("bvLoi").innerHTML = errBox(e); }
      });
    };
    ACT.bvHuy = async (b) => { if (!confirm(`Huỷ báo nghỉ ${b.dataset.n}?`)) return; try { await api("student_huy_bao_vang", { p_id: Number(b.dataset.id) }); toast("Đã huỷ báo nghỉ"); bvKhoi(el, sau); } catch (e) { toast(e.message, 4000); } };
    if (sau) sau(Object.fromEntries(d.ds.map((x) => [x.ngay, x.ly_do])));
  };

  /* ---------------- GV: Sao & qua ---------------- */
  let gvLop = "";
  window.tSao = async function (query) {
    app.innerHTML = tShell("sao", spinner());
    ACT.retry = () => route();
    let ov;
    try { ov = await api("t_overview"); } catch (e) { main().innerHTML = pageError(e); return; }
    if (!ov.classes.length) { main().innerHTML = '<div class="empty">Chưa có lớp nào.</div>'; return; }
    gvLop = query.get("lop") || gvLop || String(ov.classes[0].id);
    main().innerHTML = `<h1>⭐ Sao & quà</h1><p class="small muted">Học sinh tự được sao khi nộp bài, ôn câu sai, ôn từ vựng. Cô tặng thêm và đổi quà ở đây.</p>
      <div class="filters"><select class="input" data-ch="gsLop" aria-label="Lớp">${ov.classes.map((c) => `<option value="${c.id}" ${String(c.id) === gvLop ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
        <button class="btn btn-gold" data-act="gsTang">⭐ Tặng sao</button><button class="btn" data-act="gsQua">🎁 Danh sách quà</button></div><div id="gsKhung">${spinner()}</div>`;
    let d;
    const tai = async () => {
      const k = document.getElementById("gsKhung"); if (!k) return;
      try { d = await api("t_sao", { p: { class_id: Number(gvLop) } }); } catch (e) { k.innerHTML = errBox(e); return; }
      const xep = d.rows.slice().sort((a, b) => b.thang - a.thang);
      k.innerHTML = d.rows.length ? `<div class="card rl-gv"><table><thead><tr><th><input type="checkbox" data-ch="gsHet" aria-label="Chọn cả lớp"></th><th>Học sinh</th><th class="so">Tháng này</th><th class="so">Đang có</th><th class="so">Chuỗi</th><th></th></tr></thead><tbody>
        ${xep.map((r) => `<tr><td><input type="checkbox" class="gs-o" value="${r.user_id}" aria-label="Chọn ${esc(r.ho_ten)}"></td><td><b>${esc(r.ma_hs)}</b> ${esc(r.ho_ten)}</td><td class="so">+${r.thang}</td><td class="so"><b>${r.tong} ⭐</b></td><td class="so">${r.chuoi ? "🔥 " + r.chuoi : "–"}</td><td class="so"><button class="btn btn-sm" data-act="gsDoi" data-u="${r.user_id}">🎁 Đổi quà</button></td></tr>`).join("")}</tbody></table></div>
        ${d.gan_day.length ? `<div class="section-title">Cô tặng / đổi quà gần đây</div><div class="card">${d.gan_day.slice(0, 20).map((x) => `<div class="bv-dong"><span>${esc(x.ho_ten)} · ${esc(x.ly_do)} <b>${x.so > 0 ? "+" : ""}${x.so}⭐</b> <span class="small muted">${fmtDT(x.luc)}</span></span><button class="btn btn-sm" data-act="gsHuy" data-id="${x.id}">Huỷ</button></div>`).join("")}</div>` : ""}` : '<div class="empty">Lớp chưa có học sinh.</div>';
    };
    ACT.closeSheet = () => closeSheet(); ACT.noop = () => {}; cleanup = closeSheet;
    ACT["ch:gsLop"] = (el) => { gvLop = el.value; tai(); };
    ACT["ch:gsHet"] = (el) => app.querySelectorAll(".gs-o").forEach((o) => { o.checked = el.checked; });
    ACT.gsTang = () => {
      const ids = [...app.querySelectorAll(".gs-o:checked")].map((o) => Number(o.value));
      if (!ids.length) return toast("Cô tích chọn học sinh trước nhé.", 3000);
      openSheet(`<form data-submit="gsTangLuu"><h2>⭐ Tặng sao cho ${ids.length} em</h2><div class="field"><label class="f">Số sao mỗi em</label><input class="input" name="so" type="number" min="1" max="100" value="5" required></div>
        <div class="field"><label class="f">Lý do</label><input class="input" name="ly_do" maxlength="100" value="Phát biểu tốt"></div><button class="btn btn-gold btn-block">Tặng</button></form>`);
      ACT.gsTangLuu = (f) => busy(f.querySelector("button.btn-gold"), async () => { try { const r = await api("t_tang_sao", { p: { user_ids: ids, so: f.so.value, ly_do: f.ly_do.value } }); closeSheet(); toast(`Đã tặng sao cho ${r.so} em`); tai(); } catch (e) { toast(e.message, 4000); } });
    };
    ACT.gsDoi = (b) => {
      const r = d.rows.find((x) => String(x.user_id) === b.dataset.u), qua = d.qua.filter((q) => !q.an);
      openSheet(`<h2>🎁 ${esc(r.ho_ten)} đang có ${r.tong} ⭐</h2>${qua.length ? qua.map((q) => `<button class="btn btn-block" style="margin-bottom:8px" data-act="gsDoiLuu" data-q="${q.id}" ${r.tong >= q.sao ? "" : "disabled"}>${esc(q.ten)} · ${q.sao} ⭐</button>`).join("") : '<p class="muted">Chưa có quà. Cô bấm «🎁 Danh sách quà» để thêm.</p>'}`);
      ACT.gsDoiLuu = (n) => busy(n, async () => { try { const k = await api("t_doi_qua", { p: { user_id: r.user_id, qua_id: Number(n.dataset.q) } }); closeSheet(); toast(`Đã đổi quà, còn ${k.con} sao`); tai(); } catch (e) { toast(e.message, 4000); } });
    };
    ACT.gsHuy = async (b) => { if (!confirm("Huỷ lần tặng / đổi này?")) return; try { await api("t_huy_sao", { p_id: Number(b.dataset.id) }); tai(); } catch (e) { toast(e.message, 4000); } };
    const veQua = () => {
      openSheet(`<h2>🎁 Danh sách quà</h2><p class="small muted">Học sinh thấy danh sách này ở mục Luyện tập.</p>
        ${d.qua.map((q) => `<div class="bv-dong" ${q.an ? 'style="opacity:.55"' : ""}><span>${esc(q.ten)} · <b>${q.sao} ⭐</b>${q.an ? " (đang ẩn)" : ""}</span><span class="row"><button class="btn btn-sm" data-act="gsQuaSua" data-id="${q.id}">Sửa</button><button class="btn btn-sm" data-act="gsQuaAn" data-id="${q.id}">${q.an ? "Hiện" : "Ẩn"}</button></span></div>`).join("")}
        <form data-submit="gsQuaLuu" style="margin-top:14px"><input type="hidden" name="id"><div class="grid2"><input class="input" name="ten" maxlength="80" placeholder="Tên quà, vd: Bút chì" required aria-label="Tên quà"><input class="input" name="sao" type="number" min="1" max="5000" placeholder="Số sao" required aria-label="Số sao"></div><button class="btn btn-primary btn-block" style="margin-top:10px">Lưu quà</button></form>`);
      const luuQua = async (p) => { try { await api("t_luu_qua", { p }); await tai(); veQua(); } catch (e) { toast(e.message, 4000); } };
      const tim = (b) => d.qua.find((q) => String(q.id) === b.dataset.id);
      ACT.gsQuaSua = (b) => { const q = tim(b), f = document.querySelector("#sheet form"); f.elements.id.value = q.id; f.ten.value = q.ten; f.sao.value = q.sao; f.ten.focus(); };
      ACT.gsQuaAn = (b) => { const q = tim(b); luuQua({ id: q.id, ten: q.ten, sao: q.sao, an: !q.an }); };
      ACT.gsQuaLuu = (f) => { const q = d.qua.find((x) => String(x.id) === f.elements.id.value); luuQua({ id: f.elements.id.value || null, ten: f.ten.value, sao: f.sao.value, an: q ? q.an : false }); };
    };
    ACT.gsQua = () => { if (d) veQua(); };
    await tai();
  };
})();
