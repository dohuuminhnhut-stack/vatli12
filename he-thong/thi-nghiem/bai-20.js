/* PHẦN MÃ của bài 20 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-20.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 20 – Vật lí 12: Bài tập về từ trường (tổng hợp Chương 3)
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Sơ đồ hoá chương: từ khung dây quay đến nơi tiêu thụ ----------
  // Khung: N vòng, B, S = 0,05 m² quay đều n vòng/s  →  Φ_0 = NBS, ω = 2πn
  // Máy phát: E_0 = ωΦ_0, E = E_0/√2, f = n (một cặp cực)
  // Máy biến áp lí tưởng tăng áp k lần: U = kE; công suất truyền P = 20 kW không đổi → I = P/U
  // Đường dây điện trở R = 5 Ω: ΔP = R·I², H_tt = 1 − ΔP/P   (hệ số công suất 1)
  var S0=0.05, PL=20000, RL=5, SQ2=Math.SQRT2;
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  function g3(x){return String(parseFloat(x.toPrecision(3))).replace('.',',')}
  function calc(s){
    var w=2*Math.PI*s.n, P0=s.N*s.B*S0, E0=w*P0, E=E0/SQ2, U=s.k*E, I=PL/U, dP=RL*I*I;
    return {w:w,P0:P0,E0:E0,E:E,U:U,I:I,dP:dP,fr:dP/PL,f:s.n};
  }
  var LB='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function sb(t,s){return t+'<tspan baseline-shift="sub" font-size="11">'+s+'</tspan>'}
  function kV(U){return U>=1000?g3(U/1000)+' kV':g3(U)+' V'}
  function row(i,name1,name2,l1,l2){
    var y=34+i*72, o='';
    o+='<rect x="6" y="'+y+'" width="112" height="60" rx="8" style="fill:var(--main);fill-opacity:.2;stroke:var(--svg-box)" stroke-width="1.8"/>';
    o+='<text x="62" y="'+(y+26)+'" font-size="14" font-weight="700" text-anchor="middle" style="fill:var(--svg-label)">'+name1+'</text>';
    o+='<text x="62" y="'+(y+44)+'" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">'+name2+'</text>';
    o+='<text x="128" y="'+(y+20)+'" font-size="13" '+LB+'>'+l1+'</text>';
    o+='<text x="128" y="'+(y+40)+'" font-size="13" '+LB+'>'+l2+'</text>';
    if(i<3)o+='<path d="M62 '+(y+60)+' V'+(y+72)+'" style="stroke:var(--svg-label)" stroke-width="2"/><polygon points="62,'+(y+72)+' 57,'+(y+65)+' 67,'+(y+65)+'" style="fill:var(--svg-label)"/>';
    return o;
  }
  function svg(s){
    var c=calc(s), o='';
    o+='<text x="6" y="20" font-size="14" font-weight="700" '+LB+'>Từ khung dây quay đến nơi tiêu thụ (P = 20 kW, R = 5 Ω)</text>';
    o+=row(0,'Khung dây','Φ = NBS cos α','N = '+s.N+' vòng · B = '+dec(s.B,1)+' T · S = 0,05 m²','Φ<tspan baseline-shift="sub" font-size="11">0</tspan> = NBS = '+g3(c.P0)+' Wb · ω = 2πn = '+g3(c.w)+' rad/s');
    o+=row(1,'Máy phát','e = E₀ sin ωt','E<tspan baseline-shift="sub" font-size="11">0</tspan> = ωΦ<tspan baseline-shift="sub" font-size="11">0</tspan> = '+g3(c.E0)+' V · f = n = '+s.n+' Hz','E = E<tspan baseline-shift="sub" font-size="11">0</tspan>/√2 = '+g3(c.E)+' V (hiệu dụng)');
    o+=row(2,'Máy tăng áp','U₂/U₁ = N₂/N₁','U = kE = '+s.k+' × '+g3(c.E)+' V = '+kV(c.U),'P giữ nguyên ⇒ I = P/U = '+g3(c.I)+' A');
    o+=row(3,'Đường dây','ΔP = R·I²','ΔP = RI² = '+g3(c.dP)+' W','ΔP/P = '+g3(100*c.fr)+' % công suất truyền');
    var y=34+3*72+64, w=Math.max(1.5,300*c.fr);
    o+='<rect x="128" y="'+y+'" width="300" height="10" style="fill:var(--main);fill-opacity:.35;stroke:var(--svg-box)" stroke-width="1"/>';
    o+='<rect data-k="loss" x="128" y="'+y+'" width="'+w.toFixed(2)+'" height="10" style="fill:var(--bad)"/>';
    return '<svg viewBox="0 0 440 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ chuỗi: khung dây quay, máy phát, máy tăng áp, đường dây">'+o+'</svg>';
  }
  var SL=[
    {k:'N',label:'Số vòng dây của khung N',min:100,max:400,step:100,val:200,fmt:function(v){return v+' vòng'}},
    {k:'B',label:'Cảm ứng từ B',min:0.2,max:0.5,step:0.1,val:0.3,fmt:function(v){return dec(v,1)+' T'}},
    {k:'n',label:'Tốc độ quay n',min:20,max:50,step:10,val:30,fmt:function(v){return v+' vòng/s'}},
    {k:'k',label:'Tỉ số máy tăng áp k = N2/N1',min:10,max:100,step:10,val:20,fmt:function(v){return v}}
  ];

  window.LESSON = {
    id:'VL12-B20', total:10, MINTH:9,
    title:'Bài 20: Bài tập về từ trường',
    grade:'Vật lí 12 · Chương 3. Từ trường',
    yccd:["Trình bày được nội dung kiến thức của phần Từ trường: Mô tả từ trường, lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện; cảm ứng điện từ; dòng điện xoay chiều; sóng điện từ.", "Áp dụng các nội dung kiến thức để giải các bài tập ví dụ và bài tập."],
    cond:'Khung dây quay đều quanh trục vuông góc với B (S = 0,05 m², gốc thời gian lúc khung vuông góc với B), một cặp cực nên f = n. Máy biến áp lí tưởng; truyền tải công suất P = 20 kW qua đường dây có điện trở R = 5 Ω, hệ số công suất bằng 1; bỏ qua điện trở trong của máy phát.',
    closer:'Cả chương gói gọn trong một chuỗi: từ trường, từ thông, suất điện động, máy phát, máy biến áp, đường dây. Mắt xích nào cũng là một công thức bạn vừa dùng.',

    lab:{
      sliders:SL, vb:'0 0 440 330', anim:false,
      svg:function(s){return svg(s)},
      out:function(s){
        var c=calc(s);
        return 'Khung: Φ_{0} = NBS = '+s.N+'×'+dec(s.B,1)+'×0,05 = <b>'+g3(c.P0)+' Wb</b>; ω = 2πn = <b>'+g3(c.w)+' rad/s</b>'+
          '<br>Máy phát: E_{0} = ωΦ_{0} = <b>'+g3(c.E0)+' V</b>; E = E_{0}/√2 = <b>'+g3(c.E)+' V</b>; f = <b>'+s.n+' Hz</b>'+
          '<br>Máy tăng áp (k = '+s.k+'): U = kE = <b>'+kV(c.U)+'</b>; I = P/U = <b>'+g3(c.I)+' A</b>'+
          '<br>Đường dây: ΔP = RI² = <b>'+g3(c.dP)+' W</b>, tức <b>'+g3(100*c.fr)+' %</b> công suất truyền';
      }
    },

    Q:[
      {t:'Dự đoán: khung dây 100 vòng, diện tích 50 cm², đặt trong từ trường đều B = 0,2 T với mặt phẳng khung vuông góc với đường sức từ. Trong 0,1 s, quay khung đều đến khi mặt phẳng khung song song với đường sức từ. Độ lớn suất điện động cảm ứng trung bình trong khung là:',
        o:['1,0 V','0 V','0,010 V','10 V'],c:0,
        h:'Tính từ thông lúc đầu và lúc cuối (nhớ đổi cm² ra m²), rồi dùng e = NΔΦ/Δt.',
        e:'Φ đầu = BS = 0,2×0,005 = 1,0×10^{-3} Wb, Φ cuối = 0; |e| = N|ΔΦ|/Δt = 100×1,0×10^{-3}/0,1 = 1,0 V.',
        r:{t:'Vì sao suất điện động không bằng 0 dù từ thông lúc cuối bằng 0?',
          o:['Vì e tỉ lệ với độ biến thiên từ thông ΔΦ chia cho Δt, chứ không phải với giá trị từ thông ở một thời điểm',
             'Vì e phụ thuộc vào độ lớn của từ thông ở thời điểm cuối, và khung vẫn đang chuyển động',
             'Vì chiều dòng điện cảm ứng ngược chiều từ trường ngoài nên e không thể bằng 0',
             'Vì định luật Len-xơ cho e = BS/Δt với mọi vị trí của khung dây'],c:0}},
      {t:'Đoạn dây thẳng dài 40 cm mang dòng điện 5,0 A, đặt trong từ trường đều B = 0,050 T; dây hợp với các đường sức từ góc 30°. Độ lớn lực từ tác dụng lên đoạn dây là:',
        o:['0,087 N','0,10 N','0,050 N','5,0 N'],c:2,
        h:'F = BIl sinθ với θ là góc giữa dây và đường sức từ; đổi cm ra m.',
        e:'F = BIl sinθ = 0,050×5,0×0,40×sin30° = 0,050 N. (0,087 N là kết quả nếu dùng cos30°; 0,10 N nếu quên sinθ; 5,0 N nếu quên đổi cm ra m.)'},
      {t:'Đặt điện áp u = 220√2 cos(100πt) (V) vào hai đầu điện trở R = 55 Ω. Công suất toả nhiệt trung bình trên điện trở là:',
        o:['1760 W','880 W','440 W','1245 W'],c:1,
        h:'Công suất trung bình dùng giá trị hiệu dụng: P = U²/R.',
        e:'U = U_{0}/√2 = 220 V; P = U²/R = 220²/55 = 880 W. (1760 W là kết quả nếu dùng giá trị cực đại U_{0}; 440 W nếu chia √2 hai lần.)'},
      {t:'Một trạm rađa phát sóng điện từ tới Mặt Trăng, cách Trái Đất 3,84×10^{8} m, rồi thu sóng phản xạ trở lại. Lấy c = 3×10^{8} m/s. Thời gian từ lúc phát đến lúc thu là:',
        o:['1,28 s','0,78 s','1,56 s','2,56 s'],c:3,
        h:'Sóng đi và về: quãng đường 2d; t = quãng đường chia cho tốc độ.',
        e:'t = 2d/c = 2×3,84×10^{8}/(3×10^{8}) = 2,56 s. (1,28 s là thời gian một chiều.)'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Máy phát quay chậm, chỉ 20 vòng/s (tần số 20 Hz). Chọn số vòng N và cảm ứng từ B để suất điện động hiệu dụng E vẫn khoảng 220 V (sai lệch không quá 3%).',
        start:{N:200,B:0.3,n:30,k:20},h:'E = NBSω/√2 với S = 0,05 m², ω = 2π×20: cần tích NB khoảng 50.',
        ok:function(s){var E=s.N*s.B*S0*2*Math.PI*s.n/SQ2;return s.n===20&&Math.abs(E-220)<=0.03*220},
        d:'Quay chậm thì phải tăng N hoặc B để giữ E.',
        k:'Cảm ứng điện từ: e = −dΦ/dt nên E_{0} = NBSω. Giữ E ≈ 220 V ở n thấp thì tích NB phải lớn (N = 100 vòng, B = 0,5 T).'},
      {t:'Nhiệm vụ 2: Đường dây truyền công suất 20 kW. Chọn các thông số để điện áp trên dây U = kE khoảng 20 kV, khi đó cường độ dòng điện trên dây chỉ còn khoảng 1 A (sai lệch không quá 5%).',
        start:{N:200,B:0.3,n:30,k:20},h:'I = P/U = 20 000/U. Muốn I = 1 A cần U = 20 kV; U = kE, thử k lớn và E gần 200 V.',
        ok:function(s){var U=s.k*s.N*s.B*S0*2*Math.PI*s.n/SQ2,I=PL/U;return Math.abs(I-1)<=0.05},
        d:'Điện áp càng cao thì dòng điện trên dây càng nhỏ.',
        k:'Máy biến áp lí tưởng giữ công suất: P = UI. Tăng áp lên k lần thì cường độ dòng điện giảm k lần.'},
      {t:'Nhiệm vụ 3: Máy phát chỉ cho phép điện áp hiệu dụng E trong khoảng 200 V đến 250 V. Chọn k (và các thông số khác) để công suất hao phí trên đường dây không quá 0,5% công suất truyền.',
        start:{N:200,B:0.3,n:30,k:20},h:'ΔP/P = RP/U². Cần U ≥ khoảng 4,5 kV; với E cỡ 220 V thì k phải từ 30 trở lên.',
        ok:function(s){var E=s.N*s.B*S0*2*Math.PI*s.n/SQ2,U=s.k*E,dP=RL*Math.pow(PL/U,2);return E>=200&&E<=250&&dP<=0.005*PL},
        d:'Hao phí tỉ lệ nghịch với bình phương điện áp truyền tải.',
        k:'ΔP = RI² = R(P/U)²: tăng U k lần thì ΔP giảm k² lần. Đó là lí do dùng máy biến áp tăng áp trước khi truyền tải điện đi xa.'}
    ],

    retest:function(){
      var key='vl12:last:B20', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      function pick(a){return a[Math.floor(Math.random()*a.length)]}
      function f(x,d){var s=x.toFixed(d);if(d>0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
      var res=null,tries=0;
      while(!res){
        var ty=Math.floor(Math.random()*5),t,o,h,e,meta;
        if(ty===0){ // lực từ (mN)
          var l=pick([20,25,40,50]), B=pick([0.04,0.05,0.10,0.20]), I=pick([2,4,5,10]), th=pick([30,60]);
          var s1=Math.sin(th*Math.PI/180), c1=Math.cos(th*Math.PI/180), F=B*I*(l/100)*s1*1000;
          var W=[B*I*(l/100)*c1*1000, B*I*(l/100)*1000, B*I*l*s1*1000];
          t='Đoạn dây thẳng dài '+l+' cm mang dòng điện '+I+' A đặt trong từ trường đều B = '+f(B,2)+' T, dây hợp với đường sức từ góc '+th+'°. Độ lớn lực từ tác dụng lên đoạn dây là:';
          o=[g3(F)+' mN',g3(W[0])+' mN',g3(W[1])+' mN',g3(W[2])+' mN'];
          h='F = BIl sinθ, θ là góc giữa dây và đường sức từ; đổi cm ra m.';
          e='F = BIl sinθ = '+f(B,2)+'×'+I+'×'+f(l/100,2)+'×sin'+th+'° = '+g3(F/1000)+' N = '+g3(F)+' mN.';
          meta={type:'F',l:l,B:B,I:I,th:th};
        }else if(ty===1){ // e = NBS/Δt
          var N=pick([50,100,200,500]), S=pick([20,40,50,100]), B2=pick([0.1,0.2,0.4,0.5]), dt=pick([10,20,50,100]);
          var ee=N*B2*S*1e-4/(dt*1e-3), W2=[ee/N, ee*1e4, ee/1000];
          t='Khung dây '+N+' vòng, diện tích mỗi vòng '+S+' cm², đặt trong từ trường đều B = '+f(B2,1)+' T sao cho mặt phẳng khung vuông góc với đường sức từ. Cho B giảm đều về 0 trong '+dt+' ms. Độ lớn suất điện động cảm ứng trong khung là:';
          o=[g3(ee)+' V',g3(W2[0])+' V',g3(W2[1])+' V',g3(W2[2])+' V'];
          h='e = NΔΦ/Δt với ΔΦ = BS; đổi cm² ra m² và ms ra s.';
          e='ΔΦ = BS = '+f(B2,1)+'×'+S+'×10^{-4} Wb; e = N·ΔΦ/Δt = '+N+'×'+f(B2*S*1e-4,5)+'/('+dt+'×10^{-3}) = '+g3(ee)+' V.';
          meta={type:'e',N:N,S:S,B:B2,dt:dt};
        }else if(ty===2){ // MBA + hiệu suất → I1
          var pr=pick([[1100,60],[1000,50],[1100,110],[550,55],[2200,200]]), R=pick([5,10,20]), H=pick([80,90,95]);
          var U2=220*pr[1]/pr[0], P2=U2*U2/R, I1=P2/(H/100)/220*1000;
          var W3=[P2/220*1000, P2/(H/100)/U2*1000, P2*(H/100)/220*1000];
          t='Máy biến áp có cuộn sơ cấp '+pr[0]+' vòng nối vào điện áp hiệu dụng 220 V, cuộn thứ cấp '+pr[1]+' vòng nối với điện trở thuần R = '+R+' Ω. Coi tỉ số điện áp bằng tỉ số vòng dây, hiệu suất máy là '+H+'%. Cường độ dòng điện hiệu dụng qua cuộn sơ cấp là:';
          o=[g3(I1)+' mA',g3(W3[0])+' mA',g3(W3[1])+' mA',g3(W3[2])+' mA'];
          h='Tìm U_{2}, rồi P_{2} = U_{2}²/R, rồi P_{1} = P_{2}/H và I_{1} = P_{1}/U_{1}.';
          e='U_{2} = 220×'+pr[1]+'/'+pr[0]+' = '+g3(U2)+' V; P_{2} = U_{2}²/R = '+g3(P2)+' W; P_{1} = P_{2}/H = '+g3(P2*100/H)+' W; I_{1} = P_{1}/220 = '+g3(I1)+' mA.';
          meta={type:'mba',N1:pr[0],N2:pr[1],R:R,H:H};
        }else if(ty===3){ // công suất xoay chiều
          var U0=pick([100,120,150,200,300]), R3=pick([10,20,25,40,50]);
          var P=U0*U0/(2*R3), W4=[U0*U0/R3, U0*U0/(4*R3), U0*U0/(Math.SQRT2*R3)];
          t='Đặt điện áp xoay chiều u = '+U0+' cos(100πt) (V) vào hai đầu điện trở thuần R = '+R3+' Ω. Công suất toả nhiệt trung bình trên điện trở là:';
          o=[g3(P)+' W',g3(W4[0])+' W',g3(W4[1])+' W',g3(W4[2])+' W'];
          h='Công suất trung bình P = U²/R với U là giá trị hiệu dụng, U = U_{0}/√2.';
          e='U = '+U0+'/√2 nên P = U²/R = '+U0+'²/(2×'+R3+') = '+g3(P)+' W.';
          meta={type:'P',U0:U0,R:R3};
        }else{ // ω từ n vòng/phút
          var p=pick([2,3,4,5,6]), fq=pick([50,60]), n=60*fq/p;
          var om=2*Math.PI*fq, W5=[p*n/60, 2*Math.PI*n/60, 2*Math.PI*p*n];
          t='Rôto của máy phát điện xoay chiều có '+p+' cặp cực quay đều với tốc độ '+n+' vòng/phút. Tần số góc ω của suất điện động do máy phát ra là:';
          o=[g3(om)+' rad/s',g3(W5[0])+' rad/s',g3(W5[1])+' rad/s',g3(W5[2])+' rad/s'];
          h='Tìm tần số f = np/60 (n vòng/phút) rồi dùng ω = 2πf.';
          e='f = np/60 = '+n+'×'+p+'/60 = '+fq+' Hz; ω = 2πf = '+g3(om)+' rad/s.';
          meta={type:'w',p:p,nrpm:n};
        }
        if(new Set(o).size<4)continue;
        var id=JSON.stringify(meta);
        if(id===last&&++tries<30)continue;
        try{localStorage.setItem(key,id)}catch(e2){}
        var ord=[0,1,2,3];for(var ii=3;ii>0;ii--){var jj=Math.floor(Math.random()*(ii+1)),tt=ord[ii];ord[ii]=ord[jj];ord[jj]=tt}
        res={t:t,o:ord.map(function(i){return o[i]}),c:ord.indexOf(0),h:h,e:e,meta:meta};
      }
      return res;
    },

    TRAPS:[
      {t:'Bẫy 1: “Quên đổi đơn vị là lỗi nhỏ.”',
        w:'Thấy số liệu cm, cm², ms nên cứ thế thay vào công thức.',
        f:'Các công thức F = BIl sinθ, Φ = BS cosα, e = ΔΦ/Δt dùng đơn vị SI: m, m², s. Quên đổi cm² (10^{-4}) hay ms (10^{-3}) làm kết quả sai nhiều bậc.'},
      {t:'Bẫy 2: “Từ thông bằng 0 thì suất điện động bằng 0.”',
        w:'Lẫn giá trị của từ thông với tốc độ biến thiên của nó.',
        f:'e = −NΔΦ/Δt. Khung song song với B có Φ = 0 nhưng Φ biến thiên nhanh nhất nên |e| cực đại; Φ cực đại thì e = 0.'},
      {t:'Bẫy 3: “Cứ có góc là dùng sin.”',
        w:'Quên xem góc đó là góc nào.',
        f:'Lực từ F = BIl sinθ với θ là góc giữa dây và đường sức từ. Từ thông Φ = BS cosα với α là góc giữa pháp tuyến của khung và đường sức từ.'},
      {t:'Bẫy 4: “Công suất xoay chiều tính bằng giá trị cực đại.”',
        w:'Thấy U_{0} ghi trong biểu thức u = U_{0} cos(ωt) nên dùng luôn.',
        f:'Công suất trung bình dùng giá trị hiệu dụng: P = U²/R = U_{0}²/(2R). Dùng U_{0} cho kết quả lớn gấp đôi.'}
    ],

    MORE:[
      'Hai góc dễ nhầm: trong F = BIl sinθ, θ là góc giữa dây và đường sức từ; trong Φ = BS cosα, α là góc giữa pháp tuyến của khung và đường sức từ.',
      'Chiều dòng điện cảm ứng luôn chống lại sự biến thiên của từ thông qua mạch (định luật Len-xơ); chiều lực từ xác định bằng quy tắc bàn tay trái.',
      'Qua máy biến áp lí tưởng, công suất được bảo toàn; chỉ cặp (điện áp, dòng điện) bị đổi. Vì vậy truyền tải điện đi xa luôn dùng điện áp cao để dòng điện nhỏ, hao phí ít.'],

    TF:[
      {t:'Câu 1. Về lực từ, từ thông và suất điện động cảm ứng:',
        s:[{t:'Đoạn dây thẳng mang dòng điện đặt trong từ trường đều chịu lực từ có độ lớn cực đại khi dây vuông góc với các đường sức từ.',v:true,
            e:'Đúng: F = BIl sinθ đạt cực đại khi sinθ = 1, tức θ = 90°.'},
           {t:'Khi đoạn dây mang dòng điện song song với các đường sức từ thì lực từ tác dụng lên dây có độ lớn cực đại.',v:false,
            e:'Sai: dây song song với đường sức (θ = 0) thì sinθ = 0 nên lực từ bằng 0.'},
           {t:'Từ thông qua một khung dây phẳng phụ thuộc vào B, diện tích S và góc giữa pháp tuyến của khung với đường sức từ.',v:true,
            e:'Đúng: Φ = BS cosα.'},
           {t:'Suất điện động cảm ứng trong mạch kín luôn tỉ lệ thuận với từ thông qua mạch ở thời điểm đang xét.',v:false,
            e:'Sai: suất điện động tỉ lệ với tốc độ biến thiên của từ thông, e = −ΔΦ/Δt, không phải với giá trị từ thông.'}]},
      {t:'Câu 2. Về dòng điện xoay chiều, máy biến áp, truyền tải điện và sóng điện từ:',
        s:[{t:'Với dòng điện xoay chiều hình sin, điện áp hiệu dụng bằng điện áp cực đại chia cho √2.',v:true,
            e:'Đúng: U = U_{0}/√2.'},
           {t:'Máy biến áp lí tưởng làm điện áp tăng lên 10 lần thì công suất điện cũng tăng lên 10 lần.',v:false,
            e:'Sai: máy lí tưởng bảo toàn công suất; điện áp tăng 10 lần thì dòng điện giảm 10 lần.'},
           {t:'Truyền tải cùng một công suất, tăng điện áp lên k lần thì hao phí trên đường dây giảm k² lần.',v:true,
            e:'Đúng: I giảm k lần nên ΔP = RI² giảm k² lần.'},
           {t:'Trong sóng điện từ truyền trong chân không, vectơ E và vectơ B cùng phương với phương truyền sóng.',v:false,
            e:'Sai: E và B vuông góc với nhau và cùng vuông góc với phương truyền sóng (sóng ngang).'}]}
    ]
  };
  window.LESSON.calc=calc;
})();
