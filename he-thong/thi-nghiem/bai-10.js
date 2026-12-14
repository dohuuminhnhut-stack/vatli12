/* PHẦN MÃ của bài 10 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-10.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 10 – Vật lí 12: Định luật Charles
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Vật lí của phòng thí nghiệm ----------
  // Một lượng khí heli xác định (nR = 0,020 J/K, như Bài 9) trong xilanh có pít-tông tự do, áp suất không đổi p.
  // pV = nRT nên V = nRT/p; với V tính bằng cm³, p bằng ×10^5 Pa, T bằng K:  V = 0,2·T/p.  T(K) = t(°C) + 273.
  var NR=0.02;
  function Vof(t,p){return NR*(t+273)/(p*1e5)*1e6}          // cm³
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function mn(t){return t<0?'−'+(-t):String(t)}                // dấu trừ đúng cho hiển thị
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(1010), NM=20, CX0=150, CW=64, BASE=150, MR=3.2;
  var P=[];for(var i=0;i<NM;i++){var f=0.6+0.8*R();P.push({f:f,th:R()*6.283185307,gx:R(),gy:R()})}
  var nf=Math.sqrt(P.reduce(function(a,p){return a+p.f*p.f},0)/NM);P.forEach(function(p){p.f/=nf});
  function refl(u,Lo,L){var m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function molPos(i,V,T,t){var p=P[i],v=40*Math.sqrt(T/300)*p.f,Lw=CW-2*MR,Lh=V-2*MR;
    return [CX0+MR+refl(p.gx*Lw+v*Math.cos(p.th)*t,0,Lw),BASE-V+MR+refl(p.gy*Lh+v*Math.sin(p.th)*t,0,Lh)]}
  var G={oy:322,h:130,w:160,ox1:46,ox2:258,Tmax:440,Vmax:110,tmin:-300,tmax:160};
  function gT(T){return G.ox1+T*G.w/G.Tmax}
  function gt(t){return G.ox2+(t-G.tmin)*G.w/(G.tmax-G.tmin)}
  function gV(V){return G.oy-V*G.h/G.Vmax}
  var AX='style="stroke:var(--svg-box)" stroke-width="1.5"';
  function lbl(x,y,s,anchor,size,bold){return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="'+(size||11)+'"'+(bold?' font-weight="700"':'')+' text-anchor="'+(anchor||'middle')+'" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke">'+s+'</text>'}
  function ln(x1,y1,x2,y2,st,w,extra){return '<line '+(extra||'')+' x1="'+x1.toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+x2.toFixed(2)+'" y2="'+y2.toFixed(2)+'" style="'+st+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
  function tick(x,y,dx,dy){return '<line x1="'+(x-dx).toFixed(1)+'" y1="'+(y-dy).toFixed(1)+'" x2="'+(x+dx).toFixed(1)+'" y2="'+(y+dy).toFixed(1)+'" '+AX+'/>'}

  window.LESSON = {
    id:'VL12-B10', total:10, MINTH:9,
    title:'Bài 10: Định luật Charles',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Định nghĩa được quá trình đẳng áp.",
      "Phát biểu được nội dung và viết được biểu thức định luật Charles.",
      "Nêu được ý nghĩa của độ không tuyệt đối.",
      "Vận dụng định luật Charles giải được một số bài tập đơn giản và giải thích được một số hiện tượng trong cuộc sống."],
    cond:'Một lượng khí heli xác định (n ≈ 2,4×10^{-3} mol, vẽ 20 hạt) trong xilanh có pít-tông tự do, áp suất giữ không đổi trong mỗi thí nghiệm. Heli gần đúng khí lí tưởng trong cả khoảng −150 °C đến 150 °C. T (K) = t (°C) + 273. Phần đường nét đứt trên đồ thị là ngoại suy, không đo được thật.',
    closer:'Muốn thể tích về 0 thì phải xuống tận −273 °C: tới nơi đó, đến thước đo cũng lạnh cóng.',

    lab:{
      sliders:[
        {k:'t',label:'Nhiệt độ của khí',min:-150,max:150,step:3,val:27,fmt:function(v){return mn(v)+' °C ('+(v+273)+' K)'}},
        {k:'p',label:'Áp suất của khí (giữ không đổi)',min:0.8,max:2.0,step:0.2,val:1.0,fmt:function(v){return dec(v,1)+'×10⁵ Pa'}}
      ],
      vb:'0 0 450 356',
      anim:true,
      svg:function(s,tm){
        var t=s.t,p=s.p,T=t+273,V=Vof(t,p),o='',i;
        // nhiệt kế
        var fh=(t+150)/300*90;
        o+='<rect x="55" y="30" width="10" height="90" rx="4" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/><circle cx="60" cy="130" r="10" style="fill:var(--accent);stroke:var(--svg-box)" stroke-width="2"/>';
        o+='<rect data-g="therm" x="57" y="'+(120-fh).toFixed(1)+'" width="6" height="'+(fh+2).toFixed(1)+'" style="fill:var(--accent)"/>';
        [[-150,'−150'],[0,'0'],[150,'150']].forEach(function(a){var y=120-(a[0]+150)/300*90;o+=tick(65,y,3,0)+lbl(50,y+4,a[1],'end')});
        o+=lbl(60,20,'t (°C)','middle',12,true);
        // xilanh
        o+='<path d="M '+(CX0-3)+' 30 L '+(CX0-3)+' '+(BASE+3)+' L '+(CX0+CW+3)+' '+(BASE+3)+' L '+(CX0+CW+3)+' 30" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        o+='<rect x="'+CX0+'" y="'+(BASE-V).toFixed(2)+'" width="'+CW+'" height="'+V.toFixed(2)+'" style="fill:var(--svg-box)" opacity=".10"/>';
        for(i=0;i<NM;i++){var m=molPos(i,V,T,tm);o+='<circle cx="'+m[0].toFixed(1)+'" cy="'+m[1].toFixed(1)+'" r="'+MR+'" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
        var bh=8+10*p;
        o+='<rect data-g="piston" x="'+CX0+'" y="'+(BASE-V-6).toFixed(2)+'" width="'+CW+'" height="6" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="1"/>';
        o+='<rect x="'+(CX0+8)+'" y="'+(BASE-V-6-bh).toFixed(2)+'" width="'+(CW-16)+'" height="'+bh.toFixed(1)+'" rx="2" style="fill:var(--card2);stroke:var(--svg-box)" stroke-width="2"/>'+lbl(CX0+CW/2,BASE-V-6-bh/2+4,'p','middle',12,true);
        // số liệu bên phải xilanh
        o+=lbl(236,64,'p = '+dec(p,1)+'×10⁵ Pa','start',13,true)+lbl(236,86,'(không đổi)','start',12);
        o+=lbl(236,112,'T = '+T+' K','start',13,true)+lbl(236,134,'V = '+dec(V,1)+' cm³','start',13,true);
        // đồ thị V–T
        var ox=G.ox1,oy=G.oy;
        o+=ln(ox,oy,ox+G.w+6,oy,'stroke:var(--svg-box)',1.5)+ln(ox,oy,ox,oy-G.h-6,'stroke:var(--svg-box)',1.5);
        [20,60,100].forEach(function(v){o+=tick(ox,gV(v),3,0)+lbl(ox-6,gV(v)+4,String(v),'end')});
        [100,200,300,400].forEach(function(v){o+=tick(gT(v),oy,0,3)+lbl(gT(v),oy+15,String(v))});
        o+=lbl(ox-38,oy-G.h-12,'V (cm³)','start',12,true)+lbl(ox+G.w+6,oy+30,'T (K)','end',12,true);
        if(p!==1)o+=ln(gT(123),gV(Vof(-150,1)),gT(423),gV(Vof(150,1)),'stroke:var(--svg-box)',1.5,'stroke-dasharray="3 3" opacity=".55"');
        o+=ln(gT(0),gV(0),gT(123),gV(Vof(-150,p)),'stroke:var(--main)',1.8,'stroke-dasharray="4 3" opacity=".8"');
        o+=lbl(ox+4,oy-52,'ngoại suy','start',11);
        o+=ln(gT(123),gV(Vof(-150,p)),gT(423),gV(Vof(150,p)),'stroke:var(--main)',2.5,'data-g="line-vT"');
        o+=ln(gT(T),gV(V),gT(T),oy,'stroke:var(--accent)',1,'stroke-dasharray="3 3"')+ln(ox,gV(V),gT(T),gV(V),'stroke:var(--accent)',1,'stroke-dasharray="3 3"');
        o+='<circle data-g="pt-vT" cx="'+gT(T).toFixed(2)+'" cy="'+gV(V).toFixed(2)+'" r="5.5" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        // đồ thị V–t
        var ax=gt(0),ox2=G.ox2;
        o+=ln(ox2,oy,ox2+G.w+6,oy,'stroke:var(--svg-box)',1.5)+ln(ax,oy,ax,oy-G.h-6,'stroke:var(--svg-box)',1.5);
        [20,60,100].forEach(function(v){o+=tick(ax,gV(v),3,0)+lbl(ax-6,gV(v)+4,String(v),'end')});
        [[-100,'−100'],[0,'0'],[100,'100']].forEach(function(a){o+=tick(gt(a[0]),oy,0,3)+lbl(gt(a[0]),oy+15,a[1])});
        o+=tick(gt(-273),oy,0,4)+lbl(ox2+4,oy+30,'−273','start',11,true);
        o+=lbl(ax+6,oy-G.h-12,'V (cm³)','start',12,true)+lbl(ox2+G.w+6,oy+30,'t (°C)','end',12,true);
        if(p!==1)o+=ln(gt(-150),gV(Vof(-150,1)),gt(150),gV(Vof(150,1)),'stroke:var(--svg-box)',1.5,'stroke-dasharray="3 3" opacity=".55"');
        o+=ln(gt(-273),gV(0),gt(-150),gV(Vof(-150,p)),'stroke:var(--main)',1.8,'stroke-dasharray="4 3" opacity=".8"');
        o+=lbl(ox2+2,oy-52,'ngoại suy','start',11);
        o+=ln(gt(-150),gV(Vof(-150,p)),gt(150),gV(Vof(150,p)),'stroke:var(--main)',2.5,'data-g="line-vt"');
        o+=ln(gt(t),gV(V),gt(t),oy,'stroke:var(--accent)',1,'stroke-dasharray="3 3"')+ln(ax,gV(V),gt(t),gV(V),'stroke:var(--accent)',1,'stroke-dasharray="3 3"');
        o+='<circle data-g="pt-vt" cx="'+gt(t).toFixed(2)+'" cy="'+gV(V).toFixed(2)+'" r="5.5" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        o+='<circle cx="'+gt(-273).toFixed(1)+'" cy="'+oy+'" r="4" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
        return '<svg viewBox="0 0 450 356" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Xilanh khí ở áp suất không đổi, nhiệt kế, đồ thị V theo T và V theo t">'+o+'</svg>';
      },
      out:function(s){
        var t=s.t,p=s.p,T=t+273,V=Vof(t,p),V27=Vof(27,p);
        return '<b>t = '+mn(t)+' °C</b> (T = <b>'+T+' K</b>) · p = '+dec(p,1)+'×10^{5} Pa'+
          '<br>Thể tích V = <b>'+dec(V,1)+' cm³</b>'+
          '<br>V/T = <b>'+dec(V/T,3)+' cm³/K</b> (không đổi khi kéo thanh nhiệt độ)'+
          '<br>So với khi 27 °C (300 K) ở cùng áp suất: T ×'+dec(T/300,2)+', V ×'+dec(V/V27,2)+
          '<br><small style="color:var(--muted)">V tỉ lệ với T (kenvin), không tỉ lệ với t (°C). Đường nét đứt kéo dài tới −273 °C (V = 0) chỉ là ngoại suy: khí thật hoá lỏng trước đó.</small>';
      }
    },

    Q:[
      {t:'Dự đoán: một lượng khí xác định trong xilanh có pít-tông nhẹ, tự do (áp suất khí không đổi). Đun khí từ 27 °C lên 54 °C (số đo °C tăng gấp đôi). Thể tích khí sẽ thế nào?',
        o:['Tăng lên gấp đôi vì nhiệt độ của khí tăng gấp đôi','Tăng lên nhưng chưa tới 1,1 lần thể tích ban đầu','Vẫn giữ nguyên vì áp suất của khí không đổi','Giảm đi vì khí nóng lên thì thưa phân tử hơn'],c:1,
        h:'Đổi sang kenvin trước: 27 °C và 54 °C ứng với bao nhiêu K? Thử kéo thanh nhiệt độ trong phòng thí nghiệm.',
        e:'T_{1} = 300 K, T_{2} = 327 K; ở áp suất không đổi V tỉ lệ T nên V_{2}/V_{1} = 327/300 ≈ 1,09. Thể tích chỉ tăng khoảng 9%.',
        r:{t:'Vì sao thể tích không tăng gấp đôi khi số đo °C tăng gấp đôi?',
          o:['V tỉ lệ với nhiệt độ tuyệt đối T (K), mà T chỉ tăng từ 300 K lên 327 K',
             'V chỉ tăng gấp đôi khi áp suất của khí cũng được tăng gấp đôi theo',
             'V tỉ lệ với số đo °C nhưng khí nở ra không đều khi được đun nóng',
             'V không phụ thuộc nhiệt độ khi áp suất của lượng khí giữ không đổi'],c:0}},
      {t:'Kéo dài đường biểu diễn V theo t (°C) của một lượng khí xác định ở áp suất không đổi, nó cắt trục nhiệt độ tại điểm nào và điều đó cho biết gì?',
        o:['Tại −273 °C (0 K), độ không tuyệt đối: theo ngoại suy, khí lí tưởng khi đó có V = 0',
           'Tại 0 °C: ở nhiệt độ đó mọi chất khí hoá lỏng nên thể tích khí giảm xuống bằng không',
           'Tại −273 °C: khí chuyển sang thể lỏng nên thể tích khí bằng thể tích của chất lỏng đó',
           'Tại −100 °C: ở nhiệt độ đó mọi chất khí đều đã hoá rắn hoàn toàn và không co thêm'],c:0,
        h:'Nhìn đồ thị bên phải trong phòng thí nghiệm: phần nét đứt kéo dài về phía lạnh.',
        e:'Ngoại suy đường thẳng V–t cho V = 0 tại −273 °C, tức 0 K (độ không tuyệt đối). Không có nhiệt độ nào thấp hơn; thực tế khí thật hoá lỏng trước khi tới đó.'},
      {t:'Quá trình biến đổi trạng thái của một lượng khí khi áp suất không đổi gọi là quá trình đẳng áp. Với quá trình này, biểu thức nào đúng (T là nhiệt độ tuyệt đối, t là nhiệt độ °C)?',
        o:['V_{1}/T_{1} = V_{2}/T_{2}','V_{1}/t_{1} = V_{2}/t_{2} (t theo °C)','V_{1}T_{1} = V_{2}T_{2} (T theo K)','p_{1}V_{1} = p_{2}V_{2} (T không đổi)'],c:0,
        h:'Định luật Charles: V tỉ lệ thuận với đại lượng nào của nhiệt độ?',
        e:'Định luật Charles: p và lượng khí không đổi thì V/T = hằng số, tức V_{1}/T_{1} = V_{2}/T_{2} với T tính bằng K. p_{1}V_{1} = p_{2}V_{2} là định luật Boyle.'},
      {t:'Quả bóng bàn bị móp nhẹ (khí bên trong vẫn kín) được nhúng vào nước nóng thì phồng trở lại. Giải thích gần đúng nào đúng?',
        o:['Khí nóng lên ở áp suất gần như không đổi nên thể tích tăng, đẩy chỗ móp phồng ra',
           'Lượng khí trong bóng tăng lên vì hơi nước nóng thấm qua vỏ bóng vào bên trong quả bóng',
           'Nhiệt độ tăng làm áp suất khí giảm nên khí bị hút ra ngoài, làm cho bóng phồng lên',
           'Vỏ bóng nóng lên và co lại nên ép chỗ móp trở về hình dạng ban đầu của nó'],c:0,
        h:'Khí trong bóng bị đun nóng, còn lượng khí và áp suất thì gần như không đổi: đại lượng nào phải tăng?',
        e:'Khí kín, áp suất gần như không đổi nên V/T = hằng số: nhiệt độ tăng thì thể tích tăng, đẩy chỗ móp phồng lên.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Khí đang ở 27 °C. Nung nóng cho tới khi thể tích khí tăng thêm khoảng 20% so với lúc 27 °C (cùng áp suất). Đọc dòng "so với khi 27 °C" ở bảng số liệu.',
        start:{t:27,p:1},h:'V tỉ lệ với T (kenvin), không phải với số °C. Cần T = 1,2 × 300 K = 360 K, tức bao nhiêu °C?',
        ok:function(s){return Math.abs((s.t+273)/300-1.2)<=0.02},
        d:'V tăng 20% khi T tăng 20%: T = 360 K, tức t = 87 °C (chứ không phải 32,4 °C).',
        k:'Ở áp suất không đổi, V/T = hằng số với T tính bằng kenvin: V tăng bao nhiêu lần thì T tăng bấy nhiêu lần. Đừng lấy tỉ số nhiệt độ °C.'},
      {t:'Nhiệm vụ 2: Kéo thanh nhiệt độ và để ý V/T. Sau đó chọn áp suất sao cho V/T bằng 0,125 cm³/K (nhiệt độ tuỳ ý).',
        start:{t:27,p:1},h:'V/T = 0,2/p (p tính bằng ×10⁵ Pa). Cần p bằng bao nhiêu để V/T = 0,125?',
        ok:function(s){return Math.abs(s.p-1.6)<1e-6},
        d:'V/T = 0,2/1,6 = 0,125 cm³/K, và giá trị này không đổi dù nhiệt độ thay đổi.',
        k:'Ở mỗi áp suất không đổi, V/T là một hằng số (đường V–T là đường thẳng qua gốc toạ độ). Áp suất khác thì hằng số khác (đường dốc hơn khi áp suất nhỏ hơn).'},
      {t:'Nhiệm vụ 3: Làm lạnh khí từ 27 °C cho tới khi thể tích chỉ còn khoảng một nửa so với lúc 27 °C (cùng áp suất). Quan sát nhiệt kế và đường nét đứt.',
        start:{t:27,p:1},h:'Thể tích giảm một nửa khi T giảm một nửa, không phải khi số °C giảm một nửa. T cần đạt bao nhiêu kenvin?',
        ok:function(s){return Math.abs((s.t+273)/300-0.5)<=0.03},
        d:'T = 150 K, tức t ≈ −123 °C: rất lạnh, nhưng vẫn còn cách độ không tuyệt đối 150 K.',
        k:'V tỉ lệ T nên V → 0 khi T → 0 K (−273 °C), độ không tuyệt đối. Thể tích không giảm một nửa ở khoảng 13,5 °C như tính nhầm theo °C.'}
    ],

    retest:function(){
      function rnd(a){return a[Math.floor(Math.random()*a.length)]}
      function d1(x){return dec(x,1)}
      var key='vl12:last:B10',last='',id,r,tries=0;
      try{last=localStorage.getItem(key)||''}catch(e){}
      do{
        var kind=Math.random()<0.5?'A':'B',vals,fmt,t,e,h,meta,good;
        if(kind==='A'){
          var V1=rnd([40,50,60,80,100,120]),t1=rnd([7,17,27,37,47]),t2=rnd([7,17,27,37,47,67,87,107,127,177]),T1=t1+273,T2=t2+273;
          good=V1*T2/T1;
          vals=[good,V1*t2/t1,V1*T1/T2,V1*(1+(t2-t1)/273)];fmt=function(x){return d1(x)+' cm³'};
          t='Khí trong xilanh có pít-tông tự do (áp suất không đổi) ở '+t1+' °C có thể tích '+V1+' cm³. Đưa khí tới '+t2+' °C. Thể tích khí lúc sau là bao nhiêu?';
          e='T_{1} = '+t1+' + 273 = '+T1+' K; T_{2} = '+t2+' + 273 = '+T2+' K. Áp suất không đổi: V_{2} = V_{1}T_{2}/T_{1} = '+V1+' × '+T2+'/'+T1+' ≈ '+d1(good)+' cm³.';
          h='Đổi cả hai nhiệt độ sang kenvin trước; V_{1}/T_{1} = V_{2}/T_{2}.';meta={kind:'A',V1:V1,t1:t1,t2:t2};id='A:'+V1+':'+t1+':'+t2;
        }else{
          var W1=rnd([40,60,80,100,120]),s1=rnd([7,27,47,67]),ra=rnd([0.75,0.8,0.9,1.1,1.2,1.25,1.5]),K1=s1+273;
          var W2=Math.round(W1*ra*100)/100;good=K1*W2/W1-273;
          vals=[good,s1*W2/W1,K1*W2/W1,K1*W1/W2-273];fmt=function(x){return mn(Math.round(x))+' °C'};
          t='Khí trong xilanh có pít-tông tự do (áp suất không đổi) ở '+s1+' °C có thể tích '+W1+' cm³. Thể tích khí trở thành '+W2+' cm³. Nhiệt độ của khí lúc sau là bao nhiêu?';
          e='T_{1} = '+s1+' + 273 = '+K1+' K. Áp suất không đổi: T_{2} = T_{1}V_{2}/V_{1} = '+K1+' × '+W2+'/'+W1+' = '+Math.round(K1*W2/W1)+' K, tức t_{2} = '+Math.round(K1*W2/W1)+' − 273 = '+Math.round(good)+' °C.';
          h='Tìm T_{2} bằng kenvin, rồi nhớ đổi lại sang °C.';meta={kind:'B',V1:W1,V2:W2,t1:s1};id='B:'+W1+':'+s1+':'+ra;
        }
        var sh=vals.map(fmt);
      }while((id===last||new Set(sh).size<4||vals.some(function(x){return kind==='A'&&!(x>0)}))&&++tries<80);
      try{localStorage.setItem(key,id)}catch(e2){}
      var o=vals.map(fmt),ans=o.shift(),pos=Math.floor(Math.random()*4);o.splice(pos,0,ans);
      return {t:t,o:o,c:pos,h:h,e:e,meta:meta};
    },

    TRAPS:[
      {t:'Bẫy 1: “Nhiệt độ tăng gấp đôi (từ 20 °C lên 40 °C) thì thể tích khí cũng tăng gấp đôi.”',
        w:'Quen lấy tỉ số các số đo theo °C.',
        f:'Phải dùng kenvin: 293 K lên 313 K, thể tích chỉ tăng khoảng 7%. Thể tích gấp đôi khi nhiệt độ tuyệt đối gấp đôi (từ 293 K lên 586 K).'},
      {t:'Bẫy 2: “Ở −273 °C khí thực sự có thể tích bằng 0.”',
        w:'Đọc đồ thị nét đứt như số liệu đo được.',
        f:'Đó là kết quả ngoại suy của khí lí tưởng. Khí thật hoá lỏng trước khi tới đó (heli hoá lỏng ở khoảng 4 K), và không thể làm lạnh tới đúng 0 K.'},
      {t:'Bẫy 3: “Định luật Charles đúng với mọi quá trình đun nóng khí.”',
        w:'Quên điều kiện áp suất và lượng khí không đổi.',
        f:'Chỉ đúng khi áp suất và lượng khí không đổi. Đun khí trong bình kín (thể tích không đổi) thì áp suất tăng chứ thể tích không tăng.'},
      {t:'Bẫy 4: “Đồ thị V theo t (°C) là đường thẳng đi qua gốc toạ độ.”',
        w:'Nhầm với đồ thị V theo T (kenvin).',
        f:'Đường V–T đi qua gốc toạ độ. Đường V–t là đường thẳng cắt trục V tại thể tích ở 0 °C và cắt trục t tại −273 °C, không đi qua gốc (0 °C, 0).'}
    ],

    MORE:[
      'Jacques Charles phát hiện quan hệ này vào khoảng năm 1787 nhưng chưa công bố; Joseph Gay-Lussac công bố các phép đo chính xác vào năm 1802, nên ở một số nước còn gọi là định luật Charles – Gay-Lussac.',
      'Độ không tuyệt đối chính xác là 0 K = −273,15 °C; trong chương trình lấy gần đúng T (K) = t (°C) + 273. Trong phòng thí nghiệm, người ta làm lạnh tới rất gần 0 K (cỡ phần tỉ kenvin) nhưng chưa bao giờ đạt tới đúng 0 K.',
      'Khí cầu khí nóng bay được vì khi đun nóng ở áp suất khí quyển, không khí trong khí cầu nở ra, khối lượng riêng nhỏ hơn không khí lạnh xung quanh nên có lực đẩy Ác-si-mét thắng trọng lượng.'],

    TF:[
      {t:'Câu 1. Xét một lượng khí xác định được giữ ở áp suất không đổi:',
        s:[{t:'Quá trình biến đổi trạng thái của khối khí khi giữ áp suất không đổi gọi là quá trình đẳng áp.',v:true,
            e:'Đúng: đây là định nghĩa quá trình đẳng áp.'},
           {t:'Thể tích khí tỉ lệ thuận với nhiệt độ theo thang Celsius.',v:false,
            e:'Sai: thể tích tỉ lệ thuận với nhiệt độ tuyệt đối T (kenvin), không tỉ lệ với t (°C).'},
           {t:'Đồ thị V theo T (K) là đường thẳng mà đường kéo dài đi qua gốc toạ độ.',v:true,
            e:'Đúng: V/T = hằng số nên V–T là đường thẳng đi qua gốc toạ độ.'},
           {t:'Đồ thị V theo t (°C), khi kéo dài, cắt trục nhiệt độ tại 0 °C.',v:false,
            e:'Sai: đường kéo dài cắt trục nhiệt độ tại −273 °C (ứng với 0 K).'}]},
      {t:'Câu 2. Khí trong xilanh có pít-tông tự do, ở 27 °C có thể tích 60 cm³. Đun nóng khí đến 87 °C (áp suất không đổi):',
        s:[{t:'Nhiệt độ tuyệt đối của khí tăng từ 300 K lên 360 K.',v:true,
            e:'Đúng: 27 + 273 = 300 K; 87 + 273 = 360 K.'},
           {t:'Thể tích khí lúc sau là 72 cm³.',v:true,
            e:'Đúng: V_{2} = 60 × 360/300 = 72 cm³.'},
           {t:'Thể tích khí lúc sau khoảng 193 cm³, vì 60 × 87/27 ≈ 193.',v:false,
            e:'Sai: đã lấy tỉ số nhiệt độ theo °C; phải dùng kenvin, V_{2} = 72 cm³.'},
           {t:'Nếu sau đó làm lạnh xuống 0 °C thì thể tích giảm còn 30 cm³ (một nửa).',v:false,
            e:'Sai: 0 °C là 273 K nên V = 60 × 273/300 = 54,6 cm³; thể tích chỉ giảm một nửa khi T giảm một nửa (150 K).'}]}
    ]
  };
  window.LESSON.model={Vof:Vof,molPos:molPos,G:G,gT:gT,gt:gt,gV:gV,CX0:CX0,CW:CW,BASE:BASE,MR:MR,NM:NM,NR:NR};
})();
