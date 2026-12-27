/* «Chuong trinh hoc theo buoi» (muc 36): GV xep buoi, dat ngay mo, gan video / tai lieu / bai giao / bai viet; HS hoc lan luot. */
(function () {
  if (!document.getElementById("khCss")) {
    const s = document.createElement("style"); s.id = "khCss";
    s.textContent = `.kh-buoi summary { cursor: pointer; display: flex; gap: 10px; align-items: center; list-style: none; } .kh-buoi summary::-webkit-details-marker { display: none; }
      .kh-so { flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; background: var(--pri-t); color: var(--pri-d); } .kh-xong .kh-so { background: var(--ok); color: #fff; } .kh-khoa { opacity: .65; }
      .kh-muc { display: flex; gap: 10px; align-items: center; padding: 10px 0; border-top: 1px solid var(--line); flex-wrap: wrap; } .kh-khung { width: 100%; aspect-ratio: 16/9; border: 0; border-radius: 12px; background: #000; }
      .kh-hang { display: grid; grid-template-columns: 130px 1fr 1fr 40px; gap: 6px; margin-bottom: 6px; } @media (max-width: 640px) { .kh-hang { grid-template-columns: 1fr 40px; border-bottom: 1px solid var(--line); padding-bottom: 8px; } .kh-hang > :nth-child(2), .kh-hang > :nth-child(3) { grid-column: 1 / -1; } .kh-hang > :nth-child(4) { grid-row: 1; grid-column: 2; } }`;
    document.head.appendChild(s);
  }
  const main = () => app.querySelector("main");
  const IC = { video: "🎬", tai_lieu: "📄", bai: "📝", bai_viet: "✍️", ghi_chu: "📌" };
  const TEN = { video: "Video", tai_lieu: "Tài liệu", bai: "Bài đã giao", bai_viet: "Bài viết tay", ghi_chu: "Ghi chú" };
  const KIEU = { theo_ngay: "Mở theo ngày giờ của từng buổi", tuan_tu: "Xong buổi trước mới mở buổi sau (và đã đến ngày)", tat_ca: "Mở hết ngay" };
  // Link YouTube / Drive -> khung xem trong trang; link khac -> mo tab moi
  function nhung(u) {
    let m = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u); if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0`;
    m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{10,})/.exec(u); return m ? `https://drive.google.com/file/d/${m[1]}/preview` : null;
  }
  const mucHtml = (e) => {
    if (e.loai === "ghi_chu") return `<div class="kh-muc">${IC.ghi_chu}<span class="grow" style="white-space:pre-wrap">${esc(e.ten)}</span></div>`;
    if (e.loai === "bai" || e.loai === "bai_viet") return `<div class="kh-muc">${IC[e.loai]}<span class="grow"><b>${esc(e.ten || TEN[e.loai])}</b></span><a class="btn btn-sm btn-primary" href="#/${e.loai === "bai" ? "start" : "bai-viet"}/${Number(e.ref)}">Làm bài</a></div>`;
    const k = nhung(e.url);
    return `<div class="kh-muc">${IC[e.loai]}<span class="grow"><b>${esc(e.ten || TEN[e.loai])}</b></span>${k ? `<button type="button" class="btn btn-sm btn-primary" data-act="khXem" data-u="${esc(k)}">▶ Xem</button>` : ""}<a class="btn btn-sm" href="${esc(e.url)}" target="_blank" rel="noopener">Mở ↗</a></div>`;
  };
  const xem = (b) => { const m = b.closest(".kh-muc"), c = m.querySelector("iframe"); if (c) { c.remove(); b.textContent = "▶ Xem"; return; } const f = document.createElement("iframe"); f.className = "kh-khung"; f.src = b.dataset.u; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; f.title = "Nội dung bài học"; m.appendChild(f); b.textContent = "✕ Đóng"; };

  /* ================= HOC SINH ================= */
  window.sKhoaHoc = async function () {
    app.innerHTML = sShell("khoahoc", spinner());
    ACT.retry = () => route(); ACT.khXem = xem;
    let ds;
    try { ds = await api("student_khoa_hoc"); } catch (e) { if (main()) main().innerHTML = pageError(e); return; }
    if (!location.hash.startsWith("#/khoa-hoc")) return;
    main().innerHTML = ds.length ? ds.map((k) => {
      const xong = k.buoi.filter((b) => b.xong).length, nay = k.buoi.find((b) => b.mo && !b.xong);
      return `<h1>📚 ${esc(k.ten)}</h1>${k.mo_ta ? `<p class="muted">${esc(k.mo_ta)}</p>` : ""}
        <div class="card"><div class="row between"><b>Em đã xong ${xong}/${k.buoi.length} buổi</b><span>${k.buoi.length && xong === k.buoi.length ? "🏆" : "💪"}</span></div><div class="bar" style="margin-top:8px"><i style="width:${k.buoi.length ? Math.round(xong / k.buoi.length * 100) : 0}%"></i></div></div>
        ${k.buoi.map((b) => (b.mo ? `<details class="card kh-buoi ${b.xong ? "kh-xong" : ""}" ${b === nay ? "open" : ""}><summary><span class="kh-so">${b.xong ? "✓" : b.so}</span><span class="grow"><b>${esc(b.ten)}</b><br><span class="small muted">${b.xong ? "Đã xong" : b === nay ? "Đang học" : "Đã mở"}</span></span><span>▾</span></summary>
            <div style="margin-top:12px">${b.mo_ta ? `<p style="white-space:pre-wrap">${esc(b.mo_ta)}</p>` : ""}${b.muc.map(mucHtml).join("") || '<p class="small muted">Cô chưa thêm nội dung.</p>'}
            ${b.can_bam && !b.xong ? `<button class="btn btn-gold btn-block" data-act="khXong" data-id="${b.id}" style="margin-top:10px">Em đã học xong buổi này ✔</button>` : !b.xong ? '<p class="small muted">Em làm hết bài trong buổi thì buổi này tự được tính là xong.</p>' : ""}</div></details>`
          : `<div class="card kh-khoa"><div class="row" style="flex-wrap:nowrap"><span class="kh-so">🔒</span><span class="grow"><b>Buổi ${b.so}: ${esc(b.ten)}</b><br><span class="small muted">${b.doi_truoc ? "Xong buổi trước sẽ mở" : b.mo_luc ? "Mở lúc " + fmtDT(b.mo_luc) : "Cô chưa mở"}</span></span></div></div>`)).join("")}`;
    }).join("") : '<div class="empty">📚 Lớp em chưa có chương trình học theo buổi.</div>';
    ACT.khXong = (b) => busy(b, async () => { try { await api("student_buoi_xong", { p_buoi_id: Number(b.dataset.id) }); toast("🎉 Giỏi lắm!"); route(); } catch (e) { toast(e.message, 4000); } });
  };

  /* ================= GIAO VIEN ================= */
  window.tKhoaHoc = async function (id) {
    app.innerHTML = tShell("khoahoc", spinner());
    ACT.retry = () => route(); cleanup = closeSheet; ACT.khXem = xem;
    let ov, ds, k, bv;
    try { [ov, ds, bv, k] = await Promise.all([api("t_overview"), id ? null : api("t_khoa_ds"), id ? api("t_bai_viet_ds") : null, id ? api("t_khoa_mo", { p_id: id }) : null]); } catch (e) { if (main()) main().innerHTML = pageError(e, id ? "#/t/chuong-trinh" : null); return; }
    const formKhoa = (g) => {
      openSheet(`<h2 style="margin-top:0">${g ? "Sửa chương trình" : "Chương trình mới"}</h2><form data-submit="khLuu"><div id="khE"></div>
        <div class="field"><label class="f">Tên chương trình</label><input class="input" name="ten" maxlength="160" required value="${esc(g ? g.ten : "")}" placeholder="Ví dụ: Lớp 6 – Học kỳ 2"></div>
        <div class="field"><label class="f">Giới thiệu ngắn</label><input class="input" name="mt" maxlength="500" value="${esc(g ? g.mo_ta : "")}"></div>
        <div class="field"><label class="f">Lớp được học</label><div class="row">${ov.classes.map((c) => `<label class="check" style="margin-right:12px"><input type="checkbox" name="cls" value="${c.id}" ${g && g.class_ids.includes(c.id) ? "checked" : ""}>${esc(c.name)}</label>`).join("")}</div></div>
        <div class="field"><label class="f">Cách mở buổi</label><select class="input" name="mk">${Object.entries(KIEU).map(([v, t]) => `<option value="${v}" ${g && g.mo_kieu === v ? "selected" : ""}>${t}</option>`).join("")}</select></div>
        ${g ? `<label class="check"><input type="checkbox" name="an" ${g.an ? "checked" : ""}> Ẩn khỏi học sinh</label>` : ""}<button class="btn btn-primary btn-block btn-lg">Lưu</button></form>`);
      ACT.khLuu = (f) => busy(f.querySelector("button.btn-primary"), async () => {
        try { const r = await api("t_khoa_luu", { p: { id: g ? g.id : null, ten: f.ten.value, mo_ta: f.mt.value, mo_kieu: f.mk.value, an: g ? f.an.checked : false, class_ids: [...f.querySelectorAll("[name=cls]:checked")].map((x) => Number(x.value)) } }); closeSheet(); toast("Đã lưu"); go("#/t/chuong-trinh/" + r.id); }
        catch (e) { document.getElementById("khE").innerHTML = errBox(e); }
      });
    };
    if (!id) {
      main().innerHTML = `<div class="row between"><h1 style="margin:0">📚 Chương trình học</h1><button class="btn btn-primary" data-act="khMoi">＋ Chương trình mới</button></div>
        <p class="small muted">Xếp bài theo từng buổi: video, tài liệu, bài tập. Đến ngày thì buổi tự mở cho cả lớp.</p>
        ${ds.map((g) => `<a class="card tap" href="#/t/chuong-trinh/${g.id}" style="display:block;text-decoration:none;color:inherit;${g.an ? "opacity:.6" : ""}"><b style="font-size:18px">${esc(g.ten)}</b>${g.an ? ' <span class="badge">Đã ẩn</span>' : ""}<div class="small muted">${esc(g.lop || "Chưa chọn lớp")} · ${g.so_buoi} buổi · ${KIEU[g.mo_kieu]}</div></a>`).join("") || '<div class="empty">Chưa có chương trình nào.</div>'}`;
      ACT.khMoi = () => formKhoa(null); return;
    }
    const lop = ov.classes.filter((c) => k.class_ids.includes(c.id)).map((c) => c.name).join(", ");
    main().innerHTML = `<a href="#/t/chuong-trinh" class="small">‹ Chương trình học</a><div class="row between" style="margin:8px 0"><h1 style="margin:0">${esc(k.ten)}</h1><button class="btn btn-sm" data-act="khSua">⚙ Cài đặt</button></div>
      <p class="small muted">${esc(lop || "Chưa chọn lớp")} · ${KIEU[k.mo_kieu]}</p>
      <div class="row" style="margin-bottom:12px"><button class="btn btn-primary" data-act="khBuoi">＋ Thêm 1 buổi</button><button class="btn" data-act="khNhieu">🗓 Tạo nhiều buổi theo lịch</button></div>
      ${k.buoi.map((b) => `<div class="card"><div class="row between"><b>Buổi ${b.so}: ${esc(b.ten)}</b><span class="small muted">${b.mo_luc ? (Date.parse(b.mo_luc) > Date.now() ? "🔒 Mở " : "🔓 Đã mở ") + fmtDT(b.mo_luc) : k.mo_kieu === "theo_ngay" ? '<span style="color:var(--bad)">⚠️ Chưa đặt ngày mở</span>' : "Không đặt ngày"}</span></div>
        <div class="small" style="margin:6px 0">${b.muc.map((e) => `<div>${IC[e.loai]} ${esc(e.ten || TEN[e.loai])}</div>`).join("") || '<span class="muted">Chưa có nội dung</span>'}</div>
        <div class="row between"><span class="small muted">${b.xong}/${k.so_hs} em đã xong</span><button class="btn btn-sm" data-act="khBuoi" data-id="${b.id}">✏️ Soạn buổi</button></div></div>`).join("") || '<div class="empty">Chưa có buổi nào.</div>'}`;
    ACT.khSua = () => formKhoa(k);
    ACT.khBuoi = (nut) => {
      const b = k.buoi.find((x) => x.id === Number(nut.dataset.id)) || null; let muc = b ? b.muc.map((x) => Object.assign({}, x)) : [];
      const bai = ov.assignments.filter((a) => !a.archived && (a.class_ids || []).some((c) => k.class_ids.includes(c))), viet = bv.ds.filter((g) => !g.an && (g.class_ids || []).some((c) => k.class_ids.includes(c)));
      const chon = (ds2, ten, e, i) => `<select class="input" data-ch="khRef" data-i="${i}"><option value="">— Chọn ${ten} —</option>${ds2.map((a) => `<option value="${a.id}" ${a.id === Number(e.ref) ? "selected" : ""}>${esc(a.title || a.tieu_de)}</option>`).join("")}</select>`;
      openSheet(`<h2 style="margin-top:0">${b ? "Buổi " + b.so : "Thêm buổi"}</h2><form data-submit="khBLuu"><div id="khE"></div>
        <div class="grid2"><div class="field"><label class="f">Tên buổi</label><input class="input" name="ten" maxlength="160" required value="${esc(b ? b.ten : "")}" placeholder="Unit 7 – Vocabulary"></div>
        <div class="field"><label class="f">Mở lúc</label><input class="input" type="datetime-local" name="mo" value="${toLocalInput(b ? b.mo_luc : null)}"></div></div>
        <div class="field"><label class="f">Dặn dò</label><textarea class="input" name="mt" rows="2" maxlength="2000">${esc(b ? b.mo_ta : "")}</textarea></div>
        <label class="f">Nội dung buổi học</label><div id="khMuc"></div><div class="row" style="margin:6px 0 10px">${Object.keys(TEN).map((l) => `<button type="button" class="btn btn-sm" data-act="khThem" data-l="${l}">＋ ${IC[l]} ${TEN[l]}</button>`).join("")}</div>
        <p class="small muted">Video: đăng YouTube ở chế độ «Không công khai» hoặc để trên Google Drive (chia sẻ cho người có link), rồi dán link vào đây.</p>
        <label class="check"><input type="checkbox" name="db" checked> Bài tập trong buổi chỉ mở đúng giờ mở buổi</label>
        <button class="btn btn-primary btn-block btn-lg">Lưu buổi</button>${b ? '<button type="button" class="btn btn-danger btn-block" data-act="khXoa" style="margin-top:8px">Xoá buổi này</button>' : ""}</form>`);
      const veMuc = () => { document.getElementById("khMuc").innerHTML = muc.map((e, i) => `<div class="kh-hang"><span class="small" style="align-self:center"><b>${IC[e.loai]} ${TEN[e.loai]}</b></span>
          ${e.loai === "ghi_chu" ? `<input class="input" data-in="khT" data-i="${i}" value="${esc(e.ten || "")}" placeholder="Nội dung ghi chú" style="grid-column:2/4">` : `<input class="input" data-in="khT" data-i="${i}" value="${esc(e.ten || "")}" placeholder="Tên hiện cho học sinh">${e.loai === "bai" ? chon(bai, "bài đã giao", e, i) : e.loai === "bai_viet" ? chon(viet, "bài viết", e, i) : `<input class="input" data-in="khU" data-i="${i}" value="${esc(e.url || "")}" placeholder="https://…" inputmode="url">`}`}
          <button type="button" class="btn btn-sm btn-ghost" data-act="khBo" data-i="${i}" aria-label="Bỏ mục">✕</button></div>`).join(""); };
      ACT["in:khT"] = (el) => { muc[el.dataset.i].ten = el.value; }; ACT["in:khU"] = (el) => { muc[el.dataset.i].url = el.value.trim(); };
      ACT["ch:khRef"] = (el) => { const e = muc[el.dataset.i]; e.ref = Number(el.value) || null; if (!e.ten && el.value) { e.ten = el.selectedOptions[0].textContent; veMuc(); } };
      ACT.khThem = (n) => { muc.push({ loai: n.dataset.l, ten: "", url: "" }); veMuc(); }; ACT.khBo = (n) => { muc.splice(Number(n.dataset.i), 1); veMuc(); };
      ACT.khBLuu = (f) => busy(f.querySelector("button.btn-primary"), async () => { try { const r = await api("t_buoi_luu", { p: { id: b ? b.id : null, khoa_id: k.id, ten: f.ten.value, mo_ta: f.mt.value, mo_luc: fromLocalInput(f.mo.value), muc, dong_bo: f.db.checked } }); closeSheet(); toast(r.dong_bo ? `Đã lưu. ${r.dong_bo} bài tập sẽ mở đúng giờ buổi học.` : "Đã lưu buổi", 3500); route(); } catch (e) { document.getElementById("khE").innerHTML = errBox(e); document.querySelector(".sheet").scrollTop = 0; } });
      ACT.khXoa = (n) => { if (confirm("Xoá buổi này? Bài tập đã giao vẫn còn, chỉ gỡ khỏi chương trình.")) busy(n, async () => { try { await api("t_buoi_xoa", { p_id: b.id }); closeSheet(); route(); } catch (e) { toast(e.message, 4000); } }); };
      veMuc();
    };
    ACT.khNhieu = () => {
      const h = new Date(), iso = `${h.getFullYear()}-${pad(h.getMonth() + 1)}-${pad(h.getDate())}`;
      openSheet(`<h2 style="margin-top:0">🗓 Tạo nhiều buổi theo lịch</h2><form data-submit="khNLuu"><div id="khE"></div><div class="grid2">
        <div class="field"><label class="f">Từ ngày</label><input class="input" type="date" name="tu" value="${iso}" required></div><div class="field"><label class="f">Giờ mở</label><input class="input" type="time" name="gio" value="17:30" required></div></div>
        <div class="field"><label class="f">Học vào thứ</label><div class="row">${[[1, "T2"], [2, "T3"], [3, "T4"], [4, "T5"], [5, "T6"], [6, "T7"], [0, "CN"]].map(([v, t]) => `<label class="check" style="margin-right:8px"><input type="checkbox" name="thu" value="${v}">${t}</label>`).join("")}</div></div>
        <div class="field"><label class="f">Tên các buổi (mỗi dòng 1 buổi)</label><textarea class="input" name="ds" rows="7" required placeholder="Unit 7 – Vocabulary&#10;Unit 7 – Grammar&#10;Unit 7 – Skills"></textarea></div><button class="btn btn-primary btn-block btn-lg">Tạo các buổi</button></form>`);
      ACT.khNLuu = (f) => busy(f.querySelector("button.btn-primary"), async () => {
        try {
          const thu = [...f.querySelectorAll("[name=thu]:checked")].map((x) => Number(x.value)), ten = f.ds.value.split(/\n/).map((x) => x.trim()).filter(Boolean);
          if (!thu.length) throw new Error("Chọn ít nhất một thứ trong tuần."); if (!ten.length) throw new Error("Nhập tên các buổi, mỗi dòng một buổi.");
          const d = new Date(`${f.tu.value}T${f.gio.value}`), ra = [];
          while (ra.length < ten.length) { if (thu.includes(d.getDay())) ra.push({ ten: ten[ra.length], mo_luc: d.toISOString() }); d.setDate(d.getDate() + 1); }
          await api("t_buoi_tao_nhieu", { p_khoa_id: k.id, p_ds: ra }); closeSheet(); toast(`Đã tạo ${ra.length} buổi`); route();
        } catch (e) { document.getElementById("khE").innerHTML = errBox(e); }
      });
    };
  };
})();