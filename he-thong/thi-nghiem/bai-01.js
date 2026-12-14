/* PHẦN MÃ của bài 1 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-01.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 1 – Vật lí 12: Cấu trúc của chất. Sự chuyển thể
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình hạt ----------
  // Nguyên tắc vật lí của mô hình:
  //  * Tốc độ của phân tử chỉ phụ thuộc nhiệt độ (v ~ căn T Kelvin), KHÔNG phụ thuộc thể: ở cùng nhiệt độ,
  //    động năng trung bình như nhau. Vì vậy khi nhiệt độ đứng yên lúc chuyển thể, hạt không nhanh lên.
  //  * Rắn: dao động nhanh nhưng biên độ nhỏ quanh nút mạng. Lỏng: dao động trong "lồng" + trôi chậm.
  //    Khí: chuyển động tự do, va chạm thành bình.
  //  * Mật độ rắn và lỏng bằng nhau (nước lỏng đặc hơn nước đá một chút). Khí loãng hơn (rút gọn, không đúng tỉ lệ).
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(12345), N=36, W=300, H=200, KV=6.4;
  var P=[];
  for(var i=0;i<N;i++){
    var c=i%9, r=Math.floor(i/9), sx=54+c*24, sy=112+r*24, u=R();
    P.push({
      sx:sx, sy:sy,
      lx:150+(sx-150)*0.88+(R()-.5)*14, ly:148+(sy-148)*0.88+(R()-.5)*14,   // lỏng: co nhẹ (đặc hơn đá một chút) + xáo trộn
      ph:R()*6.283, ps:R()*6.283, rk:R(),
      f:(0.6+0.7*u)/0.971,                                   // hệ số tốc độ riêng, bình phương trung bình = 1
      th:R()*6.283, g0x:10+R()*(W-20), g0y:10+R()*(H-20)
    });
  }
  function vel(T){return KV*Math.sqrt(T+273.15)}            // px/s, tỉ lệ căn nhiệt độ Kelvin
  function tri(u,Lo,Hi){var L=Hi-Lo,m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function pos(p,cat,t,T){
    var v=p.f*vel(T);
    if(cat==='solid'){var A=2.4,w=v/A;
      return [p.sx+A*Math.sin(w*t+p.ph), p.sy+A*Math.cos(1.13*w*t+p.ps)];}
    if(cat==='liquid'){var b=4.5,w2=v/b;
      return [p.lx+b*Math.sin(w2*t+p.ph)+5*Math.sin(1.3*t+p.ps), p.ly+b*Math.cos(1.13*w2*t+p.ps)+5*Math.cos(1.1*t+p.ph)];}
    return [tri(p.g0x+v*Math.cos(p.th)*t,8,W-8), tri(p.g0y+v*Math.sin(p.th)*t,8,H-8)];
  }
  function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}

  // Đường cong nung nóng định tính của 1 khối nước tinh khiết, áp suất khí quyển chuẩn (Q: 0..100, đơn vị tuỳ ý).
  // Chỉ giữ ĐÚNG THỨ TỰ lớn nhỏ của các đoạn như thực tế (hóa hơi > đun nước > nóng chảy > đun đá ≈ đun hơi), không đúng tỉ lệ.
  var SEG={s:10, m:25, l:50, b:90};
  function info(Q){
    if(Q<SEG.s) return {ph:'rắn',T:-20+Q*2,a:'solid',b:'solid',pr:0};
    if(Q<SEG.m) return {ph:'đang nóng chảy',T:0,a:'solid',b:'liquid',pr:(Q-SEG.s)/(SEG.m-SEG.s)};
    if(Q<SEG.l) return {ph:'lỏng',T:(Q-SEG.m)/(SEG.l-SEG.m)*100,a:'liquid',b:'liquid',pr:0};
    if(Q<SEG.b) return {ph:'đang hóa hơi',T:100,a:'liquid',b:'gas',pr:(Q-SEG.l)/(SEG.b-SEG.l)};
    return {ph:'khí (hơi)',T:100+(Q-SEG.b)*2,a:'gas',b:'gas',pr:0};
  }
  var DESC={'rắn':'Các phân tử xếp trật tự thành mạng, chỉ dao động quanh vị trí cân bằng cố định.',
    'đang nóng chảy':'Nhiệt độ giữ nguyên 0 °C: nhiệt lượng dùng để phá dần mạng tinh thể (tăng thế năng tương tác), động năng trung bình chưa đổi.',
    'lỏng':'Các phân tử vẫn sát nhau nhưng vị trí cân bằng dịch chuyển được, nên các phân tử trượt qua nhau.',
    'đang hóa hơi':'Nhiệt độ giữ nguyên 100 °C: nhiệt lượng giúp phân tử thắng lực hút, bứt ra xa nhau; động năng trung bình chưa đổi.',
    'khí (hơi)':'Các phân tử ở xa nhau, chuyển động hỗn loạn, lực tương tác rất yếu, chiếm toàn bộ bình.'};
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  // đồ thị T theo Q
  // Đồ thị T theo Q: gốc O = (Q=0, T=0). Trục Q đi qua T = 0; phần dưới 0 °C vẽ phía dưới trục.
  var GX=335, GY=150;           // gốc O: x = GX + Q ; y = GY - T
  var CURVE=[[0,-20],[SEG.s,0],[SEG.m,0],[SEG.l,100],[SEG.b,100],[100,120]];
  function graph(Q,T){
    var pts=CURVE.map(function(p){return (GX+p[0])+','+(GY-p[1])}).join(' ');
    var g='', ax='style="stroke:var(--svg-box)" stroke-width="1.5"', tx='font-size="13" style="fill:var(--svg-label)"';
    g+='<line x1="'+GX+'" y1="'+(GY-124)+'" x2="'+GX+'" y2="'+(GY+30)+'" '+ax+'/>';          // trục T
    g+='<line x1="'+GX+'" y1="'+GY+'" x2="'+(GX+106)+'" y2="'+GY+'" '+ax+'/>';             // trục Q qua T = 0
    g+='<line x1="'+GX+'" y1="'+(GY-100)+'" x2="'+(GX+106)+'" y2="'+(GY-100)+'" style="stroke:var(--svg-box)" stroke-width=".8" stroke-dasharray="3 3"/>';
    g+='<text x="'+(GX-5)+'" y="'+(GY-96)+'" text-anchor="end" '+tx+'>100</text>';
    g+='<text x="'+(GX-5)+'" y="'+(GY+4)+'" text-anchor="end" '+tx+'>0</text>';               // số 0 đặt đúng ở gốc O
    g+='<text x="'+(GX+2)+'" y="'+(GY-128)+'" font-size="13" font-weight="700" style="fill:var(--svg-label)">t (°C)</text>';
    g+='<text x="'+(GX+106)+'" y="'+(GY+16)+'" font-size="13" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">Q</text>';
    g+='<polyline points="'+pts+'" fill="none" style="stroke:var(--svg-box)" stroke-width="2.5" stroke-linejoin="round"/>';
    g+='<circle cx="'+(GX+Q)+'" cy="'+(GY-T)+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="2"/>';
    return g;
  }

  window.LESSON = {
    id:'VL12-B01', total:10, MINTH:9,
    title:'Bài 1: Cấu trúc của chất. Sự chuyển thể',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Sử dụng mô hình động học phân tử, nêu được sơ lược cấu trúc của chất rắn, chất lỏng, chất khí.",
      "Giải thích được sơ lược một số hiện tượng vật lí liên quan đến sự chuyển thể: sự nóng chảy, sự hoá hơi."],
    cond:'Nước tinh khiết, áp suất khí quyển chuẩn. Mô hình 2 chiều, 36 hạt, chỉ định tính.',
    closer:'Có lúc cấp nhiệt mà nhiệt độ vẫn đứng yên: năng lượng đang bận “đổi đời” cho phân tử.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[{k:'Q',label:'Nhiệt lượng đã cấp (đơn vị tuỳ ý)',min:0,max:100,step:1,val:0,
        fmt:function(v){return String(v)}}],
      vb:'0 -26 450 226',
      anim:true,
      svg:function(s,t){
        var f=info(s.Q), out='';
        out+='<rect x="2" y="2" width="296" height="196" rx="8" fill="none" style="stroke:var(--svg-box)" stroke-width="2.5"/>';
        for(var i=0;i<N;i++){
          var p=P[i], A=pos(p,f.a,t,f.T), x=A[0], y=A[1];
          if(f.a!==f.b){var w=sm((f.pr-p.rk*0.7)/0.3), B=pos(p,f.b,t,f.T);
            x=A[0]+(B[0]-A[0])*w; y=A[1]+(B[1]-A[1])*w;}
          out+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>';
        }
        out+='<text x="4" y="-8" font-size="15" font-weight="700" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">t = '+Math.round(f.T)+' °C · '+f.ph+'</text>';
        out+=graph(s.Q,f.T);
        return '<svg viewBox="0 -26 450 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Các phân tử trong bình và đồ thị nhiệt độ theo nhiệt lượng">'+out+'</svg>';
      },
      out:function(s){var f=info(s.Q), ke=(f.T+273.15)/273.15;
        return '<b>Trạng thái: '+f.ph+'</b> · nhiệt độ '+Math.round(f.T)+' °C<br>'+DESC[f.ph]+
          '<br>Động năng trung bình của phân tử so với ở 0 °C: <b>×'+dec(ke,2)+'</b>'+
          '<br><small style="color:var(--muted)">Nước tinh khiết, áp suất khí quyển chuẩn. Mô hình rút gọn: các đoạn chỉ đúng thứ tự dài ngắn, không đúng tỉ lệ; thực tế phân tử khí cách nhau xa hơn nhiều.</small>';}
    },

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: cấp nhiệt đều cho hỗn hợp nước đá và nước tinh khiết đang ở 0 °C (áp suất khí quyển chuẩn, được khuấy đều, đá chưa tan hết). Nhiệt độ của hỗn hợp sẽ thế nào?',
        o:['Tăng đều theo thời gian, đá tan càng nhanh','Giữ nguyên 0 °C cho tới khi đá tan hết','Giảm dần xuống dưới 0 °C rồi mới tăng lại','Tăng nhanh lúc đầu, sau đó giảm dần'],c:1,
        h:'Nhớ lại ly trà đá: khi trong ly còn đá thì nước vẫn lạnh.',
        e:'Nhiệt độ giữ nguyên 0 °C cho đến khi đá tan hết.',
        r:{t:'Vì sao nhiệt lượng cấp vào không làm nhiệt độ tăng?',
          o:['Vì nhiệt lượng bị mất hết ra môi trường xung quanh nên không làm nóng',
             'Vì nhiệt lượng dùng phá vỡ cấu trúc (tăng thế năng tương tác), chưa tăng động năng',
             'Vì nước đá là chất cách nhiệt nên không nhận thêm nhiệt lượng',
             'Vì các phân tử đã ngừng chuyển động hoàn toàn khi đá tan'],c:1}},
      {t:'Theo mô hình động học phân tử, phát biểu nào đúng về chất rắn kết tinh?',
        o:['Các phân tử đứng yên hoàn toàn tại các nút của mạng tinh thể','Phân tử xếp trật tự, dao động quanh vị trí cân bằng cố định',
           'Các phân tử chuyển động hỗn loạn khắp thể tích của vật rắn','Các phân tử trượt qua nhau theo từng lớp giống như chất lỏng'],c:1,
        h:'Nhìn các hạt ở Q = 0 (thể rắn): chúng có đứng yên không?',
        e:'Phân tử rắn dao động quanh vị trí cân bằng; nhiệt độ càng cao thì dao động càng mạnh.'},
      {t:'Vì sao chất lỏng không giữ hình dạng cố định nhưng rất khó nén?',
        o:['Phân tử ở rất xa nhau nên các lớp dễ trượt lên nhau','Phân tử sát nhau nhưng vị trí cân bằng dịch chuyển được',
           'Phân tử đứng yên tại nút mạng như trong chất rắn','Giữa các phân tử hoàn toàn không có lực tương tác'],c:1,
        h:'“Khó nén” cho biết các phân tử sát nhau hay xa nhau?',
        e:'Sát nhau nên khó nén; vị trí cân bằng di chuyển nên chất lỏng chảy được, theo hình bình chứa.'},
      {t:'Nước tinh khiết đang sôi ở 100 °C (áp suất khí quyển chuẩn) vẫn được đun tiếp. Nhiệt lượng cấp thêm chủ yếu dùng để:',
        o:['Làm nhiệt độ của nước tiếp tục tăng, vượt quá mức 100 °C','Giúp phân tử thắng lực hút, bứt ra xa nhau (hóa hơi)',
           'Tách mỗi phân tử nước thành nguyên tử hiđrô và ôxi','Làm kích thước các phân tử nước nhỏ lại dần'],c:1,
        h:'Trên đồ thị ở nhiệm vụ 3: ở đoạn đang hóa hơi, nhiệt độ có đổi không?',
        e:'Khi đang sôi, nhiệt độ không đổi; năng lượng dùng để các phân tử thoát khỏi lực liên kết thành hơi.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Thanh trượt đang ở Q = 0: khối nước đá ở thể rắn (nhìn các hạt). Kéo để tìm đoạn vừa rắn vừa lỏng, khi nhiệt độ đứng yên trên đồ thị (khoảng giữa đoạn).',
        start:0,h:'Đoạn nằm ngang ở 0 °C, nằm khoảng từ 10 đến 25.',
        ok:function(s){return s.Q>=14&&s.Q<=21},
        d:'Nhiệt độ vẫn 0 °C dù nhiệt lượng tăng.',
        k:'Chất rắn: phân tử sắp xếp trật tự, dao động quanh vị trí cân bằng cố định. Nóng chảy: nhiệt độ không đổi; nhiệt lượng dùng phá mạng tinh thể (tăng thế năng tương tác).'},
      {t:'Nhiệm vụ 2: Kéo từ Q = 0 cho nước đá tan hết và nước nóng lên khoảng 40–80 °C (thể lỏng).',
        start:0,h:'Sau đoạn nằm ngang ở 0 °C, nhiệt độ tăng dần; cần Q từ 35 đến 45.',
        ok:function(s){return s.Q>=35&&s.Q<=45},
        d:'Ở thể lỏng các phân tử sát nhau nhưng trượt qua nhau.',
        k:'Chất lỏng: phân tử sát nhau nhưng vị trí cân bằng dịch chuyển được, nên chất lỏng chảy được và khó nén.'},
      {t:'Nhiệm vụ 3: Kéo từ Q = 0 tới khi toàn bộ khối chất thành khí (phân tử ở xa nhau, chuyển động hỗn loạn). Nhìn đoạn nằm ngang thứ hai trên đồ thị.',
        start:0,h:'Cần nhiệt lượng từ 90 trở lên.',
        ok:function(s){return s.Q>=90},
        d:'Ở thể khí các phân tử bay khắp bình.',
        k:'Chất khí: phân tử xa nhau, chuyển động hỗn loạn, lực tương tác yếu, chiếm toàn bộ bình. Hóa hơi: nhiệt độ không đổi ở 100 °C.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      // nhiệt độ nóng chảy / sôi ở áp suất khí quyển chuẩn, làm tròn (°C)
      var S=[{n:'thiếc',mp:232,bp:2602},{n:'chì',mp:327,bp:1749},{n:'kẽm',mp:420,bp:907},{n:'nhôm',mp:660,bp:2470},
             {n:'bạc',mp:962,bp:2162},{n:'thủy ngân',mp:-39,bp:357}];
      var key='vl12:last:B01', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      var pick,id,st,T,tries=0;
      do{
        pick=S[Math.floor(Math.random()*S.length)];
        st=Math.floor(Math.random()*4); // 0 rắn, 1 lỏng, 2 khí, 3 đang nóng chảy
        if(st===0) T=pick.mp-(30+Math.floor(Math.random()*12)*10);
        else if(st===1) T=pick.mp+30+Math.floor(Math.random()*Math.max(1,Math.floor((pick.bp-pick.mp-80)/30)))*10;
        else if(st===2) T=pick.bp+50+Math.floor(Math.random()*10)*20;
        else T=pick.mp;
        id=pick.n+':'+st;
      }while(id===last&&++tries<20);
      try{localStorage.setItem(key,id)}catch(e){}
      var names=['Thể rắn','Thể lỏng','Thể khí','Vừa rắn vừa lỏng, nhiệt độ không đổi'];
      var t,e;
      if(st<3){
        t='Ở áp suất khí quyển chuẩn, '+pick.n+' nóng chảy ở '+pick.mp+' °C và sôi ở '+pick.bp+' °C. Khi được giữ ổn định ở '+T+' °C, '+pick.n+' ở thể nào?';
        e='Dưới '+pick.mp+' °C: rắn; từ '+pick.mp+' °C đến '+pick.bp+' °C: lỏng; trên '+pick.bp+' °C: khí. Ở '+T+' °C, '+pick.n+' ở '+names[st].toLowerCase()+'.';
      }else{
        t='Ở áp suất khí quyển chuẩn, '+pick.n+' tinh khiết nóng chảy ở '+pick.mp+' °C. Đang đun một mẫu '+pick.n+': nhiệt kế chỉ đúng '+pick.mp+' °C và trong bình vẫn còn cả phần rắn lẫn phần lỏng. Mẫu ở thể nào?';
        e='Đúng ở nhiệt độ nóng chảy, khi còn cả rắn và lỏng thì nhiệt độ giữ nguyên '+pick.mp+' °C: mẫu vừa rắn vừa lỏng.';
      }
      return {t:t,o:names,c:st,meta:{name:pick.n,mp:pick.mp,bp:pick.bp,T:T,state:st},h:'So sánh nhiệt độ với nhiệt độ nóng chảy và nhiệt độ sôi; nhớ đoạn nằm ngang trên đồ thị.',e:e};
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Chất rắn thì các phân tử đứng yên.”',
        w:'Nhìn bằng mắt thì vật rắn đứng yên nên dễ nghĩ hạt cũng đứng yên.',
        f:'Phân tử rắn luôn dao động quanh vị trí cân bằng; nóng hơn thì dao động mạnh hơn.'},
      {t:'Bẫy 2: “Cấp nhiệt thì nhiệt độ luôn tăng.”',
        w:'Quen với việc đun nước nóng dần.',
        f:'Khi đang nóng chảy hoặc đang sôi (chất tinh khiết, áp suất không đổi), nhiệt độ giữ nguyên dù vẫn cấp nhiệt: nhiệt lượng làm tăng thế năng tương tác, còn động năng trung bình giữ nguyên.'},
      {t:'Bẫy 3: “Làn khói trắng trên ấm nước sôi chính là hơi nước.”',
        w:'Thấy “trắng trắng” bay lên là gọi luôn là hơi.',
        f:'Hơi nước là chất khí, không nhìn thấy. Làn trắng là các giọt nước nhỏ do hơi ngưng tụ khi gặp không khí lạnh.'},
      {t:'Bẫy 4: “Nước chỉ hóa hơi khi sôi ở 100 °C.”',
        w:'Nhầm sự sôi với toàn bộ sự hóa hơi.',
        f:'Hóa hơi gồm bay hơi (xảy ra ở bề mặt, mọi nhiệt độ) và sôi (xảy ra cả trong lòng chất lỏng, ở nhiệt độ sôi).'}
    ],

    MORE:[
      'Chất rắn vô định hình (thủy tinh, nhựa đường) không có nhiệt độ nóng chảy xác định: mềm dần rồi chảy.',
      'Nhiệt độ sôi và nhiệt độ nóng chảy phụ thuộc áp suất: lên núi cao, nước sôi dưới 100 °C.',
      'Bay hơi xảy ra mọi nhiệt độ, nên quần áo ướt vẫn khô khi trời không nóng.',
      'Để làm nóng chảy 1 kg nước đá ở 0 °C cần khoảng 3,34×10^{5} J; để hóa hơi 1 kg nước ở 100 °C cần khoảng 2,26×10^{6} J, gấp khoảng 7 lần (sẽ học ở Bài 5 và Bài 6). Vì thế đoạn hóa hơi trên đồ thị dài hơn đoạn nóng chảy; trong bài này các đoạn chỉ giữ đúng thứ tự dài ngắn, không đúng tỉ lệ.'],

    // ---------- Đúng/sai: 2 câu × 4 ý (do mình soạn, thầy/cô duyệt) ----------
    TF:[
      {t:'Câu 1. Xét mô hình động học phân tử của ba thể rắn, lỏng, khí:',
        s:[{t:'Phân tử chất khí ở xa nhau, lực tương tác rất yếu nên chất khí chiếm toàn bộ thể tích bình chứa.',v:true,
            e:'Đúng: đặc điểm của chất khí.'},
           {t:'Trong chất rắn kết tinh, các phân tử đứng yên tại các nút mạng.',v:false,
            e:'Sai: chúng dao động quanh nút mạng.'},
           {t:'Trong chất lỏng, phân tử dao động quanh vị trí cân bằng nhưng vị trí này dịch chuyển được nên chất lỏng chảy được.',v:true,
            e:'Ý này đúng: vị trí cân bằng dịch chuyển được nên chất lỏng chảy được.'},
           {t:'Khoảng cách trung bình giữa các phân tử chất khí gần bằng khoảng cách giữa các phân tử chất rắn.',v:false,
            e:'Sai: ở chất khí xa nhau hơn rất nhiều.'}]},
      {t:'Câu 2. Cấp nhiệt đều cho khối nước đá tinh khiết ở −10 °C dưới áp suất khí quyển chuẩn:',
        s:[{t:'Khi nước đá đang nóng chảy, nhiệt độ khối chất tăng dần theo thời gian.',v:false,
            e:'Sai: nhiệt độ giữ 0 °C đến khi tan hết.'},
           {t:'Trong quá trình nóng chảy, nhiệt lượng cấp vào chủ yếu làm thay đổi thế năng tương tác giữa các phân tử.',v:true,
            e:'Ý này đúng: nhiệt lượng làm tăng thế năng tương tác, chưa làm tăng động năng.'},
           {t:'Sự hóa hơi của nước chỉ xảy ra khi nước sôi ở 100 °C.',v:false,
            e:'Sai: bay hơi xảy ra ở mọi nhiệt độ.'},
           {t:'Khi hóa hơi, phân tử phải thắng lực liên kết với các phân tử xung quanh nên khối chất cần nhận nhiệt lượng.',v:true,
            e:'Ý này đúng: hóa hơi cần nhận nhiệt để thắng lực liên kết.'}]}
    ]
  };
  window.LESSON.model=info;
  window.LESSON.sim={pos:pos,P:P,N:N,vel:vel};
})();
