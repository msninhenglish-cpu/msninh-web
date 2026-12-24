/* Ma QR tu ve tren may (khong goi dich vu ngoai) + chuoi VietQR co san so tien, noi dung. Muc C.K hoc phi (23/12/2026).
 * qrMaTran(chu) -> mang 2 chieu true/false ; qrCanvas(chu, px) -> <canvas> ; vietQR({bin, so}, tien, noiDung) -> chuoi EMVCo. */
(function () {
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30], KHOI = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5];   // muc sua loi M, phien ban 1-11
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  const nhan = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
  function daThuc(n) { let p = [1]; for (let i = 0; i < n; i++) { const q = new Array(p.length + 1).fill(0); p.forEach((c, j) => { q[j] ^= c; q[j + 1] ^= nhan(c, EXP[i]); }); p = q; } return p.slice(1); }
  function du(d, g) { const r = new Array(g.length).fill(0); d.forEach((b) => { const f = b ^ r.shift(); r.push(0); g.forEach((c, i) => { r[i] ^= nhan(c, f); }); }); return r; }
  const canChinh = (v) => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, s = v * 4 + 17, b = Math.ceil((s - 13) / (2 * n - 2)) * 2, r = [6]; for (let p = s - 7; r.length < n; p -= b) r.splice(1, 0, p); return r; };
  function tongMa(v) { let k = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; k -= (25 * n - 10) * n - 55; if (v >= 7) k -= 36; } return k >> 3; }
  const MAT_NA = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];

  function qrMaTran(chu) {
    const d = Array.from(new TextEncoder().encode(chu));
    let v = 1; while (v <= 11 && d.length + (v < 10 ? 2 : 3) > tongMa(v) - ECC[v] * KHOI[v]) v++;
    if (v > 11) throw new Error("Nội dung mã QR quá dài.");
    const bit = [], them = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push((x >> i) & 1); };
    them(4, 4); them(d.length, v < 10 ? 8 : 16); d.forEach((b) => them(b, 8));
    const cho = (tongMa(v) - ECC[v] * KHOI[v]) * 8;
    them(0, Math.min(4, cho - bit.length)); while (bit.length % 8) bit.push(0);
    const ma = []; for (let i = 0; i < bit.length; i += 8) ma.push(parseInt(bit.slice(i, i + 8).join(""), 2));
    for (let b = 0xec; ma.length < cho / 8; b ^= 0xec ^ 0x11) ma.push(b);
    // chia khoi + ma sua loi, dan xen
    const nk = KHOI[v], tong = tongMa(v), ngan = nk - (tong % nk), dai = Math.floor(tong / nk), g = daThuc(ECC[v]), ks = [];
    for (let i = 0, k = 0; i < nk; i++) { const x = ma.slice(k, k + dai - ECC[v] + (i < ngan ? 0 : 1)); k += x.length; ks.push({ x, e: du(x, g) }); }
    const ra = [];
    for (let i = 0; i <= dai - ECC[v]; i++) ks.forEach((k) => { if (i < k.x.length) ra.push(k.x[i]); });
    for (let i = 0; i < ECC[v]; i++) ks.forEach((k) => ra.push(k.e[i]));
    // ve
    const S = v * 4 + 17, M = Array.from({ length: S }, () => new Array(S).fill(false)), C = Array.from({ length: S }, () => new Array(S).fill(false));
    const dat = (x, y, b) => { M[y][x] = !!b; C[y][x] = true; };
    for (let i = 0; i < S; i++) { dat(6, i, i % 2 === 0); dat(i, 6, i % 2 === 0); }
    [[3, 3], [S - 4, 3], [3, S - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, r = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < S && y >= 0 && y < S) dat(x, y, r !== 2 && r !== 4); } });
    const cc = canChinh(v), n = cc.length;
    cc.forEach((x, i) => cc.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) dat(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const dinhDang = (mn) => {
      const x = mn; let r = x; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >> 9) * 0x537);   // muc M = 00
      const b = ((x << 10) | r) ^ 0x5412, o = (i) => (b >> i) & 1;
      for (let i = 0; i <= 5; i++) dat(8, i, o(i)); dat(8, 7, o(6)); dat(8, 8, o(7)); dat(7, 8, o(8)); for (let i = 9; i < 15; i++) dat(14 - i, 8, o(i));
      for (let i = 0; i < 8; i++) dat(S - 1 - i, 8, o(i)); for (let i = 8; i < 15; i++) dat(8, S - 15 + i, o(i)); dat(8, S - 8, 1);
    };
    dinhDang(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const a = S - 11 + (i % 3), c = Math.floor(i / 3); dat(a, c, (b >> i) & 1); dat(c, a, (b >> i) & 1); } }
    let i = 0;
    for (let p = S - 1; p >= 1; p -= 2) { if (p === 6) p = 5; for (let t = 0; t < S; t++) for (let j = 0; j < 2; j++) { const x = p - j, y = ((p + 1) & 2) === 0 ? S - 1 - t : t; if (!C[y][x] && i < ra.length * 8) { M[y][x] = ((ra[i >> 3] >> (7 - (i & 7))) & 1) === 1; i++; } } }
    const doi = (m) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!C[y][x] && MAT_NA[m](x, y) === 0) M[y][x] = !M[y][x]; };
    const phat = () => {
      let t = 0, den = 0;
      for (let k = 0; k < 2; k++) for (let y = 0; y < S; y++) { let run = 0, mau = null, h = ""; for (let x = 0; x < S; x++) { const b = k ? M[x][y] : M[y][x]; h += b ? 1 : 0; if (b === mau) { run++; if (run === 5) t += 3; else if (run > 5) t++; } else { mau = b; run = 1; } } for (const mau2 of ["10111010000", "00001011101"]) for (let q = h.indexOf(mau2); q >= 0; q = h.indexOf(mau2, q + 1)) t += 40; }
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (M[y][x]) den++; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) t += 3; }
      return t + Math.floor(Math.abs(den * 20 - S * S * 10) / (S * S)) * 10;
    };
    let tot = 0, it = Infinity;
    for (let m = 0; m < 8; m++) { doi(m); dinhDang(m); const p = phat(); if (p < it) { it = p; tot = m; } doi(m); }
    doi(tot); dinhDang(tot);
    return M;
  }
  function qrCanvas(chu, px) {
    const M = qrMaTran(chu), n = M.length + 8, o = Math.max(3, Math.floor((px || 480) / n)), c = document.createElement("canvas");
    c.width = c.height = n * o; const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "#000";
    M.forEach((h, i) => h.forEach((b, j) => { if (b) x.fillRect((j + 4) * o, (i + 4) * o, o, o); }));
    return c;
  }
  const tlv = (ma, gt) => ma + String(gt.length).padStart(2, "0") + gt;
  function crc(s) { let c = 0xffff; for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff; } return c.toString(16).toUpperCase().padStart(4, "0"); }
  function vietQR(nh, tien, noiDung) {
    const nd = String(noiDung || "").replace(/[^A-Za-z0-9 ]/g, " ").replace(/\s+/g, " ").trim().slice(0, 50);
    const s = tlv("00", "01") + tlv("01", "12") + tlv("38", tlv("00", "A000000727") + tlv("01", tlv("00", nh.bin) + tlv("01", nh.so)) + tlv("02", "QRIBFTTA"))
      + tlv("53", "704") + tlv("54", String(Math.round(tien))) + tlv("58", "VN") + (nd ? tlv("62", tlv("08", nd)) : "") + "6304";
    return s + crc(s);
  }
  Object.assign(window, { qrMaTran, qrCanvas, vietQR });
})();
