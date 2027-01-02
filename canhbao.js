/* Canh bao an toan va quy dinh, cap nhat 2/1/2027 */
(function(){
var BX={s:'https://tuoitre.vn/saigontimes/cam-trekking-tu-phat-loat-dinh-nui-noi-tieng-o-mien-bac-1061229857.htm',n:'KTSG/Tuổi Trẻ, 18/5/2026',
t:'Từ tháng 5/2026, Ban Quản lý Vườn quốc gia Bát Xát cấm leo núi, trekking tự phát tại đỉnh này. Vào rừng khi chưa được phép có thể bị phạt. Ngày 15/12/2026, Báo Lào Cai cho biết Vườn vẫn treo biển yêu cầu không tự ý leo một số đỉnh cao khi chưa được phép. Rà soát ngày 2/1/2027 chưa thấy thông báo chính thức mở lại, hãy hỏi Ban Quản lý hoặc đơn vị được phép trước khi đặt chuyến. Có công ty vẫn rao lịch tour: đừng coi đó là đã mở cửa, hãy yêu cầu xem giấy phép.'};
var W={chuyangsin:{s:'https://tienphong.vn/cam-trekking-tu-phat-tai-noc-nha-dak-lak-post1842343.tpo',n:'Tiền Phong, 11/5/2026',
t:'Ban Quản lý Vườn quốc gia Chư Yang Sin cho biết hoạt động trải nghiệm trong rừng chưa mở cửa chính thức và khuyến cáo không trekking tự phát.'},laothan:BX,kyquansan:BX,putaleng:BX,nhiucosan:BX,
badien:{s:'https://dantri.com.vn/thoi-su/nhieu-nguoi-con-chu-quan-voi-quy-dinh-an-toan-khi-leo-nui-ba-den-o-tay-ninh-20261204232339450.htm',n:'Dân trí, tháng 12/2026',
t:'Chỉ được leo tuyến Cột Điện, xuất phát trước 11h (thông báo ghi từ 5h hoặc 6h), phải đăng ký trước (mã QR) và xác nhận tại chốt. Trẻ dưới 12 tuổi không được leo; 13–15 tuổi cần người thân từ 18 tuổi bảo lãnh. Các cung khác như Ma Thiên Lãnh, Colomo không được leo.'}};
var P=location.pathname.split('/').pop().replace('.html','')||'index';
function box(html){var d=document.createElement('div');d.setAttribute('role','alert');d.className='canhbao';d.style.cssText='background:#5c1d1d;color:#fff;border:1px solid #ef6a5b;border-radius:12px;padding:.8rem 1rem;margin:1rem auto;max-width:1060px;font-size:.95rem;line-height:1.55';d.innerHTML=html;return d}
function a(u,t){return '<a href="'+u+'" style="color:#ffd27a">'+t+'</a>'}
function run(){main();ret()}
function main(){
 if(document.querySelector('.canhbao'))return;
 var id=P.replace(/^kn-/,''),w=W[id],m=document.querySelector('main');
 if(w&&m){var b=box('<b>⚠️ Quy định mới, đọc trước khi đi.</b> '+w.t+' <small>(Nguồn: '+a(w.s,w.n)+'; cập nhật 2/1/2027)</small>');var h=m.querySelector('.hero')||m.querySelector('h1');if(h)h.parentNode.insertBefore(b,h.nextSibling);else m.prepend(b);return}
 if(['index','tetduong','goiy','sosanh','lich','lichtrinh','tinh','dinh','banco','kinhnghiem','sochinhphuc'].indexOf(P)>-1){
  var c=box('<b>⚠️ Trước khi đi (cập nhật 2/1/2027):</b> '+a('laothan.html','Lảo Thẩn')+', '+a('kyquansan.html','Ky Quan San')+', '+a('putaleng.html','Putaleng')+', '+a('nhiucosan.html','Nhìu Cồ San')+' đang cấm leo tự phát. '+a('badien.html','Núi Bà Đen')+' chỉ được leo tuyến Cột Điện, xuất phát buổi sáng, trước 11h. '+a('chuyangsin.html','Chư Yang Sin')+' chưa mở cho trekking tự phát.');
  var h2=m?null:document.querySelector('.hero');if(m)m.prepend(c);else if(h2)h2.parentNode.insertBefore(c,h2.nextSibling)}
 else if(P==='en'&&m){m.prepend(box('<b>⚠️ Before you go (updated 2 Jan 2027):</b> self-organised trekking is banned on Lao Than, Ky Quan San, Putaleng and Nhiu Co San. On Ba Den mountain only the Cot Dien route is allowed, starting 5–11 am, with registration. Chu Yang Sin is not officially open for self-organised trekking.'))}
}
/* Dot ret dau nam 2027: tu an tu 8/1/2027 */
var R=['fansipan','pusilung','putaleng','kyquansan','talienson','tachinhu','chuva','taxua','laothan','nhiucosan','lungcung','samu','nguchison'];
var SR='https://baolaocai.vn/vung-nui-cao-lao-cai-co-kha-nang-xuat-hien-bang-gia-mua-tuyet-trong-nhung-ngay-dau-nam-moi-post918975.html';
function ret(){
 if(document.getElementById('bx-ret')||Date.now()>=Date.parse('2027-01-11T00:00:00+07:00'))return;
 var en=P==='en';
 if(!en&&R.indexOf(P.replace(/^kn-/,''))<0&&['index','tetduong','lich','goiy','chuanbi','lichtrinh'].indexOf(P)<0)return;
 var d=box(en?'<b>❄️ Early January 2027 cold spell:</b> from 1 Jan, mountains above 2,000 m in Lao Cai may get frost and sleet or snow ('+a(SR,'Lao Cai News, 31 Dec 2026')+'). The northern mountains are forecast to stay very cold until 10 Jan. Check the forecast just before you go and turn back if the trail is iced.'
  :'<b>❄️ Đợt rét đầu năm 2027:</b> từ 1/1, núi cao trên 2.000 m ở Lào Cai có khả năng băng giá, mưa tuyết ('+a(SR,'Báo Lào Cai, 31/12/2026')+'). Từ đêm 3/1 đến 10/1, vùng núi phía Bắc được dự báo vẫn rét đậm, có nơi rét hại ('+a('https://vietbao.vn/ha-noi-ret-13-do-mien-bac-nhung-ngay-dau-nam-2027-se-lanh-den-muc-nao-620613.html','Việt Báo, 2/1/2027')+'). Các đỉnh cao khác ở Tây Bắc cũng nên đề phòng. Xem dự báo ngay trước khi đi, mang đồ ấm chống nước, găng tay, giày bám tốt; đường đóng băng thì quay lại.');
 d.id='bx-ret';
 var c=document.querySelector('.canhbao'),m=document.querySelector('main'),h=(m&&(m.querySelector('.hero')||m.querySelector('h1')))||document.querySelector('.hero');
 if(m)m.prepend(d);else if(c)c.parentNode.insertBefore(d,c);else if(h)h.parentNode.insertBefore(d,h.nextSibling)
}
if(document.readyState==='complete')run();else window.addEventListener('load',run);
})();
