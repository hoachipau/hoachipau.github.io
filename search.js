(function(){
if(window.openSearch)return;
var docs=null,loading=null;
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function load(){
if(loading)return loading;
loading=fetch('sitemap.xml').then(function(r){return r.text()}).then(function(x){
var urls=(x.match(/<loc>[^<]+<\/loc>/g)||[]).map(function(l){return l.replace(/<\/?loc>/g,'').replace('https://hoachipau.github.io/','')||'index.html'});
return Promise.all(urls.map(function(u){return fetch(u).then(function(r){return r.ok?r.text():''}).then(function(t){
if(!t)return null;
var d=new DOMParser().parseFromString(t,'text/html');
d.querySelectorAll('script,style,header,nav,footer').forEach(function(e){e.remove()});
var m=d.querySelector('meta[name=description]');
var title=d.title||u,desc=m?m.content:'';
var body=((d.body&&d.body.textContent)||'').replace(/\s+/g,' ');
return {u:u,t:title,d:desc,b:body,nt:norm(title),nd:norm(desc),nb:norm(body)}}).catch(function(){return null})}))
}).then(function(a){docs=a.filter(Boolean)});
loading.catch(function(){loading=null});
return loading}
var box,inp,out;
function build(){
box=document.createElement('div');box.id='srch';
box.setAttribute('role','dialog');box.setAttribute('aria-label','Tìm kiếm');
box.style.cssText='position:fixed;inset:0;z-index:100;background:#000a;display:none;padding:4vh .8rem;overflow:auto';
box.innerHTML='<div style="max-width:640px;margin:0 auto;background:var(--card,#12302b);color:var(--ink,#eef6f3);border-radius:16px;padding:1rem"><div style="display:flex;gap:.5rem"><input type="search" placeholder="Tìm đỉnh, đồ dùng, sơ cứu..." aria-label="Từ khóa" style="flex:1;min-width:0;padding:.6rem .8rem;border-radius:10px;border:1px solid #8886;background:var(--bg,#0b1d1a);color:inherit;font:inherit"><button type="button" style="border:0;border-radius:10px;padding:.5rem .9rem;cursor:pointer;font:inherit">Đóng</button></div><div aria-live="polite" style="margin-top:.6rem"></div></div>';
document.body.appendChild(box);
inp=box.querySelector('input');out=box.querySelector('[aria-live]');
box.querySelector('button').onclick=close;
box.addEventListener('click',function(e){if(e.target===box)close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
inp.addEventListener('input',draw)}
function close(){box.style.display='none'}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function draw(){
if(!docs){out.textContent='Đang tải...';return}
var q=norm(inp.value).trim().split(/\s+/).filter(Boolean);
if(!q.length){out.textContent='Gõ từ khóa, có dấu hoặc không dấu đều được.';return}
var res=[];
docs.forEach(function(p){var sc=0;for(var i=0;i<q.length;i++){var w=q[i],s=(p.nt.indexOf(w)>=0?10:0)+(p.nd.indexOf(w)>=0?4:0)+(p.nb.indexOf(w)>=0?1:0);if(!s)return;sc+=s}
var ph=q.join(' ');if(p.nt.indexOf(ph)>=0)sc+=30;else if(p.nb.indexOf(ph)>=0)sc+=5;res.push([sc,p])});
res.sort(function(a,b){return b[0]-a[0]});
out.innerHTML=res.length?res.slice(0,8).map(function(r){var p=r[1];return '<a href="'+(p.u==='index.html'?'./':p.u)+'" style="display:block;padding:.55rem .2rem;border-bottom:1px solid #8883;text-decoration:none;color:inherit"><b style="color:var(--acc,#f4b942)">'+esc(p.t)+'</b><br><span style="font-size:.85rem;opacity:.8">'+esc((p.d||p.b).slice(0,110))+'</span></a>'}).join(''):'Không thấy kết quả. Thử từ khóa ngắn hơn.'}
window.openSearch=function(){if(!box)build();box.style.display='block';inp.focus();draw();load().then(draw,function(){out.textContent='Không tải được. Kiểm tra mạng rồi thử lại.'})};
})();
