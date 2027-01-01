const paths={
'home':'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
'menu':'<path d="M4 6h16M4 12h16M4 18h16"/>',
'chevron-left':'<path d="m15 6-6 6 6 6"/>',
'headphones':'<path d="M3 13v-2a9 9 0 0 1 18 0v2M3 13h4v7H3zm14 0h4v7h-4z"/>',
'stethoscope':'<path d="M5 3v6a5 5 0 0 0 10 0V3M3 3h4m6 0h4M10 14v2a5 5 0 0 0 10 0"/><circle cx="20" cy="13" r="2"/>',
'user-plus':'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m4-13v8m-4-4h8"/>',
'languages':'<path d="M3 5h12M9 3v2m3 0c0 7-4 11-9 13m2-9c2 4 5 7 9 9m1 3 4-12 4 12m-7-4h6"/>',
'messages-square':'<path d="M3 4h14v10H8l-5 4zM17 8h4v12l-4-3h-7v-3"/>',
'user':'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
'users':'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6m2 3a6 6 0 0 1 4 6"/>',
'pencil':'<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>',
'arrow-left':'<path d="m12 5-7 7 7 7M5 12h15"/>',
'map-pin':'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
'phone':'<path d="M6 3 3 6c0 7 8 15 15 15l3-3-5-4-3 3c-3-1-6-4-7-7l3-3z"/>',
'phone-call':'<path d="M6 3 3 6c0 7 8 15 15 15l3-3-5-4-3 3c-3-1-6-4-7-7l3-3zM14 4a7 7 0 0 1 6 6"/>',
'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
'calendar':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
'map':'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
'droplets':'<path d="M8 3s-5 6-5 10a5 5 0 0 0 10 0C13 9 8 3 8 3zm9 5s-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8z"/>',
'alert-triangle':'<path d="m12 3 10 18H2zM12 9v5m0 3v1"/>',
'heart':'<path d="M20 8c0 5-8 12-8 12S4 13 4 8a5 5 0 0 1 8-3 5 5 0 0 1 8 3z"/>',
'heart-pulse':'<path d="M20 8c0 5-8 12-8 12S4 13 4 8a5 5 0 0 1 8-3 5 5 0 0 1 8 3zM5 12h4l2-4 3 8 2-4h4"/>',
'pill':'<path d="M5 19a5 5 0 0 1 0-7l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7 0zM8 9l7 7"/>',
'bookmark':'<path d="M6 3h12v18l-6-4-6 4z"/>',
'chevron-down':'<path d="m6 9 6 6 6-6"/>','chevron-right':'<path d="m9 6 6 6-6 6"/>',
'file-text':'<path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7"/>',
'clipboard-list':'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6m-6 5h6"/>',
'test-tube-2':'<path d="m14 3 7 7m-5-5L5 16a4 4 0 0 0 6 6L22 11M8 13l5 5"/>',
'scan':'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
'bell':'<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
'globe':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 1 0 18 16 16 0 0 1 0-18z"/>',
'moon':'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
'shield':'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/>',
'shield-check':'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',
'hash':'<path d="M9 3 7 21m10-18-2 18M3 9h18M3 15h18"/>',
'copy':'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H4v13h4"/>',
'smartphone':'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
'log-out':'<path d="M10 4H4v16h6m4-12 4 4-4 4m-6-4h10"/>',
'trash-2':'<path d="M4 6h16M9 6V3h6v3M7 6l1 15h8l1-15M10 10v7m4-7v7"/>',
'house':'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
'share-2':'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-4m-6 6 6 4"/>',
'badge-check':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
'hospital':'<path d="M5 21V3h14v18M2 21h20M9 8h6m-3-3v6m-3 10v-6h6v6"/>',
'building-2':'<path d="M4 21V4h12v17m0-12h4v12M2 21h20M8 8h4m-4 4h4m-4 4h4"/>',
'message-circle':'<path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5z"/>',
'refresh-cw':'<path d="M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5m-4 7a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/>',
'calendar-check':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
'scan':'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'
};
function icons(){document.querySelectorAll('[data-lucide]').forEach(e=>{let ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class',(e.getAttribute('class')||'')+' ico');s.setAttribute('aria-hidden','true');for(let a of ['style','width','height','id'])if(e.hasAttribute(a))s.setAttribute(a,e.getAttribute(a));if(e.hasAttribute('width')&&!e.hasAttribute('height'))s.setAttribute('height',e.getAttribute('width'));s.innerHTML=paths[e.dataset.lucide]||paths['file-text'];e.replaceWith(s)})}

icons();
const $=id=>document.getElementById(id), set=(id,v)=>{if($(id))$(id).textContent=String(v??'')};
const query=new URLSearchParams(location.search),doctorId=query.get('id'),gov=query.get('governorate');
let doctor=null;
function message(t){const n=$('toast');n.textContent=t;n.classList.add('show');clearTimeout(n.timer);n.timer=setTimeout(()=>n.classList.remove('show'),2800)}
function box(label,value){const a=document.createElement('div');a.className='detail-box';const l=document.createElement('div');l.className='detail-label';l.textContent=label;const v=document.createElement('span');v.className='detail-value';v.textContent=value||'غير متاح';a.append(l,v);return a}
function chips(id,items,cls){const el=$(id);el.replaceChildren();if(!items.length){const s=document.createElement('span');s.className='empty';s.textContent='غير متاح';el.append(s);return}items.forEach(x=>{const s=document.createElement('span');s.className=cls;s.textContent=typeof x==='string'?x:String(x?.name||x?.label||'');el.append(s)})}
function savedList(){try{return JSON.parse(localStorage.getItem('md-live-saved')||'[]')}catch{return []}}
function isSaved(){return savedList().some(x=>String(x.id)===doctorId&&x.governorate===gov)}
function syncSave(){ $('save-btn').classList.toggle('saved',isSaved()) }
function phone(){let p=String(doctor?.phone||'').replace(/[^0-9+]/g,'');if(p.startsWith('00'))p='+'+p.slice(2);if(p.startsWith('0'))p='+20'+p.slice(1);if(!/^\+?[0-9]{8,15}$/.test(p))return '';return p}
$('back-btn').onclick=()=>location.href='index.html';
$('share-btn').onclick=async()=>{try{if(navigator.share)await navigator.share({title:'ملف الطبيب',url:location.href});else{await navigator.clipboard.writeText(location.href);message('تم نسخ الرابط')}}catch(e){if(e.name!=='AbortError')message('تعذرت مشاركة الرابط')}};
$('call-btn').onclick=()=>{const p=phone();if(p)location.href='tel:'+p;else message('رقم التواصل غير متاح')};
$('whatsapp-btn').onclick=()=>{const p=phone();if(p)window.open('https://wa.me/'+p.replace(/\D/g,''),'_blank','noopener,noreferrer');else message('رقم التواصل غير متاح')};
$('save-btn').onclick=()=>{if(!doctor)return;let a=savedList();if(isSaved())a=a.filter(x=>String(x.id)!==doctorId||x.governorate!==gov);else a.push({id:doctorId,governorate:gov,name:doctor.name,specialty:doctor.specialty});localStorage.setItem('md-live-saved',JSON.stringify(a));syncSave();message(isSaved()?'تم حفظ الطبيب في هذا المتصفح':'تمت إزالة الطبيب من المحفوظات')};
function showDoctor(d){
 doctor=d;set('doctor-name',d.name);set('doctor-specialty',d.specialty||'غير محدد');set('doctor-location',gov);
 set('avatar-initials',String(d.name||'طبيب').trim().split(' ').slice(0,2).map(w=>w[0]||'').join(' '));
 set('experience','—');set('governorates-count','—');set('clinics-count',d.clinic?'١':'—');
 $('verification-badge').hidden=false;set('verification-text','ملف منشور');
 $('basic-details').replaceChildren(box('الاسم',d.name),box('التخصص',d.specialty),box('المحافظة',gov));
 chips('governorates-list',[gov],'chip-value');chips('hospitals-list',Array.isArray(d.hospitals)?d.hospitals:[],'chip-value');
 chips('insurance-list',Array.isArray(d.insurances)?d.insurances:[],'insurance');
 const clinics=$('clinics-list');clinics.replaceChildren();const c=document.createElement('div');c.className='clinic';const title=document.createElement('h3');title.textContent=d.clinic||'العيادة غير محددة';c.append(title);const loc=document.createElement('div');loc.className='clinic-line';loc.textContent=gov;c.append(loc);clinics.append(c);
 set('doctor-about','النبذة غير متاحة في دليل الأطباء المنشور.');$('contact-details').replaceChildren(box('الهاتف',d.phone||'غير متاح'));$('social-list').replaceChildren();
 $('call-btn').disabled=$('whatsapp-btn').disabled=!phone();syncSave();$('loading-note').classList.add('hidden');
}
async function load(){
 if(!/^\d+$/.test(doctorId||'')||!gov||gov.length>100){set('doctor-name','رابط الملف غير صالح');set('loading-note','ارجع لدليل الأطباء واختار الملف من جديد.');return}
 try{const r=await fetch('https://cloud1.pulseclinic.site/mobileserver/active-doctors.php?'+new URLSearchParams({governorate:gov}),{cache:'no-store'});const j=await r.json();if(!r.ok||!j.success||!Array.isArray(j.doctors))throw Error();const d=j.doctors.find(x=>String(x.id)===doctorId);if(!d){set('doctor-name','الملف غير متاح');set('loading-note','الطبيب غير موجود في الدليل المنشور لهذه المحافظة.');return}showDoctor(d)}
 catch(e){set('doctor-name','تعذر تحميل الملف');set('loading-note','تعذر الاتصال بالسيرفر. ');const b=document.createElement('button');b.textContent='إعادة المحاولة';b.onclick=load;$('loading-note').append(b)}
}
load();
