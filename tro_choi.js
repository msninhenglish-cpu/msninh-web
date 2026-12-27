/* «Goc tro choi» (muc 36): 3 tro on tu vung tu tu_vung.js. Co bat / tat o trang GV; diem cao chi luu tren may em. */
(function () {
  if (!document.getElementById("gcCss")) { const s = document.createElement("style"); s.id = "gcCss"; s.textContent = `.gc-the { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; } .gc-o { min-height: 84px; border: 2px solid var(--line); border-radius: 14px; background: linear-gradient(135deg, #4f6df5, #7b93ff); color: transparent; font-weight: 700; font-size: 16px; padding: 6px; cursor: pointer; overflow-wrap: anywhere; } .gc-o.mo { background: #fff; color: var(--ink); border-color: var(--pri); } .gc-o.xong { background: var(--okbg); color: #0d6b47; border-color: var(--ok); }
    .gc-tu { font-size: 34px; font-weight: 800; text-align: center; color: var(--pri-d); padding: 22px 8px; overflow-wrap: anywhere; } .gc-lc { display: grid; gap: 10px; } .gc-lc .btn { min-height: 56px; font-size: 18px; } .gc-lc .dung { background: var(--ok); color: #fff; } .gc-lc .sai { background: var(--bad); color: #fff; }
    .gc-chu { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 12px 0; min-height: 52px; } .gc-chu button { width: 48px; height: 48px; font-size: 22px; font-weight: 800; border-radius: 12px; border: 2px solid var(--line); background: #fff; color: var(--ink); cursor: pointer; } .gc-chu button:disabled { opacity: .25; }`; document.head.appendChild(s); }
  const main = () => app.querySelector("main");
  const tron = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const TRO = { lat: ["🃏", "Lật thẻ ghép đôi", "Tìm cặp từ tiếng Anh và nghĩa"], nhanh: ["⚡", "60 giây thần tốc", "Chọn đúng nghĩa càng nhiều càng tốt"], xep: ["🧩", "Xếp chữ", "Ghép chữ cái thành từ đúng"] };
  let dongHo = null;
  const dung = () => { clearInterval(dongHo); dongHo = null; };
  window.sTroChoi = async function (tro) {
    app.innerHTML = sShell("luyen", spinner(), { left: backBtn(tro ? "#/tro-choi" : "#/luyen") });
    ACT.retry = () => route(); cleanup = () => { dung(); closeSheet(); };
    let c;
    try { [c] = await Promise.all([api("student_tro_choi"), taiTep("tu_vung.js?v=1")]); } catch (e) { if (main()) main().innerHTML = pageError(e, "#/luyen"); return; }
    if (!location.hash.startsWith("#/tro-choi")) return;
    if (!c.bat) { main().innerHTML = '<div class="empty">🎮 Cô đang tạm đóng góc trò chơi. Em luyện tập trước nhé!</div>'; return; }
    const LK = "kt_gc_chon", luu = LS.get(LK) || {}, khoi = TU_VUNG[luu.khoi] ? String(luu.khoi) : TU_VUNG[c.khoi] ? String(c.khoi) : Object.keys(TU_VUNG)[0], us = TU_VUNG[khoi], unit = us.find((u) => u.u === luu.unit) ? luu.unit : "";
    // Bo cac tu trung nghia / trung chu de khong co 2 dap an dung
    const tu = (() => { const e = new Set(), v = new Set(); return tron((unit ? us.filter((u) => u.u === unit) : us).flatMap((u) => u.w)).filter(([a, b]) => { const x = a.toLowerCase(), y = b.toLowerCase(); if (e.has(x) || v.has(y)) return false; e.add(x); v.add(y); return true; }); })();
    const dk = (t) => `kt_gc_${t}_${S.user.id}`, caoNhat = (t) => LS.get(dk(t)) || 0;
    if (!TRO[tro]) {
      main().innerHTML = `<h1>🎮 Góc trò chơi</h1><div class="card"><div class="grid2"><div class="field"><label class="f">Khối</label><select class="input" data-ch="gcK">${Object.keys(TU_VUNG).map((k) => `<option ${k === khoi ? "selected" : ""}>${k}</option>`).join("")}</select></div><div class="field"><label class="f">Unit</label><select class="input" data-ch="gcU"><option value="">Tất cả</option>${us.map((u) => `<option value="${esc(u.u)}" ${u.u === unit ? "selected" : ""}>${/^\d+$/.test(u.u) ? "Unit " + u.u : esc(u.u)}: ${esc(u.t)}</option>`).join("")}</select></div></div></div>
        ${Object.entries(TRO).map(([k, [i, t, m]]) => `<a class="card tap" href="#/tro-choi/${k}" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit"><span style="font-size:38px">${i}</span><span class="grow"><b>${t}</b><br><span class="small muted">${m}${caoNhat(k) ? ` · kỷ lục của em: <b>${caoNhat(k)}</b>` : ""}</span></span><b style="color:var(--pri)">➜</b></a>`).join("")}`;
      ACT["ch:gcK"] = (el) => { LS.set(LK, { khoi: el.value, unit: "" }); route(); }; ACT["ch:gcU"] = (el) => { LS.set(LK, { khoi, unit: el.value }); route(); }; return;
    }
    const it = tro === "nhanh" ? 4 : 3;
    if (tu.length < it) { main().innerHTML = '<div class="alert alert-warn">Unit này ít từ quá. Em chọn «Tất cả» hoặc unit khác nhé.</div>'; return; }
    const ket = (diem, chu) => { dung(); const cu = caoNhat(tro), moi = diem > cu; if (moi) LS.set(dk(tro), diem); main().innerHTML = `<div class="card center"><div class="logo-emoji">${moi ? "🏆" : "🎉"}</div><h2>${chu}</h2><p class="muted">${moi ? "Kỷ lục mới của em!" : `Kỷ lục của em: ${cu}`}</p><button class="btn btn-gold btn-block btn-lg" data-act="retry">Chơi lại</button><a class="btn btn-block" href="#/tro-choi" style="margin-top:8px">Trò khác</a></div>`; };
    if (tro === "lat") {
      const bo = tu.slice(0, 6), the = tron(bo.flatMap(([a, b], i) => [{ i, t: a }, { i, t: b }])); let mo = [], xong = new Set(), lan = 0, khoa = false;
      const ve = () => { main().innerHTML = `<div class="row between"><h1 style="margin:0">🃏 Lật thẻ</h1><b>${lan} lượt</b></div><div class="gc-the" style="margin-top:12px">${the.map((x, k) => { const hien = mo.includes(k) || xong.has(x.i); return `<button type="button" class="gc-o ${xong.has(x.i) ? "xong" : mo.includes(k) ? "mo" : ""}" data-act="gcLat" data-k="${k}" aria-label="${hien ? esc(x.t) : "Thẻ úp " + (k + 1)}">${hien ? esc(x.t) : "?"}</button>`; }).join("")}</div>`; };
      ACT.gcLat = (b) => { const k = Number(b.dataset.k); if (khoa || mo.includes(k) || xong.has(the[k].i)) return; mo.push(k); if (mo.length === 2) { lan++; if (the[mo[0]].i === the[mo[1]].i) { xong.add(the[k].i); mo = []; } else { khoa = true; setTimeout(() => { mo = []; khoa = false; if (main() && location.hash === "#/tro-choi/lat") ve(); }, 900); } } if (xong.size === bo.length) { const d = Math.max(10, 100 - (lan - bo.length) * 5); return ket(d, `Em ghép xong sau ${lan} lượt: ${d} điểm`); } ve(); };
      return ve();
    }
    if (tro === "nhanh") {
      let d = 0, tg = 60, q = null, n = 0, cho = false;
      const ve = () => { const x = tu[n++ % tu.length]; q = x; const lc = tron([x, ...tron(tu.filter((y) => y !== x)).slice(0, 3)]); cho = false; main().innerHTML = `<div class="row between"><b>⚡ ${d} điểm</b><b id="gcTg">⏱ ${tg}s</b></div><div class="card" style="margin-top:12px"><div class="gc-tu">${esc(x[0])}</div><div class="gc-lc">${lc.map((y) => `<button type="button" class="btn" data-act="gcChon" data-ok="${y === x ? 1 : 0}">${esc(y[1])}</button>`).join("")}</div></div>`; };
      ACT.gcChon = (b) => { if (cho || tg <= 0) return; cho = true; const ok = b.dataset.ok === "1"; if (ok) d++; b.classList.add(ok ? "dung" : "sai"); if (!ok) app.querySelector('[data-ok="1"]').classList.add("dung"); setTimeout(() => { if (tg > 0 && location.hash === "#/tro-choi/nhanh") ve(); }, ok ? 250 : 1000); };
      dung(); dongHo = setInterval(() => { tg--; const el = document.getElementById("gcTg"); if (el) el.textContent = `⏱ ${tg}s`; if (tg <= 0) ket(d, `Em trả lời đúng ${d} từ trong 60 giây`); }, 1000);
      return ve();
    }
    const bo = tu.filter(([a]) => /^[A-Za-z]{3,10}$/.test(a)).slice(0, 8); let i = 0, d = 0, chon = [], o = [];
    if (!bo.length) { main().innerHTML = '<div class="alert alert-warn">Unit này không có từ đơn phù hợp. Em chọn unit khác nhé.</div>'; return; }
    const moi = () => { chon = []; const g = bo[i][0].toLowerCase().split(""); do { o = tron(g); } while (o.join("") === g.join("") && new Set(g).size > 1); };
    const ve = (kq) => { main().innerHTML = `<div class="row between"><b>🧩 Từ ${i + 1}/${bo.length}</b><b>${d} điểm</b></div><div class="card" style="margin-top:12px"><p class="center" style="font-size:20px;font-weight:700">${esc(bo[i][1])}</p><div class="gc-chu">${chon.map((k, j) => `<button type="button" data-act="gcBo" data-j="${j}">${o[k]}</button>`).join("") || '<span class="muted small">Chạm chữ cái bên dưới</span>'}</div><hr style="border:0;border-top:1px dashed var(--line)"><div class="gc-chu">${o.map((x, k) => `<button type="button" data-act="gcChu" data-k="${k}" ${chon.includes(k) ? "disabled" : ""}>${x}</button>`).join("")}</div>${kq === undefined ? '<button type="button" class="btn btn-block btn-ghost" data-act="gcQua">Bỏ qua từ này</button>' : `<div class="alert ${kq ? "alert-ok" : "alert-warn"}">${kq ? "Đúng rồi! 🎉" : `Từ đúng là <b>${esc(bo[i][0])}</b>`}</div><button type="button" class="btn btn-gold btn-block" data-act="gcTiep">Tiếp ➜</button>`}</div>`; };
    let het = false;
    const cham = (ok) => { het = true; if (ok) d += 10; ve(ok); };
    ACT.gcChu = (b) => { if (het) return; chon.push(Number(b.dataset.k)); if (chon.length === o.length) return cham(chon.map((k) => o[k]).join("") === bo[i][0].toLowerCase()); ve(); };
    ACT.gcBo = (b) => { if (het) return; chon.splice(Number(b.dataset.j), 1); ve(); }; ACT.gcQua = () => cham(false);
    ACT.gcTiep = () => { het = false; if (++i >= bo.length) return ket(d, `Em được ${d}/${bo.length * 10} điểm`); moi(); ve(); };
    moi(); ve();
  };
  /* ---- GV: bat / tat ---- */
  window.tTroChoi = async function () {
    app.innerHTML = tShell("trochoi", spinner()); ACT.retry = () => route();
    let g, ov;
    try { [g, ov] = await Promise.all([api("t_cai_dat", { p_ma: "tro_choi" }), api("t_overview")]); } catch (e) { if (main()) main().innerHTML = pageError(e); return; }
    const tat = new Set(g.lop_tat || []);
    main().innerHTML = `<h1>🎮 Góc trò chơi</h1><p class="small muted">3 trò ôn từ vựng: ${Object.values(TRO).map((x) => x[0] + " " + x[1]).join(", ")}. Học sinh vào từ mục «Luyện tập».</p>
      <form class="card" data-submit="gcLuu"><label class="check"><input type="checkbox" name="bat" ${g.bat ? "checked" : ""}> <b>Mở góc trò chơi cho học sinh</b></label><div class="field"><label class="f">Các lớp được chơi</label><div class="row">${ov.classes.map((c) => `<label class="check" style="margin-right:12px"><input type="checkbox" name="cls" value="${c.id}" ${tat.has(c.id) ? "" : "checked"}>${esc(c.name)}</label>`).join("")}</div></div><button class="btn btn-primary">Lưu</button></form>`;
    ACT.gcLuu = (f) => busy(f.querySelector("button"), async () => { try { await api("t_cai_dat_luu", { p_ma: "tro_choi", p_gia_tri: { bat: f.bat.checked, lop_tat: [...f.querySelectorAll("[name=cls]:not(:checked)")].map((x) => Number(x.value)) } }); toast("Đã lưu"); } catch (e) { toast(e.message, 4000); } });
  };
})();