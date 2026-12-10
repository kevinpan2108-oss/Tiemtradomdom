'use strict';
/* ====== CÀI ĐẶT RIÊNG: bạn có thể sửa các dòng chữ ở đây ====== */
const PERSONAL={
 name:'Em',          // tên mặc định của chủ tiệm (cô ấy có thể đổi lúc bắt đầu)
 from:'Anh',         // người gửi những lá thư
 shop:'Tiệm Trà Đom Đóm',
 sign:'Chủ tiệm xinh nhất khu rừng',   // dòng hiện ra khi chạm vào bảng hiệu
 letters:[           // mở khóa theo số khách đã phục vụ
  {at:8,  t:'Gửi {name},\n\nAnh không biết tiệm trà nhỏ này sẽ giữ em được bao lâu, nhưng anh muốn mỗi lần em mở nó ra, em có thêm một chút bình yên.\n\n— {from}'},
  {at:25, t:'Mỗi vị khách trong tiệm đều có một câu chuyện riêng. Anh mong em nhớ rằng em cũng là một câu chuyện rất dịu dàng của anh.\n\n— {from}'},
  {at:50, t:'Nếu ngoài kia có ồn ào, hãy ghé tiệm trà này nhé. Ở đây luôn có một ly trà ấm đang chờ em.\n\n— {from}'},
  {at:90, t:'Anh giấu một điều ước trong tiệm này: mong mỗi ngày của em đều có ít nhất một khoảnh khắc mỉm cười.\n\n— {from}'},
  {at:150,t:'Cảm ơn em vì đã ở bên anh. Phần còn lại của câu chuyện, mình cùng pha tiếp nhé.\n\n— {from}'}
 ]
};

