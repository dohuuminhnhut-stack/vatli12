/* PHẦN MÃ của bài 7 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-07.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 7 – Vật lí 12: Bài tập về vật lí nhiệt (tổng hợp Chương 1)
// Hằng số (SGK Kết nối tri thức, xem docs/nguon-bai-07.md): T(K) = t(°C) + 273; c nước = 4200 J/(kg·K); c nước đá = 2100 J/(kg·K);
// λ nước đá = 3,34×10^5 J/kg; L nước = 2,26×10^6 J/kg; ΔU = A + Q (A > 0: hệ nhận công; Q > 0: hệ nhận nhiệt).
(function(){
  var CW=4200, CI=2100, LAM=3.34e5, LV=2.26e6;
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function n3(x){var s=Number(x).toPrecision(3);if(/e/.test(s))s=String(Math.round(+s));return s.replace('.',',')}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

  // m kg nước đá ở ti (°C) được cấp nhiệt lượng Q (kJ) qua 4 giai đoạn đến khi hóa hơi hết ở 100 °C
  function info(s){
    var q1=s.m*CI*(0-s.ti)/1000, q2=LAM*s.m/1000, q3=s.m*CW*100/1000, q4=LV*s.m/1000;
    var c1=q1,c2=c1+q2,c3=c2+q3,c4=c3+q4, Q=s.Q, st, T, fr=0, ph, e=1e-9;
    if(Q<c1-e){st=1;T=s.ti+Q*1000/(s.m*CI);ph='đá đang nóng lên'}
    else if(Q<c2-e){st=2;T=0;fr=(Q-c1)/q2;ph=Q<=c1+e?'đá vừa tới 0 °C, chưa tan':'đá đang tan (đá + nước)'}
    else if(Q<c3-e){st=3;T=(Q-c2)*1000/(s.m*CW);ph=Q<=c2+e?'đá vừa tan hết (nước 0 °C)':'nước đang nóng lên'}
    else if(Q<c4-e){st=4;T=100;fr=(Q-c3)/q4;ph=Q<=c3+e?'nước vừa sôi':'nước đang hóa hơi'}
    else{st=5;T=100;fr=1;ph='đã hóa hơi hết'}
    return {q:[q1,q2,q3,q4],c:[c1,c2,c3,c4],st:st,T:T,fr:fr,ph:ph};
  }
  function lbl(x,y,txt,extra){return '<text x="'+x+'" y="'+y+'" font-size="12" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">'+txt+'</text>'}
  var NAMES=['① Đá nóng lên: mcΔt','② Đá tan: λm','③ Nước nóng lên: mcΔt','④ Hóa hơi: Lm'];
  var GX0=262, GW=185, GT0=170;      // đồ thị: x = GX0 + GW·Q/xmax ; y = GT0 − T

  window.LESSON={
    id:'VL12-B07', total:10, MINTH:9,
    title:'Bài 7: Bài tập về vật lí nhiệt',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Trình bày được những kiến thức cơ bản đã học trong Chương I Vật lí nhiệt.",
      "Biết cách giải bài tập định tính, định lượng có liên quan đến các kiến thức của chương."],
    cond:'Nước tinh khiết, áp suất khí quyển chuẩn, bỏ qua hao phí. Hằng số: c nước = 4200 J/(kg·K), c nước đá = 2100 J/(kg·K), λ nước đá = 3,34×10^{5} J/kg, L nước = 2,26×10^{6} J/kg; T(K) = t(°C) + 273. Định luật 1 nhiệt động lực học: ΔU = A + Q (A > 0 khi hệ nhận công, Q > 0 khi hệ nhận nhiệt). Đồ thị vẽ đúng tỉ lệ nhiệt lượng.',
    closer:'Muốn biến đá thành hơi, em phải trả “phí” bốn lần: ba lần nhỏ và một lần rất to ở khâu cuối.',

    lab:{
      sliders:[
        {k:'m',label:'Khối lượng m (kg)',min:0.5,max:2,step:0.5,val:1,fmt:function(v){return dec(v,1)}},
        {k:'ti',label:'Nhiệt độ ban đầu của đá (°C)',min:-40,max:-10,step:10,val:-20,fmt:function(v){return String(v)}},
        {k:'Q',label:'Nhiệt lượng đã cấp Q (kJ)',min:0,max:6200,step:100,val:0,fmt:function(v){return String(v)}}],
      vb:'0 0 460 262',
      anim:false,
      svg:function(s,t){
        var f=info(s), o='', tot=f.c[3];
        // bảng bốn giai đoạn: thanh tiến độ
        for(var i=0;i<4;i++){
          var y=16+i*52, lo=i?f.c[i-1]:0, hi=f.c[i], fr=Math.max(0,Math.min(1,(s.Q-lo)/(hi-lo))), act=(f.st===i+1);
          o+=lbl(8,y+12,NAMES[i],'font-size="13"'+(act?' font-weight="700"':''));
          o+='<rect x="8" y="'+(y+20)+'" width="200" height="12" rx="6" fill="none" style="stroke:var(--svg-box)" stroke-width="'+(act?3:1.5)+'"/>';
          if(fr>0)o+='<rect x="8" y="'+(y+20)+'" width="'+(200*fr).toFixed(1)+'" height="12" rx="6" style="fill:'+(i===3?'var(--accent)':'var(--particle)')+'"/>';
          o+=lbl(8,y+46,'cần '+n3(f.q[i])+' kJ','font-size="12"');
        }
        // đồ thị
        var xmax=tot*1.08, gx=function(q){return GX0+GW*Math.min(q,xmax)/xmax}, gy=function(T){return GT0-T};
        var ax='style="stroke:var(--svg-box)" stroke-width="1.5"';
        o+='<line x1="'+GX0+'" y1="40" x2="'+GX0+'" y2="228" '+ax+'/><line x1="'+GX0+'" y1="228" x2="'+(GX0+GW+6)+'" y2="228" '+ax+'/>';
        o+='<line x1="'+GX0+'" y1="'+gy(0)+'" x2="'+(GX0+GW)+'" y2="'+gy(0)+'" style="stroke:var(--svg-box)" stroke-width=".8" stroke-dasharray="3 3"/>';
        o+='<line x1="'+GX0+'" y1="'+gy(100)+'" x2="'+(GX0+GW)+'" y2="'+gy(100)+'" style="stroke:var(--svg-box)" stroke-width=".8" stroke-dasharray="3 3"/>';
        o+='<text x="'+(GX0-4)+'" y="'+(gy(100)+4)+'" font-size="12" text-anchor="end" style="fill:var(--svg-label)">100</text>';
        o+='<text x="'+(GX0-4)+'" y="'+(gy(0)+4)+'" font-size="12" text-anchor="end" style="fill:var(--svg-label)">0</text>';
        o+='<text x="'+(GX0+4)+'" y="38" font-size="12" font-weight="700" style="fill:var(--svg-label)">t (°C)</text>';
        o+='<text x="'+(GX0+GW+6)+'" y="222" font-size="12" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">Q (kJ)</text>';
        o+='<text x="'+GX0+'" y="244" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">0</text>';
        o+='<text x="'+gx(tot).toFixed(1)+'" y="244" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">'+n3(tot)+'</text>';
        var pts=[[0,s.ti],[f.c[0],0],[f.c[1],0],[f.c[2],100],[f.c[3],100]].map(function(p){return gx(p[0]).toFixed(1)+','+gy(p[1])}).join(' ');
        o+='<polyline points="'+pts+'" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        o+='<polyline points="'+gx(tot).toFixed(1)+','+gy(100)+' '+(GX0+GW+4)+','+gy(112)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="2" stroke-dasharray="4 4"/>';
        var dx=gx(s.Q), dy=gy(f.T);
        if(f.st===5){var u=Math.min(1,(s.Q-tot)/(0.08*tot));dx=gx(tot)+(GX0+GW+4-gx(tot))*u;dy=gy(100)-12*u}
        o+='<circle cx="'+dx.toFixed(1)+'" cy="'+dy.toFixed(1)+'" r="6.5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="2"/>';
        o+=lbl(GX0+10,13,'t = '+(f.st===5&&s.Q>tot+1e-9?'trên 100':Math.round(f.T))+' °C','font-size="14" font-weight="700"');
        o+=lbl(GX0+110,13,'T = '+(f.st===5&&s.Q>tot+1e-9?'trên 373':Math.round(f.T+273))+' K','font-size="14" font-weight="700"');
        return '<svg viewBox="0 0 460 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bốn giai đoạn đun m kilôgam nước đá thành hơi và đồ thị nhiệt độ theo nhiệt lượng">'+o+'</svg>';
      },
      out:function(s){
        var f=info(s), K=f.T+273, h='Nước đá m = '+dec(s.m,1)+' kg, t_{i} = '+s.ti+' °C. Cần lần lượt: Q_{1} = <b>'+n3(f.q[0])+'</b>, Q_{2} = <b>'+n3(f.q[1])+'</b>, Q_{3} = <b>'+n3(f.q[2])+'</b>, Q_{4} = <b>'+n3(f.q[3])+'</b> kJ.<br>'+
          'Đã cấp Q = '+s.Q+' kJ → '+f.ph+(f.st===5?'':', t = <b>'+dec(f.T,0)+' °C</b> = <b>'+dec(K,0)+' K</b>')+'.<br>';
        if(f.st===1)h+='Công thức đang dùng: Q = mc_{đá}Δt (nhiệt độ thay đổi).';
        else if(f.st===2)h+='Công thức đang dùng: Q = λm (nhiệt độ giữ 0 °C); đã tan '+Math.round(f.fr*100)+'%.';
        else if(f.st===3)h+='Công thức đang dùng: Q = mc_{nước}Δt (nhiệt độ thay đổi).';
        else if(f.st===4)h+='Công thức đang dùng: Q = Lm (nhiệt độ giữ 100 °C); đã hóa hơi '+Math.round(f.fr*100)+'%.';
        else h+='Đã hóa hơi hoàn toàn; nhiệt lượng thừa '+n3(s.Q-f.c[3])+' kJ làm hơi nóng lên (ngoài phạm vi bài này).';
        return h;}
    },

    Q:[
      {t:'Dự đoán: 1 kg nước đá ở −20 °C được cấp nhiệt liên tục cho tới khi toàn bộ biến thành hơi nước ở 100 °C (áp suất khí quyển chuẩn). Giai đoạn nào cần nhiều nhiệt lượng nhất?',
        o:['Đá nóng lên từ −20 °C đến 0 °C','Đá tan thành nước ở 0 °C','Nước nóng lên từ 0 °C đến 100 °C','Nước hóa hơi ở 100 °C'],c:3,
        h:'Ước lượng từng giai đoạn: mcΔt, λm, mcΔt, Lm. Số nào lớn nhất?',
        e:'Với 1 kg: đá nóng lên 2100×20 = 4,2×10^{4} J; đá tan 3,34×10^{5} J; nước nóng lên 4200×100 = 4,2×10^{5} J; hóa hơi 2,26×10^{6} J. Hóa hơi lớn nhất, chiếm khoảng 74% tổng nhiệt lượng.',
        r:{t:'Vì sao giai đoạn hóa hơi cần nhiều nhiệt nhất?',
          o:['Vì L = 2,26×10^{6} J/kg lớn hơn nhiều so với λ và so với mcΔt trên mỗi kilôgam',
             'Vì trong giai đoạn đó nhiệt độ của chất tăng nhanh nhất',
             'Vì hơi nước có nhiệt dung riêng lớn hơn nước đá và nước',
             'Vì giai đoạn đó kéo dài đúng bằng các giai đoạn còn lại cộng lại'],c:0}},
      {t:'Khối nước 2,0 kg ở 27 °C nhận nhiệt lượng 168 kJ (c = 4200 J/(kg·K), bỏ qua hao phí, không có chuyển thể). Nhiệt độ cuối của nước theo thang Kelvin là:',
        o:['47 K','320 K','293 K','347 K'],c:1,
        h:'Tính Δt (cũng bằng ΔT) từ Q = mcΔt, rồi đổi sang Kelvin bằng T = t + 273.',
        e:'Δt = Q/(mc) = 168000/(2×4200) = 20 K. Nhiệt độ cuối t = 27 + 20 = 47 °C, nên T = 47 + 273 = 320 K. (27 °C = 300 K, cộng thêm 20 K cũng được 320 K.)'},
      {t:'Thả 0,10 kg nước đá ở 0 °C vào 0,30 kg nước ở 40 °C trong bình cách nhiệt (bỏ qua hao phí và nhiệt dung của bình). Cho c = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg. Nhiệt độ cân bằng xấp xỉ:',
        o:['10 °C','30 °C','20 °C','0 °C, đá chưa tan hết'],c:0,
        h:'So nhiệt lượng nước toả khi hạ về 0 °C với nhiệt lượng cần để tan hết đá, rồi viết phương trình cân bằng nhiệt.',
        e:'Nước toả tối đa 0,30×4200×40 = 50400 J, lớn hơn nhiệt cần để tan hết đá (0,10×3,34×10^{5} = 33400 J), nên đá tan hết. Cân bằng: 0,30×4200×(40 − t) = 33400 + 0,10×4200×t, suy ra t = 17000/1680 ≈ 10 °C.'},
      {t:'Một hệ nhận nhiệt lượng 500 J và đồng thời thực hiện công 200 J lên môi trường. Theo định luật 1 của nhiệt động lực học, độ biến thiên nội năng của hệ là:',
        o:['+700 J','+300 J','−300 J','−700 J'],c:1,
        h:'ΔU = A + Q với A > 0 khi hệ nhận công. Hệ sinh công thì A mang dấu gì?',
        e:'Q = +500 J (nhận nhiệt), A = −200 J (hệ sinh công). ΔU = A + Q = −200 + 500 = +300 J, nội năng tăng 300 J.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Nước đá 1,0 kg. Kéo Q để khối chất đang ở giai đoạn tan: còn cả đá lẫn nước, nhiệt độ đúng 0 °C. Xem công thức nào đang được dùng.',
        start:{m:1,ti:-20,Q:0},h:'Đoạn nằm ngang thấp trên đồ thị (thanh ② đang được tô đậm).',
        ok:function(s){var f=info(s);return s.m===1&&f.st===2&&f.fr>0&&f.fr<1},
        d:'Giai đoạn đang tan dùng Q = λm.',
        k:'Đang tan: nhiệt độ giữ 0 °C và dùng Q = λm. Đoạn nào nhiệt độ thay đổi thì dùng Q = mcΔt; đoạn nằm ngang thì dùng λm (nóng chảy) hoặc Lm (hóa hơi).'},
      {t:'Nhiệm vụ 2: Nước đá 1,0 kg (nhiệt độ ban đầu tùy chọn). Kéo Q để nước vừa sôi (t = 100 °C, lượng hơi chưa tới 15% khối lượng). Em cần cộng nhiệt lượng của mấy giai đoạn?',
        start:{m:1,ti:-20,Q:300},h:'Phải đi qua ba thanh ①②③ (đều đầy) rồi mới tới thanh ④.',
        ok:function(s){var f=info(s);return s.m===1&&f.st===4&&f.fr<0.15},
        d:'Nhiệt lượng là tổng ba giai đoạn đầu.',
        k:'Muốn nước đá thành nước sôi phải cộng ba phần: Q_{1} + Q_{2} + Q_{3}. Quên phần nóng chảy (λm) là sai lầm hay gặp.'},
      {t:'Nhiệm vụ 3: Kéo Q để khối chất là nước lỏng có nhiệt độ từ 300 K đến 340 K. Nhìn cả hai nhiệt độ t (°C) và T (K) ở đồ thị.',
        start:{m:1,ti:-20,Q:0},h:'T = t + 273, nên 300 K ứng với 27 °C và 340 K ứng với 67 °C. Đoạn nước nóng lên là thanh ③.',
        ok:function(s){var f=info(s);return f.st===3&&f.T+273>=300&&f.T+273<=340},
        d:'Đổi giữa Celsius và Kelvin: T = t + 273.',
        k:'Thang Kelvin: T = t + 273; độ chênh lệch nhiệt độ ΔT (K) = Δt (°C) nên trong Q = mcΔt không cần đổi sang Kelvin.'}
    ],

    retest:function(){
      function pickOf(a){return a[Math.floor(Math.random()*a.length)]}
      var key='vl12:last:B07', last='', res, tries=0;
      try{last=localStorage.getItem(key)||''}catch(e){}
      do{
        var type=Math.floor(Math.random()*5), q;
        if(type===0){
          var m=pickOf([0.5,1,1.5,2]), ti=pickOf([-10,-20,-30]), Tf=pickOf([20,40,60,80]);
          var q1=m*CI*(-ti), q2=LAM*m, q3=m*CW*Tf, Q=(q1+q2+q3)/1000;
          q={t:'Khối nước đá '+dec(m,1)+' kg ở '+ti+' °C được cấp nhiệt để trở thành nước ở '+Tf+' °C. Cho c nước đá = 2100 J/(kg·K), c nước = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg. Nhiệt lượng cần cung cấp là bao nhiêu kJ?',
             v:[Q,(q1+q3)/1000,(m*CW*(-ti)+q2+q3)/1000,(q2+q3)/1000],f:function(x){return n3(x)+' kJ'},
             e:'Ba giai đoạn: đá nóng lên Q_{1} = '+dec(m,1)+' × 2100 × '+(-ti)+' = '+n3(q1/1000)+' kJ; tan Q_{2} = λm = '+n3(q2/1000)+' kJ; nước nóng lên Q_{3} = '+dec(m,1)+' × 4200 × '+Tf+' = '+n3(q3/1000)+' kJ. Tổng Q = '+n3(Q)+' kJ.',
             h:'Ba giai đoạn: đá tăng nhiệt tới 0 °C, đá tan, nước tăng nhiệt tới nhiệt độ cuối. Mỗi giai đoạn dùng một công thức, cộng lại.',
             meta:{type:'A',m:m,ti:ti,Tf:Tf}};
        }else if(type===1){
          var mB=pickOf([0.5,1,1.5]), t0=pickOf([20,25,30]), mv=pickOf([100,150,200]), P=pickOf([1000,1500,2000]), H=pickOf([0.8,0.9]);
          var Qa=mB*CW*(100-t0), Qb=LV*mv/1000, tt=(Qa+Qb)/(H*P);
          q={t:'Ấm điện công suất '+P+' W, hiệu suất '+Math.round(H*100)+'%, đun '+dec(mB,1)+' kg nước ở '+t0+' °C tới sôi rồi tiếp tục đun cho '+mv+' g nước hóa hơi. Cho c = 4200 J/(kg·K), L = 2,26×10^{6} J/kg. Thời gian đun là bao nhiêu giây?',
             v:[tt,Qb/(H*P),(Qa+LV*mB)/(H*P),(Qa+Qb)/P],f:function(x){return n3(x)+' s'},
             e:'Nhiệt lượng đun tới sôi Q_{1} = '+dec(mB,1)+' × 4200 × '+(100-t0)+' = '+n3(Qa)+' J; hóa hơi '+mv+' g: Q_{2} = Lm′ = '+n3(Qb)+' J. Nhiệt lượng nước nhận được bằng H·P·t nên t = (Q_{1} + Q_{2})/(H·P) = '+n3(tt)+' s.',
             h:'Q = mcΔt + Lm′ (m′ là khối lượng đã hóa hơi); nước chỉ nhận phần H·P của công suất.',
             meta:{type:'B',m:mB,t0:t0,mv:mv,P:P,H:H}};
        }else if(type===2){
          var m1=pickOf([0.3,0.4,0.5]), t1=pickOf([40,50,60,70,80]), m2=pickOf([0.05,0.1,0.15]);
          if(m1*CW*t1<=LAM*m2*1.3)continue;
          var Tc=(m1*CW*t1-LAM*m2)/((m1+m2)*CW);
          q={t:'Thả '+dec(m2,2)+' kg nước đá ở 0 °C vào '+dec(m1,1)+' kg nước ở '+t1+' °C trong bình cách nhiệt (bỏ qua hao phí và nhiệt dung của bình). Cho c = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg. Khi cân bằng nhiệt thì nhiệt độ của hỗn hợp xấp xỉ bao nhiêu °C?',
             v:[Tc,m1*t1/(m1+m2),t1/2,(m1*CW*t1-LAM*m2)/(m1*CW)],f:function(x){return n3(x)+' °C'},
             e:'Nước toả tối đa '+n3(m1*CW*t1)+' J khi về 0 °C, lớn hơn λm = '+n3(LAM*m2)+' J nên đá tan hết. Cân bằng: m_{1}c(t_{1} − t) = λm_{2} + m_{2}ct ⇒ t = (m_{1}ct_{1} − λm_{2})/((m_{1} + m_{2})c) = '+n3(Tc)+' °C.',
             h:'Kiểm tra đá có tan hết không, rồi viết nhiệt toả ra = nhiệt thu vào (có cả λm_{2} và phần nước đá tan hấp thụ nhiệt để nóng lên).',
             meta:{type:'C',m1:m1,t1:t1,m2:m2}};
        }else if(type===3){
          var mn=pickOf([0.4,0.5,0.6,0.8]), tn=pickOf([15,20,25,30]), mh=pickOf([10,15,20,25]);
          var Th=(mn*CW*tn+mh/1000*LV+100*mh/1000*CW)/(CW*(mn+mh/1000));
          if(Th>=95)continue;
          q={t:'Dẫn '+mh+' g hơi nước ở 100 °C vào '+dec(mn,1)+' kg nước ở '+tn+' °C trong bình cách nhiệt (bỏ qua hao phí và nhiệt dung của bình), hơi ngưng tụ hoàn toàn. Cho c = 4200 J/(kg·K), L = 2,26×10^{6} J/kg. Nhiệt độ cuối của nước là bao nhiêu °C?',
             v:[Th,(mn*CW*tn+100*mh/1000*CW)/(CW*(mn+mh/1000)),tn+LV*mh/1000/(mn*CW),(mn*CW*tn+mh/1000*LAM+100*mh/1000*CW)/(CW*(mn+mh/1000))],f:function(x){return n3(x)+' °C'},
             e:'Hơi ngưng tụ toả L·m_{h}, rồi nước ngưng (100 °C) nguội xuống t toả m_{h}c(100 − t); nước lạnh thu m_{n}c(t − t_{n}). Cân bằng: t = (m_{n}ct_{n} + m_{h}L + 100m_{h}c)/((m_{n} + m_{h})c) = '+n3(Th)+' °C.',
             h:'Hơi toả hai phần: ngưng tụ (Lm) và nước ngưng nguội từ 100 °C xuống nhiệt độ cuối (mcΔt).',
             meta:{type:'D',mn:mn,tn:tn,mh:mh}};
        }else{
          var Qk=pickOf([1.2,1.5,2,2.5,3]), A=pickOf([300,400,500,600,800]), sgn=pickOf([0,1]);
          // sgn 0: nhận nhiệt Q, sinh công A ⇒ ΔU = Q − A ; sgn 1: toả nhiệt Q, nhận công A ⇒ ΔU = −Q + A
          var Qs=sgn?-Qk*1000:Qk*1000, As=sgn?A:-A, dU=Qs+As;
          q={t:sgn?'Một hệ toả nhiệt lượng '+dec(Qk,1)+' kJ ra môi trường và nhận công '+A+' J. Độ biến thiên nội năng của hệ là bao nhiêu J?':'Một hệ nhận nhiệt lượng '+dec(Qk,1)+' kJ và sinh công '+A+' J lên môi trường. Độ biến thiên nội năng của hệ là bao nhiêu J?',
             v:[dU,-dU,Math.abs(Qs)+A,Qs/1000+As],f:function(x){return (x>0?'+':x<0?'-':'')+n3(Math.abs(x))+' J'},
             e:'Đổi '+dec(Qk,1)+' kJ = '+n3(Qk*1000)+' J. '+(sgn?'Toả nhiệt: Q = −'+n3(Qk*1000)+' J; nhận công: A = +'+A+' J.':'Nhận nhiệt: Q = +'+n3(Qk*1000)+' J; sinh công: A = −'+A+' J.')+' ΔU = A + Q = '+(dU>0?'+':'−')+n3(Math.abs(dU))+' J.',
             h:'Đổi kJ sang J; xác định dấu của Q (nhận +, toả −) và của A (nhận +, sinh −); ΔU = A + Q.',
             meta:{type:'E',Qk:Qk,A:A,sgn:sgn}};
        }
        var s=q.v.map(q.f);
        if(new Set(s).size<4)continue;
        var id=q.meta.type+':'+JSON.stringify(q.meta);
        if(id===last&&++tries<20)continue;
        var ord=shuffle([0,1,2,3]);
        res={t:q.t,o:ord.map(function(i){return s[i]}),c:ord.indexOf(0),h:q.h,e:q.e,meta:q.meta};
        try{localStorage.setItem(key,id)}catch(e){}
        break;
      }while(true);
      return res;
    },

    TRAPS:[
      {t:'Bẫy 1: “Đá −20 °C thành nước 40 °C chỉ cần Q = mcΔt với Δt = 60 °C.”',
        w:'Coi cả quá trình là một lần đun nóng liên tục.',
        f:'Phải chia giai đoạn: đá nóng lên (c nước đá), tan (λm), nước nóng lên (c nước). Mỗi giai đoạn một công thức rồi cộng lại.'},
      {t:'Bẫy 2: “Trộn đá 0 °C với nước nóng thì nhiệt độ cân bằng luôn là trung bình cộng.”',
        w:'Quên đá thu nhiệt để tan (λm) và quên kiểm tra đá có tan hết không.',
        f:'Phải so nhiệt toả tối đa của nước khi xuống 0 °C với λm. Nếu đủ thì đá tan hết rồi mới có phương trình cân bằng đầy đủ; nếu không đủ, nhiệt độ cân bằng là 0 °C, còn đá.'},
      {t:'Bẫy 3: “Trong Q = mcΔt, phải đổi nhiệt độ sang Kelvin.”',
        w:'Học thang Kelvin xong nên đổi mọi thứ sang K.',
        f:'Hiệu nhiệt độ ΔT (K) bằng Δt (°C) nên dùng độ nào cũng được. Chỉ khi cần nhiệt độ tuyệt đối T mới dùng T = t + 273.'},
      {t:'Bẫy 4: “Hệ sinh công thì ΔU = Q + A với A lấy giá trị dương.”',
        w:'Lấy độ lớn của công mà quên dấu.',
        f:'Quy ước: A > 0 khi hệ nhận công, A < 0 khi hệ sinh công; Q > 0 khi hệ nhận nhiệt, Q < 0 khi toả nhiệt. Rồi mới dùng ΔU = A + Q.'}
    ],

    MORE:[
      'Khi giải bài toán trộn các chất, luôn kiểm tra trước xem có chuyển thể hay không: so nhiệt lượng có thể toả ra với nhiệt lượng cần để đổi thể (λm hoặc Lm).',
      'Với 1 kg nước đá ở −20 °C, nhiệt lượng để biến thành hơi nước ở 100 °C là khoảng 3,06×10^{6} J, trong đó riêng hóa hơi chiếm khoảng 74%.',
      'Nhiệt độ không tuyệt đối 0 K tương ứng khoảng −273 °C; theo thang Kelvin, nhiệt độ không thể âm.',
      'Giá trị 273 trong T = t + 273 là giá trị làm tròn của 273,15; hai giá trị cho cùng kết quả ở mức chính xác của bài tập phổ thông.'],

    TF:[
      {t:'Câu 1. Về các kiến thức cơ bản của Chương 1 Vật lí nhiệt:',
        s:[{t:'Nhiệt độ 27 °C ứng với 300 K trong thang Kelvin.',v:true,e:'Đúng: T = t + 273 = 27 + 273 = 300 K.'},
           {t:'Khi nước đá đang tan ở 0 °C, nhiệt lượng cấp vào làm tăng động năng trung bình của các phân tử.',v:false,
            e:'Sai: nhiệt độ giữ 0 °C nên động năng trung bình không đổi; nhiệt lượng làm tăng thế năng tương tác (phá vỡ cấu trúc tinh thể).'},
           {t:'Độ tăng nhiệt độ 20 K bằng độ tăng nhiệt độ 20 °C.',v:true,e:'Đúng: hiệu nhiệt độ trong thang Kelvin và Celsius bằng nhau.'},
           {t:'Hệ nhận công và toả nhiệt thì nội năng của hệ chắc chắn tăng.',v:false,
            e:'Sai: ΔU = A + Q với A > 0 và Q < 0, kết quả có thể dương, âm hoặc bằng 0 tùy độ lớn của A và Q.'}]},
      {t:'Câu 2. Cho c nước = 4200 J/(kg·K), λ = 3,34×10^{5} J/kg, L = 2,26×10^{6} J/kg. Biến 1,0 kg nước đá ở 0 °C thành hơi nước ở 100 °C, bỏ qua hao phí:',
        s:[{t:'Để nước đá tan hết thành nước ở 0 °C cần nhiệt lượng 3,34×10^{5} J.',v:true,e:'Đúng: Q = λm = 3,34×10^{5} × 1,0 J.'},
           {t:'Để nước từ 0 °C nóng lên đến 100 °C cần nhiệt lượng 4,2×10^{5} J.',v:true,e:'Đúng: Q = mcΔt = 1,0 × 4200 × 100 = 4,2×10^{5} J.'},
           {t:'Tổng nhiệt lượng cần thiết là 3,34×10^{5} + 2,26×10^{6} = 2,594×10^{6} J.',v:false,
            e:'Sai: thiếu giai đoạn nước nóng lên từ 0 °C đến 100 °C. Tổng đúng là 3,34×10^{5} + 4,2×10^{5} + 2,26×10^{6} = 3,014×10^{6} J.'},
           {t:'Giai đoạn hóa hơi chiếm khoảng một nửa tổng nhiệt lượng.',v:false,
            e:'Sai: 2,26×10^{6}/3,014×10^{6} ≈ 75%, nên hóa hơi chiếm khoảng ba phần tư.'}]}
    ]
  };
  window.LESSON.model=info;
  window.LESSON.fmt={n3:n3,dec:dec};
})();
