(function(){
if(!window.__gd){window.__gd=1;var l=document.createElement('link');l.rel='stylesheet';l.href='giaodien.css';document.head.appendChild(l)}
if(!window.__cb){window.__cb=1;var k=document.createElement('script');k.src='canhbao.js';document.head.appendChild(k)}
var G=[['⛰️ Đỉnh núi',[['dinh.html','Chi tiết từng đỉnh'],['hoachipau.html','🌸 Hoa chi pâu'],['sochinhphuc.html','Sổ chinh phục'],['lich.html','Lịch mùa'],['banco.html','Bản đồ'],['goiy.html','Đỉnh nào hợp với bạn?'],['sosanh.html','So sánh 2 đỉnh'],['kinhnghiem.html','Bài trải nghiệm']]],
['🎒 Chuẩn bị',[['chuanbi.html','Chuẩn bị chi tiết'],['dodung.html','Danh sách đồ'],['tinh.html','Tính chuyến đi'],['lichtrinh.html','Lịch trình, phiếu báo'],['tetduong.html',(function(d){return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=3)?'Đi đâu dịp 1/1':'Đỉnh đẹp tháng 1'})(new Date())]]],
['🛟 An toàn',[['antoan.html','An toàn và sơ cứu'],['faq.html','Hỏi đáp'],['thuatngu.html','Thuật ngữ']]],
['🎮 Vui chơi',[['game.html','Game leo núi'],['khinhkhicau.html','Khinh khí cầu'],['sinhton.html','Sinh tồn trên núi'],['dovui.html','Đố vui'],['ghep.html','Ghép độ cao'],['thiep.html','Tạo thiệp'],['./#guianh','📷 Gửi ảnh']]]];
function run(){
var h=document.querySelector('header');if(!h)return;
var box=h.querySelector('nav')||h.querySelector(':scope > span');if(!box||box.getAttribute('data-mn'))return;
box.setAttribute('data-mn','1');
var keep=box.querySelector('#tg');
var here=location.pathname.split('/').pop();
var html='<a href="./" class="mhome">Trang chủ</a>';
G.forEach(function(g){html+='<details><summary><span class="mi">'+g[0].slice(0,g[0].indexOf(' '))+' </span>'+g[0].slice(g[0].indexOf(' ')+1)+' ▾</summary><div>'+g[1].map(function(x){return '<a href="'+x[0]+'"'+(x[0]===here?' aria-current="page"':'')+'>'+x[1]+'</a>'}).join('')+'</div></details>'});
html+='<a href="en.html" lang="en">EN</a>';
box.innerHTML=html;if(keep)box.appendChild(keep);
var sb=document.createElement('button');sb.type='button';sb.textContent='🔍';sb.setAttribute('aria-label','Tìm kiếm');sb.title='Tìm kiếm';sb.style.cssText='background:none;border:0;color:inherit;cursor:pointer;font:inherit;padding:.25rem .4rem';
sb.onclick=function(){if(window.openSearch)return openSearch();var c=document.createElement('script');c.src='search.js';c.onload=function(){openSearch()};document.head.appendChild(c)};
box.appendChild(sb);
var st=document.createElement('style');
st.textContent='header{z-index:60!important}header [data-mn]{display:flex!important;flex-wrap:wrap;gap:.35rem;align-items:center}header [data-mn]>a,header [data-mn] summary{margin:0!important;padding:.3rem .6rem;border-radius:999px;cursor:pointer;color:var(--ink,#eef6f3);text-decoration:none;font-size:.92rem;list-style:none;white-space:nowrap}header [data-mn] summary::-webkit-details-marker{display:none}header [data-mn]>a:hover,header [data-mn] summary:hover,header [data-mn] details[open] summary{background:#8883}header [data-mn] details:not([open])>div{display:none}@media(max-width:360px){html body header [data-mn]{gap:0!important}html body header [data-mn]>a,html body header [data-mn] summary{font-size:.74rem!important;padding:.2rem .1rem!important}html body header [data-mn]>button{padding:.2rem .1rem!important}}header [data-mn] details{position:relative}header [data-mn] details>div{position:absolute;right:0;top:calc(100% + .4rem);min-width:13rem;background:var(--card,#12302b);border:1px solid #8885;border-radius:12px;padding:.35rem;box-shadow:0 10px 30px #0008;z-index:50}header [data-mn] details>div a{display:block;margin:0!important;padding:.5rem .7rem;border-radius:8px;color:var(--ink,#eef6f3);text-decoration:none;font-size:.95rem}header [data-mn] details>div a:hover,header [data-mn] a[aria-current=page]{background:#8883;color:var(--acc,#f4b942)}@media(max-width:700px){header [data-mn] details{position:static}header [data-mn] details>div{left:.6rem;right:.6rem;top:100%}header [data-mn]>a,header [data-mn] summary{padding:.25rem .45rem;font-size:.85rem}}';
st.textContent+='@media(max-width:700px){header{padding:.45rem .6rem!important;gap:.25rem!important}header [data-mn]{gap:.1rem;width:100%;justify-content:space-between}header [data-mn] .mi,header [data-mn] .mhome{display:none}header [data-mn]>a,header [data-mn] summary{padding:.2rem .3rem}}';document.head.appendChild(st);
var ds=box.querySelectorAll('details');
ds.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)ds.forEach(function(o){if(o!==d)o.open=false})})});
document.addEventListener('click',function(e){ds.forEach(function(d){if(d.open&&!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')ds.forEach(function(d){d.open=false})});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