/* ====== DỮ LIỆU ====== */
const TAGN={ngot:'ngọt',am:'ấm',thanh:'thanh',thom:'thơm',dam:'đậm',diu:'dịu',mat:'mát',la:'kỳ diệu'};
const TAGP={ngot:'ngọt ngào',am:'ấm áp',thanh:'thanh nhẹ',thom:'thơm lừng',dam:'đậm đà',diu:'dịu êm',mat:'mát lành',la:'thật kỳ diệu'};
const BASES={
 den:{n:'Trà đen',k:'Hồng trà (lên men hoàn toàn)',e:'🍂',c:'#8a4b2f',tags:{dam:2,am:1},lv:1,t:[95,100],m:[3,4],rinse:false,info:'Lá lên men hoàn toàn nên chịu được nước sôi. Vị đậm, hậu ngọt; hợp pha sữa, quế, gừng.'},
 xanh:{n:'Trà xanh',k:'Lục trà (không lên men)',e:'🍃',c:'#7fb069',tags:{thanh:2,mat:1},lv:1,t:[75,80],m:[2,3],rinse:false,info:'Lá non rất mỏng manh: nước sôi 100°C làm trà đắng chát. Đừng ủ quá 3 phút.'},
 cuc:{n:'Hoa cúc',k:'Trà thảo mộc (không có lá trà)',e:'🌼',c:'#f2cf66',tags:{diu:2,thom:1},lv:2,t:[90,95],m:[4,6],rinse:false,info:'Hoa khô cần ủ lâu hơn để ra vị. Không có caffeine, uống buổi tối rất dịu.'},
 nhai:{n:'Trà nhài',k:'Trà ướp hoa (lục trà + hoa nhài)',e:'💮',c:'#d9e8b0',tags:{thom:2,thanh:1},lv:3,t:[78,82],m:[2.5,3.5],rinse:false,info:'Nền lục trà ướp hoa nhài. Giữ nước ~80°C để hương hoa không bị nấu chín.'},
 trang:{n:'Bạch trà',k:'Trà trắng (chỉ phơi, rất ít chế biến)',e:'🕊️',c:'#e6dcb8',tags:{diu:2,ngot:1},lv:4,t:[80,85],m:[3,4],rinse:false,info:'Búp trà phủ lông trắng. Vị mềm, ngọt hậu; nước quá nóng sẽ làm mất độ dịu.'},
 olong:{n:'Ô long',k:'Trà bán lên men',e:'🌿',c:'#c28a3c',tags:{thom:2,dam:1},lv:5,t:[90,95],m:[3,5],rinse:true,info:'Lá cuộn chặt nên cần tráng trà cho lá nở ra. Pha được nhiều lần, hương hoa quả.'},
 phonhi:{n:'Phổ nhĩ',k:'Trà hậu lên men (ủ già)',e:'🟤',c:'#5a3a2a',tags:{dam:2,diu:1},lv:6,t:[98,100],m:[3,4],rinse:true,info:'Trà nén lâu năm, vị đất ấm và êm. Cần nước sôi hẳn và tráng trà để bỏ bụi, mùi ủ.'}
};
const INGS={
 mat:{n:'Mật ong',e:'🍯',c:'#f5b942',tags:{ngot:2,am:1},lv:1,price:8,grow:70},
 que:{n:'Quế',e:'🪵',c:'#b5683b',tags:{am:2,thom:1},lv:1,price:8,grow:70},
 oai:{n:'Oải hương',e:'💜',c:'#b79be0',tags:{diu:1,thom:2},lv:2,price:10,grow:90},
 bac:{n:'Bạc hà',e:'🍀',c:'#6fd6a0',tags:{mat:2,thanh:1},lv:2,price:9,grow:80},
 dao:{n:'Đào',e:'🍑',c:'#ffa07a',tags:{ngot:1,thanh:1,thom:1},lv:3,price:12,grow:110},
 gung:{n:'Gừng',e:'🌰',c:'#d9a05b',tags:{am:2,dam:1},lv:4,price:11,grow:100},
 hong:{n:'Hoa hồng',e:'🌹',c:'#e86a92',tags:{thom:2,diu:1,ngot:1},lv:4,price:14,grow:140},
 sua:{n:'Sữa',e:'🥛',c:'#f4ecdc',tags:{diu:2,ngot:1},lv:3,price:10,grow:90},
 chanh:{n:'Chanh',e:'🍋',c:'#f2e36a',tags:{thanh:2,mat:1},lv:3,price:10,grow:90},
 sao:{n:'Sao đêm',e:'✨',c:'#9fb7ff',tags:{la:3,thom:1},lv:7,price:30,grow:240}
};
const TSTORY={"den": "Hồng trà: lá được vò rồi ủ cho lên men hoàn toàn nên có màu đỏ nâu, vị đậm và ấm. Người Anh hay uống kèm sữa vào buổi chiều.", "xanh": "Lục trà: lá được hấp hoặc sao khô ngay để giữ màu xanh và vị tươi. Rất mỏng manh, sợ nước sôi.", "cuc": "Đây không phải trà thật mà là hoa cúc khô. Người Việt thường pha để thanh nhiệt và dễ ngủ.", "nhai": "Lục trà được ướp nhiều lần với hoa nhài cho thấm hương. Rất quen thuộc trong bữa cơm gia đình.", "trang": "Bạch trà: chỉ hái búp non rồi phơi héo, gần như không chế biến nên vị rất nhẹ và ngọt hậu.", "olong": "Ô long: lên men một nửa, lá cuộn tròn như hạt. Mỗi lần pha lá lại nở ra, hương hoa quả đổi dần.", "phonhi": "Phổ nhĩ: trà nén được ủ già nhiều năm như rượu vang, vị đất ấm, êm và dày."};
const CUPS={s:{n:'Chén nhỏ',ml:100,sz:44},m:{n:'Ly vừa',ml:200,sz:56},l:{n:'Ly lớn',ml:300,sz:70}};
const DOSE={den:2,xanh:1.5,cuc:2,nhai:2,trang:2,olong:2.5,phonhi:2.5};
function idealDose(base,cup){return Math.max(1,Math.round((DOSE[base]||2)*CUPS[cup||'m'].ml/100))}
const POETIC={
 'den|mat,que':'Chạng vạng ấm','den|mat':'Mật đêm','xanh|bac,dao':'Sương mai mát','cuc|mat,oai':'Giấc ngủ vàng','cuc|oai':'Cánh đồng tím',
 'olong|dao,hong':'Hồng đào cổ tích','xanh|dao':'Nắng đào','den|gung,que':'Lửa lò sưởi','xanh|bac':'Gió đầu suối','cuc|hong':'Vườn hoa thì thầm',
 'olong|sao':'Đêm trăng thì thầm','cuc|sao':'Giấc mơ pha lê','den|que':'Hương mùa đông','xanh|hong,oai':'Bình minh trong vườn','cuc|mat':'Nụ cười của ong'
};
const LEVELS=[0,4,12,24,40,60,90,130,180,240];
const LVN=['Quán nhỏ','Tiệm ấm cúng','Góc thân quen','Tiệm có tiếng','Chốn hẹn hò của rừng','Tiệm trong cổ tích','Tiệm của các vì sao','Tiệm huyền thoại','Tiệm Trăng','Tiệm Đom Đóm'];
const SP=[
 {id:'rabbit',n:'Thỏ Bông',e:'🐰',lv:1,pre:'',st:['Tôi sống ở tận cuối cánh đồng cỏ đêm. Mỗi tối tôi chạy cả quãng đường dài chỉ để uống một ly trà ngọt ở đây.','Hồi nhỏ tôi sợ bóng tối lắm. Nhưng từ khi có đom đóm trước cửa tiệm, bóng tối cũng trở nên dịu dàng.','Tôi đã học tự pha trà rồi, nhưng vẫn thích ly trà của bạn hơn. Có lẽ vì nó có thêm một chút quan tâm.']},
 {id:'fox',n:'Cáo Nhỏ',e:'🦊',lv:1,pre:'Hì hì, ',st:['Mọi người bảo cáo thì tinh ranh. Thật ra tôi chỉ hay lạc đường, và tiệm này là nơi tôi luôn tìm lại được.','Tôi từng giấu một ngôi sao nhỏ dưới gốc cây sồi. Đến giờ vẫn chưa dám kể cho ai.','Tôi đến đây không chỉ vì trà. Tôi đến vì cảm giác được chào đón.']},
 {id:'owl',n:'Cú Đêm',e:'🦉',lv:2,pre:'Hú... ',st:['Tôi thức suốt đêm để canh giữ những giấc mơ của khu rừng. Một ly trà ấm là phần thưởng của tôi.','Có lần tôi bắt được một giấc mơ bay lạc. Nó mang mùi hoa oải hương.','Tôi đã sống rất lâu, và vẫn chưa từng thấy tiệm trà nào dễ chịu hơn nơi này.']},
 {id:'hedgehog',n:'Nhím Gai',e:'🦔',lv:3,pre:'Ừm... ',st:['Tôi hay ngại, nên gai của tôi cứ dựng lên mỗi khi có người lạ. Ở đây thì chúng xẹp xuống hết.','Tôi sưu tầm lá rụng đẹp nhất mỗi mùa. Tôi để dành một chiếc lá vàng cho bạn.','Hôm qua tôi dám chào một người lạ trên đường. Tất cả là nhờ ly trà hôm trước.']},
 {id:'deer',n:'Hươu Sương',e:'🦌',lv:4,pre:'',st:['Tôi đi theo làn sương mỗi sáng sớm. Nó dẫn tôi qua những con suối không ai biết tên.','Sừng tôi mọc thêm một nhánh mới sau mùa xuân. Người ta bảo đó là dấu hiệu của hạnh phúc.','Tôi mang đến cho bạn một giọt sương đựng cả bầu trời đêm. Hãy giữ nó nhé.']},
 {id:'cat',n:'Mèo Lười',e:'🐱',lv:5,pre:'Meo... ',st:['Tôi không lười đâu, tôi chỉ đang tiết kiệm năng lượng cho những điều đáng giá, như ly trà này.','Tôi hay ngủ trên mái nhà tiệm. Ban đêm ánh đèn ở đây ấm như lòng bàn tay.','Nếu một ngày bạn buồn, cứ gọi tôi. Tôi sẽ ngồi cạnh bạn, không nói gì, và rất ấm.']},
 {id:'squirrel',n:'Sóc Nâu',e:'🐿️',lv:6,pre:'Nhanh nhanh, ',st:['Tôi cất hạt dẻ ở khắp nơi nhưng lại quên mất chúng. Nhờ vậy mà rừng có thêm nhiều cây mới.','Tôi đã gieo một hạt giống ngay sau tiệm của bạn. Chờ xem, nó sẽ nở hoa.','Tôi nghĩ quên cũng là một cách tặng quà cho khu rừng.']},
 {id:'panda',n:'Gấu Trúc',e:'🐼',lv:7,pre:'Ưm... ',st:['Tôi ăn tre cả ngày, nhưng buổi tối thì chỉ muốn một ly trà thơm và một chỗ ngồi yên tĩnh.','Tôi từng đi rất xa để tìm chỗ nào bình yên. Hóa ra nó ở ngay quầy trà này.','Bạn có biết không, cách bạn pha trà làm tôi nhớ đến mẹ tôi.']},
 {id:'firefly',n:'Hồn Đom Đóm',e:'🧚',lv:9,pre:'✨ ',st:['Chúng tôi là những mảnh sáng nhỏ của khu rừng. Mỗi lần bạn mỉm cười, một đom đóm mới ra đời.','Ánh sáng mà bạn thắp trong tiệm này đã đi rất xa, đến tận những góc rừng tối nhất.','Cảm ơn vì đã làm cho khu rừng này ấm hơn.']},
 {id:'dragon',n:'Rồng Con Sương Mù',e:'🐲',lv:10,pre:'Gừ... ',st:['Tôi là con rồng cuối cùng của sương mù, và tôi chỉ dám xuất hiện ở những nơi thật hiền hòa.','Hơi thở của tôi là sương mai, nhưng ly trà của bạn làm nó thành hơi ấm.','Tôi sẽ canh giữ tiệm này suốt đêm. Bạn cứ yên tâm nhé.']}
];
const HEART_AT=[5,14,28];
const DECOR=[
 {id:'paperumb',n:'Ô giấy của cô Vân',e:'🌂',price:0,amb:2,lv:1,gift:true,d:'Cô Vân để lại bên cửa sổ, dành cho ai cần trú mưa.'},
 {id:'lantern',n:'Đèn lồng giấy',e:'🏮',price:60,amb:1,lv:1,d:'Ánh sáng ấm treo trên trần.'},
 {id:'vase',n:'Bình hoa quầy',e:'💐',price:90,amb:1,lv:1,d:'Một bình hoa tươi trên quầy.'},
 {id:'plant',n:'Chậu cây xanh',e:'🪴',price:120,amb:1,lv:2,d:'Thêm sắc xanh cho góc tiệm.'},
 {id:'herbs',n:'Bó thảo mộc treo',e:'🌿',price:160,amb:1,lv:2,d:'Thơm nhẹ cả không gian.'},
 {id:'frame',n:'Bức tranh trăng',e:'🖼️',price:200,amb:1,lv:3,d:'Bức tranh nhỏ trên tường.'},
 {id:'lights',n:'Dây đèn đom đóm',e:'🎇',price:260,amb:2,lv:3,d:'Lấp lánh như đêm hội.'},
 {id:'cat',n:'Mèo ngủ trên quầy',e:'😺',price:340,amb:2,lv:4,d:'Một bạn mèo ngủ say ở góc quầy.'},
 {id:'shelf',n:'Kệ sách trà',e:'📚',price:420,amb:2,lv:5,d:'Sách về trà và những câu chuyện.'},
 {id:'music',n:'Hộp nhạc nhỏ',e:'🎶',price:520,amb:2,lv:6,d:'Thêm giai điệu nhẹ và nốt nhạc bay.'},
 {id:'window',n:'Cửa sổ trăng lớn',e:'🌕',price:700,amb:3,lv:7,d:'Cửa sổ rộng, thỉnh thoảng có sao băng.'}
];
const PASTRY=[
 {id:'cookie',n:'Bánh quy bơ',e:'🍪',lv:2},{id:'sponge',n:'Bông lan trà',e:'🧁',lv:3},{id:'mochi',n:'Mochi đậu đỏ',e:'🍡',lv:4},{id:'tart',n:'Bánh tart quả',e:'🥧',lv:6}
];
const PHN=['Hoàng hôn','Đêm sâu','Nửa đêm','Rạng đông'];
const PHC=[{a:'#3b2a63',b:'#e7826e',star:.3,tint:'rgba(255,140,90,.10)'},{a:'#090c26',b:'#2b2a5c',star:1,tint:'rgba(0,0,0,0)'},{a:'#04051a',b:'#161a4a',star:1,tint:'rgba(20,20,90,.12)'},{a:'#2a3566',b:'#f2b48a',star:.4,tint:'rgba(255,190,140,.10)'}];
const NIGHT={n:0,phase:0,rain:false,star:0};
const DQPOOL=[
 {id:'serve',t:'Phục vụ {n} vị khách',n:[4,6,8],r:30},{id:'perfect',t:'Rót trà hoàn hảo {n} lần',n:[2,3,4],r:35},
 {id:'newtea',t:'Khám phá {n} vị trà mới',n:[1,2],r:40},
 {id:'ff',t:'Bắt {n} chú đom đóm',n:[8,12],r:25},{id:'bake',t:'Nướng {n} chiếc bánh',n:[2,3],r:35},
 {id:'fav',t:'Pha đúng món yêu thích cho {n} bạn',n:[1],r:45},{id:'golden',t:'Pha {n} ly trà tinh túy',n:[1,2],r:45},{id:'hearts',t:'Nhận {n} trái tim từ khách',n:[8,12],r:30}
];
const RIDDLES=[
 {id:'r1',t:'Một ly trà cho giấc ngủ yên',need:{diu:3,thom:2},lv:2,r:60},
 {id:'r2',t:'Vị của buổi sáng trong rừng sương',need:{thanh:3,mat:2},lv:2,r:50},
 {id:'r3',t:'Ngọt như một lời hứa nhỏ',need:{ngot:3},lv:1,r:40},
 {id:'r4',t:'Ấm như lò sưởi mùa đông',need:{am:4},lv:1,r:45},
 {id:'r5',t:'Đậm đà cho người thức khuya',need:{dam:3,am:2},lv:4,r:60},
 {id:'r6',t:'Vừa đậm vừa mát: nghe thì mâu thuẫn',need:{dam:2,mat:2},lv:2,r:70},
 {id:'r7',t:'Thơm như cả một vườn hoa',need:{thom:5},lv:4,r:80},
 {id:'r8',t:'Ngọt, ấm và thơm: ba điều dịu dàng',need:{ngot:2,am:2,thom:2},lv:2,r:80},
 {id:'r9',t:'Trà của người dịu dàng nhất',need:{diu:3,ngot:3},lv:4,r:90},
 {id:'r10',t:'Một chút kỳ diệu từ các vì sao',need:{la:3},lv:7,r:120},
 {id:'r11',t:'Đêm trăng huyền bí',need:{la:2,diu:2,thom:2},lv:7,r:150}
];
/* ====== ẢNH MINH HỌA (điền sau) ======
   Dán đường dẫn ảnh hoặc data URI vào đây, ảnh sẽ hiện trong hộp thoại và Sổ tay khách đêm.
   Để trống thì game dùng biểu tượng có sẵn. */
