/* PHẦN MÃ của bài 4 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-04.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 4 – Vật lí 12: Nhiệt dung riêng
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình ----------
  // Q = m c Δt. Khối chất ban đầu ở 20 °C, đun bằng điện trở nhúng, bỏ qua hao phí. Δt (K) = Δt (°C).
  // c (J/(kg·K)): nước 4200, nhôm 880, sắt 460, đồng 380 (giá trị thường dùng ở sách phổ thông Việt Nam; đề luôn cho sẵn).
  var SUB=[{n:'nước',c:4200},{n:'nhôm',c:880},{n:'sắt',c:460},{n:'đồng',c:380}], T0=20;
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(404), P=[];
  for(var i=0;i<12;i++)P.push({gx:R(),gy:R(),th:R()*6.283,f:(0.65+0.7*R())/0.99});
  var KV=2.4;
  function tri(u,Lo,Hi){var L=Hi-Lo,m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function dT(s){return s.Q*1000/(s.m*SUB[s.sub].c)}
  function tf(s){return T0+dT(s)}
  var XQ=function(q){return 235+q*5.125}, YT=function(t){return 190-(t-T0)*150/110};
  var LB='fill:var(--svg-label);stroke:var(--svg-stroke)';
  function txt(x,y,s,anchor,size,w){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||13)+'" '+(w?'font-weight="700" ':'')+'style="'+LB+'" stroke-width="3.5" paint-order="stroke">'+s+'</text>'}

  window.LESSON = {
    id:'VL12-B04', total:10, MINTH:9,
    title:'Bài 4: Nhiệt dung riêng',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Nêu được định nghĩa nhiệt dung riêng.",
      "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt dung riêng bằng dụng cụ thực hành.",
      "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt dung riêng."],
    cond:'Khối chất ban đầu ở 20 °C, được đun bằng điện trở nhúng; bỏ qua hao phí và nhiệt dung của nhiệt lượng kế; chất không đổi trạng thái. Nhiệt dung riêng c (J/(kg·K)): nước 4200, nhôm 880, sắt 460, đồng 380 (giá trị thường dùng; đề thi luôn cho sẵn). Δt tính bằng K cũng chính là độ tăng tính bằng °C.',
    closer:'Nước là “người chịu đựng” giỏi nhất: cho bao nhiêu nhiệt cũng chỉ ấm lên chút xíu.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'sub',label:'Chất (nước, nhôm, sắt, đồng)',min:0,max:3,step:1,val:1,fmt:function(v){return SUB[v].n+' · c = '+SUB[v].c+' J/(kg·K)'}},
        {k:'m',label:'Khối lượng m (kg)',min:1,max:5,step:0.5,val:2,fmt:function(v){return dec(v,1)+' kg'}},
        {k:'Q',label:'Nhiệt lượng Q đã cấp (kJ)',min:0,max:40,step:2,val:0,fmt:function(v){return v+' kJ'}}],
      vb:'0 0 460 262', anim:true,
      svg:function(s,t){
        var c=SUB[s.sub].c, d=dT(s), tt=T0+d, TK=tt+273, o='';
        // vật + hạt
        o+='<rect x="30" y="70" width="100" height="80" rx="4" style="fill:var(--accent);fill-opacity:'+(0.05+0.4*d/110).toFixed(3)+';stroke:var(--svg-box)" stroke-width="3"/>';
        var v0=KV*Math.sqrt(TK);
        for(var i=0;i<10;i++){var p=P[i],v=v0*p.f;
          var x=tri(36+p.gx*88+v*Math.cos(p.th)*t,36,124), y=tri(76+p.gy*68+v*Math.sin(p.th)*t,76,144);
          o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4.5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
        o+=txt(80,64,SUB[s.sub].n+' · '+dec(s.m,1)+' kg','middle',13,1);
        // ngọn lửa
        if(s.Q>0){var h=8+s.Q/40*30, fx=80, by=192;
          o+='<polygon points="'+(fx-22)+','+by+' '+(fx-14)+','+(by-h*0.45).toFixed(1)+' '+(fx-6)+','+(by-h*0.7).toFixed(1)+' '+fx+','+(by-h+Math.sin(t*9)*2).toFixed(1)+' '+(fx+6)+','+(by-h*0.7).toFixed(1)+' '+(fx+14)+','+(by-h*0.45).toFixed(1)+' '+(fx+22)+','+by+'" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1.5" stroke-linejoin="round"/>';
          o+=txt(80,214,'Q = '+s.Q+' kJ','middle',13,1)}
        else o+=txt(80,200,'chưa cấp nhiệt','middle',12);
        // nhiệt kế
        var fh=Math.max(0,Math.min(1,tt/140))*116;
        o+='<rect x="150" y="70" width="10" height="116" rx="5" fill="none" style="stroke:var(--svg-box)" stroke-width="2.5"/>';
        o+='<rect x="152.5" y="'+(186-fh).toFixed(1)+'" width="5" height="'+fh.toFixed(1)+'" style="fill:var(--bad)"/>';
        o+='<circle cx="155" cy="194" r="9" style="fill:var(--bad);stroke:var(--svg-box)" stroke-width="2.5"/>';
        o+=txt(155,46,'t = '+dec(tt,1)+' °C','middle',13,1);
        // đồ thị t theo Q
        o+='<line x1="235" y1="190" x2="445" y2="190" style="stroke:var(--svg-box)" stroke-width="2"/><line x1="235" y1="190" x2="235" y2="36" style="stroke:var(--svg-box)" stroke-width="2"/>';
        for(var q=0;q<=40;q+=10){o+='<line x1="'+XQ(q)+'" y1="190" x2="'+XQ(q)+'" y2="195" style="stroke:var(--svg-box)" stroke-width="2"/>'+txt(XQ(q),208,String(q),'middle',12)}
        [20,60,100].forEach(function(tv){o+='<line x1="230" y1="'+YT(tv).toFixed(1)+'" x2="235" y2="'+YT(tv).toFixed(1)+'" style="stroke:var(--svg-box)" stroke-width="2"/>'+txt(227,(YT(tv)+4).toFixed(1),String(tv),'end',12)});
        o+=txt(445,226,'Q (kJ)','end',12,1)+txt(240,30,'t (°C)','start',12,1);
        for(var j=0;j<4;j++){var e=T0+40000/(s.m*SUB[j].c);
          o+='<line x1="'+XQ(0)+'" y1="'+YT(T0)+'" x2="'+XQ(40)+'" y2="'+YT(e).toFixed(1)+'" style="stroke:var(--svg-box)" stroke-width="'+(j===s.sub?0:1.5)+'" stroke-dasharray="4 4" opacity=".7"/>'}
        var ee=T0+40000/(s.m*c);
        o+='<line x1="'+XQ(0)+'" y1="'+YT(T0)+'" x2="'+XQ(40)+'" y2="'+YT(ee).toFixed(1)+'" style="stroke:var(--accent)" stroke-width="3.5"/>';
        o+=txt(442,(YT(ee)-8).toFixed(1),SUB[s.sub].n,'end',12,1);
        o+='<line x1="'+XQ(s.Q)+'" y1="190" x2="'+XQ(s.Q)+'" y2="'+YT(tt).toFixed(1)+'" style="stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="3 3"/>';
        o+='<circle cx="'+XQ(s.Q)+'" cy="'+YT(tt).toFixed(1)+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="2"/>';
        o+='<line x1="240" y1="246" x2="268" y2="246" style="stroke:var(--accent)" stroke-width="3.5"/>'+txt(274,250,'chất đã chọn','start',12)+
           '<line x1="352" y1="246" x2="376" y2="246" style="stroke:var(--svg-box)" stroke-width="1.5" stroke-dasharray="4 4"/>'+txt(382,250,'chất khác','start',12);
        return '<svg viewBox="0 0 460 262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khối chất được đun nóng, nhiệt kế và đồ thị nhiệt độ theo nhiệt lượng">'+o+'</svg>';
      },
      out:function(s){
        var c=SUB[s.sub].c, d=dT(s), tt=T0+d;
        var h='Chất: <b>'+SUB[s.sub].n+'</b>, c = '+c+' J/(kg·K) · m = '+dec(s.m,1)+' kg · Q = '+s.Q+' kJ<br>';
        if(s.Q===0)h+='Chưa cấp nhiệt: Δt = 0, t = 20,0 °C.';
        else h+='<b>Δt = Q/(m·c) = '+(s.Q*1000)+'/('+dec(s.m,1)+' × '+c+') = '+dec(d,1)+' K</b> → t = '+dec(tt,1)+' °C<br>c đo được = Q/(m·Δt) = '+c+' J/(kg·K): không đổi khi ta đổi m hay Q.';
        h+='<br><small style="color:var(--muted)">Nhiệt dung của cả vật C = m·c = '+Math.round(s.m*c)+' J/K: cần cấp ngần ấy joule để cả vật tăng 1 K. Quy ước c: nước 4200, nhôm 880, sắt 460, đồng 380 J/(kg·K).</small>';
        return h;
      }
    },

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: một khối nước và một khối đồng, cùng khối lượng 1 kg và cùng nhiệt độ ban đầu, được cấp cùng một nhiệt lượng 30 kJ. Khối nào nóng lên nhiều hơn?',
        o:['Khối đồng nóng lên nhiều hơn','Khối nước nóng lên nhiều hơn','Hai khối nóng lên như nhau vì cùng khối lượng và cùng nhiệt lượng','Không so sánh được nếu chưa biết nhiệt độ ban đầu'],c:0,
        h:'Nhìn đồ thị: với cùng Q, đường nào dốc hơn, nước hay đồng?',
        e:'Δt = Q/(mc). Cùng Q và m, chất nào có c nhỏ hơn thì Δt lớn hơn. Đồng (380) nhỏ hơn nước (4200) nên đồng nóng lên nhiều hơn.',
        r:{t:'Vì sao đồng nóng lên nhiều hơn nước trong cùng điều kiện?',
          o:['Vì đồng có nhiệt dung riêng nhỏ hơn: mỗi kilogam chỉ cần ít nhiệt lượng hơn để tăng 1 K',
             'Vì đồng có khối lượng riêng lớn hơn nên hấp thụ nhiệt tốt hơn',
             'Vì nước truyền hết nhiệt lượng ra môi trường nên không nóng lên',
             'Vì nhiệt độ ban đầu của đồng thấp hơn nhiệt độ ban đầu của nước'],c:0}},
      {t:'Nhiệt dung riêng của một chất cho biết:',
        o:['Nhiệt lượng cần cấp cho 1 kg chất để nhiệt độ tăng thêm 1 K','Nhiệt lượng cần cấp cho cả vật để nhiệt độ của vật đó tăng thêm 1 K',
           'Nhiệt lượng cần cấp để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy','Nhiệt lượng chất đó tỏa ra khi nhiệt độ giảm xuống 0 °C'],c:0,
        h:'“Riêng” nghĩa là tính cho mỗi đơn vị khối lượng.',
        e:'Nhiệt dung riêng c là nhiệt lượng cần truyền cho 1 kg chất để nhiệt độ tăng thêm 1 K. Nhiệt lượng cần cho cả vật là m·c·Δt.'},
      {t:'Từ công thức Q = m·c·Δt, trong đó nhiệt lượng Q đo bằng jun (J), khối lượng m đo bằng kilôgam (kg) và độ biến thiên nhiệt độ Δt đo bằng kenvin (K), đơn vị của nhiệt dung riêng c trong hệ SI là:',
        o:['J/(kg·K)','J·kg/K','J/K','kg·K/J'],c:0,
        h:'Từ c = Q/(m·Δt): lấy đơn vị của Q chia cho đơn vị của m và Δt.',
        e:'c = Q/(mΔt) nên đơn vị là J/(kg·K).'},
      {t:'Vì sao vùng ven biển thường có khí hậu ôn hòa hơn, chênh lệch nhiệt độ ngày đêm nhỏ hơn, so với vùng sa mạc?',
        o:['Nước biển hấp thụ rất ít năng lượng ánh sáng Mặt Trời vào ban ngày so với cát','Nước có nhiệt dung riêng lớn nên nhiệt độ đổi chậm khi nhận hoặc tỏa nhiệt',
           'Ban đêm nước biển hoàn toàn không tỏa nhiệt vào không khí xung quanh nó','Khối lượng riêng của nước biển nhỏ hơn khối lượng riêng của cát khô nên nóng chậm'],c:1,
        h:'Nhìn nhiệm vụ 3: nước nhận nhiều nhiệt mà nóng lên ít.',
        e:'Nước có nhiệt dung riêng lớn: nhận hoặc tỏa cùng một nhiệt lượng thì nhiệt độ của nước biến đổi ít hơn đất, cát. Vì vậy ven biển ban ngày ít nóng, ban đêm ít lạnh hơn sa mạc. Các đáp án khác sai: nước biển vẫn hấp thụ nhiều năng lượng Mặt Trời; ban đêm nước vẫn tỏa nhiệt (chỉ là nhiệt độ giảm chậm); khối lượng riêng không quyết định tốc độ đổi nhiệt độ.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Xuất phát: 2 kg nước, Q = 20 kJ (nóng thêm chưa tới 3 K). Hãy chọn chất và Q (khối lượng không nhỏ hơn 2 kg) để vật nóng thêm ít nhất 30 K. Chất nào làm được?',
        start:{sub:0,m:2,Q:20},h:'Dùng kim loại có c nhỏ (đồng, sắt) và cấp Q đủ lớn, khoảng từ 24 kJ trở lên.',
        ok:function(s){return s.m>=2&&dT(s)>=30},
        d:'Kim loại nóng nhanh, nước thì rất chậm.',
        k:'Cùng Q và m, chất có nhiệt dung riêng nhỏ hơn thì nóng lên nhiều hơn (Δt = Q/(mc)). Đồng và sắt (c nhỏ) nóng nhanh; nước (c lớn) rất khó nóng.'},
      {t:'Nhiệm vụ 2: Xuất phát: 1 kg nhôm, Q = 30 kJ (nóng thêm khoảng 34 K). Hãy giữ chất là nhôm và Q ≥ 30 kJ nhưng làm nhiệt độ chỉ tăng không quá 10 K bằng cách đổi khối lượng.',
        start:{sub:1,m:1,Q:30},h:'Tăng khối lượng: Δt tỉ lệ nghịch với m. Cần khối lượng từ 3,5 kg trở lên.',
        ok:function(s){return s.sub===1&&s.Q>=30&&dT(s)<=10},
        d:'Cùng nhiệt lượng, khối lượng lớn thì ít nóng hơn.',
        k:'Δt = Q/(mc): với cùng chất và cùng Q, khối lượng càng lớn thì nhiệt độ tăng càng ít (Δt tỉ lệ nghịch với m).'},
      {t:'Nhiệm vụ 3: Xuất phát: 1 kg đồng nhận 30 kJ (nóng thêm khoảng 79 K). Hãy chuyển sang nước sao cho vật nhận ít nhất 30 kJ mà chỉ nóng thêm không quá 5 K.',
        start:{sub:3,m:1,Q:30},h:'Chọn chất là nước và tăng khối lượng lên từ 1,5 kg trở lên.',
        ok:function(s){return s.sub===0&&s.Q>=30&&dT(s)<=5},
        d:'Nước hấp thụ nhiều nhiệt mà chỉ ấm lên chút ít.',
        k:'Nước có nhiệt dung riêng rất lớn (4200 J/(kg·K)): hấp thụ nhiều nhiệt lượng mà nhiệt độ tăng ít. Vì thế nước thường dùng làm chất tải nhiệt, làm mát và điều hòa nhiệt độ.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
      function choice(a){return a[ri(0,a.length-1)]}
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      function f(x){var n=x>=100?0:x>=10?1:2;return x.toFixed(n).replace('.',',')}
      function f1(x){return x.toFixed(1).replace('.',',')}
      function fq(x){return String(Math.round(x*10)/10).replace('.',',')}   // giữ đủ 0,1 kJ để số hiển thị khớp số dùng tính
      function r10(x){return Math.round(x/10)*10}
      var typ=ri(0,3), res=null, KL=SUB.slice(1);
      while(!res){
        var sb=choice(SUB), c=sb.c, q,h,e,vals,fm,meta,ans;
        if(typ===0){ // tìm Q (kJ)
          var mg=choice([200,250,300,400,500,600,750,800,1200,1500]), t1=choice([15,20,25,30,35,40]), t2=t1+5*ri(2,16), dt=t2-t1, m=mg/1000;
          ans=m*c*dt/1000;
          var cand=[ans*1000, m*c*t2/1000, m*c*(dt+273)/1000];
          vals=[ans].concat(cand);
          fm=function(v){return 'Q = '+f(v)+' kJ'};
          q='Một khối '+sb.n+' khối lượng '+mg+' g được đun nóng từ '+t1+' °C lên '+t2+' °C. Biết nhiệt dung riêng của '+sb.n+' là '+c+' J/(kg·K). Nhiệt lượng khối '+sb.n+' nhận vào là:';
          h='Q = m·c·Δt; đổi gam ra kilogam và joule ra kilojoule.';
          e='m = '+f(m)+' kg (đổi từ '+mg+' g); Δt = '+t2+' − '+t1+' = '+dt+' K. Q = m·c·Δt = '+f(m)+' × '+c+' × '+dt+' = '+Math.round(m*c*dt)+' J ≈ '+f(ans)+' kJ.';
          meta={type:0,m_g:mg,c:c,t1:t1,t2:t2,ans:ans};
        }else if(typ===1){ // tìm Δt
          var mk=choice([0.5,1.5,2,2.5,3,4,5]), dd=ri(5,60), Qk=Math.round(mk*c*dd/1000*10)/10;
          if(Qk<=0)continue;
          ans=Qk*1000/(mk*c);
          vals=[ans, ans*mk, ans/1000, ans*mk*mk, ans+273];
          fm=function(v){return 'Δt = '+f(v)+' K'};
          q='Cấp nhiệt lượng Q = '+fq(Qk)+' kJ cho '+f(mk)+' kg '+sb.n+' (c = '+c+' J/(kg·K)). Độ tăng nhiệt độ của khối '+sb.n+' là:';
          h='Δt = Q/(m·c); đổi kJ ra J trước khi chia.';
          e='Δt = Q/(m·c) = '+Math.round(Qk*1000)+'/('+f(mk)+' × '+c+') ≈ '+f(ans)+' K.';
          meta={type:1,Q_kJ:Qk,m:mk,c:c,ans:ans};
        }else if(typ===2){ // đo c
          var P1=choice([100,150,200,250,300,400,500]), tm=choice([2,3,4,5,6,8,10]), mg2=choice([200,250,300,400,500,600,800]), m2=mg2/1000;
          var raw=P1*tm*60/(m2*c), d2=Math.round(raw); if(d2<10||d2>70)continue;
          var t1b=choice([15,20,25,30]), t2b=t1b+d2;
          ans=P1*tm*60/(m2*d2);
          vals=[ans, P1*tm/(m2*d2), P1*tm*60/(m2*t2b), P1*tm*60/(m2*(d2+273))].map(r10);
          fm=function(v){return 'c = '+v+' J/(kg·K)'};
          q='Thí nghiệm: dùng điện trở nhúng công suất '+P1+' W đun '+mg2+' g một chất trong nhiệt lượng kế trong '+tm+' phút, nhiệt độ tăng từ '+t1b+' °C lên '+t2b+' °C. Bỏ qua hao phí và nhiệt dung của nhiệt lượng kế. Nhiệt dung riêng đo được của chất là:';
          h='Q = P·t (t đổi ra giây), rồi c = Q/(m·Δt) với m đổi ra kg.';
          e='Q = P·t = '+P1+' × '+(tm*60)+' = '+(P1*tm*60)+' J; Δt = '+t2b+' − '+t1b+' = '+d2+' K; m = '+f(m2)+' kg. c = Q/(m·Δt) = '+(P1*tm*60)+'/('+f(m2)+' × '+d2+') ≈ '+r10(ans)+' J/(kg·K).';
          meta={type:2,P:P1,t_min:tm,m_g:mg2,t1:t1b,t2:t2b,ans:r10(ans)};
        }else{ // cân bằng nhiệt
          var k1=choice(KL), m1=choice([200,300,400,500,600]), tA=choice([90,100,120,150,200]), m2w=choice([300,400,500,600,800]), tW=choice([15,20,25,30]);
          var cw=4200, tfin=(m1*k1.c*tA+m2w*cw*tW)/(m1*k1.c+m2w*cw);
          ans=tfin;
          vals=[ans,(tA+tW)/2,(m1*tA+m2w*tW)/(m1+m2w),(k1.c*tA+cw*tW)/(k1.c+cw)];
          fm=function(v){return 't = '+f1(v)+' °C'};
          q='Thả một miếng '+k1.n+' khối lượng '+m1+' g ở '+tA+' °C vào '+m2w+' g nước ở '+tW+' °C. Biết c của '+k1.n+' là '+k1.c+' J/(kg·K), c của nước là '+cw+' J/(kg·K). Bỏ qua hao phí và nhiệt dung của bình. Nhiệt độ khi cân bằng nhiệt là:';
          h='Nhiệt lượng vật nóng tỏa ra bằng nhiệt lượng vật lạnh thu vào: m₁c₁(t₁ − t) = m₂c₂(t − t₂).';
          e='m₁c₁(t₁ − t) = m₂c₂(t − t₂) ⇒ t = (m₁c₁t₁ + m₂c₂t₂)/(m₁c₁ + m₂c₂) = ('+f(m1/1000)+'×'+k1.c+'×'+tA+' + '+f(m2w/1000)+'×'+cw+'×'+tW+')/('+f(m1/1000)+'×'+k1.c+' + '+f(m2w/1000)+'×'+cw+') ≈ '+f1(ans)+' °C.';
          meta={type:3,m1_g:m1,c1:k1.c,t1:tA,m2_g:m2w,t2:tW,ans:Math.round(ans*10)/10};
        }
        // kiểm tra 4 đáp án khác nhau sau định dạng
        var strs=vals.map(fm);
        if(new Set(strs).size!==4)continue;
        if(typ===1&&vals.some(function(v){return v<=0}))continue;
        var ord=shuffle([0,1,2,3]);
        res={t:q,o:ord.map(function(i){return strs[i]}),c:ord.indexOf(0),h:h,e:e,meta:meta};
      }
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Chất có nhiệt dung riêng lớn thì nóng lên nhanh.”',
        w:'Nghe “dung riêng lớn” tưởng là “nhận nhiệt giỏi” nên phải nóng nhanh.',
        f:'Δt = Q/(mc): c càng lớn thì cùng nhiệt lượng nhiệt độ càng tăng ít. Nước có c lớn nên lâu nóng và cũng lâu nguội.'},
      {t:'Bẫy 2: “Vật nặng hơn thì nhiệt dung riêng lớn hơn.”',
        w:'Nhầm nhiệt dung riêng c với nhiệt dung C = m·c của cả vật.',
        f:'Nhiệt dung riêng c đặc trưng cho chất, không phụ thuộc khối lượng hay nhiệt lượng. Nhiệt dung C = m·c của cả vật mới tăng theo khối lượng.'},
      {t:'Bẫy 3: Quên đổi đơn vị: gam ra kilogam, kJ ra J, phút ra giây.',
        w:'Đề cho m bằng gam, Q bằng kJ, thời gian bằng phút, còn c tính theo J/(kg·K).',
        f:'Luôn đưa về m (kg), Q (J), t (s). Độ chênh nhiệt độ Δt (K) bằng Δt (°C), không cộng thêm 273 vào độ chênh.'},
      {t:'Bẫy 4: “Mỗi chất chỉ có đúng một giá trị nhiệt dung riêng.”',
        w:'Thấy bảng số liệu chỉ ghi một con số cho mỗi chất.',
        f:'c phụ thuộc trạng thái của chất (nước lỏng cỡ 4200, nước đá cỡ 2100 J/(kg·K)) và thay đổi nhẹ theo nhiệt độ. Bảng số liệu cho giá trị gần đúng trong điều kiện thường.'}
    ],

    MORE:[
      'Nhiệt dung riêng của nước thuộc loại lớn nhất trong các chất thường gặp, nên nước được dùng để tải nhiệt trong hệ thống làm mát động cơ và sưởi ấm, và biển điều hòa khí hậu cho vùng ven bờ.',
      'Nhiệt dung của cả vật là C = m·c, đơn vị J/K: cần cấp C joule để cả vật nóng thêm 1 K.',
      'Một số tài liệu lấy nhiệt dung riêng của nước là 4180 J/(kg·K) (giá trị chính xác hơn); trong bài này và theo SGK lấy 4200 J/(kg·K), đề bài luôn cho sẵn giá trị cần dùng. Kết quả đo thực tế thường lớn hơn giá trị thật nếu để mất nhiệt ra môi trường, vì khi đó nhiệt lượng thật sự vào vật nhỏ hơn P·t.'],

    // ---------- Đúng/sai: 2 câu × 4 ý ----------
    TF:[
      {t:'Câu 1. Về nhiệt dung riêng của một chất (đo bằng J/(kg·K)):',
        s:[{t:'Nhiệt dung riêng là đại lượng đặc trưng cho chất, không phụ thuộc khối lượng của vật.',v:true,
            e:'Đúng: cùng một chất thì c như nhau cho 1 kg hay 10 kg.'},
           {t:'Khối lượng của vật tăng gấp đôi thì nhiệt dung riêng của chất làm vật cũng tăng gấp đôi.',v:false,
            e:'Sai: khối lượng gấp đôi thì nhiệt dung C = m·c của cả vật gấp đôi, còn nhiệt dung riêng c không đổi.'},
           {t:'Nhôm có c = 880 J/(kg·K) nghĩa là cần cấp 880 J để 1 kg nhôm tăng thêm 1 K.',v:true,
            e:'Đúng: đó chính là định nghĩa nhiệt dung riêng.'},
           {t:'Nước có nhiệt dung riêng lớn hơn nhôm nên cùng khối lượng, cùng nhiệt lượng nhận thì nước nóng lên nhiều hơn nhôm.',v:false,
            e:'Sai: Δt = Q/(mc) nên c lớn thì Δt nhỏ; nước nóng lên ít hơn nhôm.'}]},
      {t:'Câu 2. Thí nghiệm đo nhiệt dung riêng bằng điện trở nhúng (Q = P·t) trong nhiệt lượng kế:',
        s:[{t:'Cần dùng cân để đo khối lượng, nhiệt kế để đo nhiệt độ và đo công suất, thời gian đun để suy ra nhiệt lượng.',v:true,
            e:'Đúng: c = P·t/(m·Δt) nên cần m, Δt, P và t.'},
           {t:'Cần khuấy đều chất trong quá trình đun để nhiệt độ ở các chỗ trong nhiệt lượng kế đồng đều.',v:true,
            e:'Đúng: khuấy đều thì nhiệt kế mới chỉ nhiệt độ của cả khối chất.'},
           {t:'Nếu có hao phí nhiệt ra môi trường nhưng vẫn lấy Q = P·t thì giá trị c tính được nhỏ hơn giá trị thật.',v:false,
            e:'Sai: nhiệt lượng thật sự vào chất nhỏ hơn P·t nên Δt thu được nhỏ hơn dự kiến; tính theo P·t làm c đo được lớn hơn giá trị thật.'},
           {t:'Đun cùng công suất, thời gian càng dài thì nhiệt dung riêng tính được càng lớn.',v:false,
            e:'Sai: thời gian dài hơn thì Δt cũng lớn hơn tương ứng, tỉ số P·t/(m·Δt) giữ nguyên; c là đặc trưng của chất.'}]}
    ]
  };
  window.LESSON.sim={SUB:SUB,dT:dT,tf:tf,T0:T0,XQ:XQ,YT:YT};
})();
