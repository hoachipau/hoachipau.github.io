const M=[
{id:"fansipan",n:"Fansipan",h:"3.143 m",lat:22.3033,lng:103.775,lv:"o",r:"Sa Pa, Lào Cai",d:"2 ngày 1 đêm",km:"~11 km một chiều (cung Trạm Tôn)",
perm:"Cần giấy phép của Vườn quốc gia Hoàng Liên; đi theo tour thì công ty lo giấy phép.",
s:[1,1,2,2,2,0,0,0,2,2,2,1],best:"Tháng 3–5 và 9–11",
route:["Ngày 1: xe lên Trạm Tôn (~1.900 m), đi bộ qua rừng già, nghỉ trưa ~2.200 m, cắm trại ở ~2.800 m.","Ngày 2: dậy sớm lên đỉnh 3.143 m ngắm bình minh, xuống lại Trạm Tôn hoặc đi cáp treo."],
cost:"Tour 2 ngày 1 đêm thường khoảng 2,75–2,95 triệu đồng/người; thuê porter riêng khoảng 200.000 đồng (theo các trang du lịch).",
note:"Có cả cung Sín Chải khó hơn. Mùa mưa (tháng 6–8) đường trơn, nhiều mây mù."},
{id:"pusilung",n:"Pu Si Lung",h:"~3.076 m",lat:22.633,lng:102.783,lv:"r",r:"Mường Tè, Lai Châu",d:"3–4 ngày",km:"60+ km cả đi lẫn về",
perm:"Cần giấy phép của đồn biên phòng (Pa Vệ Sử) vì sát biên giới Việt – Trung.",
s:[1,1,2,2,1,0,0,0,1,2,2,1],best:"Mùa khô, tránh mưa lớn",
route:["Đi qua suối Nậm Sì Lường, cắm trại ven suối, vượt nhiều dốc dài.","Đoạn lên đỉnh từ cột mốc 42 là phần dốc và mệt nhất, nhiều chỗ đường hẹp một bên là vực.","Dọc đường không có quán ăn, phải mang đủ lương thực."],
cost:"Chưa có mức giá công khai ổn định, nên hỏi trực tiếp đơn vị dẫn tour.",
note:"Độ cao ghi 3.076 m hoặc 3.083 m tuỳ nguồn. Chỉ nên đi khi đã có kinh nghiệm."},
{id:"putaleng",n:"Putaleng",h:"3.049 m",lat:22.38,lng:103.6,lv:"r",r:"Tam Đường, Lai Châu",d:"2–3 ngày",km:"16+ km một chiều (cung Sì Thâu Chải)",
perm:"Thường cần xin phép địa phương hoặc đi qua đơn vị có hướng dẫn viên.",
s:[0,1,2,2,1,0,0,0,1,2,1,0],best:"Tháng 3 (mùa đỗ quyên) và mùa thu",
route:["Có cung Tà Lèng và cung Sì Thâu Chải; cung Sì Thâu Chải dài, nhiều đoạn dốc gắt, có chỗ phải đu dây, trèo thang.","Một số tour ngủ lán ở độ cao ~2.500 m rồi lên đỉnh."],
cost:"Giá thay đổi theo tour, nên hỏi trực tiếp.",
note:"Một số nguồn ghi 3.096 m. Rừng nguyên sinh, rêu phong và rừng trúc."},
{id:"kyquansan",n:"Ky Quan San",h:"3.046 m",lat:22.5,lng:103.72,lv:"o",r:"Bát Xát, Lào Cai",d:"3 ngày 2 đêm",km:"~30–32 km cả đi lẫn về",
perm:"Thường đi qua dịch vụ địa phương có hướng dẫn viên và porter.",
s:[1,2,2,2,1,0,0,0,1,2,2,1],best:"Mùa xuân (đỗ quyên) và mùa thu",
route:["Đi qua rừng nguyên sinh, rừng trúc và vách đá phủ rêu, có chỗ phải bám đá, bám cây.","Ngủ lán ở độ cao lớn, bình minh trên đỉnh có biển mây."],
cost:"Giá thay đổi theo đoàn.",
note:"Còn gọi là Bạch Mộc Lương Tử, mức khó 4/5 theo một số nguồn."},
{id:"talienson",n:"Tả Liên Sơn",h:"~2.996 m",lat:22.33,lng:103.7,lv:"o",r:"Tam Đường, Lai Châu",d:"2 ngày 1 đêm",km:"",
perm:"Nên hỏi địa phương trước khi đi.",
s:[0,1,2,2,1,0,0,0,1,2,2,0],best:"Mùa khô",
route:["Đỉnh cao nhất Lai Châu, cảnh quan rộng thoáng, nhiều mây núi."],
cost:"Chưa có giá công khai ổn định.",note:"Thông tin còn ít, hãy nhờ hướng dẫn viên địa phương."},
{id:"tachinhu",n:"Tả Chì Nhù",h:"2.979 m",lat:21.55,lng:104.3,lv:"o",r:"Trạm Tấu, Yên Bái (cũ)",d:"2 ngày 1 đêm",km:"",
perm:"Hỏi địa phương.",s:[1,1,1,2,1,0,0,0,1,2,2,2],best:"Cuối thu, đông",
route:["Cuối thu có hoa tử cầu nở, đêm lạnh cần áo chắn gió và áo giữ nhiệt."],
cost:"Chưa có giá công khai ổn định.",note:"Nhóm 6–12 người được khuyên là phù hợp."},
{id:"chuva",n:"Chu Va",h:"Chưa rõ độ cao",lat:22.3,lng:103.56,lv:"r",r:"Tam Đường, Lai Châu",d:"3 ngày",km:"",
perm:"Hỏi địa phương.",s:[0,1,2,2,1,0,0,0,1,2,1,0],best:"Mùa khô",
route:["Địa hình hiểm trở, chỉ dành cho người có kinh nghiệm."],
cost:"Chưa có giá công khai ổn định.",note:"Vị trí trên bản đồ chỉ là gần đúng."},
{id:"taxua",n:"Tà Xùa",h:"2.865 m",lat:21.32,lng:104.45,lv:"g",r:"Sơn La",d:"1–2 ngày",km:"Sống lưng khủng long ~1,5 km",
perm:"Thường không cần giấy phép đặc biệt cho các điểm ngắm mây.",
s:[2,2,1,0,0,0,0,0,0,2,2,2],best:"Tháng 11 đến tháng 2 (săn mây từ tháng 10 đến tháng 3)",
route:["Sống lưng khủng long là đoạn mòn khoảng 1,5 km, nổi tiếng ngắm mây.","Ngoài ra có đỉnh Gió, cây táo mèo cô đơn, thảo nguyên Tà Xùa và chè cổ thụ."],
cost:"Có thể đi tự túc, chi phí chủ yếu là xe và homestay.",note:"Dễ tiếp cận, hợp với người mới."},
{id:"laothan",n:"Lảo Thẩn",h:"~2.860 m",lat:22.65,lng:103.63,lv:"g",r:"Y Tý, Bát Xát, Lào Cai",d:"1–2 ngày",km:"",
perm:"Thường đi cùng người dẫn đường địa phương.",
s:[1,2,2,2,1,0,0,0,1,2,2,1],best:"Mùa xuân và mùa săn mây",
route:["Cung đường khá dễ so với độ cao, hợp người mới và gia đình.","Từ đỉnh ngắm biển mây lúc bình minh."],
cost:"Giá thay đổi theo dịch vụ địa phương.",note:"Còn gọi Hâu Pông San (tên người Mông)."},
{id:"ngoclinh",n:"Ngọc Linh",h:"2.598 m",lat:15.069,lng:107.975,lv:"o",r:"Kon Tum – Quảng Nam",d:"2–3 ngày",km:"",
perm:"Hỏi chính quyền địa phương và đơn vị dẫn tour.",s:[2,2,2,1,0,0,0,0,0,1,1,1],best:"Tháng 1–4 (đỡ mưa)",
route:["Đi qua suối dốc, đá phủ rêu trơn trượt trong rừng sâu."],
cost:"Chưa có giá công khai ổn định.",note:"Nơi sinh sống của sâm Ngọc Linh."},
{id:"tananghd",n:"Tà Năng – Phan Dũng",h:"50–60 km",lat:11.62,lng:108.15,lv:"o",r:"Lâm Đồng – Ninh Thuận – Bình Thuận",d:"2–3 ngày",km:"khoảng 50–55 km",
perm:"Thường đi theo tour hoặc có người dẫn đường.",
s:[2,2,1,1,0,0,0,0,2,2,1,2],best:"Tháng 12–2 và mùa cỏ xanh tháng 9–10",
route:["Bắt đầu từ Tà Năng (Đức Trọng, Lâm Đồng), đi qua rừng thông, đồi cỏ và suối.","Kết thúc ở xã Phan Dũng, Tuy Phong, Bình Thuận. Độ cao giảm từ ~1.100 m xuống ~500 m.","Mùa mưa đường trơn, nhiều bùn."],
cost:"Có tour từ TP.HCM và Đà Lạt, giá tuỳ đơn vị.",note:"Mùa cỏ cháy khoảng tháng 1–5, mùa cỏ xanh khoảng tháng 9–10."},
{id:"badien",n:"Núi Bà Đen",h:"986 m",lat:11.3733,lng:106.1717,lv:"g",r:"Tây Ninh",d:"Trong ngày",km:"",
perm:"Không cần.",s:[2,2,2,1,0,0,0,0,0,1,2,2],best:"Mùa khô (tháng 11–4)",
route:["Đỉnh cao nhất Nam Bộ, có cả cáp treo và đường bộ lên chùa Bà."],
cost:"Vé cáp treo và phí vào tham quan tuỳ thời điểm.",note:"Hợp để tập thể lực trước khi thử các cung dài."}
];
const LV={r:["Rất khó","#ef6a5b"],o:["Khó","#f39c4a"],g:["Dễ – trung bình","#5cc08a"]};
const CSS=":root{--bg:#0b1d1a;--card:#12302b;--ink:#eef6f3;--mut:#a8c2ba;--acc:#f4b942}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}a{color:var(--acc)}header{background:#0b1d1af2;display:flex;gap:1rem;justify-content:space-between;flex-wrap:wrap;padding:.7rem 1.2rem}header a{color:var(--ink);text-decoration:none;margin-right:1rem}main{max-width:1100px;margin:0 auto;padding:2rem 1.2rem}h1{font-size:2rem;margin:.2rem 0}.sub{color:var(--mut)}.badge{display:inline-block;color:#1a1a1a;font-size:.75rem;font-weight:700;padding:.15rem .6rem;border-radius:999px}.foot{color:var(--mut);font-size:.85rem;border-top:1px solid #2c5a51;margin-top:2rem;padding-top:1rem}";
function head(){return '<header><b>⛰️ Trekking Việt Nam</b><span><a href="./">Trang chủ</a><a href="dinh.html">Chi tiết đỉnh</a><a href="lich.html">Lịch mùa</a><a href="banco.html">Bản đồ</a><a href=\"chuanbi.html\">Chuẩn bị</a><a href=\"dodung.html\">Đồ cần mang</a><a href=\"faq.html\">Hỏi đáp</a><a href=\"tinh.html\">Công cụ</a></span></header>'}
function renderPeak(id){
const x=M.find(o=>o.id===id);if(!x)return;
document.getElementById('h').innerHTML=head();
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'.box{background:var(--card);border-radius:14px;padding:1rem 1.2rem;margin:1rem 0}.box h3{margin:.2rem 0;color:var(--acc)}.m{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;margin:.5rem 0}.m span{text-align:center;font-size:.75rem;padding:.35rem 0;border-radius:6px;color:#111}</style>');
const CL=['#ef6a5b88','#f4b942','#5cc08a'],LB=['Nên tránh','Được','Đẹp'];
const mo=x.s.map((v,i)=>'<span style="background:'+CL[v]+'" title="'+LB[v]+'">T'+(i+1)+'</span>').join('');
document.getElementById('m').innerHTML='<p><a href="dinh.html">← Tất cả đỉnh núi</a></p><h1>'+x.n+'</h1><p class="sub"><span class="badge" style="background:'+LV[x.lv][1]+'">'+LV[x.lv][0]+'</span> · '+x.h+' · '+x.r+'</p>'
+'<div class="box"><h3>Tổng quan</h3><p>Thời gian: <b>'+x.d+'</b>'+(x.km?'<br>Quãng đường: <b>'+x.km+'</b>':'')+'<br>Mùa nên đi: <b>'+x.best+'</b></p><div class="m">'+mo+'</div><small class="sub">Xanh: đẹp · Vàng: được · Đỏ nhạt: nên tránh (tham khảo)</small></div>'
+'<div class="box"><h3>Lộ trình</h3><ul>'+x.route.map(t=>'<li>'+t+'</li>').join('')+'</ul></div>'
+'<div class="box"><h3>Giấy phép</h3><p>'+x.perm+'</p></div>'
+'<div class="box"><h3>Chi phí tham khảo</h3><p>'+x.cost+'</p></div>'
+'<div class="box"><h3>Lưu ý</h3><p>'+x.note+'</p></div>'
+'<p><a href="banco.html#'+x.id+'">🗺️ Xem trên bản đồ</a> · <a href="game.html">🎮 Chơi game leo núi</a></p><p class="foot">Thông tin tổng hợp từ các bài báo và trang du lịch. Giá, giấy phép và đường đi thay đổi theo thời điểm; hãy hỏi người dẫn đường địa phương trước khi đi.</p>';
}
const COST={
putaleng:'Tour 2 ngày trọn gói bán trên Expedia khoảng 277 CAD/người (đơn vị Saigonese Trekking House, giá phụ thuộc số người). Chưa gồm chi phí đi lại từ Hà Nội. Giá chỉ để tham khảo, hãy hỏi đơn vị tổ chức.',
taxua:'Phòng homestay khoảng 400.000–500.000 đồng/phòng/đêm (tùy vị trí, giá theo mia.vn). Có gói 2 ngày 1 đêm từ Hà Nội khoảng 899.000 đồng/người gồm xe limousine khứ hồi và chỗ ở (theo greensm.com, giá có thể đã đổi). Nếu thuê porter, hỏi trực tiếp người địa phương.',
tananghd:'Tour 2 ngày từ TP.HCM khoảng từ 64 USD/người (theo booktourx.com). Xe khách Sài Gòn – Đức Trọng từ khoảng 200.000 đồng/chiều (theo momo.vn). Giá thay đổi theo mùa và số người.',
ngoclinh:'Bắt buộc thuê người dẫn đường/porter địa phương (theo summits.com). Thủ tục xin phép thường làm tại Kon Tum (theo mia.vn). Chưa có mức giá rõ ràng, hãy liên hệ UBND xã Ngọc Linh hoặc đơn vị tour.',
badien:'Vé vào cổng 10.000 đồng/người lớn. Nếu đi cáp treo lên đỉnh, tuyến Vân Sơn khứ hồi 450.000 đồng/người lớn, 350.000 đồng/trẻ em (bảng giá áp dụng 4/5–31/12/2026, theo sunparadiseland.com). Đi bộ lên thì không mất phí cáp treo.',
laothan:'Porter bản địa từ khoảng 250.000 đồng/ngày. Phòng khách sạn ở TP. Lào Cai khoảng 300.000–600.000 đồng/đêm. Cả chuyến 3 ngày ở Lào Cai khoảng 4 triệu đồng/người (theo vnexpress.net, bài đã cũ, giá nay có thể cao hơn).',
tachinhu:'Nên đặt chỗ ở lán gần đỉnh sớm vài tuần đến hơn một tháng vào mùa cao điểm tháng 9–11 (theo znews.vn). Cưỡi ngựa trên đỉnh khoảng 50.000 đồng/lượt. Giá porter và lán hỏi trực tiếp chủ lán.',
kyquansan:'Nên đi cùng porter bản địa ở Bát Xát, Lào Cai (theo sunparadiseland.com). Đoạn đường vào chân núi xấu, có thể thuê xe ôm vào điểm leo. Chưa có mức giá rõ, hãy hỏi porter hoặc đơn vị tour.'
};
M.forEach(o=>{if(COST[o.id])o.cost=COST[o.id]});
document.addEventListener('DOMContentLoaded',function(){if(document.querySelector('a[href^="mailto:"]'))return;var f=document.createElement('footer');f.style.cssText='text-align:center;padding:1.5rem 1rem;opacity:.8;font-size:.9rem';f.innerHTML='📧 Liên hệ: <a href="mailto:thanhdt@live.com">thanhdt@live.com</a>';document.body.appendChild(f)});
M.push({id:"nhiucosan",n:"Nhìu Cồ San",h:"2.965 m",lv:"o",r:"Sàng Ma Sáo, Bát Xát, Lào Cai",d:"Hỏi đơn vị dẫn đường",km:"",perm:"Chưa có thông tin chắc chắn. Hãy hỏi chính quyền xã và porter địa phương trước khi đi.",s:[1,1,2,2,1,0,0,0,1,2,2,1],best:"Mùa khô, khoảng tháng 9 đến tháng 4 (ước lượng). Tháng 3 có hoa đỗ quyên ở các đỉnh cao Lào Cai.",route:["Từ Sa Pa đi khoảng 60 km tới thôn Nhìu Cồ San, xã Sàng Ma Sáo, rồi bắt đầu đi bộ.","Những chặng đầu chủ yếu băng rừng nguyên sinh Bát Xát. Có thể ghé thác Ong Chúa, cách trung tâm thôn khoảng 2 km.","Từ khu lán nghỉ lên đỉnh, độ khó tăng nhiều so với đoạn trước."],cost:"Chưa có mức giá công khai ổn định, nên hỏi trực tiếp đơn vị dẫn đường.",note:"Còn gọi là núi Sừng Trâu, đứng thứ 9 trong các đỉnh cao nhất Việt Nam (theo Báo Lào Cai, PLO). Tên xã có thể đã đổi sau sáp nhập, một số bài ghi là xã Dền Sáng. Biểu đồ mùa chỉ là ước lượng."});
M.push({id:"lungcung",n:"Lùng Cúng",h:"2.913 m",lv:"o",r:"Nậm Có, Mù Cang Chải",d:"Hỏi đơn vị dẫn đường",km:"",perm:"Nên đi cùng porter hoặc đơn vị tour địa phương. Hỏi thủ tục trước khi đi.",s:[1,1,2,2,0,0,0,0,2,2,1,1],best:"Tháng 3–4 săn mây, tháng 9–10 lúa chín ở Mù Cang Chải. Không nên đi tháng 5–8 vì mưa, đường lầy, dễ sạt lở và mất dấu đường mòn.",route:["Từ Hà Nội đi gần 300 km tới Mù Cang Chải, sau đó theo đường offroad vào bản Tu San.","Đường lên qua đồi cỏ lau, rừng cổ thụ và rừng tre trúc. Giữa đường có suối, porter địa phương biết chỗ nghỉ.","Trên đỉnh có bãi bằng rộng khoảng 1 ha, tầm nhìn 360 độ."],cost:"Các bữa chính khoảng 200.000–300.000 đồng/người theo một bài của Báo Lào Cai. Giá chỉ để tham khảo, hãy hỏi lại đơn vị tour.",note:"Độ cao được ghi 2.908–2.913 m tùy nguồn. Cung này từng bị phản ánh nhiều rác (VnExpress), hãy mang rác xuống núi."});
M.push({id:"samu",n:"Sa Mu (U Bò)",h:"2.756 m",lv:"g",r:"Tà Xùa, Bắc Yên, Sơn La",d:"Hỏi đơn vị dẫn đường",km:"Khoảng 26 km (10 km lên, 16 km xuống)",perm:"Cung mới, chưa có biển chỉ dẫn nên nên đi cùng người bản địa.",s:[2,2,2,2,1,0,0,0,1,1,1,2],best:"Tháng 12 đến tháng 2 săn mây, tháng 3–4 hoa đỗ quyên.",route:["Xuất phát từ Xím Vàng (Bắc Yên, Sơn La), đi theo đường mòn nhỏ cùng hướng dẫn viên bản địa.","Băng rừng nguyên sinh phủ rêu, độ dốc tăng dần, có đoạn dốc đứng.","Lán trên đỉnh mở đón khách từ tháng 11/2022."],cost:"Chưa có mức giá công khai ổn định, nên hỏi trực tiếp.",note:"Một số bài ghi độ cao 2.890 m, đa số ghi 2.756 m. Đêm mùa đông có thể xuống khoảng -2°C. Cung đường chưa có biển chỉ dẫn, dễ lạc nếu đi một mình (theo Nhân Dân, Người Quan Sát)."});
M.push({id:"nguchison",n:"Ngũ Chỉ Sơn",h:"2.858 m",lv:"o",r:"Giáp ranh Sa Pa (Lào Cai) và Tam Đường (Lai Châu)",d:"2–3 ngày",km:"",perm:"Chưa có thông tin chắc chắn. Hãy hỏi chính quyền xã và người dẫn đường địa phương.",s:[1,1,2,2,1,0,0,0,1,2,2,1],best:"Mùa khô (ước lượng).",route:["Hành trình thường kéo dài 2–3 ngày tùy thể lực, qua dốc cao, rừng rậm và đoạn đường trơn trượt.","Tên núi bắt nguồn từ hình dáng như năm ngón tay xòe thẳng lên trời."],cost:"Chưa có mức giá công khai ổn định, nên hỏi trực tiếp.",note:"Đỉnh có tầm nhìn 360 độ. Cung đường đang được địa phương khảo sát cho các sự kiện leo núi nên thông tin có thể thay đổi. Biểu đồ mùa chỉ là ước lượng."});
(function(){try{var L=document.createElement('style');L.textContent='html.light{--bg:#f6f4ee;--card:#ffffff;--ink:#1d2b27;--mut:#55665f;--acc:#a85f00}html.light header{background:#f6f4eef2}';document.head.appendChild(L);if(localStorage.getItem('th')==='light')document.documentElement.classList.add('light')}catch(e){}
document.addEventListener('DOMContentLoaded',function(){var n=document.createElement('div');n.style.cssText='text-align:center;padding:.8rem 1rem;font-size:.9rem';n.innerHTML='<a href="antoan.html">🛟 An toàn và sơ cứu</a> · <a href="thuatngu.html">📖 Thuật ngữ</a> · <a href="goiy.html">🧭 Gợi ý đỉnh</a> · <a href="sosanh.html">⚖️ So sánh</a> · <a href="en.html">🌐 English</a> · <a href="#" id="tg">🌓 Sáng/Tối</a>';document.body.appendChild(n);document.getElementById('tg').onclick=function(e){e.preventDefault();var c=document.documentElement.classList.toggle('light');try{localStorage.setItem('th',c?'light':'dark')}catch(x){}}})})();
(function(){try{var S=document.createElement('style');S.textContent='body{background:radial-gradient(1100px 600px at 85% -10%,#1f5247 0,transparent 60%),radial-gradient(900px 500px at -10% 30%,#173d52 0,transparent 55%),var(--bg);background-attachment:fixed}header{position:sticky;top:0;z-index:50;backdrop-filter:blur(8px)}.box,.card{box-shadow:0 6px 20px #0003;transition:transform .2s,box-shadow .2s}.box:hover,.card:hover{transform:translateY(-2px);box-shadow:0 10px 26px #0005}.hero{position:relative;overflow:hidden;border-radius:18px;margin:1rem 0 1.2rem;padding:2.4rem 1.4rem 1.3rem;min-height:210px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;background-size:cover;background-position:center}.hero svg{position:absolute;left:0;bottom:0;width:100%;height:75%;pointer-events:none}.hero>*:not(svg){position:relative}.hero h1{margin:0;font-size:2.3rem;text-shadow:0 2px 10px #000a}.hero .hh{font-size:1.1rem;font-weight:700;text-shadow:0 2px 8px #000a}.hero .cr{position:absolute;right:.7rem;top:.5rem;font-size:.7rem;opacity:.8}html.light .box,html.light .card{box-shadow:0 4px 14px #0001}';document.head.appendChild(S)}catch(e){}
document.addEventListener('DOMContentLoaded',function(){try{var id=location.pathname.split('/').pop().replace('.html','');var o=M.filter(function(x){return x.id===id})[0];var h=document.querySelector('main h1');if(!o||!h||document.querySelector('.hero'))return;var C={r:['#5b2a4a','#c4574a','#f2a65a'],o:['#2c5d7a','#d98b5a','#f4d58d'],g:['#2f7f8f','#8cc3a1','#eef0c3']}[o.lv]||['#2c6a8a','#7fb7c9','#e9d9a8'];var H=document.createElement('div');H.className='hero';var bg='linear-gradient(180deg,'+C[0]+' 0%,'+C[1]+' 55%,'+C[2]+' 100%)';var cr='';if(id==='fansipan'){bg='linear-gradient(180deg,#0006,#0009),url(https://commons.wikimedia.org/wiki/Special:FilePath/Summit_of_Fansipan.jpg?width=1200)';cr='<span class="cr">Ảnh: Wikimedia Commons</span>'}H.style.backgroundImage=bg;H.innerHTML='<svg viewBox="0 0 800 200" preserveAspectRatio="none"><polygon points="0,200 0,120 90,70 170,110 270,40 360,100 450,60 560,115 660,50 760,95 800,80 800,200" fill="#0b1d1a" opacity=".45"/><polygon points="0,200 0,150 120,105 200,140 320,85 420,135 520,100 640,145 720,110 800,140 800,200" fill="#0b1d1a" opacity=".9"/></svg>'+cr;h.parentNode.insertBefore(H,h);H.appendChild(h);var p=document.createElement('div');p.className='hh';p.textContent='⛰️ '+o.h+' · '+o.r;H.appendChild(p)}catch(e){}});})();
(function(){var PH={fansipan:'Summit_of_Fansipan.jpg',putaleng:'Putaleng_summit.jpg',kyquansan:'Bình_minh_Kỳ_Quan_San.jpg',taxua:'On_cloud_in_Ta_Xua.jpg',tananghd:'Hiker_walking_in_the_grass_hill_in_Ta_Nang_Phan_Dung_trekking_trail.jpg',nhiucosan:'Nhiu_co_san_summit.jpg',nguchison:'Ngũ_Chỉ_Sơn_summit.jpg',laothan:'Lảo_Thẩn_summit.jpg'};document.addEventListener('DOMContentLoaded',function(){try{var id=location.pathname.split('/').pop().replace('.html','');var H=document.querySelector('.hero');if(!H||!PH[id])return;H.style.backgroundImage='linear-gradient(#0003,#0008),url(https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(PH[id].replace(/_/g,' '))+'?width=1200)';H.style.minHeight='270px';if(!H.querySelector('.cr')){var s=document.createElement('span');s.className='cr';s.textContent='Ảnh: Wikimedia Commons';H.appendChild(s)}}catch(e){}})})();
(function(){var PH2={badien:'Núi Bà Đen, 2021.jpg',lungcung:'Lùng cúng.jpg',ngoclinh:'Ruộng bậc thang ở Ngọc Linh.jpg',talienson:'Brassaiopsis dumicola CHB22.V102 Tả Liên Sơn 2650m.jpg'};document.addEventListener('DOMContentLoaded',function(){try{var id=location.pathname.split('/').pop().replace('.html','');var H=document.querySelector('.hero');if(!H)return;if(PH2[id]){H.style.backgroundImage='linear-gradient(#0003,#0008),url(https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(PH2[id])+'?width=1200)';H.style.minHeight='270px';if(!H.querySelector('.cr')){var s=document.createElement('span');s.className='cr';s.textContent='Ảnh: Wikimedia Commons';H.appendChild(s)}}if(H.style.backgroundImage.indexOf('url(')>-1){var v=H.querySelector('svg');if(v)v.remove()}var sb=H.nextElementSibling;if(sb&&sb.classList.contains('sub')){var b=sb.querySelector('.badge');var hh=H.querySelector('.hh');if(b&&hh){hh.insertBefore(b,hh.firstChild);b.style.marginRight='.5rem'}sb.remove()}}catch(e){}})})();