const ART={rw:''};

/* ====== TRUYỆN KHÁCH ====== */
const STORIES={
 rw:{id:'rw',name:'Cô Vân',pro:'cô ấy',e:'👩',title:'Người phụ nữ chờ mưa',lv:2,gift:'paperumb',
  tea:{want:['thanh','mat']},
  secret:t=>(t.tags.dam||0)>=2&&t.ings.includes('que'),
  clues:{
   umb:{e:'🌂',v:1,t:'Chiếc ô giấy gập gọn, vẫn còn khô. Cô đã đứng ngoài hiên rất lâu giữa mưa mà không mở ra.'},
   cup:{e:'🍵',v:1,t:'Ly trà của cô chỉ vơi đúng một ngụm rồi nguội dần. Cô chưa bao giờ uống hết.'},
   thr:{e:'🧵',v:2,t:'Trên cán ô buộc một sợi chỉ đỏ đã sờn. Nút buộc vụng về, không giống tay của cô.'},
   note:{e:'✉️',v:3,t:'Một mảnh giấy gấp tư trong túi áo, mép đã mềm vì mở ra quá nhiều lần: “Trời mưa thì anh về. Pha giúp anh ly trà thật đậm, nhớ bỏ quế nhé.”'}
  },
  qs:[
   {id:'q0',t:'“Cô đang đợi ai à?”',good:false,ans:'“Mình chỉ thích nghe tiếng mưa thôi… Trà của bạn pha ngon lắm.”'},
   {id:'q1',t:'“Mưa lớn thế mà cô không mở ô?”',need:'umb',good:true,mem:'«Ô là để đi tiếp. Còn mình… chỉ đang đứng lại thôi.»',ans:'Cô im một lúc lâu.<br><br>“Người ấy từng bảo, ô là để đi tiếp. Còn mình… mình chỉ đang đứng lại thôi.”'},
   {id:'q2',t:'“Sợi chỉ đỏ trên cán ô là của ai vậy?”',need:'thr',good:true,mem:'«Anh buộc để mình khỏi lạc ô giữa chợ đông. Buộc dở tệ, mà mình chưa dám tháo.»',ans:'Cô khẽ chạm vào sợi chỉ.<br><br>“Của anh ấy. Hồi đó anh buộc để mình khỏi lạc ô giữa chợ đông. Buộc dở tệ lắm… mà mình chưa dám tháo.”'},
   {id:'q3',t:'“Trà nguội rồi, để tôi pha ly mới nhé?”',need:'cup',good:true,mem:'«Nếu uống hết, mình sẽ phải thừa nhận là buổi chờ đã xong.»',ans:'“Đừng nhé.” Cô mỉm cười rất nhẹ. “Nếu mình uống hết, hình như mình sẽ phải thừa nhận là buổi chờ đã xong.”'},
   {id:'q4',t:'“Mảnh giấy trong túi cô… là của người ấy sao?”',need:'note',good:true,mem:'«Mình thuộc lòng từng chữ, mà vẫn không nhớ nổi vị trà anh thích.»',ans:'Cô giật mình, rồi gật đầu.<br><br>“Anh viết trước ngày đi xa. Mình đọc nhiều đến mức thuộc lòng từng chữ… vậy mà vẫn không nhớ nổi vị trà anh thích. Lạ nhỉ?”'}
  ],
  visits:[
   {open:'Trời mưa rồi… may quá, mình vẫn kịp. Cho mình một ly trà gió đầu suối nhé.',
    after:'Cảm ơn bạn. À… cho mình xin thêm một ly nữa, để ở bàn đối diện nhé. Không cần ai uống đâu.',
    beat:'Cô nhấp đúng một ngụm rồi đặt xuống, mắt hướng ra cửa. Ly thứ hai được đặt ở chiếc bàn đối diện, nơi nhìn được con đường ngoài hiên.<br><br>“Mưa mà. Kiểu gì cũng có người ghé.”<br><br>Rồi cô cười, như vừa lỡ lời.',
    mem:'Cô gọi trà gió đầu suối, và xin thêm một ly để trống ở bàn đối diện.'},
   {open:'Lại mưa rồi. Chỗ cũ của mình còn trống không? Ly như lần trước nhé.',
    after:'Cô nhấp một ngụm rồi lặng im. Ly thứ hai vẫn nguội dần ở phía đối diện.',
    ask:true,askText:'Cô đang nhìn bạn, hình như muốn nói điều gì nhưng chưa biết bắt đầu từ đâu. Bạn muốn hỏi gì?'},
   {open:'Mưa dai thật… hay là mình đến quá sớm nhỉ? Ly như cũ nhé.',
    after:'Cô xoa nhẹ cán ô, ánh mắt trôi theo giọt nước trên kính.',
    ask:true,askText:'Tiếng mưa đều đều. Có vẻ cô sẵn lòng kể thêm một chút, nếu bạn hỏi đúng điều.'},
   {puzzle:true,
    open:'Hôm nay mình muốn nhờ bạn một việc lạ. Mình nhớ rõ cả tiếng mưa hôm anh ấy đi, mà lại quên mất anh thích uống trà gì. Bạn pha giúp mình ly trà của anh ấy nhé? Cứ đoán cũng được.',
    hints:['Ngon lắm… nhưng không phải vị anh ấy. Anh hay nói, trà phải đậm như đêm đông.','Gần rồi… Anh còn bỏ thêm thứ gì từ vỏ cây, ấm ấm, thơm thơm. Mình nhớ mùi, mà không nhớ tên.','Hay là… trà đen với quế? Bạn xem mảnh giấy trong túi mình xem, anh viết cả ở đó.'],
    win:'Cô cầm ly lên, hít một hơi thật sâu. Hơi nóng phủ mờ đôi mắt cô.',
    winBeat:'“Đúng rồi… là vị này.” Giọng cô run nhẹ. “Ngày nào anh cũng làm cả căn bếp thơm mùi quế.”<br><br>Cô đặt ly trà ấy xuống bàn đối diện, cạnh ly cũ đã nguội, rồi nói rất khẽ:<br><br>“Cảm ơn bạn. Mình nghĩ… mình nhớ được rồi.”',
    mem:'Anh thích trà đen thật đậm, thơm mùi quế như cả căn bếp mùa đông.'},
   {open:'Hôm nay mình không đứng ngoài hiên nữa. Ô của mình mở rồi này! Cho mình ly trà gió đầu suối nhé… lần này mình sẽ uống hết.',
    after:'Cô uống cạn ly trà đến giọt cuối cùng, lần đầu tiên.',
    beat:'Ly thứ hai vẫn ở đó, nhưng cô không nhìn ra cửa nữa.<br><br>“Anh ấy có về hay không, mình cũng sẽ ổn thôi. Mưa rồi cũng tạnh mà.”<br><br>Cô để chiếc ô giấy dựa bên cửa sổ. “Dành cho ai đó cần trú mưa nhé.”<br><br>Ngoài hiên, mưa nhỏ dần. Lạ thay, ly trà ở bàn đối diện… vẫn còn ấm.',
    mem:'«Mưa rồi cũng tạnh mà.»'}
  ]}
};
/* ====== NGHỆ THUẬT PHA TRÀ ====== */
const WATERS={
 suoi:{n:'Nước suối',e:'💧',lv:1,tags:{},d:'Trong và trung tính.'},
 mua:{n:'Nước mưa',e:'🌧️',lv:2,tags:{diu:1},rain:true,d:'Chỉ hứng được khi trời mưa. Thêm vị dịu.'},
 suong:{n:'Sương mai',e:'🌫️',lv:3,tags:{thanh:1},d:'Thêm vị thanh nhẹ.'}
};
const BTEMP={};for(const k in BASES){const B=BASES[k];BTEMP[k]=[Math.round((B.t[0]+B.t[1])/2),(B.m[0]+B.m[1])]}
const INGTW={};for(const k in INGS)INGTW[k]=[0,0];
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function idealOf(base,ings){
 const key=base+'|'+ings.slice().sort().join(','),h=hashStr(key);
 let t=BTEMP[base][0],s=BTEMP[base][1];
 for(const i of ings){t+=INGTW[i][0];s+=INGTW[i][1]}
 return{t:Math.round(t),s:Math.max(2.5,Math.round(s*2)/2)}}
