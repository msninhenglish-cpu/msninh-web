/* App On thi vao 10: luu vo app de mo nhanh, va nhan thong bao day.
 * Khong bao gio luu du lieu hoc sinh: chi luu tep cung nguon, bo qua moi loi goi may chu. */
"use strict";
const KHO = "on10-v1";
const VO = ["./", "on10.css?v=1", "on10.js?v=1", "icon-192.png", "app.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(KHO).then((c) => c.addAll(VO)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // chi don kho cu cua app nay, khong dung toi kho cua trang khac tren msninh.vn
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("on10-") && k !== KHO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Uu tien mang de luon co ban moi; mat mang moi dung ban da luu
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((k) => {
    if (k.ok) { const b = k.clone(); e.waitUntil(caches.open(KHO).then((c) => c.put(r, b))); }
    return k;
  }).catch(() => caches.open(KHO).then((c) => c.match(r)).then((k) => k || Response.error())));
});
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) { /* thong bao trong */ }
  e.waitUntil(self.registration.showNotification(d.tieu_de || "Ôn thi vào 10", {
    body: d.noi_dung || "Em mở app xem bài hôm nay nhé.", icon: "icon-192.png", tag: d.loai || "on10", data: { mo: d.mo || "#/" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const mo = String((e.notification.data || {}).mo || "#/");
  const url = new URL(mo.startsWith("#/") ? mo : "#/", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((ds) => {
    const c = ds.find((x) => x.url.startsWith(self.registration.scope));
    return c ? c.navigate(url).then((w) => w && w.focus()) : self.clients.openWindow(url);
  }));
});
