/* PHẦN MÃ của bài 5 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-05.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 5 – Vật lí 12: Nhiệt nóng chảy riêng
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
// Hằng số (SGK Kết nối tri thức, xem docs/nguon-bai-05.md): λ nước đá = 3,34×10^5 J/kg; c nước = 4200 J/(kg·K); c nước đá = 2100 J/(kg·K);
// nhiệt hóa hơi riêng của nước 2,26×10^6 J/kg (chỉ dùng làm đáp án nhiễu "nhầm với hóa hơi").
(function(){
  var SUB=[{n:'nước đá',lam:3.34e5,Tm:0},{n:'đồng',lam:1.8e5,Tm:1084},{n:'sắt',lam:2.77e5,Tm:1535}];
  var LAMTXT=['3,34×10^{5}','1,8×10^{5}','2,77×10^{5}'];
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function n3(x){var s=Number(x).toPrecision(3);if(/e/.test(s))s=String(Math.round(+s));return s.replace('.',',')}
  function sci(x){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e),r=Math.round(m*100)/100;if(r>=10){r/=10;e++}return r.toFixed(2).replace('.',',')+'×10^{'+e+'}'}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

  // trạng thái phòng thí nghiệm: khối chất rắn kết tinh đã ở sẵn nhiệt độ nóng chảy, được cấp nhiệt lượng Q
  function info(s){
    var S=SUB[s.sub], Qc=S.lam*s.m/1000, r=s.Q/Qc;           // Qc (kJ) = λ m
    var ph, done=Math.abs(r-1)<1e-9;
    if(s.Q<=0) ph='rắn, đang ở nhiệt độ nóng chảy, chưa chảy';
    else if(done) ph='vừa chảy hết';
    else if(r<1) ph='đang nóng chảy (còn cả rắn lẫn lỏng)';
    else ph='đã chảy hết';
    return {S:S,Qc:Qc,r:r,ph:ph,frac:Math.min(1,Math.max(0,r)),done:r>=1-1e-9};
  }
  var X0=250, XW=180, QMAX=700, YF=125, Y0=200;     // gốc đồ thị; x = X0 + XW·Q/QMAX
  function gx(q){return X0+XW*q/QMAX}
  function lbl(x,y,txt,extra){return '<text x="'+x+'" y="'+y+'" font-size="13" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">'+txt+'</text>'}
  var SUBT='<tspan baseline-shift="sub" font-size="11">';

  window.LESSON = {
    id:'VL12-B05', total:10, MINTH:9,
    title:'Bài 5: Nhiệt nóng chảy riêng',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Nêu được định nghĩa nhiệt nóng chảy riêng.",
      "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt nóng chảy riêng bằng dụng cụ thực hành.",
      "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt nóng chảy riêng."],
    cond:'Khối chất rắn kết tinh đã ở sẵn nhiệt độ nóng chảy, áp suất khí quyển chuẩn, bỏ qua hao phí và sự thay đổi thể tích. Nhiệt nóng chảy riêng: nước đá 3,34×10^{5} J/kg, đồng 1,8×10^{5} J/kg, sắt 2,77×10^{5} J/kg. Khi tính toán: c nước = 4200 J/(kg·K), c nước đá = 2100 J/(kg·K).',
    closer:'Làm tan hẳn một khối nước đá “ngốn” lượng nhiệt đủ đun nóng khối nước cùng khối lượng thêm gần 80 °C. Đá lạnh mà tính toán không hề lạnh lùng.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'sub',label:'Chất (0 nước đá, 1 đồng, 2 sắt)',min:0,max:2,step:1,val:0,fmt:function(v){return SUB[v].n}},
        {k:'m',label:'Khối lượng m (kg)',min:0.5,max:2,step:0.5,val:1,fmt:function(v){return dec(v,1)}},
        {k:'Q',label:'Nhiệt lượng đã cấp Q (kJ)',min:0,max:700,step:20,val:0,fmt:function(v){return String(v)}}],
      vb:'0 0 460 245',
      anim:true,
      svg:function(s,t){
        var f=info(s), o='', r=f.frac, H=110, base=185;
        // bình
        o+='<path d="M30,50 L30,175 Q30,187 42,187 L158,187 Q170,187 170,175 L170,50" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        var hl=H*r, hs=H*(1-r);
        if(hl>0.5)o+='<rect x="33" y="'+(base-hl).toFixed(1)+'" width="134" height="'+hl.toFixed(1)+'" rx="4" style="fill:var(--particle)" fill-opacity=".55"/>';
        if(hs>0.5)o+='<rect x="45" y="'+(base-H).toFixed(1)+'" width="110" height="'+hs.toFixed(1)+'" rx="6" style="fill:var(--main);stroke:var(--svg-box)" fill-opacity=".75" stroke-width="2"/>';
        if(hs>=20)o+=lbl(100,(base-H+hs/2+5).toFixed(1),'rắn','text-anchor="middle"');
        if(hl>=20)o+=lbl(100,(base-hl/2+5).toFixed(1),'lỏng','text-anchor="middle"');
        // bếp và ngọn lửa (nhấp nháy theo t)
        o+='<rect x="45" y="205" width="110" height="9" rx="3" style="fill:var(--svg-box)"/>';
        if(s.Q>0){for(var i=0;i<5;i++){var fx=62+i*19, fh=11+5*Math.sin(t*9+i*1.7)+3*Math.sin(t*5.3+i);
          o+='<path d="M'+(fx-6)+',203 Q'+fx+','+(203-fh*1.5).toFixed(1)+' '+(fx+6)+',203 Z" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1"/>'}}
        var tt=(f.r>1+1e-9)?'t > '+f.S.Tm+' °C':'t = '+f.S.Tm+' °C';
        o+=lbl(100,22,tt,'text-anchor="middle" font-weight="700" font-size="15"');
        o+=lbl(100,40,f.S.n+' '+dec(s.m,1)+' kg · '+(s.Q<=0?'chưa chảy':f.r<1-1e-9?'đang chảy':f.r<=1+1e-9?'vừa chảy hết':'đã chảy hết'),'text-anchor="middle" font-size="13"');
        // đồ thị T theo Q
        var ax='style="stroke:var(--svg-box)" stroke-width="1.5"';
        o+='<line x1="'+X0+'" y1="'+(Y0-150)+'" x2="'+X0+'" y2="'+Y0+'" '+ax+'/><line x1="'+X0+'" y1="'+Y0+'" x2="'+(X0+XW+10)+'" y2="'+Y0+'" '+ax+'/>';
        o+='<text x="'+(X0+4)+'" y="'+(Y0-154)+'" font-size="13" font-weight="700" style="fill:var(--svg-label)">t (°C)</text>';
        o+='<text x="'+(X0+XW+10)+'" y="'+(Y0-8)+'" font-size="13" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">Q (kJ)</text>';
        o+='<text x="'+(X0-5)+'" y="'+(YF+4)+'" font-size="13" text-anchor="end" style="fill:var(--svg-label)">T'+SUBT+'nc</tspan></text>';
        o+='<text x="'+X0+'" y="'+(Y0+16)+'" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">0</text>';
        o+='<text x="'+gx(QMAX)+'" y="'+(Y0+16)+'" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">700</text>';
        var xe=gx(Math.min(f.Qc,QMAX)), xr=X0+XW+8;
        o+='<polyline points="'+X0+','+YF+' '+xe.toFixed(1)+','+YF+'" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linecap="round"/>';
        o+='<polyline points="'+xe.toFixed(1)+','+YF+' '+xr+','+(YF-34)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="2" stroke-dasharray="4 4"/>';
        o+='<line x1="'+xe.toFixed(1)+'" y1="'+YF+'" x2="'+xe.toFixed(1)+'" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="3 3"/>';
        o+=lbl(Math.min(Math.max(xe,X0+30),X0+XW-20).toFixed(1),(Y0+34),'λm = '+n3(f.Qc)+' kJ','text-anchor="middle" font-size="13"');
        var dx,dy;
        if(f.r<=1){dx=gx(s.Q);dy=YF}else{var u=(s.Q-f.Qc)/Math.max(1,QMAX-f.Qc);dx=xe+(xr-xe)*Math.min(1,u);dy=YF-34*Math.min(1,u)}
        o+='<circle cx="'+dx.toFixed(1)+'" cy="'+dy.toFixed(1)+'" r="6.5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="2"/>';
        if(f.r>1+1e-9)o+=lbl(X0+10,YF-60,'nhiệt độ tăng tiếp','font-size="12"');
        return '<svg viewBox="0 0 460 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khối chất đang nóng chảy trong bình và đồ thị nhiệt độ theo nhiệt lượng">'+o+'</svg>';
      },
      out:function(s){
        var f=info(s), melted=Math.min(s.m,s.Q*1000/f.S.lam);
        var h='<b>'+f.S.n+'</b>: λ = '+LAMTXT[s.sub]+' J/kg · t_{nc} = '+f.S.Tm+' °C<br>'+
          'Để chảy hết m = '+dec(s.m,1)+' kg cần Q_{c} = λm = <b>'+n3(f.Qc)+' kJ</b>.<br>'+
          'Đã cấp Q = '+s.Q+' kJ → đã chảy <b>'+Math.round(f.frac*100)+'%</b> (m_{lỏng} = '+dec(melted,2)+' kg).<br>';
        if(s.Q<=0)h+='Trạng thái: '+f.ph+'.';
        else if(f.r<1-1e-9)h+='Trạng thái: '+f.ph+'. Nhiệt độ <b>giữ nguyên '+f.S.Tm+' °C</b> dù vẫn cấp nhiệt.';
        else if(f.r<=1+1e-9)h+='Trạng thái: '+f.ph+' ở '+f.S.Tm+' °C.';
        else h+='Trạng thái: '+f.ph+'. Phần nhiệt lượng thừa '+n3(s.Q-f.Qc)+' kJ làm chất lỏng nóng lên (ngoài phạm vi bài này).';
        return h;}
    },

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: một khối nước đá 1 kg ở 0 °C cần nhiệt lượng Q để tan hết thành nước ở 0 °C. Muốn làm tan hết khối nước đá 2 kg cũng ở 0 °C thì cần nhiệt lượng:',
        o:['Bằng Q, vì nhiệt độ của cả hai khối đều giữ nguyên 0 °C','Gấp đôi Q, vì nhiệt lượng tỉ lệ với khối lượng','Bằng một nửa Q, vì khối lớn thì dễ tan hơn','Gấp bốn lần Q, vì cả khối lượng lẫn thể tích tăng'],c:1,
        h:'Mỗi kilôgam nước đá ở 0 °C cần một lượng nhiệt như nhau để tan hết.',
        e:'Tan 1 kg cần Q = λ·1 kg; tan 2 kg cần λ·2 kg = 2Q. Nhiệt lượng làm nóng chảy hoàn toàn tỉ lệ thuận với khối lượng.',
        r:{t:'Vì sao nhiệt lượng làm nóng chảy tỉ lệ thuận với khối lượng?',
          o:['Vì mỗi kilôgam chất cần một nhiệt lượng như nhau để nóng chảy (λ không đổi)',
             'Vì λ tăng gấp đôi khi khối lượng tăng gấp đôi nên Q tăng gấp bốn',
             'Vì khối lượng lớn hơn thì nhiệt độ nóng chảy phải cao hơn',
             'Vì nhiệt độ không đổi nên nhiệt lượng cần thiết cũng không đổi'],c:0}},
      {t:'Nhiệt nóng chảy riêng của một chất rắn kết tinh là nhiệt lượng cần cung cấp để:',
        o:['1 kg chất đó tăng thêm 1 K mà vẫn ở thể rắn','1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy',
           '1 kg chất đó hóa hơi hoàn toàn ở nhiệt độ sôi','1 kg chất đó nóng lên tới nhiệt độ nóng chảy của nó'],c:1,
        h:'“Riêng” nghĩa là tính cho 1 kg; “nóng chảy” nghĩa là chuyển từ rắn sang lỏng.',
        e:'Nhiệt nóng chảy riêng λ là nhiệt lượng cần để 1 kg chất rắn nóng chảy hoàn toàn ở nhiệt độ nóng chảy; đơn vị J/kg. Phương án “tăng 1 K” là nhiệt dung riêng, phương án “hóa hơi” là nhiệt hóa hơi riêng.'},
      {t:'Cho nhiệt nóng chảy riêng của nước đá là 3,34×10^{5} J/kg và của đồng là 1,8×10^{5} J/kg. Nung chảy hoàn toàn 1 kg mỗi chất ở nhiệt độ nóng chảy của nó thì:',
        o:['Đồng cần nhiệt lượng lớn hơn vì đồng nóng chảy ở nhiệt độ cao hơn nhiều','Nước đá cần nhiệt lượng lớn hơn vì λ của nước đá lớn hơn',
           'Hai chất cần nhiệt lượng bằng nhau vì cùng khối lượng 1 kg','Không so sánh được vì hai chất có nhiệt độ nóng chảy khác nhau'],c:1,
        h:'Viết Q = λm cho từng chất với cùng m = 1 kg. Nhiệt độ nóng chảy có mặt trong công thức này không?',
        e:'Q = λm: cùng m = 1 kg thì Q tỉ lệ với λ. Nước đá cần 3,34×10^{5} J, đồng cần 1,8×10^{5} J. Nhiệt độ nóng chảy không xuất hiện trong công thức Q = λm.'},
      {t:'Đo nhiệt nóng chảy riêng của nước đá bằng bộ gia nhiệt điện, người ta tính λ = P·τ/m (P: công suất điện trung bình, τ: thời gian nóng chảy, m: khối lượng đá). Nếu bỏ qua việc một phần nhiệt toả ra môi trường thì λ tính được so với giá trị thật:',
        o:['Lớn hơn, vì điện năng P·τ gồm cả phần nhiệt hao phí','Nhỏ hơn, vì một phần nhiệt lượng đã bị mất đi',
           'Bằng nhau, vì nhiệt độ lúc nóng chảy không đổi','Không so sánh được, vì còn phụ thuộc nhiệt độ ban đầu của đá'],c:0,
        h:'So sánh nhiệt lượng thật sự làm đá tan với điện năng P·τ.',
        e:'Nhiệt lượng thật sự làm đá tan nhỏ hơn P·τ (một phần mất ra ngoài), nhưng ta lại lấy cả P·τ chia cho m, nên λ tính được lớn hơn giá trị thật.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Chọn nước đá. Với mỗi khối lượng m, tìm nhiệt lượng Q để nước đá vừa tan hết (đã chảy khoảng 100%, lệch không quá 5%). So Q với m ở vài khối lượng khác nhau.',
        start:{sub:0,m:1,Q:100},h:'Đồ thị: hoành độ của điểm cuối đoạn nằm ngang chính là λm. Với nước đá 1 kg, Q khoảng 334 kJ (thanh trượt nhảy 20 kJ nên chọn 320 hoặc 340).',
        ok:function(s){var f=info(s);return s.sub===0&&f.r>=0.95&&f.r<=1.05},
        d:'Nhiệt lượng để tan hết tỉ lệ với khối lượng.',
        k:'Q = λm: nước đá 1 kg cần khoảng 334 kJ, 2 kg cần gấp đôi. Nhiệt lượng để nóng chảy hoàn toàn tỉ lệ thuận với khối lượng; λ chỉ phụ thuộc loại chất.'},
      {t:'Nhiệm vụ 2: Cả ba chất đều 1,0 kg, đều đang ở nhiệt độ nóng chảy của mình và cùng nhận Q = 220 kJ. Chỉ đổi chất: tìm chất mà nhiệt lượng ấy chỉ làm chảy khoảng 80% khối lượng.',
        start:{sub:0,m:1,Q:220},h:'Tính r = Q/(λm) cho từng chất: chất nào có r khoảng 0,8 thì chỉ chảy 80%.',
        ok:function(s){var f=info(s);return s.m===1&&s.Q===220&&f.r>=0.75&&f.r<=0.85},
        d:'Cùng khối lượng, cùng Q nhưng mỗi chất chảy một lượng khác nhau.',
        k:'Nhiệt nóng chảy riêng là đặc trưng của từng chất: cùng khối lượng, cùng nhiệt lượng nhưng chất có λ lớn hơn thì chảy ít hơn (sắt λ = 2,77×10^{5} J/kg: 220 kJ chỉ làm chảy khoảng 79%).'},
      {t:'Nhiệm vụ 3: Chọn đồng. Kéo Q để đồng đang nóng chảy dở (khoảng 30% đến 70% khối lượng đã chảy), rồi nhìn nhiệt độ trên bình và đồ thị: nhiệt độ có tăng không?',
        start:{sub:0,m:1,Q:0},h:'Đoạn nằm ngang trên đồ thị là lúc đang nóng chảy. Cần Q nhỏ hơn λm của đồng nhưng không quá nhỏ.',
        ok:function(s){var f=info(s);return s.sub===1&&f.r>0.3&&f.r<0.7},
        d:'Đang nóng chảy thì nhiệt độ giữ nguyên.',
        k:'Trong lúc nóng chảy (còn cả rắn lẫn lỏng), nhiệt độ giữ nguyên ở nhiệt độ nóng chảy (đồng: 1084 °C) dù vẫn nhận nhiệt: nhiệt lượng dùng để phá cấu trúc tinh thể, không làm tăng động năng trung bình của phân tử.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      var C_W=4200, C_I=2100, L_W=2.26e6;
      var M5=[{n:'nước đá',lam:3.34e5,lt:'3,34×10^{5}'},{n:'đồng',lam:1.8e5,lt:'1,8×10^{5}'},{n:'sắt',lam:2.77e5,lt:'2,77×10^{5}'},{n:'chì',lam:0.25e5,lt:'0,25×10^{5}'}];
      var MET=[{n:'đồng',lam:1.8e5,lt:'1,8×10^{5}',c:380,Tm:1084},{n:'sắt',lam:2.77e5,lt:'2,77×10^{5}',c:440,Tm:1535},{n:'chì',lam:0.25e5,lt:'0,25×10^{5}',c:130,Tm:327}];
      function pickOf(a){return a[Math.floor(Math.random()*a.length)]}
      var key='vl12:last:B05', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      var res,tries=0;
      do{
        var type=Math.floor(Math.random()*4), q;
        if(type===0){ // Q = λ m, khối lượng cho bằng gam
          var S=pickOf(M5), mg=pickOf([150,200,250,300,400,500,600,750,800]), mk=mg/1000;
          var Q=S.lam*mk/1000;                                                   // kJ
          q={t:'Cho nhiệt nóng chảy riêng của '+S.n+' là '+S.lt+' J/kg. Nhiệt lượng cần cung cấp để '+mg+' g '+S.n+' đang ở nhiệt độ nóng chảy chuyển hoàn toàn sang thể lỏng là bao nhiêu kJ?',
             v:[Q, S.lam*mg/1000, L_W*mk/1000, S.lam/mk/1000], f:n3,
             e:'Q = λm = '+S.lt+' × '+dec(mk,3)+' = '+n3(Q*1000)+' J = '+n3(Q)+' kJ (đổi '+mg+' g = '+dec(mk,3)+' kg trước khi tính).',
             h:'Đổi gam sang kilôgam rồi dùng Q = λm; đổi kết quả sang kJ.',
             meta:{type:'A',sub:S.n,lam:S.lam,mg:mg}};
          q.t+=''; q.u=' kJ';
        }else if(type===1){ // λ = Q/m
          var S2=pickOf(M5), m2=pickOf([0.5,0.8,1.2,1.5,2,2.5]);
          var Qk=+(S2.lam*m2/1000).toPrecision(3);                               // kJ cho trong đề
          var lamv=Qk*1000/m2;
          q={t:'Một khối '+S2.n+' khối lượng '+dec(m2,1)+' kg đang ở nhiệt độ nóng chảy. Cần cung cấp '+n3(Qk)+' kJ để khối này chuyển hoàn toàn sang thể lỏng. Nhiệt nóng chảy riêng của '+S2.n+' bằng:',
             v:[lamv, Qk/m2, Qk*1000*m2, Qk*100/m2], f:function(x){return n3(x)+' J/kg'},
             e:'λ = Q/m = ('+n3(Qk)+'×10^{3} J)/'+dec(m2,1)+' kg = '+n3(lamv)+' J/kg (phải đổi kJ sang J).',
             h:'Đổi kJ sang J rồi chia cho khối lượng: λ = Q/m.',
             meta:{type:'B',Qk:Qk,m:m2}};
          q.u='';
        }else if(type===2){ // m = Q/λ (nước đá), đáp án tính bằng gam
          var Q3=pickOf([50,80,100,150,200,250,300]);
          var mgram=Q3*1000/3.34e5*1000;
          q={t:'Cho nhiệt nóng chảy riêng của nước đá là 3,34×10^{5} J/kg. Nhiệt lượng '+Q3+' kJ làm nóng chảy hoàn toàn được bao nhiêu gam nước đá đang ở 0 °C?',
             v:[mgram, Q3/3.34e5*1000, Q3*1000/L_W*1000, Q3*1000/3.34e5*100], f:function(x){return n3(x)+' g'},
             e:'m = Q/λ = ('+Q3+'×10^{3} J)/(3,34×10^{5} J/kg) = '+n3(mgram/1000)+' kg = '+n3(mgram)+' g.',
             h:'Đổi kJ sang J; kết quả tính ra kg rồi đổi sang g.',
             meta:{type:'C',Q:Q3}};
        }else{ // nung nóng rồi nóng chảy
          var ice=Math.random()<0.3, Sm, t0, m4=pickOf([1,1.5,2,2.5]);
          if(ice){Sm={n:'nước đá',lam:3.34e5,lt:'3,34×10^{5}',c:C_I,Tm:0};t0=pickOf([-5,-10,-15,-20,-30])}
          else{Sm=pickOf(MET);t0=pickOf([20,25,27,30])}
          var dT=Sm.Tm-t0, Q1=m4*Sm.c*dT, Q2=Sm.lam*m4, Qt=(Q1+Q2)/1000;
          q={t:'Khối '+Sm.n+' '+dec(m4,1)+' kg ở '+t0+' °C được nung nóng rồi nóng chảy hoàn toàn ở nhiệt độ nóng chảy '+Sm.Tm+' °C. Cho c = '+Sm.c+' J/(kg·K) (thể rắn) và λ = '+Sm.lt+' J/kg. Nhiệt lượng cần cung cấp tổng cộng là bao nhiêu kJ?',
             v:[Qt, Q1/1000, Q2/1000, (m4*Sm.c*(dT+273)+Q2)/1000], f:n3,
             e:'Giai đoạn 1 (nung nóng rắn): Q_{1} = mcΔT = '+dec(m4,1)+' × '+Sm.c+' × '+dT+' = '+n3(Q1/1000)+' kJ. Giai đoạn 2 (nóng chảy): Q_{2} = λm = '+n3(Q2/1000)+' kJ. Tổng Q = Q_{1} + Q_{2} = '+n3(Qt)+' kJ.',
             h:'Hai giai đoạn: làm nóng tới nhiệt độ nóng chảy (mcΔT), rồi nóng chảy (λm). Cộng cả hai.',
             meta:{type:'E',sub:Sm.n,m:m4,c:Sm.c,lam:Sm.lam,Tm:Sm.Tm,t0:t0}};
          q.u=' kJ';
        }
        var s=q.v.map(q.f);
        if(new Set(s).size<4)continue;
        var id=q.meta.type+':'+JSON.stringify(q.meta);
        if(id===last&&++tries<20)continue;
        var ord=shuffle([0,1,2,3]);
        res={t:q.t,o:ord.map(function(i){return s[i]+(q.u||'')}),c:ord.indexOf(0),h:q.h,e:q.e,meta:q.meta};
        res.meta.id=id;
        try{localStorage.setItem(key,id)}catch(e){}
        break;
      }while(true);
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Cứ cấp nhiệt thì nhiệt độ vật phải tăng, kể cả lúc đang nóng chảy.”',
        w:'Quen với việc đun nóng thì vật nóng dần lên.',
        f:'Chất rắn kết tinh đang nóng chảy giữ nguyên nhiệt độ nóng chảy cho tới khi chảy hết; nhiệt lượng làm thay đổi cấu trúc, không làm tăng động năng trung bình của phân tử.'},
      {t:'Bẫy 2: “Khối lượng càng lớn thì nhiệt nóng chảy riêng λ càng lớn.”',
        w:'Nhầm đại lượng riêng (tính cho 1 kg) với nhiệt lượng toàn phần.',
        f:'λ chỉ phụ thuộc loại chất (đơn vị J/kg). Nhiệt lượng Q = λm mới phụ thuộc khối lượng.'},
      {t:'Bẫy 3: “Nung chảy một khối kim loại ở nhiệt độ phòng chỉ cần Q = λm.”',
        w:'Chỉ nhớ công thức vừa học mà quên khối kim loại chưa ở nhiệt độ nóng chảy.',
        f:'Phải cộng hai phần: nhiệt lượng nung nóng tới nhiệt độ nóng chảy (mcΔT) và nhiệt lượng nóng chảy (λm).'},
      {t:'Bẫy 4: “Nhiệt nóng chảy riêng có đơn vị J/(kg·K) giống nhiệt dung riêng.”',
        w:'Hai đại lượng cùng là “nhiệt lượng tính cho 1 kg” nên dễ lẫn đơn vị.',
        f:'λ có đơn vị J/kg vì không có độ tăng nhiệt độ trong quá trình nóng chảy; còn nhiệt dung riêng c có đơn vị J/(kg·K).'}
    ],

    MORE:[
      'Khi 1 kg chất lỏng đông đặc hoàn toàn ở đúng nhiệt độ nóng chảy, nó toả ra nhiệt lượng bằng nhiệt lượng thu vào khi 1 kg chất đó nóng chảy, tức là bằng λ.',
      'Nhiệt lượng làm tan hết 1 kg nước đá ở 0 °C (3,34×10^{5} J) đủ để làm 1 kg nước nóng thêm khoảng 80 °C (vì 3,34×10^{5}/4200 ≈ 79,5).',
      'Các chất rắn vô định hình (thủy tinh, nhựa đường) không có nhiệt độ nóng chảy xác định, nên không có nhiệt nóng chảy riêng như chất rắn kết tinh.',
      'Vì sao đúc đồng khó hơn đúc chì: đồng phải nung tới khoảng 1084 °C và còn cần thêm 1,8×10^{5} J cho mỗi kilôgam để chảy hết, còn chì nóng chảy ở khoảng 327 °C và chỉ cần khoảng 0,25×10^{5} J/kg.'],

    // ---------- Đúng/sai: 2 câu × 4 ý ----------
    TF:[
      {t:'Câu 1. Về nhiệt nóng chảy riêng λ của một chất rắn kết tinh:',
        s:[{t:'Đơn vị của nhiệt nóng chảy riêng là J/kg.',v:true,
            e:'Đúng: λ = Q/m nên đơn vị là J/kg.'},
           {t:'Nhiệt nóng chảy riêng cho biết nhiệt lượng cần để 1 kg chất đó tăng thêm 1 K.',v:false,
            e:'Sai: đó là nhiệt dung riêng c. λ là nhiệt lượng để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy.'},
           {t:'Nhiệt lượng để làm nóng chảy hoàn toàn khối chất ở nhiệt độ nóng chảy tỉ lệ thuận với khối lượng của khối chất: Q = λm.',v:true,
            e:'Đúng: cùng loại chất thì λ không đổi, khối lượng gấp đôi thì Q gấp đôi.'},
           {t:'Trong lúc khối chất đang nóng chảy, nhiệt độ của nó tăng dần nên ngoài λm còn phải tính thêm mcΔT.',v:false,
            e:'Sai: lúc đang nóng chảy nhiệt độ giữ nguyên nên không có phần mcΔT trong giai đoạn này. Chỉ khi nung nóng khối chất tới nhiệt độ nóng chảy mới cần mcΔT.'}]},
      {t:'Câu 2. Cho λ nước đá = 3,34×10^{5} J/kg. Một khối nước đá khối lượng 0,50 kg ở 0 °C được cấp nhiệt, bỏ qua hao phí:',
        s:[{t:'Để chảy hết, khối nước đá cần nhận nhiệt lượng 1,67×10^{5} J.',v:true,
            e:'Đúng: Q = λm = 3,34×10^{5} × 0,50 = 1,67×10^{5} J.'},
           {t:'Khi đã nhận 8,35×10^{4} J, khoảng một nửa khối lượng đá đã tan và nhiệt độ hỗn hợp vẫn là 0 °C.',v:true,
            e:'Đúng: 8,35×10^{4} J bằng một nửa của 1,67×10^{5} J nên tan một nửa; hỗn hợp đá và nước vẫn ở 0 °C.'},
           {t:'Nếu nhận 1,67×10^{5} J thì nước thu được có nhiệt độ cao hơn 0 °C một chút.',v:false,
            e:'Sai: nhiệt lượng này vừa đủ để chảy hết, nước vừa tạo thành vẫn ở 0 °C; nhiệt độ chỉ tăng nếu còn nhiệt lượng thừa.'},
           {t:'Khối nước đá 1,0 kg cần ít nhiệt lượng hơn khối 0,50 kg để chảy hết vì λ của khối lớn nhỏ hơn.',v:false,
            e:'Sai: λ chỉ phụ thuộc chất nên không đổi; khối 1,0 kg cần nhiều nhiệt lượng hơn (3,34×10^{5} J).'}]}
    ]
  };
  window.LESSON.model=info;
  window.LESSON.SUB=SUB;
  window.LESSON.fmt={n3:n3,sci:sci,dec:dec};
})();