function brewQ(base,ings,temp,steep,rinsed,dd){
 const e=idealOf(base,ings),dt=temp-e.t,ds=steep-e.s;
 const tq=Math.max(0,1-Math.max(0,Math.abs(dt)-3)/14),sq=Math.max(0,1-Math.max(0,Math.abs(ds)-.7)/(e.s*.6+1));
 const fb=[];
 if(Math.abs(dt)>3)fb.push(dt>0?'nước hơi nóng, vị gắt':'nước hơi nguội, vị nhạt');
 if(Math.abs(ds)>.7)fb.push(ds>0?'ủ hơi lâu, đắng chát':'ủ hơi non, chưa ra vị');
 const ad=dd==null?0:Math.abs(dd),dq=ad===0?1:ad===1?.82:ad===2?.55:.3;
 if(dd>0)fb.push('lá trà hơi nhiều, nước đậm và chát');if(dd<0)fb.push('lá trà hơi ít, vị nhạt');
 let Q=dd==null?tq*.5+sq*.5:tq*.35+sq*.35+dq*.3;if(BASES[base].rinse&&!rinsed){Q=Math.max(0,Q-.12);fb.push('chưa tráng trà, còn vị bụi')}
 return{Q,fb,e,tq,sq,dq,dt,ds}}
const GKEY='tiem-tra-dom-dom-v1';

