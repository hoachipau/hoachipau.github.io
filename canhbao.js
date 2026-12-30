/* Canh bao an toan va quy dinh, cap nhat 26/12/2026 */
(function(){
var BX={s:'https://tuoitre.vn/saigontimes/cam-trekking-tu-phat-loat-dinh-nui-noi-tieng-o-mien-bac-1061229857.htm',n:'KTSG/Tuổi Trẻ, 18/5/2026',
t:'Từ tháng 5/2026, Ban Quản lý Vườn quốc gia Bát Xát cấm leo núi, trekking tự phát tại đỉnh này. Vào rừng khi chưa được phép có thể bị phạt. Ngày 15/12/2026, Báo Lào Cai cho biết Vườn vẫn treo biển yêu cầu không tự ý leo một số đỉnh cao khi chưa được phép. Rà soát ngày 30/12/2026 chưa thấy thông báo chính thức mở lại, hãy hỏi Ban Quản lý hoặc đơn vị được phép trước khi đặt chuyến. Có công ty vẫn rao lịch tour: đừng coi đó là đã mở cửa, hãy yêu cầu xem giấy phép.'};
var W={chuyangsin:{s:'https://tienphong.vn/cam-trekking-tu-phat-tai-noc-nha-dak-lak-post1842343.tpo',n:'Tiền Phong, 11/5/2026',
t:'Ban Quản lý Vườn quốc gia Chư Yang Sin cho biết hoạt động trải nghiệm trong rừng chưa mở cửa chính thức và khuyến cáo không trekking tự phát.'},laothan:BX,kyquansan:BX,putaleng:BX,nhiucosan:BX,
badien:{s:'https://dantri.com.vn/thoi-su/nhieu-nguoi-con-chu-quan-voi-quy-dinh-an-toan-khi-leo-nui-ba-den-o-tay-ninh-20261204232339450.htm',n:'Dân trí, tháng 12/2026',
t:'Chỉ được leo tuyến Cột Điện, xuất phát từ 5h đến 11h, phải đăng ký trước (mã QR) và xác nhận tại chốt. Trẻ dưới 12 tuổi không được leo; 13–15 tuổi cần người thân từ 18 tuổi bảo lãnh. Các cung khác như Ma Thiên Lãnh, Colomo không được leo.'}};
var P=location.pathname.split('/').pop().replace('.html','')||'index';
function box(html){var d=document.createElement('div');d.setAttribute('role','alert');d.className='canhbao';d.style.cssText='background:#5c1d1d;color:#fff;border:1px solid #ef6a5b;border-radius:12px;padding:.8rem 1rem;margin:1rem auto;max-width:1060px;font-size:.95rem;line-height:1.55';d.innerHTML=html;return d}
function a(u,t){return '<a href="'+u+'" style="color:#ffd27a">'+t+'</a>'}
function run(){
 if(document.querySelector('.canhbao'))return;
 var id=P.replace(/^kn-/,''),w=W[id],m=document.querySelector('main');
 if(w&&m){var b=box('<b>⚠️ Quy định mới, đọc trước khi đi.</b> '+w.t+' <small>(Nguồn: '+a(w.s,w.n)+'; cập nhật 30/12/2026)</small>');var h=m.querySelector('.hero')||m.querySelector('h1');if(h)h.parentNode.insertBefore(b,h.nextSibling);else m.prepend(b);return}
 if(['index','tetduong','goiy','sosanh','lich','lichtrinh','tinh','dinh','banco','kinhnghiem','sochinhphuc'].indexOf(P)>-1){
  var c=box('<b>⚠️ Trước khi đi (cập nhật 30/12/2026):</b> '+a('laothan.html','Lảo Thẩn')+', '+a('kyquansan.html','Ky Quan San')+', '+a('putaleng.html','Putaleng')+', '+a('nhiucosan.html','Nhìu Cồ San')+' đang cấm leo tự phát. '+a('badien.html','Núi Bà Đen')+' chỉ được leo tuyến Cột Điện, xuất phát buổi sáng, trước 11h. '+a('chuyangsin.html','Chư Yang Sin')+' chưa mở cho trekking tự phát.');
  var h2=m?null:document.querySelector('.hero');if(m)m.prepend(c);else if(h2)h2.parentNode.insertBefore(c,h2.nextSibling)}
 else if(P==='en'&&m){m.prepend(box('<b>⚠️ Before you go (updated 30 Dec 2026):</b> self-organised trekking is banned on Lao Than, Ky Quan San, Putaleng and Nhiu Co San. On Ba Den mountain only the Cot Dien route is allowed, starting 5–11 am, with registration. Chu Yang Sin is not officially open for self-organised trekking.'))}
}
if(document.readyState==='complete')run();else window.addEventListener('load',run);
})();
