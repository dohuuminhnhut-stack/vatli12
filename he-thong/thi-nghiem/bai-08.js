/* PHẦN MÃ của bài 8 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-08.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 8 – Vật lí 12: Mô hình động học phân tử chất khí
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình hạt trong bình ----------
  // Khí trong bình chữ nhật 2 chiều. Mỗi phân tử chuyển động thẳng đều, phản xạ đàn hồi ở thành bình
  // (bỏ qua va chạm giữa các phân tử khi vẽ). Tốc độ ~ căn T (T tính bằng K).
  // Mọi chuyển động tính từ t, không có trạng thái toàn cục.
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(80808), NMAX=60, BW=280, BH=180, MR=4, KV=4.4, T0=300, N0=30, LX=BW-2*MR, LY=BH-2*MR, D=2*MR;
  var P=[], s2=0, i;
  for(i=0;i<NMAX;i++){var u=R(),f=0.5+u;           // hệ số tốc độ riêng 0,5…1,5 (các phân tử có tốc độ khác nhau)
    P.push({f:f,th:R()*6.283185307,g0x:MR+R()*LX,g0y:MR+R()*LY});s2+=f*f}
  var nf=Math.sqrt(s2/NMAX);for(i=0;i<NMAX;i++)P[i].f/=nf;   // bình phương trung bình = 1
  function spd(T){return KV*Math.sqrt(T)}                    // px/s
  function vx(p,T){return p.f*spd(T)*Math.cos(p.th)}
  function vy(p,T){return p.f*spd(T)*Math.sin(p.th)}
  function refl(u,Lo,L){var m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function bidx(u,Lo,L){return Math.floor((u-Lo)/L)}
  function pos(i,T,t){var p=P[i];return [refl(p.g0x+vx(p,T)*t,MR,LX),refl(p.g0y+vy(p,T)*t,MR,LY)]}
  // số va chạm lên thành trong 1 giây theo mô hình: mỗi phân tử chạm thành ngang mỗi LX/|vx| s, chạm thành dọc mỗi LY/|vy| s
  function rate(N,T){var s=0;for(var i=0;i<N;i++){var p=P[i];s+=Math.abs(vx(p,T))/LX+Math.abs(vy(p,T))/LY}return s}
  function vRel(T){return Math.sqrt(T/T0)}
  function pRel(N,T){return N*T/(N0*T0)}
  function gap(N){return Math.sqrt(BW*BH/N)/D}               // khoảng cách TB / đường kính (mô hình 2 chiều)
  var RATE0=rate(N0,T0);

  // Hạt phấn hoa (hạt lớn): quỹ đạo minh hoạ, tổng nhiều dao động không thông ước; nhanh hơn khi T cao
  var PX=[[25,0.7,0.3],[17,1.3,2.1],[11,2.3,4.0],[7,3.9,1.2],[3,7.1,5.0]], PY=[[15,0.9,1.1],[11,1.7,3.3],[8,2.9,0.4],[5,4.7,2.6],[3,8.3,4.4]];
  function pollen(T,t){var s=Math.sqrt(T/T0),x=BW/2,y=BH/2,k;
    for(k=0;k<PX.length;k++)x+=PX[k][0]*Math.sin(1.8*PX[k][1]*s*t+PX[k][2]);
    for(k=0;k<PY.length;k++)y+=PY[k][0]*Math.sin(1.8*PY[k][1]*s*t+PY[k][2]);
    return [x,y]}
  function dec(x,n){return x.toFixed(n).replace('.',',')}

  function bar(x,y,w,val,maxv,label,txt){
    var vw=Math.max(0,Math.min(1,val/maxv))*w, tick=w/maxv*1;
    return '<text x="'+x+'" y="'+(y-5)+'" font-size="12" font-weight="700" style="fill:var(--svg-label)">'+label+'</text>'+
      '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="12" rx="3" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5"/>'+
      '<rect x="'+x+'" y="'+y+'" width="'+vw.toFixed(1)+'" height="12" rx="3" style="fill:var(--main)"/>'+
      '<line x1="'+(x+tick)+'" y1="'+(y-3)+'" x2="'+(x+tick)+'" y2="'+(y+15)+'" style="stroke:var(--accent)" stroke-width="2"/>'+
      '<text x="'+(x+w)+'" y="'+(y+30)+'" font-size="13" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">'+txt+'</text>';
  }

  window.LESSON = {
    id:'VL12-B08', total:10, MINTH:9,
    title:'Bài 8: Mô hình động học phân tử chất khí',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Phân tích mô hình chuyển động Brown, nêu được các phân tử trong chất khí chuyển động hỗn loạn.",
      "Từ kết quả thực nghiệm và mô hình nêu được thuyết động học phân tử chất khí.",
      "Nêu được mô hình khí lí tưởng.",
      "Vận dụng thuyết động học phân tử chất khí giải thích được một số hiện tượng trong đời sống."],
    cond:'Khí trong bình kín thể tích không đổi, mô hình 2 chiều (tối đa 60 phân tử, bỏ qua va chạm giữa các phân tử khi vẽ). Quỹ đạo hạt phấn chỉ để minh hoạ. T (K) = t (°C) + 273. Tốc độ phân tử tỉ lệ √T; áp suất tỉ lệ số phân tử × T.',
    closer:'Phân tử bé tí mà đông thì đẩy phồng cả quả bóng: đoàn kết là sức mạnh.',

    lab:{
      sliders:[
        {k:'T',label:'Nhiệt độ của khí',min:250,max:450,step:10,val:300,fmt:function(v){return v+' K ('+(v-273)+' °C)'}},
        {k:'N',label:'Số phân tử trong bình (mô hình)',min:10,max:60,step:5,val:30,fmt:function(v){return String(v)}}
      ],
      vb:'0 0 420 238',
      anim:true,
      svg:function(s,t){
        var T=s.T,N=s.N,o='',i,k;
        o+='<text x="6" y="16" font-size="14" font-weight="700" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">Khí trong bình, T = '+T+' K</text>';
        o+='<g transform="translate(6,26)">';
        o+='<rect x="0" y="0" width="'+BW+'" height="'+BH+'" rx="6" style="fill:none;stroke:var(--svg-box)" stroke-width="3"/>';
        // chớp ở thành bình khi có va chạm trong 0,25 s gần nhất
        var win=0.25, fl='';
        for(i=0;i<N;i++){var p=P[i],ux1=p.g0x+vx(p,T)*t,ux0=p.g0x+vx(p,T)*(t-win),uy1=p.g0y+vy(p,T)*t,uy0=p.g0y+vy(p,T)*(t-win),a,b,c,age,yy,xx;
          a=bidx(ux1,MR,LX);b=bidx(ux0,MR,LX);
          if(a!==b){c=Math.max(a,b);age=(t-((MR+c*LX-p.g0x)/vx(p,T)))/win;yy=pos(i,T,t)[1];
            fl+='<line x1="'+((c%2+2)%2===1?BW:0)+'" y1="'+(yy-7).toFixed(1)+'" x2="'+((c%2+2)%2===1?BW:0)+'" y2="'+(yy+7).toFixed(1)+'" style="stroke:var(--accent)" stroke-width="6" stroke-linecap="round" opacity="'+Math.max(0,1-age).toFixed(2)+'"/>'}
          a=bidx(uy1,MR,LY);b=bidx(uy0,MR,LY);
          if(a!==b){c=Math.max(a,b);age=(t-((MR+c*LY-p.g0y)/vy(p,T)))/win;xx=pos(i,T,t)[0];
            fl+='<line x1="'+(xx-7).toFixed(1)+'" y1="'+((c%2+2)%2===1?BH:0)+'" x2="'+(xx+7).toFixed(1)+'" y2="'+((c%2+2)%2===1?BH:0)+'" style="stroke:var(--accent)" stroke-width="6" stroke-linecap="round" opacity="'+Math.max(0,1-age).toFixed(2)+'"/>'}}
        o+=fl;
        // vệt hạt phấn trong 3 giây gần nhất
        var pts=[];for(k=40;k>=0;k--){var q=pollen(T,t-k*0.075);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1))}
        o+='<polyline points="'+pts.join(' ')+'" fill="none" style="stroke:var(--accent)" stroke-width="1.8" stroke-linejoin="round" opacity=".85"/>';
        for(i=0;i<N;i++){var m=pos(i,T,t);o+='<circle cx="'+m[0].toFixed(1)+'" cy="'+m[1].toFixed(1)+'" r="'+MR+'" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
        var pp=pollen(T,t);
        o+='<circle cx="'+pp[0].toFixed(1)+'" cy="'+pp[1].toFixed(1)+'" r="11" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        o+='</g>';
        // chú thích
        o+='<circle cx="14" cy="223" r="4" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/><text x="24" y="227" font-size="12" style="fill:var(--svg-label)">phân tử khí</text>';
        o+='<circle cx="118" cy="223" r="9" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1.5"/><text x="132" y="227" font-size="12" style="fill:var(--svg-label)">hạt phấn (rất lớn)</text>';
        // thang đo bên phải
        var vr=vRel(T),rr=rate(N,T)/RATE0,pr=pRel(N,T);
        o+=bar(300,52,116,vr,1.5,'Tốc độ phân tử','×'+dec(vr,2));
        o+=bar(300,114,116,rr,3,'Va chạm thành','×'+dec(rr,2));
        o+=bar(300,176,116,pr,3,'Áp suất khí','×'+dec(pr,2));
        o+='<text x="416" y="226" font-size="11" text-anchor="end" style="fill:var(--svg-label)">vạch vàng: mức ban đầu (×1)</text>';
        return '<svg viewBox="0 0 420 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Các phân tử khí và hạt phấn trong bình, ba thanh đo tốc độ, va chạm thành bình và áp suất">'+o+'</svg>';
      },
      out:function(s){
        var T=s.T,N=s.N,vr=vRel(T),rt=rate(N,T),pr=pRel(N,T),g=gap(N);
        return '<b>T = '+T+' K</b> (t = '+(T-273)+' °C) · <b>N = '+N+'</b> phân tử'+
          '<br>Tốc độ phân tử (căn quân phương): <b>×'+dec(vr,2)+'</b> so với ở 300 K'+
          '<br>Số va chạm lên thành bình: khoảng <b>'+Math.round(rt)+'</b> lần/s (trong mô hình)'+
          '<br>Áp suất khí so với ban đầu (N = 30, T = 300 K): <b>×'+dec(pr,2)+'</b>'+
          '<br>Khoảng cách trung bình giữa các phân tử ≈ <b>'+dec(g,1)+'</b> lần đường kính phân tử'+
          '<br><small style="color:var(--muted)">Mô hình 2 chiều rút gọn. Với khí thật ở điều kiện thường, khoảng cách này cỡ 10 lần đường kính phân tử.</small>';
      }
    },

    Q:[
      {t:'Dự đoán: quan sát qua kính hiển vi, những hạt phấn hoa rất nhỏ lơ lửng trong nước luôn chuyển động hỗn loạn, đổi hướng liên tục dù nước đứng yên. Nguyên nhân chính của hiện tượng này là gì?',
        o:['Các phân tử nước va chạm vào hạt phấn từ nhiều phía với lực không cân bằng nhau',
           'Hạt phấn hoa là vật sống nên tự bơi qua lại trong nước để tìm kiếm chất dinh dưỡng',
           'Nước bị đối lưu mạnh vì phần đáy cốc nước được đun nóng không đều với phần trên',
           'Kính hiển vi và mặt bàn rung nhẹ làm cho các hạt phấn hoa dao động theo liên tục'],c:0,
        h:'Hạt phấn lớn hơn phân tử nước rất nhiều: hãy nghĩ xem các phân tử nhỏ bé xung quanh đẩy hạt như thế nào.',
        e:'Đây là chuyển động Brown: các phân tử nước chuyển động hỗn loạn và va chạm vào hạt phấn từ nhiều phía; tại mỗi thời điểm các lực đẩy không triệt tiêu nhau nên hạt bị đẩy theo hướng luôn thay đổi.',
        r:{t:'Vì sao hạt phấn đổi hướng liên tục, không đi theo một đường ổn định?',
          o:['Hợp lực do các phân tử nước tác dụng lên hạt luôn thay đổi cả về hướng lẫn độ lớn',
             'Lực hút của Trái Đất tác dụng lên hạt phấn thay đổi theo từng giây một',
             'Các phân tử nước đẩy hạt phấn đều đặn và liên tục theo một chiều nhất định',
             'Hạt phấn tự phát ra lực đẩy ngẫu nhiên từ bên trong nó rồi mới di chuyển'],c:0}},
      {t:'Nội dung nào sau đây thuộc thuyết động học phân tử chất khí?',
        o:['Chất khí gồm rất nhiều phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng',
           'Các phân tử khí đứng yên và chỉ bắt đầu chuyển động khi chất khí bị nén hoặc đun nóng',
           'Giữa các phân tử khí luôn có lực hút rất mạnh nên chúng xếp thành mạng cố định',
           'Tốc độ chuyển động của các phân tử khí không thay đổi khi nhiệt độ của khí tăng lên'],c:0,
        h:'Nhớ các phân tử ở thể khí trong bình: chúng ở gần hay xa nhau, đứng yên hay chuyển động?',
        e:'Chất khí gồm rất nhiều phân tử, kích thước rất nhỏ so với khoảng cách giữa chúng, chuyển động hỗn loạn không ngừng; nhiệt độ càng cao thì chuyển động càng nhanh.'},
      {t:'Theo mô hình khí lí tưởng, giữa hai va chạm liên tiếp, một phân tử khí chuyển động như thế nào?',
        o:['Chuyển động thẳng đều, vì bỏ qua lực tương tác giữa các phân tử ngoài lúc va chạm',
           'Chuyển động nhanh dần đều, vì luôn bị các phân tử ở xung quanh hút về phía chúng',
           'Dao động quanh một vị trí cân bằng cố định, giống như phân tử trong chất rắn',
           'Chuyển động tròn quanh phân tử gần nó nhất, vì lực tương tác giữa hai phân tử'],c:0,
        h:'Mô hình khí lí tưởng bỏ qua lực nào giữa hai lần va chạm?',
        e:'Mô hình khí lí tưởng: kích thước phân tử rất nhỏ, bỏ qua lực tương tác ngoài lúc va chạm, va chạm là đàn hồi. Vì vậy giữa hai va chạm phân tử chuyển động thẳng đều.'},
      {t:'Vì sao chất khí trong quả bóng bay tác dụng áp suất lên thành bóng?',
        o:['Các phân tử bị trọng lực kéo dồn xuống đáy rồi ép lên phần đáy của quả bóng',
           'Vô số phân tử khí liên tục va chạm vào thành bóng và đẩy thành bóng ra ngoài',
           'Các phân tử khí đứng yên, dán chặt vào mặt trong thành bóng và đẩy nó ra phía ngoài',
           'Mỗi phân tử khí nở to ra khi bị đun nóng nên chèn ép vào mặt trong của thành bóng'],c:1,
        h:'Áp suất là lực tác dụng lên một đơn vị diện tích: lực ấy đến từ đâu khi nhìn từng phân tử?',
        e:'Mỗi va chạm của phân tử lên thành bình tạo một lực rất nhỏ; vô số va chạm liên tiếp cho lực trung bình đều và ổn định tác dụng lên thành. Đó là áp suất khí.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Hạt phấn đang chuyển động trong khí ở 300 K. Tăng nhiệt độ cho tới khi tốc độ phân tử (căn quân phương) lớn gấp ít nhất 1,2 lần so với ở 300 K. Đọc dòng "Tốc độ phân tử" ở bảng số liệu.',
        start:{T:300,N:30},h:'Tốc độ tăng chậm hơn nhiệt độ: ở 430 K mới được khoảng ×1,197 (hiện ×1,20 nhưng chưa đủ); cần T ≥ 432 K, tức chọn 440 K trở lên.',
        ok:function(s){return vRel(s.T)>=1.2-1e-9},
        d:'Nhiệt độ cao hơn: phân tử chạy nhanh hơn, va chạm vào hạt phấn mạnh hơn và vệt chuyển động dài hơn.',
        k:'Chuyển động Brown cho thấy phân tử chuyển động hỗn loạn không ngừng. Nhiệt độ càng cao, phân tử chuyển động càng nhanh (tốc độ tăng theo căn bậc hai của nhiệt độ tuyệt đối).'},
      {t:'Nhiệm vụ 2: Chỉnh số phân tử và nhiệt độ để áp suất khí lớn gấp đôi lúc đầu (N = 30, T = 300 K) nhưng nhiệt độ không vượt quá 350 K.',
        start:{T:300,N:30},h:'Chỉ tăng nhiệt độ thì không đủ khi bị giới hạn 350 K: hãy tăng cả số phân tử trong bình (cỡ 55 trở lên).',
        ok:function(s){return pRel(s.N,s.T)>=2-1e-9&&s.T<=350},
        d:'Áp suất tăng khi có nhiều phân tử hơn (nhiều va chạm hơn) hoặc khi nhiệt độ cao hơn (va chạm mạnh và nhiều hơn).',
        k:'Áp suất khí do các phân tử va chạm vào thành bình. Tăng số phân tử hoặc tăng nhiệt độ thì số va chạm mỗi giây và lực mỗi va chạm tăng, nên áp suất tăng.'},
      {t:'Nhiệm vụ 3: Mô hình khí lí tưởng coi phân tử rất nhỏ so với khoảng cách giữa chúng. Giảm số phân tử cho tới khi khoảng cách trung bình giữa các phân tử lớn hơn hoặc bằng 7 lần đường kính phân tử (đọc ở bảng số liệu).',
        start:{T:300,N:30},h:'Khí càng loãng thì phân tử càng xa nhau: cần N không quá 15.',
        ok:function(s){return gap(s.N)>=7-1e-9},
        d:'Khí loãng: phân tử ở xa nhau, kích thước phân tử nhỏ so với khoảng cách, lực tương tác chỉ đáng kể lúc va chạm.',
        k:'Khí lí tưởng: kích thước phân tử rất nhỏ so với khoảng cách giữa chúng, bỏ qua lực tương tác ngoài lúc va chạm. Khí thật gần đúng với mô hình này khi khí loãng (áp suất thấp, nhiệt độ không quá thấp).'}
    ],

    retest:function(){
      function d2(x){return (Math.round(x*100)/100).toFixed(2).replace('.',',')}
      function rnd(a){return a[Math.floor(Math.random()*a.length)]}
      function pick3(a){a=a.slice();var out=[];while(out.length<3){out.push(a.splice(Math.floor(Math.random()*a.length),1)[0])}return out}
      var key='vl12:last:B08',last='',id,r,tries=0;
      try{last=localStorage.getItem(key)||''}catch(e){}
      do{
        var t1,t2;
        if(Math.random()<0.7){t1=rnd([7,17,27,37,47,57]);t2=t1+rnd([60,80,100,120,150,200,250,300])}   // nung nóng
        else{t1=rnd([127,147,177,207,227,257]);t2=rnd([7,17,27,37,47,57])}                                // làm lạnh
        var K1=t1+273,K2=t2+273;
        if(Math.random()<0.5){
          var good=Math.sqrt(K2/K1),bad=pick3([Math.sqrt(K1/K2),K2/K1,Math.sqrt(t2/t1),t2/t1]);
          r={t:'Một lượng khí trong bình kín được đưa từ '+t1+' °C sang '+t2+' °C. Biết động năng tịnh tiến trung bình của phân tử tỉ lệ thuận với nhiệt độ tuyệt đối T (T = t + 273). Tốc độ căn quân phương của các phân tử ở nhiệt độ cuối bằng khoảng bao nhiêu lần so với ở nhiệt độ đầu?',
            vals:[good].concat(bad),unit:' lần',
            e:'T_{1} = '+t1+' + 273 = '+K1+' K; T_{2} = '+t2+' + 273 = '+K2+' K. Động năng tỉ lệ T nên v^{2} tỉ lệ T, tức v tỉ lệ √T: v_{2}/v_{1} = √('+K2+'/'+K1+') ≈ '+d2(good)+'.',
            h:'Phải đổi sang kenvin trước, rồi nhớ tốc độ liên hệ với căn bậc hai của nhiệt độ tuyệt đối; cẩn thận đừng đảo tỉ số.',
            meta:{kind:'A',t1:t1,t2:t2}};
          id='A:'+t1+':'+t2;
        }else{
          var k=rnd([1.5,2,2.5,3]),g2=k*K2/K1,b2=pick3([k*t2/t1,K2/K1,k*Math.sqrt(K2/K1),k*K1/K2,t2/t1]);
          r={t:'Bình kín có thể tích không đổi chứa khí ở '+t1+' °C. Người ta bơm thêm khí để số phân tử trong bình tăng lên '+String(k).replace('.',',')+' lần, đồng thời đưa khí đến '+t2+' °C. Biết áp suất khí tỉ lệ thuận với số phân tử trong bình và với nhiệt độ tuyệt đối. Áp suất khí sau cùng bằng bao nhiêu lần áp suất ban đầu?',
            vals:[g2].concat(b2),unit:' lần',
            e:'T_{1} = '+K1+' K; T_{2} = '+K2+' K. Áp suất tỉ lệ với số phân tử và T: p_{2}/p_{1} = '+String(k).replace('.',',')+' × '+K2+'/'+K1+' ≈ '+d2(g2)+'.',
            h:'Áp suất tỉ lệ với cả số phân tử lẫn nhiệt độ tuyệt đối: tính tích hai tỉ số, nhớ đổi sang kenvin.',
            meta:{kind:'B',t1:t1,t2:t2,k:k}};
          id='B:'+t1+':'+t2+':'+k;
        }
        var sh=r.vals.map(d2);
      }while((id===last||new Set(sh).size<4)&&++tries<60);
      try{localStorage.setItem(key,id)}catch(e){}
      var o=r.vals.map(function(v){return d2(v)+r.unit}),pos=Math.floor(Math.random()*4),ans=o[0];
      o.splice(0,1);o.splice(pos,0,ans);
      return {t:r.t,o:o,c:pos,h:r.h,e:r.e,meta:r.meta};
    },

    TRAPS:[
      {t:'Bẫy 1: “Hạt phấn hoa trong nước chuyển động hỗn loạn nên hạt phấn chính là một phân tử.”',
        w:'Thấy hạt chuyển động không ngừng nên cho đó là phân tử.',
        f:'Hạt phấn gồm vô số phân tử và lớn hơn phân tử nước rất nhiều. Ta chỉ thấy hạt phấn chuyển động; đó là bằng chứng gián tiếp về chuyển động hỗn loạn của các phân tử nước xung quanh.'},
      {t:'Bẫy 2: “Khi khí nóng lên thì mọi phân tử đều chuyển động nhanh như nhau.”',
        w:'Nghĩ nhiệt độ gắn với một tốc độ duy nhất cho mọi phân tử.',
        f:'Các phân tử có tốc độ khác nhau và luôn thay đổi do va chạm. Nhiệt độ liên quan đến giá trị trung bình (động năng trung bình): nhiệt độ càng cao thì giá trị trung bình càng lớn.'},
      {t:'Bẫy 3: “Phân tử khí va chạm vào thành bình thì mất dần năng lượng nên cuối cùng sẽ dừng lại.”',
        w:'Quen với quả bóng nảy rồi dừng lại vì ma sát và va chạm không đàn hồi.',
        f:'Trong mô hình khí lí tưởng, va chạm là đàn hồi nên động năng được bảo toàn. Ở nhiệt độ không đổi, các phân tử chuyển động hỗn loạn không ngừng.'},
      {t:'Bẫy 4: “Áp suất khí lên thành bình là do trọng lượng của các phân tử khí đè xuống.”',
        w:'Lẫn với áp suất chất lỏng, vốn do trọng lượng cột chất lỏng.',
        f:'Áp suất khí là do vô số va chạm của phân tử lên thành bình. Trong bình nhỏ, nó tác dụng lên mọi thành theo mọi hướng như nhau, không phụ thuộc thành ở trên hay ở dưới.'}
    ],

    MORE:[
      'Năm 1827, nhà thực vật học Robert Brown quan sát hạt phấn hoa trong nước dưới kính hiển vi và thấy chúng chuyển động hỗn loạn không ngừng. Năm 1905, Einstein giải thích hiện tượng này bằng các va chạm của phân tử.',
      'Ở 0 °C và áp suất 1 atm, mỗi cm^{3} không khí chứa cỡ 2,7×10^{19} phân tử. Khoảng cách trung bình giữa các phân tử cỡ 3 nm, lớn hơn đường kính phân tử (cỡ 0,3–0,4 nm) khoảng 10 lần.',
      'Ở nhiệt độ phòng, phân tử nitơ trong không khí có tốc độ cỡ 500 m/s. Nhưng mùi nước hoa lan khá chậm trong phòng yên tĩnh, vì mỗi phân tử va chạm với các phân tử không khí rất nhiều lần và đổi hướng liên tục.'],

    TF:[
      {t:'Câu 1. Về chuyển động Brown và thuyết động học phân tử chất khí:',
        s:[{t:'Chuyển động hỗn loạn của hạt phấn hoa trong nước là bằng chứng gián tiếp cho thấy các phân tử nước chuyển động hỗn loạn.',v:true,
            e:'Đúng: hạt phấn bị các phân tử nước va chạm không cân bằng nên chuyển động hỗn loạn.'},
           {t:'Hạt phấn hoa chuyển động hỗn loạn vì bản thân nó là một phân tử nên luôn có chuyển động nhiệt.',v:false,
            e:'Sai: hạt phấn gồm rất nhiều phân tử và lớn hơn phân tử nước rất nhiều; nó chuyển động do bị phân tử nước va chạm.'},
           {t:'Khi nhiệt độ của chất khí tăng, các phân tử khí chuyển động nhanh hơn (tốc độ trung bình lớn hơn).',v:true,
            e:'Đúng: nhiệt độ càng cao thì phân tử chuyển động càng nhanh.'},
           {t:'Ở cùng một nhiệt độ, mọi phân tử khí trong bình đều có cùng một tốc độ.',v:false,
            e:'Sai: các phân tử có tốc độ khác nhau và luôn thay đổi do va chạm; chỉ giá trị trung bình được xác định bởi nhiệt độ.'}]},
      {t:'Câu 2. Xét khí trong bình kín thể tích không đổi, theo mô hình động học phân tử:',
        s:[{t:'Giữ nhiệt độ không đổi và tăng số phân tử khí trong bình thì áp suất khí tăng.',v:true,
            e:'Đúng: nhiều phân tử hơn nên số va chạm lên thành trong mỗi giây nhiều hơn.'},
           {t:'Áp suất khí lên thành bình là do trọng lượng của các phân tử khí đè lên thành bình.',v:false,
            e:'Sai: áp suất khí là do các va chạm của phân tử lên thành bình, không phải do trọng lượng.'},
           {t:'Mô hình khí lí tưởng coi va chạm giữa các phân tử với nhau và với thành bình là va chạm đàn hồi.',v:true,
            e:'Đúng: đây là một giả thiết của mô hình khí lí tưởng.'},
           {t:'Khí lí tưởng là loại khí có thật, đúng với mọi chất khí ở mọi áp suất và nhiệt độ.',v:false,
            e:'Sai: khí lí tưởng là mô hình; khí thật chỉ gần đúng mô hình này khi khí loãng.'}]}
    ]
  };
  window.LESSON.model={pos:pos,P:P,N:NMAX,BW:BW,BH:BH,LX:LX,LY:LY,MR:MR,D:D,KV:KV,rate:rate,vRel:vRel,pRel:pRel,gap:gap,RATE0:RATE0,pollen:pollen};
})();
