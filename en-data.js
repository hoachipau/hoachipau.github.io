/* English peak data. s = Jan..Dec: 2 good, 1 possible, 0 avoid. lv: g easy-moderate, o hard, r very hard. x = closed */
var LV={g:['Easy to moderate','#d3f2df','#135c35'],o:['Hard','#ffe7c7','#7a4300'],r:['Very hard','#ffd2cb','#7a1408'],x:['Closed','#c93a28','#fff']};
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var PK=[
['fansipan','Fansipan','3,143 m','Lao Cai (Sa Pa)','n','2 days 1 night',2,'about 11 km one way (Tram Ton)','112220002221','o','National park permit and guide',22.3033,103.775],
['pusilung','Pu Si Lung','~3,083 m','Lai Chau, on the border','n','4 days 3 nights or more',4,'60–100 km, sources differ','112210001221','r','Border guard permit, compulsory',22.633,102.783],
['putaleng','Putaleng','3,049 m','Lai Chau','n','2–3 days',3,'about 20–24 km','012210001210','x','Self-organised trekking banned',22.423,103.603],
['kyquansan','Ky Quan San (Bach Moc)','3,046 m','Lao Cai – Lai Chau','n','3 days 2 nights',3,'about 30 km return','122210001221','x','Self-organised trekking banned',22.508,103.587],
['talienson','Ta Lien Son','~2,996 m','Lai Chau','n','2–3 days',2,'about 17 km return','222210001222','o','Ask Ta Leng commune',22.463,103.556],
['tachinhu','Ta Chi Nhu','2,979 m','Lao Cai (old Yen Bai)','n','2 days 1 night',2,'7–11 km each way','111210001222','o','Register locally, go with a porter',21.55,104.3],
['nhiucosan','Nhiu Co San','2,965 m','Lao Cai','n','Not available',2,'see the page','112210001221','x','Self-organised trekking banned'],
['lungcung','Lung Cung','2,913 m','Lao Cai (old Yen Bai)','n','2 days 1 night',2,'about 15–28 km return','112200002211','o','Ask locally, go with a porter'],
['taxua','Ta Xua','2,865 m','Lao Cai – Son La','n','2–3 days',2,'about 13–25 km return','222100000222','o','Register with the commune, go with a porter',21.434,104.304],
['laothan','Lao Than','2,860 m','Lao Cai (Y Ty)','n','2 days 1 night',2,'about 14–15 km','122210001221','x','Self-organised trekking banned',22.611,103.686],
['nguchison','Ngu Chi Son','2,858 m','Lao Cai – Lai Chau','n','2–3 days',2,'see the page','112210001221','r','Ask the commune which route is in use'],
['samu','Sa Mu (U Bo)','2,756 m','Son La','n','2 days 1 night',2,'about 26 km (10 up, 16 down)','222210001112','g','Ask locally, go with a porter'],
['chuva','Chu Va','2,751 m','Lai Chau','n','2–3 days',2,'about 20 km return','122200001221','r','Ask the commune, go with a porter',22.3,103.56],
['ngoclinh','Ngoc Linh','2,598 m','Da Nang – Quang Ngai','s','2–3 days',2,'see the page','222100000112','o','Permission and guide, ask 15 days ahead',15.069,107.975],
['chuyangsin','Chu Yang Sin','2,442 m','Dak Lak','s','Not open',2,'see the page','222210000112','x','Not open to trekkers'],
['bidoup','Bidoup','2,287 m','Lam Dong (near Da Lat)','s','2 days 1 night',2,'about 27–28 km','222210000112','o','Register with the national park'],
['langbiang','Langbiang','2,167 m','Lam Dong (Da Lat)','s','Half a day',1,'about 2.5 km one way','222211111122','g','Entrance ticket; check opening hours',12.0289,108.46597],
['tananghd','Ta Nang – Phan Dung','about 1,100 m','Lam Dong','s','2–3 days',2,'about 26–55 km','222200001112','o','Register at the trailhead, guide needed',11.62,108.15],
['badien','Ba Den Mountain','986 m','Tay Ninh','s','Half a day to a day',1,'about 3–4 km up','222100000122','g','Register; Cot Dien trail only, before 11 am',11.3733,106.1717]
].map(function(a){return{id:a[0],n:a[1],h:a[2],r:a[3],z:a[4],d:a[5],dn:a[6],km:a[7],s:a[8].split('').map(Number),lv:a[9],p:a[10],lat:a[11],lng:a[12]}});
function el(i){return document.getElementById(i)}
function tag(o){var l=LV[o.lv];return '<span class="tag" style="background:'+l[1]+';color:'+l[2]+'">'+(o.id==='chuyangsin'?'Not open':l[0])+'</span>'}