/* ====== TRẠNG THÁI ====== */
const $=id=>document.getElementById(id);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function fresh(){return{recipes:{},tryLog:{},story:{},dq:null,riddles:{},pastry:{},name:'',coins:60,served:0,perfect:0,hearts:{},read:{},book:{},stock:{mat:3,que:3},decor:[],plots:[],lastDaily:'',streak:0,mailSeen:0,music:true,first:false,fireflies:0,seen:[]}}
let G=fresh();
try{const s=localStorage.getItem(GKEY);if(s)G=Object.assign(fresh(),JSON.parse(s))}catch(e){}
G.story=G.story||{};G.mastery=G.mastery||{};G.recipes=G.recipes||{};G.tryLog=G.tryLog||{};
let saveT=0;function save(){try{localStorage.setItem(GKEY,JSON.stringify(G))}catch(e){}}
function lvl(){let l=1;for(let i=0;i<LEVELS.length;i++)if(G.served>=LEVELS[i])l=i+1;return l}
function amb(){return G.decor.reduce((s,id)=>s+DECOR.find(d=>d.id===id).amb,0)}
const fmt=s=>s.replace(/\{name\}/g,G.name||PERSONAL.name).replace(/\{from\}/g,PERSONAL.from);
function plotCount(){const l=lvl();return 3+(l>=3)+(l>=5)+(l>=7)}
function availBases(){return Object.keys(BASES).filter(k=>BASES[k].lv<=lvl())}
function availIngs(){return Object.keys(INGS).filter(k=>INGS[k].lv<=lvl())}

