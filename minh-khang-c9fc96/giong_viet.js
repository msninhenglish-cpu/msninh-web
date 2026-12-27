/* Co giao mien Bac / mien Nam: ten file giong = ma bam cua cau doc. GV (danh sach file da co) nam trong ds_giong.js do dong_goi_app.py ghi ra. */
const sachCau=t=>t.replace(/[«»]/g,'').replace(/\s+/g,' ').trim().normalize('NFC');
const bamCau=t=>{t=sachCau(t);let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (b>>>0).toString(16).padStart(8,'0')+(a>>>0).toString(16).padStart(8,'0')};
const COGIAO={bac:{ten:'Cô giáo miền Bắc',chao:'Chào con, cô là cô giáo miền Bắc!'},nam:{ten:'Cô giáo miền Nam',chao:'Chào con, cô là cô giáo miền Nam nè!'}};
/* hinh co giao: Bac = ao dai hong, toc bui; Nam = ao ba ba xanh, non la */
const hinhCo=k=>`<img class="hco" src="co_${k}.webp" alt="">`;
if(typeof module!=='undefined')module.exports={bamCau,sachCau,COGIAO};
