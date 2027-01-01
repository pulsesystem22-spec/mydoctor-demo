'use strict';
let liveGov='السويس', liveRequest=0;
function escapeLive(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const govSelect=document.getElementById('live-governorate');
const govs=['السويس','القاهرة','الجيزة','الإسكندرية','الإسماعيلية','بورسعيد','الشرقية','الدقهلية','المنوفية','القليوبية','الغربية','البحيرة','كفر الشيخ','دمياط','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','جنوب سيناء','شمال سيناء','الوادي الجديد','مطروح'];
govs.forEach(g=>{const o=document.createElement('option');o.value=g;o.textContent=g;govSelect.append(o)});
async function loadLiveDirectory(g){
 const n=++liveRequest;liveGov=g;cat='الكل';docs.splice(0);render();
 const status=document.getElementById('live-status');status.textContent='جاري تحميل دليل الأطباء من السيرفر…';
 try{
 const res=await fetch('https://cloud1.pulseclinic.site/mobileserver/active-doctors.php?'+new URLSearchParams({governorate:g}),{cache:'no-store'});
 const data=await res.json();if(!res.ok||!data.success||!Array.isArray(data.doctors))throw new Error('directory unavailable');
 if(n!==liveRequest)return;
 data.doctors.forEach(d=>{if(!d||!Number.isInteger(Number(d.id))||!d.name)return;const name=String(d.name);docs.push([name,String(d.specialty||'غير محدد'),String(d.clinic||((d.hospitals||[])[0])||''),'#2563eb',name.trim().split(' ').slice(0,2).map(x=>x[0]).join(' '),String(d.id)])});
 status.textContent='بيانات مباشرة من السيرفر · '+docs.length.toLocaleString('ar-EG')+' طبيب';render();
 }catch(e){if(n!==liveRequest)return;status.textContent='تعذر الاتصال بالسيرفر. غيّر المحافظة أو أعد المحاولة. ';const b=document.createElement('button');b.textContent='إعادة المحاولة';b.className='skip';b.onclick=()=>loadLiveDirectory(g);status.append(b)}
}
govSelect.onchange=()=>loadLiveDirectory(govSelect.value);loadLiveDirectory(govSelect.value);