/* ====== TRÀ ====== */
function teaOf(base,ings){
 const tags={};const add=t=>{for(const k in t)tags[k]=(tags[k]||0)+t[k]};
 add(BASES[base].tags);ings.forEach(i=>add(INGS[i].tags));
 const ss=ings.slice().sort();const key=base+'|'+ss.join(',');
 let r=0,g=0,b=0,w=0;const parts=[[BASES[base].c,2],...ss.map(i=>[INGS[i].c,1])];
 for(const [c,k] of parts){r+=parseInt(c.slice(1,3),16)*k;g+=parseInt(c.slice(3,5),16)*k;b+=parseInt(c.slice(5,7),16)*k;w+=k}
 const col='rgb('+Math.round(r/w)+','+Math.round(g/w)+','+Math.round(b/w)+')';
 const name=POETIC[key]||(BASES[base].n+ss.map(i=>' '+INGS[i].n.toLowerCase()).join(''));
 return{key,tags,col,name,base,ings:ss};
}
function topTags(tags,n){return Object.keys(tags).sort((a,b)=>tags[b]-tags[a]).slice(0,n||3)}
function totalTeas(){return Object.keys(BASES).length*(1+Object.keys(INGS).length+Object.keys(INGS).length*(Object.keys(INGS).length-1)/2)}
function cupSVG(col,size){const s=size||64;return '<svg viewBox="0 0 64 64" width="'+s+'" height="'+s+'"><ellipse cx="32" cy="56" rx="22" ry="4" fill="rgba(0,0,0,.3)"/><path d="M12 22h38v14a19 19 0 0 1-19 19 19 19 0 0 1-19-19z" fill="#fff4e2"/><path d="M14 24h34v10a17 17 0 0 1-17 17 17 17 0 0 1-17-17z" fill="'+col+'"/><ellipse cx="31" cy="24" rx="17" ry="3" fill="rgba(255,255,255,.28)"/><path d="M50 26h4a6 6 0 0 1 0 12h-5" fill="none" stroke="#fff4e2" stroke-width="3.5" stroke-linecap="round"/><path d="M24 15q-3-4 0-8M32 14q-3-4 0-8M40 15q-3-4 0-8" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"/></svg>'}

