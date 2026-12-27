/* «Bai viet tay» (muc 36): HS chup vo -> nen <= 300 KB -> nop; GV mo anh, ve but do + cho diem + nhan xet.
 * Net but luu dang toa do (khong tao anh moi). Anh nam o kho RIENG TU «bai_viet», xem bang ve 15 phut. */
(function () {
  if (!document.getElementById("bvtCss")) {
    const s = document.createElement("style"); s.id = "bvtCss";
    s.textContent = `.bvt-anh { position: relative; margin-bottom: 12px; border-radius: 12px; overflow: hidden; border: 1px solid var(--line); background: #fff; } .bvt-anh img { display: block; width: 100%; }
      .bvt-anh canvas { position: absolute; inset: 0; width: 100%; height: 100%; } .bvt-ve canvas { touch-action: none; cursor: crosshair; }
      .bvt-cu { position: sticky; top: 0; z-index: 5; background: #fff; border-radius: 12px; box-shadow: var(--shadow); padding: 8px; margin-bottom: 10px; display: flex; gap: 6px; flex-wrap: wrap; } .bvt-cu .btn.on { background: var(--pri); color: #fff; }
      .bvt-nho { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 8px; margin: 10px 0; } .bvt-nho div { position: relative; } .bvt-nho img { width: 100%; height: 140px; object-fit: cover; border-radius: 10px; border: 1px solid var(--line); }
      .bvt-nho button { position: absolute; top: 4px; right: 4px; border: 0; border-radius: 50%; width: 32px; height: 32px; background: rgba(0,0,0,.65); color: #fff; font-size: 16px; cursor: pointer; }`;
    document.head.appendChild(s);
  }
  const main = () => app.querySelector("main");
  const kho = () => client().storage.from("bai_viet");
  let url = [];
  const donUrl = () => { url.forEach((u) => URL.revokeObjectURL(u)); url = []; };
  const taoUrl = (b) => { const u = URL.createObjectURL(b); url.push(u); return u; };

  // Nen anh chup vo: giu chu doc duoc, toi da ~300 KB
  async function nen(file) {
    const u = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => loi(new Error("Không đọc được ảnh này. Em chụp lại hoặc chọn ảnh khác nhé.")); i.src = u; });
      for (const [max, cl] of [[1600, 0.72], [1400, 0.62], [1200, 0.55], [1000, 0.5]]) {
        const r = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * r)); c.height = Math.max(1, Math.round(img.naturalHeight * r));
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        let b = await new Promise((ok) => c.toBlob(ok, "image/webp", cl));
        if (!b || b.type !== "image/webp") b = await new Promise((ok) => c.toBlob(ok, "image/jpeg", cl));
        if (b && b.size <= 300000) return b;
      }
      throw new Error("Ảnh quá nặng, nén không xuống được. Em chụp từng trang một nhé.");
    } finally { URL.revokeObjectURL(u); }
  }

  /* ---- ve net but len anh: net = {a: so anh, m: mau, p: [x,y,...]} hoac {a, m, t: chu, x, y}; toa do 0..1000 theo be ngang ---- */
  function veNet(cv, ds, a) {
    const g = cv.getContext("2d"), k = cv.width / 1000;
    g.clearRect(0, 0, cv.width, cv.height); g.lineCap = g.lineJoin = "round";
    ds.filter((n) => n.a === a).forEach((n) => {
      g.strokeStyle = g.fillStyle = n.m === "x" ? "#1d4ed8" : "#e11d2e";
      if (n.t) { g.font = `700 ${34 * k}px sans-serif`; g.lineWidth = 6 * k; g.strokeStyle = "rgba(255,255,255,.9)"; String(n.t).split("\n").forEach((d, i) => { g.strokeText(d, n.x * k, (n.y + i * 40) * k); g.fillText(d, n.x * k, (n.y + i * 40) * k); }); return; }
      g.lineWidth = 5 * k; g.beginPath(); g.moveTo(n.p[0] * k, n.p[1] * k); if (n.p.length === 2) g.lineTo(n.p[0] * k + 0.1, n.p[1] * k);
      for (let i = 2; i < n.p.length; i += 2) g.lineTo(n.p[i] * k, n.p[i + 1] * k);
      g.stroke();
    });
  }
  // Dat anh + lop ve vao hop; tra ve ham ve lai
  async function datAnh(hop, anh, net) {
    const b = await Promise.all(anh.map((x) => kho().download(x.dd)));
    if (!hop.isConnected) return null;
    hop.innerHTML = b.map((r, i) => (r.error || !r.data ? `<div class="alert alert-warn">Không tải được ảnh ${i + 1}.</div>` : `<div class="bvt-anh" data-a="${i}"><img src="${taoUrl(r.data)}" alt="Trang ${i + 1}"><canvas></canvas></div>`)).join("");
    const o = [...hop.querySelectorAll(".bvt-anh")];
    await Promise.all(o.map((d) => { const im = d.querySelector("img"); return im.decode().catch(() => {}).then(() => { const c = d.querySelector("canvas"); c.width = Math.min(1400, im.naturalWidth || 1000); c.height = Math.round(c.width * (im.naturalHeight || 1) / (im.naturalWidth || 1)); }); }));
    const ve = () => o.forEach((d) => veNet(d.querySelector("canvas"), net(), Number(d.dataset.a)));
    ve(); return ve;
  }

  /* ================= HOC SINH ================= */
  // The tren trang chu cua em (goi tu sHome); loi / chua co chuc nang -> an
  window.bvtTrangChu = function (ds) {
    const can = ds.filter((x) => (!x.nop_id || x.lam_lai) && (!x.het_han || x.lam_lai)), tra = ds.filter((x) => x.da_cham && !x.lam_lai).slice(0, 3);
    if (!can.length && !tra.length) return "";
    return `<div class="section-title">✍️ Bài viết tay</div>${can.map((x) => `<a class="card tap" href="#/bai-viet/${x.id}" style="display:block;text-decoration:none;color:inherit"><span class="badge gold">${x.lam_lai ? "Cô nhờ viết lại" : "Bài viết"}</span><h3 style="margin:8px 0 4px">${esc(x.tieu_de)}</h3><div class="small muted">📷 Viết vào vở rồi chụp ảnh nộp${x.han && !x.lam_lai ? " · Hạn " + fmtDT(x.han) : ""}</div></a>`).join("")}
      ${tra.map((x) => `<a class="card tap" href="#/bai-viet/${x.id}" style="display:block;text-decoration:none;color:inherit"><span class="badge hw">Cô đã chấm</span> <b>${esc(x.tieu_de)}</b>${x.diem !== null ? ` · <b style="color:var(--pri)">${fmtScore(x.diem)} điểm</b>` : ""}</a>`).join("")}`;
  };

  window.sBaiViet = async function (id) {
    app.innerHTML = sShell("home", spinner(), { left: backBtn("#/") });
    ACT.retry = () => route(); cleanup = donUrl;
    const hash = location.hash;
    let x;
    try { x = (await api("student_bai_viet")).find((y) => y.id === id); if (!x) throw new Error("Không tìm thấy bài viết này."); } catch (e) { if (main()) main().innerHTML = pageError(e, "#/"); return; }
    if (location.hash !== hash) return;
    const nopDuoc = (!x.het_han && !x.da_cham) || x.lam_lai;
    main().innerHTML = `<h1>✍️ ${esc(x.tieu_de)}</h1>
      <div class="card">${x.huong_dan ? `<p style="white-space:pre-wrap;margin-top:0">${esc(x.huong_dan)}</p>` : ""}<div class="small muted">${x.han ? "Hạn nộp " + fmtDT(x.han) + (x.het_han ? " (đã hết)" : "") : "Không có hạn"}</div></div>
      <div id="bvtBai"></div><div id="bvtNop"></div>`;
    if (x.nop_id) {
      const k = document.getElementById("bvtBai"); k.innerHTML = spinner();
      try {
        const n = await api("student_xem_bai_viet", { p_nop_id: x.nop_id });
        if (!k.isConnected) return;
        k.innerHTML = `${n.da_cham ? `<div class="card" style="border:2px solid var(--ok)"><b>${n.lam_lai ? "Cô nhờ em viết lại bài này" : "Cô đã chấm bài của em"}</b>${n.diem !== null ? `<div style="font-size:34px;font-weight:800;color:var(--pri)">${fmtScore(n.diem)} <span class="small muted">/ 10</span></div>` : ""}${n.nhan_xet ? `<p style="white-space:pre-wrap;margin-bottom:0">💬 ${esc(n.nhan_xet)}</p>` : ""}</div>` : `<div class="alert alert-ok">✅ Em đã nộp lúc ${fmtDT(n.nop_luc)}. Cô chấm xong em sẽ xem được ở đây.</div>`}
          ${n.da_xoa ? '<p class="small muted">Ảnh cũ đã được dọn để tiết kiệm chỗ. Điểm và lời cô nhận xét vẫn còn.</p>' : `<div id="bvtAnh">${spinner()}</div>`}`;
        if (!n.da_xoa) await datAnh(document.getElementById("bvtAnh"), n.anh, () => n.net_ve || []);
      } catch (e) { if (k.isConnected) k.innerHTML = errBox(e); }
    }
    const nop = document.getElementById("bvtNop"); if (!nop) return;
    if (!nopDuoc) { if (!x.nop_id) nop.innerHTML = '<div class="alert alert-warn">Đã quá hạn nộp bài viết. Em hỏi cô nhé.</div>'; return; }
    let ds = [];
    const ve = () => {
      nop.innerHTML = `<div class="card"><b>${x.nop_id ? "🔁 Nộp lại (thay ảnh cũ)" : "📷 Nộp ảnh bài viết"}</b>
        <p class="small muted">Để vở chỗ sáng, chụp thẳng, thấy rõ cả trang. Tối đa 5 ảnh.</p>
        ${ds.length ? `<div class="bvt-nho">${ds.map((d, i) => `<div><img src="${d.u}" alt="Ảnh ${i + 1}"><button type="button" data-act="bvtBo" data-i="${i}" aria-label="Bỏ ảnh ${i + 1}">✕</button></div>`).join("")}</div>` : ""}
        ${ds.length < 5 ? `<button type="button" class="btn btn-block btn-lg" data-act="bvtThem">📷 ${ds.length ? "Thêm ảnh" : "Chụp / chọn ảnh"}</button>` : ""}
        ${ds.length ? `<textarea class="input" id="bvtLoi" rows="2" maxlength="500" placeholder="Lời nhắn cho cô (không bắt buộc)" style="margin-top:10px">${esc(loi)}</textarea>
        <div id="bvtErr"></div><button type="button" class="btn btn-gold btn-block btn-lg" data-act="bvtGui" style="margin-top:10px">Nộp ${ds.length} ảnh ✔</button>` : ""}</div>`;
    };
    let loi = "";
    const giu = () => { const t = document.getElementById("bvtLoi"); if (t) loi = t.value; };
    ACT.bvtBo = (b) => { giu(); ds.splice(Number(b.dataset.i), 1); ve(); };
    ACT.bvtThem = () => {
      giu(); const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.multiple = true;
      inp.onchange = async () => { toast("Đang xử lý ảnh…"); for (const f of [...inp.files].slice(0, 5 - ds.length)) { try { const b = await nen(f); ds.push({ b, u: taoUrl(b), dd: null }); } catch (e) { toast(e.message, 4000); } } if (nop.isConnected) ve(); };
      inp.click();
    };
    ACT.bvtGui = (b) => busy(b, async () => {
      giu();
      try {
        for (const d of ds) if (!d.dd) {
          const v = await api("student_ve_bai_viet", { p_giao_id: id, p_mime: d.b.type, p_kich_thuoc: d.b.size });
          const up = await kho().upload(v.duong_dan, await d.b.arrayBuffer(), { contentType: d.b.type, upsert: false });
          if (up.error) throw new Error("Ảnh chưa tải lên được, em kiểm tra mạng rồi bấm nộp lại nhé.");
          d.dd = v.duong_dan;
        }
        const r = await api("student_nop_bai_viet", { p_giao_id: id, p_anh: ds.map((d) => d.dd), p_loi_nhan: loi });
        if (r.xoa && r.xoa.length) kho().remove(r.xoa).catch(() => {});
        ds = []; toast("🎉 Đã nộp bài viết!"); route();
      } catch (e) { const el = document.getElementById("bvtErr"); if (el) el.innerHTML = errBox(e); }
    });
    ve();
  };

  /* ================= GIAO VIEN ================= */
  window.tBaiViet = async function (id) {
    app.innerHTML = tShell("baiviet", spinner());
    ACT.retry = () => route(); cleanup = closeSheet;
    if (id) return danhSachNop(id);
    let d, ov;
    try { [d, ov] = await Promise.all([api("t_bai_viet_ds"), api("t_overview")]); } catch (e) { if (main()) main().innerHTML = pageError(e); return; }
    const mb = Math.round(d.kho / 1048576 * 10) / 10;
    main().innerHTML = `<div class="row between"><h1 style="margin:0">✍️ Bài viết tay</h1><button class="btn btn-primary" data-act="bvtMoi">＋ Giao bài viết</button></div>
      <p class="small muted">Học sinh viết vào vở, chụp ảnh nộp trên web. Cô khoanh lỗi bằng bút đỏ, cho điểm và nhận xét ngay trên ảnh.</p>
      ${d.ds.map((g) => `<div class="card" ${g.an ? 'style="opacity:.6"' : ""}><div class="row between"><a href="#/t/bai-viet/${g.id}" style="font-size:18px"><b>${esc(g.tieu_de)}</b></a>${g.cho_cham ? `<span class="badge gold">${g.cho_cham} chờ chấm</span>` : g.an ? '<span class="badge">Đã ẩn</span>' : ""}</div>
        <div class="small muted">${esc(g.lop || "Chưa có lớp")} · ${g.da_nop}/${g.so_hs} em đã nộp${g.han ? " · Hạn " + fmtDT(g.han) : ""}</div>
        <div class="row" style="margin-top:8px"><a class="btn btn-sm ${g.cho_cham ? "btn-gold" : ""}" href="#/t/bai-viet/${g.id}">Mở bài nộp</a><button class="btn btn-sm btn-ghost" data-act="bvtSua" data-id="${g.id}">✏️ Sửa</button></div></div>`).join("") || '<div class="empty">Chưa giao bài viết nào.</div>'}
      <div class="card small"><b>🗂 Kho ảnh:</b> ${mb} / 200 MB. Ảnh đã chấm và nộp trên 60 ngày có thể dọn đi, điểm và nhận xét vẫn giữ. <button class="btn btn-sm" data-act="bvtDon">Dọn ảnh cũ</button></div>`;
    const form = (g) => {
      openSheet(`<h2 style="margin-top:0">${g ? "Sửa bài viết" : "Giao bài viết"}</h2><form data-submit="bvtLuu"><div id="bvtE"></div>
        <div class="field"><label class="f">Tên bài</label><input class="input" name="ten" maxlength="160" required value="${esc(g ? g.tieu_de : "")}" placeholder="Ví dụ: Write about your best friend"></div>
        <div class="field"><label class="f">Yêu cầu</label><textarea class="input" name="hd" rows="4" maxlength="4000" placeholder="Viết 60–80 từ, có dùng…">${esc(g ? g.huong_dan : "")}</textarea></div>
        <div class="field"><label class="f">Giao cho lớp</label><div class="row">${ov.classes.map((c) => `<label class="check" style="margin-right:12px"><input type="checkbox" name="cls" value="${c.id}" ${g && (g.class_ids || []).includes(c.id) ? "checked" : ""}>${esc(c.name)}</label>`).join("")}</div></div>
        <div class="grid2"><div class="field"><label class="f">Mở lúc</label><input class="input" type="datetime-local" name="mo" value="${toLocalInput(g ? g.mo_luc : new Date().toISOString())}"></div>
        <div class="field"><label class="f">Hạn nộp</label><input class="input" type="datetime-local" name="han" value="${toLocalInput(g ? g.han : null)}"></div></div>
        ${g ? `<label class="check"><input type="checkbox" name="an" ${g.an ? "checked" : ""}> Ẩn khỏi học sinh</label>` : ""}
        <button class="btn btn-primary btn-block btn-lg">${g ? "Lưu" : "Giao bài"}</button></form>`);
      ACT.bvtLuu = (f) => busy(f.querySelector("button.btn-primary"), async () => {
        try {
          await api("t_bai_viet_luu", { p: { id: g ? g.id : null, tieu_de: f.ten.value, huong_dan: f.hd.value, class_ids: [...f.querySelectorAll("[name=cls]:checked")].map((x) => Number(x.value)), mo_luc: fromLocalInput(f.mo.value), han: fromLocalInput(f.han.value), an: g ? f.an.checked : false } });
          closeSheet(); toast(g ? "Đã lưu" : "Đã giao bài viết"); route();
        } catch (e) { document.getElementById("bvtE").innerHTML = errBox(e); }
      });
    };
    ACT.bvtMoi = () => form(null); ACT.bvtSua = (b) => form(d.ds.find((g) => g.id === Number(b.dataset.id)));
    ACT.bvtDon = (b) => busy(b, async () => {
      try {
        const ds = await api("t_bai_viet_don", { p_ngay: 60 });
        if (!ds.length) return toast("Chưa có ảnh nào đủ cũ để dọn.", 3000);
        if (!confirm(`Xoá hẳn ảnh của ${ds.length} bài đã chấm, nộp trên 60 ngày?\nẢnh xoá rồi không lấy lại được. Điểm và nhận xét vẫn giữ.`)) return;
        const tep = ds.flatMap((x) => x.dd); for (let i = 0; i < tep.length; i += 50) { const r = await kho().remove(tep.slice(i, i + 50)); if (r.error) throw new Error(r.error.message); }
        await api("t_bai_viet_don", { p_ngay: 60, p_xong: ds.map((x) => x.id) }); toast("Đã dọn xong"); route();
      } catch (e) { toast(e.message, 4000); }
    });
  };

  async function danhSachNop(id) {
    let d;
    try { d = await api("t_bai_viet_xem", { p_id: id }); } catch (e) { if (main()) main().innerHTML = pageError(e, "#/t/bai-viet"); return; }
    const cho = d.rows.filter((r) => r.nop_id && !r.cham_luc);
    main().innerHTML = `<a href="#/t/bai-viet" class="small">‹ Bài viết tay</a><h1 style="margin:8px 0 4px">${esc(d.tieu_de)}</h1>
      <p class="small muted" style="white-space:pre-wrap">${esc(d.huong_dan)}</p>
      <div class="tiles"><div class="tile"><b>${d.rows.filter((r) => r.nop_id).length}/${d.rows.length}</b><span>đã nộp</span></div><div class="tile"><b>${cho.length}</b><span>chờ chấm</span></div></div>
      ${cho.length ? `<a class="btn btn-gold btn-lg btn-block" href="#/t/bai-viet-cham/${cho[0].nop_id}" style="margin-bottom:12px">✍️ Chấm lần lượt (${cho.length} bài)</a>` : ""}
      <div class="table-wrap"><table class="t"><thead><tr><th>Mã</th><th>Họ tên</th><th>Lớp</th><th>Nộp lúc</th><th>Điểm</th><th></th></tr></thead><tbody>${d.rows.map((r) => `<tr><td>${esc(r.ma_hs)}</td><td class="wrap">${esc(r.ho_ten)}</td><td>${esc(r.lop || "")}</td>
        <td class="small">${r.nop_id ? fmtDT(r.nop_luc) : '<span class="badge">Chưa nộp</span>'}</td><td>${r.lam_lai ? '<span class="badge gold">Viết lại</span>' : r.diem !== null ? `<b>${fmtScore(r.diem)}</b>` : r.cham_luc ? "Đã xem" : r.nop_id ? '<span class="badge gold">Chờ chấm</span>' : ""}</td>
        <td>${r.nop_id ? `<a class="btn btn-sm" href="#/t/bai-viet-cham/${r.nop_id}">${r.cham_luc ? "Xem lại" : "Chấm"}</a>` : ""}</td></tr>`).join("")}</tbody></table></div>`;
  }

  window.tChamViet = async function (nopId) {
    app.innerHTML = tShell("baiviet", spinner());
    ACT.retry = () => route();
    let n;
    try { n = await api("t_bai_viet_mo", { p_nop_id: nopId }); } catch (e) { if (main()) main().innerHTML = pageError(e, "#/t/bai-viet"); return; }
    let net = (n.net_ve || []).slice(), cu = matchMedia("(pointer: coarse)").matches ? "cuon" : "do", ban = false, ve = null;
    const NX = ["Bài viết tốt, ý rõ ràng.", "Con chú ý thì của động từ.", "Con kiểm tra lại chính tả.", "Con nhớ viết hoa đầu câu và chấm câu.", "Con viết thêm ý cho đủ số từ nhé."];
    const ds = document.createElement("div");
    main().innerHTML = `<a href="#/t/bai-viet/${n.giao_id}" class="small">‹ Danh sách bài nộp</a><h1 style="margin:8px 0">${esc(n.ma_hs)} ${esc(n.ho_ten)}</h1>
      ${n.loi_nhan ? `<div class="alert alert-ok">💬 ${esc(n.loi_nhan)}</div>` : ""}
      ${n.da_xoa ? '<div class="alert alert-warn">Ảnh bài này đã được dọn.</div>' : `<div class="bvt-cu" id="bvtCu"></div><div id="bvtAnh">${spinner()}</div>`}
      <form class="card" data-submit="bvtCham"><div id="bvtE"></div><div class="field"><label class="f">Điểm (0–10, để trống nếu chỉ nhận xét)</label><input class="input" type="number" name="diem" min="0" max="10" step="0.25" inputmode="decimal" value="${n.diem === null ? "" : Number(n.diem)}" style="max-width:160px"></div>
        <div class="field"><label class="f">Nhận xét</label><div class="chips">${NX.map((t) => `<button type="button" class="chip" data-act="bvtNx">${esc(t)}</button>`).join("")}</div><textarea class="input" name="nx" rows="3" maxlength="2000">${esc(n.nhan_xet)}</textarea></div>
        <label class="check"><input type="checkbox" name="ll" ${n.lam_lai ? "checked" : ""}> Yêu cầu em viết lại và nộp lại</label>
        <button class="btn btn-gold btn-block btn-lg">Lưu & chấm bài tiếp theo ➜</button></form>`;
    const thanh = () => { const k = document.getElementById("bvtCu"); if (k) k.innerHTML = [["cuon", "✋ Cuộn"], ["do", "🔴 Bút đỏ"], ["x", "🔵 Bút xanh"], ["chu", "🔤 Ghi chữ"]].map(([c, t]) => `<button type="button" class="btn btn-sm ${c === cu ? "on" : ""}" data-act="bvtCu" data-k="${c}">${t}</button>`).join("") + `<button type="button" class="btn btn-sm" data-act="bvtLui" ${net.length ? "" : "disabled"}>↩ Bỏ nét cuối</button>`;
      const h = document.getElementById("bvtAnh"); if (h) h.classList.toggle("bvt-ve", cu !== "cuon"); };
    ACT.bvtCu = (b) => { cu = b.dataset.k; thanh(); };
    ACT.bvtLui = () => { net.pop(); ban = true; ve && ve(); thanh(); };
    ACT.bvtNx = (b) => { const t = document.querySelector("[name=nx]"); t.value = (t.value.trim() ? t.value.trim() + " " : "") + b.textContent; ban = true; };
    leaveGuard = () => !ban || confirm("Bài chấm chưa lưu. Rời trang này?");
    cleanup = () => { donUrl(); closeSheet(); };
    ACT.bvtCham = (f) => busy(f.querySelector("button.btn-gold"), async () => {
      try {
        await api("t_bai_viet_cham", { p: { id: nopId, diem: f.diem.value, nhan_xet: f.nx.value, net_ve: net, lam_lai: f.ll.checked } });
        ban = false; toast("Đã lưu bài chấm");
        const d = await api("t_bai_viet_xem", { p_id: n.giao_id }), k = d.rows.find((r) => r.nop_id && !r.cham_luc);
        go(k ? "#/t/bai-viet-cham/" + k.nop_id : "#/t/bai-viet/" + n.giao_id);
      } catch (e) { document.getElementById("bvtE").innerHTML = errBox(e); }
    });
    if (n.da_xoa) return;
    thanh();
    const hop = document.getElementById("bvtAnh");
    ve = await datAnh(hop, n.anh, () => net); if (!ve) return;
    let dang = null;
    const diem = (e, c) => { const r = c.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.width * 1000)]; };
    hop.addEventListener("pointerdown", (e) => {
      const c = e.target.closest("canvas"); if (!c || (cu === "cuon" && e.pointerType !== "pen") || e.button) return;
      e.preventDefault(); const a = Number(c.parentElement.dataset.a), [x, y] = diem(e, c);
      if (cu === "chu") {
        openSheet(`<h2 style="margin-top:0">🔤 Ghi chữ lên bài</h2><form data-submit="bvtChu"><textarea class="input" name="t" rows="2" maxlength="200" placeholder="Ví dụ: live (không thêm s)"></textarea><button class="btn btn-primary btn-block" style="margin-top:8px">Ghi vào chỗ vừa chạm</button></form>`);
        ACT.bvtChu = (f) => { const t = f.t.value.trim(); closeSheet(); if (!t) return; net.push({ a, m: "do", t, x, y }); ban = true; ve(); thanh(); };
        document.querySelector("#sheet textarea").focus(); return;
      }
      c.setPointerCapture(e.pointerId); dang = { a, m: cu === "x" ? "x" : "do", p: [x, y] }; net.push(dang); ban = true; ve();
    });
    hop.addEventListener("pointermove", (e) => { if (!dang) return; const c = e.target.closest("canvas"); if (!c) return; const [x, y] = diem(e, c), p = dang.p; if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) < 4) return; p.push(x, y); ve(); });
    const het = () => { if (dang) { dang = null; thanh(); } };
    hop.addEventListener("pointerup", het); hop.addEventListener("pointercancel", het);
  };
})();