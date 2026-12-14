/* PHẦN MÃ của bài 9 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-09.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 9 – Vật lí 12: Định luật Boyle
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Vật lí của phòng thí nghiệm ----------
  // Lượng khí cố định (nR = 0,020 J/K, tức n ≈ 2,4×10^{-3} mol): pV = nRT. Ở 300 K, V = 60 cm³ thì p = 1,00×10^5 Pa.
  // Với T cố định: p·V = hằng số (định luật Boyle). Công thức dùng chung: p[10^5 Pa] = 0,2·T[K]/V[cm³].
  var NR=0.02;
  function p5(V,T){return NR*T/(V*1e-6)/1e5}            // ×10^5 Pa
  function pV(T){return NR*T}
  function fp(p){return p<1?dec(p,3):dec(p,2)}                     // 3 chữ số có nghĩa                            // J
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(9099), NM=24, X0=130, YT=32, YB=92, SX=2, MR=3.2;       // xilanh: bề rộng khí = 2·V px
  var P=[];for(var i=0;i<NM;i++){var f=0.6+0.8*R();P.push({f:f,th:R()*6.283185307,gx:R(),gy:R()})}
  var nf=Math.sqrt(P.reduce(function(a,p){return a+p.f*p.f},0)/NM);P.forEach(function(p){p.f/=nf});
  function refl(u,Lo,L){var m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function molPos(i,V,T,t){var p=P[i],v=40*Math.sqrt(T/300)*p.f,Lw=SX*V-2*MR,Lh=(YB-YT)-2*MR;
    return [X0+MR+refl(p.gx*Lw+v*Math.cos(p.th)*t,0,Lw),YT+MR+refl(p.gy*Lh+v*Math.sin(p.th)*t,0,Lh)]}
  // đồ thị
  var G={oy:300,ox1:46,ox2:262,w:160,h:130,pmax:4,vmax:110,umax:0.055};
  function g1x(V){return G.ox1+V*G.w/G.vmax}
  function g2x(u){return G.ox2+u*G.w/G.umax}
  function gy(p){return G.oy-p*G.h/G.pmax}
  var AX='style="stroke:var(--svg-box)" stroke-width="1.5"', TX='font-size="11" style="fill:var(--svg-label)"';
  function lbl(x,y,s,anchor,size,bold){return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="'+(size||11)+'"'+(bold?' font-weight="700"':'')+' text-anchor="'+(anchor||'middle')+'" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke">'+s+'</text>'}
  function axes(ox,xl,xt,fx){
    var g='<line x1="'+ox+'" y1="'+G.oy+'" x2="'+(ox+G.w+6)+'" y2="'+G.oy+'" '+AX+'/><line x1="'+ox+'" y1="'+G.oy+'" x2="'+ox+'" y2="'+(G.oy-G.h-6)+'" '+AX+'/>';
    [1,2,3].forEach(function(p){g+='<line x1="'+(ox-3)+'" y1="'+gy(p)+'" x2="'+(ox+3)+'" y2="'+gy(p)+'" '+AX+'/>'+lbl(ox-6,gy(p)+4,String(p),'end')});
    xt.forEach(function(v){g+='<line x1="'+fx(v).toFixed(1)+'" y1="'+(G.oy-3)+'" x2="'+fx(v).toFixed(1)+'" y2="'+(G.oy+3)+'" '+AX+'/>'+lbl(fx(v),G.oy+15,String(v).replace('.',','))});
    g+=lbl(ox-38,G.oy-G.h-12,'p (10⁵ Pa)','start',12,true)+lbl(ox+G.w+6,G.oy+30,xl,'end',12,true);
    return g}

  window.LESSON = {
    id:'VL12-B09', total:10, MINTH:9,
    title:'Bài 9: Định luật Boyle',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Nêu được ba thông số p, V, T xác định trạng thái của một khối khí xác định.",
      "Trả lời được thế nào quá trình biến đổi trạng thái, quá trình đẳng nhiệt.",
      "Thực hiện thí nghiệm khảo sát được định luật Boyle: Khi giữ không đổi nhiệt độ của một khối lượng khí xác định thì áp suất gây ra bởi khí tỉ lệ nghịch với thể tích của nó. - Từ thí nghiệm ghi được bảng số liệu p, V và dùng bảng số liệu đó vẽ được đồ thị sự phụ thuộc p theo V.",
      "Phát biểu được nội dung và viết được biểu thức định luật Boyle.",
      "Vẽ được đường đẳng nhiệt trong hệ toạ độ p – V.",
      "Vận dụng định luật Boyle giải được một số bài tập đơn giản và giải thích được một số hiện tượng trong cuộc sống."],
    cond:'Một lượng khí xác định (n ≈ 2,4×10^{-3} mol, vẽ 24 hạt minh hoạ) trong xilanh kín; pít-tông được kéo thật chậm nên nhiệt độ khí giữ không đổi. Ở 300 K và 60 cm^{3}: p = 1,00×10^{5} Pa, nên p·V = nRT = 0,020 J/K × T. Chọn nhiệt độ rồi kéo pít-tông; đổi nhiệt độ là chuyển sang đường đẳng nhiệt khác (quan hệ p theo T học ở bài sau).',
    closer:'Ép khí càng chặt, khí càng "đẩy lại" mạnh: nó không chịu thiệt một mình.',

    lab:{
      sliders:[
        {k:'V',label:'Thể tích khí (kéo pít-tông)',min:20,max:100,step:2,val:60,fmt:function(v){return v+' cm³'}},
        {k:'T',label:'Nhiệt độ khí (giữ không đổi khi kéo)',min:280,max:340,step:5,val:300,fmt:function(v){return v+' K ('+(v-273)+' °C)'}}
      ],
      vb:'0 0 450 338',
      anim:true,
      svg:function(s,t){
        var V=s.V,T=s.T,p=p5(V,T),u=1/V,o='',i,k;
        o+=lbl(444,16,'T = '+T+' K (giữ không đổi)','end',13,true);
        // xilanh
        var xp=X0+SX*V;
        o+='<rect x="'+X0+'" y="'+YT+'" width="'+(SX*V)+'" height="'+(YB-YT)+'" style="fill:var(--svg-box)" opacity=".10"/>';
        o+='<path d="M '+(X0+SX*100+4)+' '+(YT-2)+' L '+(X0-3)+' '+(YT-2)+' L '+(X0-3)+' '+(YB+2)+' L '+(X0+SX*100+4)+' '+(YB+2)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        o+='<line x1="98" y1="64" x2="'+(X0-3)+'" y2="64" style="stroke:var(--svg-box)" stroke-width="3"/>';
        for(i=0;i<NM;i++){var m=molPos(i,V,T,t);o+='<circle cx="'+m[0].toFixed(1)+'" cy="'+m[1].toFixed(1)+'" r="'+MR+'" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
        o+='<rect data-g="piston" x="'+xp+'" y="'+YT+'" width="8" height="'+(YB-YT)+'" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="1"/>';
        o+='<rect x="'+(xp+8)+'" y="59" width="46" height="6" style="fill:var(--main)"/><rect x="'+(xp+54)+'" y="46" width="8" height="32" rx="2" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="1"/>';
        // thước đo thể tích
        o+='<line x1="'+X0+'" y1="106" x2="'+xp+'" y2="106" style="stroke:var(--accent)" stroke-width="2"/><line x1="'+X0+'" y1="100" x2="'+X0+'" y2="112" style="stroke:var(--accent)" stroke-width="2"/><line x1="'+xp+'" y1="100" x2="'+xp+'" y2="112" style="stroke:var(--accent)" stroke-width="2"/>';
        o+=lbl(X0+SX*V/2,126,'V = '+V+' cm³','middle',13,true);
        // áp kế
        var th=Math.PI*(1-p/G.pmax),cx=58,cy=64;
        o+='<path d="M '+(cx-34)+' '+cy+' A 34 34 0 0 1 '+(cx+34)+' '+cy+' Z" style="fill:var(--paper);stroke:var(--svg-box)" stroke-width="2.5"/>';
        for(k=0;k<=4;k++){var a=Math.PI*(1-k/4),c=Math.cos(a),sn=Math.sin(a);
          o+='<line x1="'+(cx+28*c).toFixed(1)+'" y1="'+(cy-28*sn).toFixed(1)+'" x2="'+(cx+34*c).toFixed(1)+'" y2="'+(cy-34*sn).toFixed(1)+'" '+AX+'/>'+lbl(cx+44*c,cy-44*sn-3,String(k),'middle')}
        o+='<line data-g="needle" x1="'+cx+'" y1="'+cy+'" x2="'+(cx+27*Math.cos(th)).toFixed(2)+'" y2="'+(cy-27*Math.sin(th)).toFixed(2)+'" style="stroke:var(--accent)" stroke-width="3" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="4" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1"/>';
        o+=lbl(cx,84,'p (10⁵ Pa)','middle',11);
        // đồ thị p–V
        o+=axes(G.ox1,'V (cm³)',[20,60,100],g1x);
        var pts=function(Tc){var a=[];for(var v=20;v<=100;v+=2)a.push(g1x(v).toFixed(1)+','+gy(p5(v,Tc)).toFixed(1));return a.join(' ')};
        if(T!==300)o+='<polyline points="'+pts(300)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".6"/>';
        o+='<polyline data-g="curve-pv" points="'+pts(T)+'" fill="none" style="stroke:var(--main)" stroke-width="2.5" stroke-linejoin="round"/>';
        o+='<line x1="'+g1x(V).toFixed(1)+'" y1="'+gy(p).toFixed(1)+'" x2="'+g1x(V).toFixed(1)+'" y2="'+G.oy+'" style="stroke:var(--accent)" stroke-width="1" stroke-dasharray="3 3"/><line x1="'+G.ox1+'" y1="'+gy(p).toFixed(1)+'" x2="'+g1x(V).toFixed(1)+'" y2="'+gy(p).toFixed(1)+'" style="stroke:var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>';
        o+='<circle data-g="pt-pv" cx="'+g1x(V).toFixed(2)+'" cy="'+gy(p).toFixed(2)+'" r="5.5" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        // đồ thị p–1/V
        o+=axes(G.ox2,'1/V (cm⁻³)',[0.02,0.04],g2x);
        var u0=1/100,u1=1/20;
        o+='<line x1="'+G.ox2+'" y1="'+G.oy+'" x2="'+g2x(u0).toFixed(1)+'" y2="'+gy(p5(100,T)).toFixed(1)+'" style="stroke:var(--main)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".7"/>';
        o+='<line data-g="curve-pu" x1="'+g2x(u0).toFixed(2)+'" y1="'+gy(p5(100,T)).toFixed(2)+'" x2="'+g2x(u1).toFixed(2)+'" y2="'+gy(p5(20,T)).toFixed(2)+'" style="stroke:var(--main)" stroke-width="2.5" stroke-linecap="round"/>';
        o+='<line x1="'+g2x(u).toFixed(1)+'" y1="'+gy(p).toFixed(1)+'" x2="'+g2x(u).toFixed(1)+'" y2="'+G.oy+'" style="stroke:var(--accent)" stroke-width="1" stroke-dasharray="3 3"/><line x1="'+G.ox2+'" y1="'+gy(p).toFixed(1)+'" x2="'+g2x(u).toFixed(1)+'" y2="'+gy(p).toFixed(1)+'" style="stroke:var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>';
        o+='<circle data-g="pt-pu" cx="'+g2x(u).toFixed(2)+'" cy="'+gy(p).toFixed(2)+'" r="5.5" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        return '<svg viewBox="0 0 450 338" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Xilanh có pít-tông, áp kế, đồ thị p theo V và p theo 1/V">'+o+'</svg>';
      },
      out:function(s){
        var V=s.V,T=s.T,p=p5(V,T);
        return '<b>V = '+V+' cm³</b> · <b>T = '+T+' K</b> (t = '+(T-273)+' °C) · p = <b>'+fp(p)+'×10^{5} Pa</b>'+
          '<br>Tích p·V = <b>'+dec(pV(T),1)+' J</b> · 1/V = '+dec(1/V,4)+' cm^{-3}'+
          '<br>So với khi V = 60 cm³ ở cùng nhiệt độ: thể tích ×'+dec(V/60,2)+', áp suất ×'+dec(60/V,2)+
          '<br><small style="color:var(--muted)">Ở mỗi nhiệt độ cố định, p·V giữ nguyên khi kéo pít-tông; đổi nhiệt độ thì p·V đổi sang giá trị khác.</small>';
      }
    },

    Q:[
      {t:'Dự đoán: một lượng khí xác định bị nhốt trong xilanh, nhiệt độ được giữ không đổi. Đẩy pít-tông thật chậm để thể tích khí giảm từ 60 cm³ xuống 30 cm³. Áp suất của khí sẽ thế nào?',
        o:['Tăng lên gấp đôi','Giảm đi một nửa','Tăng lên gấp bốn lần','Vẫn giữ nguyên như cũ'],c:0,
        h:'Thử kéo thanh thể tích trong phòng thí nghiệm từ 60 xuống 30 cm³ và nhìn kim áp kế.',
        e:'Nhiệt độ và lượng khí không đổi nên p·V không đổi: thể tích giảm một nửa thì áp suất tăng gấp đôi.',
        r:{t:'Vì sao áp suất tăng khi thể tích giảm (nhiệt độ không đổi)?',
          o:['Cùng số phân tử trong thể tích nhỏ hơn nên mỗi giây có nhiều va chạm lên thành hơn',
             'Các phân tử chuyển động nhanh hơn nhiều khi chúng bị pít-tông ép lại gần nhau',
             'Mỗi phân tử bị nén nhỏ lại nên mỗi va chạm vào thành bình mạnh hơn nhiều',
             'Khi nén, số phân tử khí trong xilanh tăng thêm nên áp suất tăng lên theo'],c:0}},
      {t:'Phát biểu nào sau đây đúng với định luật Boyle?',
        o:['Ở nhiệt độ không đổi, áp suất của một lượng khí xác định tỉ lệ nghịch với thể tích',
           'Ở thể tích không đổi, áp suất của một lượng khí xác định tỉ lệ thuận với nhiệt độ',
           'Ở nhiệt độ không đổi, áp suất của một lượng khí xác định tỉ lệ thuận với thể tích',
           'Ở áp suất không đổi, thể tích của một lượng khí xác định tỉ lệ nghịch với nhiệt độ'],c:0,
        h:'Chữ then chốt: giữ đại lượng nào không đổi? Hai đại lượng còn lại biến thiên ra sao?',
        e:'Định luật Boyle: nhiệt độ không đổi thì p tỉ lệ nghịch với V, tức pV = hằng số (p_{1}V_{1} = p_{2}V_{2}). Hai phương án còn lại là quan hệ của các quá trình khác (đẳng tích, đẳng áp).'},
      {t:'Trong hệ trục toạ độ p–V, đường đẳng nhiệt của một lượng khí xác định có dạng nào?',
        o:['Một nhánh của đường hypebol','Đường thẳng đi qua gốc toạ độ','Một nhánh của đường parabol','Đường thẳng song song với trục V'],c:0,
        h:'Nhìn đồ thị bên trái trong phòng thí nghiệm: đường cong có chạm trục không?',
        e:'p = hằng số/V nên đồ thị p theo V là một nhánh hypebol (chỉ lấy p, V > 0). Đồ thị p theo 1/V mới là đường thẳng đi qua gốc toạ độ.'},
      {t:'Dùng bơm tay, bịt kín đầu vòi rồi ấn pít-tông xuống thật chậm thì càng ấn càng nặng tay. Giải thích nào đúng (coi nhiệt độ khí không đổi)?',
        o:['Lượng khí trong bơm tăng lên nên pít-tông bị đẩy trở lại mạnh hơn',
           'Thể tích khí giảm nên áp suất khí tăng và đẩy pít-tông mạnh hơn',
           'Nhiệt độ khí giảm khi bị nén nên áp suất khí tăng lên đẩy pít-tông',
           'Áp suất khí giảm khi bị nén nên khí hút pít-tông trở về vị trí cũ'],c:1,
        h:'Bịt kín vòi nghĩa là lượng khí không đổi. Ấn xuống làm đại lượng nào của khí thay đổi?',
        e:'Lượng khí và nhiệt độ không đổi, thể tích giảm nên p tăng (p tỉ lệ nghịch với V). Áp suất lớn hơn tác dụng lực đẩy lớn hơn lên pít-tông.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Khí đang có V = 60 cm³. Kéo pít-tông để áp suất khí lớn gấp đôi áp suất khi V = 60 cm³ (cùng nhiệt độ). Đọc dòng "áp suất ×…" ở bảng số liệu.',
        start:{V:60,T:300},h:'Áp suất tỉ lệ nghịch với thể tích: muốn gấp đôi thì thể tích phải còn bao nhiêu phần?',
        ok:function(s){return Math.abs(60/s.V-2)<=0.15},
        d:'Thể tích giảm còn một nửa (khoảng 30 cm³) thì áp suất gấp đôi.',
        k:'Định luật Boyle: nhiệt độ và lượng khí không đổi thì p tỉ lệ nghịch với V (pV = hằng số): V giảm bao nhiêu lần thì p tăng bấy nhiêu lần.'},
      {t:'Nhiệm vụ 2: Kéo pít-tông qua vài vị trí và quan sát tích p·V. Sau đó chỉ cần chỉnh nhiệt độ sao cho p·V = 6,4 J (kéo pít-tông không làm thay đổi tích này).',
        start:{V:60,T:300},h:'Ở mỗi nhiệt độ, p·V không đổi khi kéo pít-tông; ở 300 K là 6,0 J. Cần nhiệt độ cao hơn một chút.',
        ok:function(s){return Math.abs(pV(s.T)-6.4)<=0.03},
        d:'p·V = 6,4 J ứng với T = 320 K, ở mọi thể tích.',
        k:'Ở nhiệt độ không đổi, p·V là một hằng số của khối khí. Hằng số này phụ thuộc nhiệt độ (và lượng khí), nên mỗi nhiệt độ có một đường đẳng nhiệt riêng.'},
      {t:'Nhiệm vụ 3: Ở nhiệt độ 300 K, quan sát đồ thị p theo 1/V (bên phải). Đưa điểm biểu diễn tới vị trí có 1/V = 0,025 cm⁻³ (sai số cho phép 0,0015).',
        start:{V:60,T:300},h:'1/V = 0,025 cm⁻³ nghĩa là V = 1/0,025 = ? cm³. Giữ nhiệt độ 300 K.',
        ok:function(s){return s.T===300&&Math.abs(1/s.V-0.025)<=0.0015},
        d:'V = 40 cm³ thì 1/V = 0,025 cm⁻³ và p = 1,5×10^{5} Pa; điểm nằm trên đường thẳng đi qua gốc toạ độ.',
        k:'Đồ thị p theo 1/V là đường thẳng đi qua gốc toạ độ: p tỉ lệ thuận với 1/V, tức tỉ lệ nghịch với V. Đây là cách dễ kiểm tra bằng số liệu thí nghiệm.'}
    ],

    retest:function(){
      function rnd(a){return a[Math.floor(Math.random()*a.length)]}
      function d2(x){return dec(x,2)}
      function d1(x){return dec(x,1)}
      var key='vl12:last:B09',last='',id,r,tries=0;
      try{last=localStorage.getItem(key)||''}catch(e){}
      do{
        var kind=rnd(['A','B','C']),vals,fmt,t,e,h,meta,good;
        if(kind==='A'){
          var p1=rnd([1.0,1.2,1.5,2.0,2.5]),V1=rnd([300,400,500,600,800,1000]),V2=rnd([150,200,250,300,400,500,600]);
          if(V1===V2)V2=V1/2;
          var r12=V1/V2;good=p1*r12;
          vals=[good,p1*V2/V1,p1*(V1-V2)/V2,p1*r12*r12];fmt=function(x){return d2(x)+'×10^{5} Pa'};
          t='Khí trong xilanh ở áp suất '+d1(p1)+'×10^{5} Pa, thể tích '+V1+' cm³. Giữ nhiệt độ không đổi, dịch chuyển pít-tông để thể tích khí còn '+V2+' cm³. Áp suất khí lúc sau là bao nhiêu?';
          e='Nhiệt độ không đổi: p_{1}V_{1} = p_{2}V_{2}, nên p_{2} = p_{1}V_{1}/V_{2} = '+d1(p1)+' × '+V1+'/'+V2+' ≈ '+d2(good)+'×10^{5} Pa.';
          h='Áp suất tỉ lệ nghịch với thể tích: tính p_{2} từ p_{1}V_{1} = p_{2}V_{2}.';meta={kind:'A',p1:p1,V1:V1,V2:V2};id='A:'+p1+':'+V1+':'+V2;
        }else if(kind==='B'){
          var V=rnd([1.5,2.0,2.5]),dV=rnd([100,120,150,200]),n=rnd([6,8,10,12,15,20]);
          good=(V*1000+n*dV)/(V*1000);
          vals=[good,n*dV/(V*1000),(V*1000+dV)/(V*1000),(V+n*dV)/V];fmt=function(x){return d2(x)+'×10^{5} Pa'};
          t='Lốp xe thể tích '+d1(V)+' lít (coi không đổi) ban đầu chứa khí ở áp suất khí quyển 1,00×10^{5} Pa. Mỗi lần bơm đẩy thêm vào lốp '+dV+' cm³ khí lấy từ khí quyển (ở 1,00×10^{5} Pa). Sau '+n+' lần bơm, nhiệt độ khí không đổi, áp suất khí trong lốp là bao nhiêu? (1 lít = 1000 cm³)';
          e='Gộp khí: p_{0}(V + nΔV) = pV với V = '+Math.round(V*1000)+' cm³, nΔV = '+n*dV+' cm³. p = p_{0}(V + nΔV)/V = '+d2(good)+'×10^{5} Pa.';
          h='Khối khí sau cùng gồm khí có sẵn trong lốp và khí bơm thêm, đều ở áp suất khí quyển lúc đầu; nhớ đổi lít sang cm³.';meta={kind:'B',V:V,dV:dV,n:n};id='B:'+V+':'+dV+':'+n;
        }else{
          var q1=rnd([1.0,1.5,2.0]),dp=rnd([0.5,1.0,1.5,2.0]),W1=rnd([60,90,120,150,180,240]);
          good=q1*W1/(q1+dp);
          vals=[good,W1*(q1+dp)/q1,W1*q1/dp,W1*(1-dp/q1)];fmt=function(x){return d1(x)+' cm³'};
          t='Một lượng khí ở áp suất '+d1(q1)+'×10^{5} Pa có thể tích '+W1+' cm³. Nén khí đẳng nhiệt cho áp suất tăng thêm '+d1(dp)+'×10^{5} Pa so với lúc đầu. Thể tích khí sau khi nén là bao nhiêu?';
          e='Áp suất sau nén p_{2} = '+d1(q1)+' + '+d1(dp)+' = '+d1(q1+dp)+'×10^{5} Pa. p_{1}V_{1} = p_{2}V_{2} nên V_{2} = '+d1(q1)+' × '+W1+'/'+d1(q1+dp)+' ≈ '+d1(good)+' cm³.';
          h='"Tăng thêm" nghĩa là p_{2} = p_{1} + Δp; sau đó dùng p_{1}V_{1} = p_{2}V_{2}.';meta={kind:'C',p1:q1,dp:dp,V1:W1};id='C:'+q1+':'+dp+':'+W1;
        }
        var sh=vals.map(fmt);
      }while((id===last||new Set(sh).size<4||vals.some(function(x){return !(x>0)}))&&++tries<80);
      try{localStorage.setItem(key,id)}catch(e2){}
      var o=vals.map(fmt),ans=o.shift(),pos=Math.floor(Math.random()*4);o.splice(pos,0,ans);
      return {t:t,o:o,c:pos,h:h,e:e,meta:meta};
    },

    TRAPS:[
      {t:'Bẫy 1: “Tỉ lệ nghịch nghĩa là thể tích giảm bao nhiêu đơn vị thì áp suất tăng bấy nhiêu đơn vị.”',
        w:'Hiểu “nghịch” là cộng trừ cùng một lượng.',
        f:'Tỉ lệ nghịch nghĩa là tích p·V không đổi: thể tích giảm một nửa thì áp suất tăng gấp đôi; thể tích giảm còn một phần ba thì áp suất tăng gấp ba.'},
      {t:'Bẫy 2: “Định luật Boyle đúng cho mọi cách nén khí.”',
        w:'Quên điều kiện nhiệt độ và lượng khí không đổi.',
        f:'Chỉ đúng khi nhiệt độ và lượng khí không đổi. Nén rất nhanh thì khí nóng lên (như thân bơm xe đạp nóng lên), tích p·V không còn giữ nguyên.'},
      {t:'Bẫy 3: “Nén khí thì các phân tử chuyển động nhanh hơn nên áp suất tăng.”',
        w:'Nhầm với trường hợp tăng nhiệt độ.',
        f:'Ở nhiệt độ không đổi, tốc độ trung bình của phân tử không đổi. Áp suất tăng vì mật độ phân tử tăng nên số va chạm lên thành trong mỗi giây tăng.'},
      {t:'Bẫy 4: “Đường đẳng nhiệt trên đồ thị p–V sẽ cắt các trục toạ độ.”',
        w:'Nhìn đường cong và nghĩ nó đi xuống chạm trục V.',
        f:'p = hằng số/V nên p càng nhỏ khi V càng lớn nhưng không bao giờ bằng 0; đường đẳng nhiệt (hypebol) tiến sát nhưng không chạm hai trục.'}
    ],

    MORE:[
      'Robert Boyle công bố định luật vào năm 1662; nhà vật lí Edme Mariotte tìm ra độc lập vào năm 1676, nên nhiều nước gọi là định luật Boyle – Mariotte.',
      'Đổi đơn vị: 1 lít = 1 dm^{3} = 10^{3} cm^{3} = 10^{-3} m^{3}; 1 atm ≈ 1,013×10^{5} Pa. Với định luật Boyle chỉ cần dùng cùng một đơn vị cho p_{1} và p_{2}, cùng một đơn vị cho V_{1} và V_{2}.',
      'Với khí thật, định luật Boyle chỉ gần đúng: sai lệch nhỏ khi áp suất không quá lớn (cỡ vài atm) và nhiệt độ không quá thấp.'],

    TF:[
      {t:'Câu 1. Một nhóm học sinh khảo sát định luật Boyle bằng xilanh có áp kế, ghi cặp số liệu (V, p) rồi vẽ đồ thị:',
        s:[{t:'Cần đẩy pít-tông thật chậm và chờ số chỉ áp kế ổn định để nhiệt độ khí không đổi.',v:true,
            e:'Đúng: nén chậm để khí kịp trao đổi nhiệt với môi trường, giữ nhiệt độ không đổi.'},
           {t:'Đồ thị p theo V thu được là đường thẳng đi qua gốc toạ độ.',v:false,
            e:'Sai: đồ thị p theo V là một nhánh hypebol.'},
           {t:'Vẽ p theo 1/V thì các điểm thực nghiệm gần nằm trên một đường thẳng đi qua gốc toạ độ.',v:true,
            e:'Đúng: p tỉ lệ thuận với 1/V nên đồ thị p theo 1/V là đường thẳng qua gốc.'},
           {t:'Nếu vừa nén khí vừa đun nóng khí thì tích p·V vẫn không đổi.',v:false,
            e:'Sai: nhiệt độ tăng thì p·V tăng; định luật Boyle chỉ áp dụng khi nhiệt độ không đổi.'}]},
      {t:'Câu 2. Một lượng khí ở áp suất 1,0×10^{5} Pa và thể tích 60 cm³ được nén đẳng nhiệt đến thể tích 40 cm³:',
        s:[{t:'Áp suất của khí sau khi nén là 1,5×10^{5} Pa.',v:true,
            e:'Đúng: p_{2} = p_{1}V_{1}/V_{2} = 1,0×10^{5} × 60/40 = 1,5×10^{5} Pa.'},
           {t:'Áp suất của khí sau khi nén là 0,67×10^{5} Pa vì thể tích giảm nên áp suất giảm.',v:false,
            e:'Sai: p tỉ lệ nghịch với V nên thể tích giảm thì áp suất tăng; 0,67×10^{5} Pa là kết quả khi nhân nhầm V_{2}/V_{1}.'},
           {t:'Mật độ phân tử khí (số phân tử trong một đơn vị thể tích) tăng lên 1,5 lần.',v:true,
            e:'Đúng: số phân tử không đổi, thể tích giảm 60/40 = 1,5 lần nên mật độ tăng 1,5 lần.'},
           {t:'Động năng trung bình của phân tử khí tăng lên 1,5 lần vì áp suất tăng 1,5 lần.',v:false,
            e:'Sai: nhiệt độ không đổi nên động năng trung bình của phân tử không đổi.'}]}
    ]
  };
  window.LESSON.model={p5:p5,pV:pV,molPos:molPos,G:G,g1x:g1x,g2x:g2x,gy:gy,X0:X0,SX:SX,YT:YT,YB:YB,MR:MR,NM:NM,NR:NR};
})();