/* ====== KHÁCH ====== */
let guest=null,sel={base:null,ings:[],water:'suoi'};
function unlockedSp(){return SP.filter(s=>s.lv<=lvl())}
let COMBOS=null,COMBOSLV=0;
function combos(){const l=lvl();if(COMBOS&&COMBOSLV===l)return COMBOS;
 const bs=availBases(),is=availIngs(),cs=[];
 for(const b of bs){cs.push(teaOf(b,[]));for(let i=0;i<is.length;i++){cs.push(teaOf(b,[is[i]]));for(let j=i+1;j<is.length;j++)cs.push(teaOf(b,[is[i],is[j]]))}}
 COMBOS=cs;COMBOSLV=l;return cs}
function feasiblePairs(){
 const pairs={};
 for(const c of combos()){const ks=Object.keys(c.tags);for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=ks[i],b2=ks[j];if(c.tags[a]+c.tags[b2]>=4)pairs[a+'|'+b2]=1}}
 return Object.keys(pairs).map(k=>k.split('|'));
}
function makeGuest(){
 const SG=storyDue();if(SG)return makeStoryGuest(SG);
 const list=unlockedSp(),ph=NIGHT.phase;
 const w=list.map(s=>{let x=1+Math.max(0,3-(G.hearts[s.id]||0)/6);if(s.id==='owl'&&ph===2)x*=3;if(s.id==='firefly'&&ph===0)x*=3;if(s.id==='cat'&&ph>=2)x*=2;if(s.id==='deer'&&ph===3)x*=3;return x});
 let r=Math.random()*w.reduce((a,b)=>a+b,0),sp=list[0];
 for(let i=0;i<list.length;i++){r-=w[i];if(r<=0){sp=list[i];break}}
 if(guest&&guest.sp===sp&&list.length>1&&Math.random()<.6)sp=rnd(list.filter(s=>s!==guest.sp));
 const L=lvl(),hs=G.hearts[sp.id]||0;
 let n=L<=1?1:L===2?(Math.random()<.3?2:1):L<=4?2:(Math.random()<.4?3:2);
 if(hs>=14&&n<3&&Math.random()<.5)n++;
 const vip=hs>=14&&n>=2&&Math.random()<.5;
 const pStrong=L>=5?(L>=7?.45:.3):0,pAvoid=L>=3?(L>=7?.55:.4):0;
 let want,th,avoid=null,base=null,tries=0;
 do{
  want=[];const tg=Object.keys(TAGN);while(want.length<n){const t=rnd(tg);if(!want.includes(t))want.push(t)}
  th={};if(n<=2&&Math.random()<pStrong){th[want[0]]=3}
  base=L>=3&&Math.random()<(L>=6?.45:.3)?rnd(availBases()):null;
  avoid=null;if(Math.random()<pAvoid){const o=Object.keys(TAGN).filter(t=>!want.includes(t));avoid=rnd(o)}
  tries++;
  var okc=combos().some(c=>scoreTea({want,th,avoid,base},c)===3);
 }while(!okc&&tries<60);
 if(!okc){want=rnd(feasiblePairs());th={};avoid=null;base=null}
 const cup=!base&&L>=2&&Math.random()<.4?rnd(['s','l']):null;
 const ps=PASTRY.filter(x=>x.lv<=lvl()),pastry=lvl()>=2&&ps.length&&Math.random()<.4?rnd(ps):null;
 const P=t=>(th[t]?'thật ':'')+TAGP[t];
 let body;
 if(want.length===1)body=rnd(['Cho mình một ly trà '+P(want[0])+' nhé.','Mình muốn thứ gì đó '+P(want[0])+'.','Trà '+P(want[0])+' được không bạn?']);
 else if(want.length===2)body=rnd(['Cho mình một ly trà '+P(want[0])+' và '+P(want[1])+' nhé.','Hôm nay mình muốn thứ gì đó '+P(want[0])+', '+P(want[1])+'.','Trà '+P(want[0])+', '+P(want[1])+' được không bạn?','Mình đang thèm vị '+P(want[0])+' mà '+P(want[1])+' lắm.']);
 else body='Hôm nay mình kén một chút: trà '+P(want[0])+', '+P(want[1])+' và '+P(want[2])+' nhé.';
 const text=sp.pre+body+(avoid?' Mà đừng quá '+TAGN[avoid]+' nhé.':'')+(base?' Cho mình loại '+BASES[base].n.toLowerCase()+' nhé.':'')+(cup?' Cho mình '+CUPS[cup].n.toLowerCase()+' nhé.':'')+(vip?' (Bạn thân nên mình hơi kén 😄)':'');
 const speed=1.8+Math.random()*1.0,z0=.5+Math.random()*.22;
 return{sp,want,th,base,cup,vip,avoid,pastry,pdone:false,text,x:-1.2,state:'in',t:0,react:'',bob:Math.random()*6,speed,zone:[z0,z0+.17+Math.random()*.1]};
}
function scoreTea(g,tea){
 const w=g.want,th=g.th||{},n=w.length,v=t=>tea.tags[t]||0;
 const sat=w.filter(t=>v(t)>=(th[t]||1)).length,part=w.filter(t=>v(t)>0).length;
 let st;
 if(sat===n){const sum=w.reduce((s,t)=>s+v(t),0);st=sum>=n*2||Object.keys(th).length&&sum>=n*2-1?3:2}
 else if(part===0)st=0;
 else st=(n===3&&sat===2)?2:1;
 if(g.avoid&&v(g.avoid)>0)st=Math.max(0,st-1);
 if(g.base&&tea.base!==g.base)st=Math.min(st,1);
 if(g.cup&&tea.cup&&tea.cup!==g.cup)st=Math.min(st,2);
 return st}
function whyText(g,tea){
 const th=g.th||{},v=t=>tea.tags[t]||0,out=[];
 for(const t of g.want){const need=th[t]||1;if(v(t)<need)out.push(v(t)?'vị '+TAGN[t]+' còn nhạt (cần '+need+', có '+v(t)+')':'thiếu vị '+TAGN[t])}
 if(g.cup&&tea.cup&&tea.cup!==g.cup)out.push('khách muốn '+CUPS[g.cup].n.toLowerCase());
 if(g.base&&tea.base!==g.base)out.push('khách muốn đúng loại '+BASES[g.base].n.toLowerCase());
 if(g.avoid&&v(g.avoid)>0)out.push('có vị '+TAGN[g.avoid]+' mà khách không thích');
 if(!out.length&&scoreTea(g,tea)<3)out.push('đủ vị rồi, nhưng chưa đậm — thêm nguyên liệu cùng vị hoặc pha thật chuẩn');
 return out.join('; ')}
