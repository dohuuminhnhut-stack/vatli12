/* PHẦN MÃ của bài 6 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-06.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 6 – Vật lí 12: Nhiệt hóa hơi riêng
// Hằng số (SGK Kết nối tri thức, xem docs/nguon-bai-06.md): L nước ở 100 °C = 2,26×10^6 J/kg; c nước = 4200 J/(kg·K); λ nước đá = 3,34×10^5 J/kg (chỉ làm đáp án nhiễu).
(function(){
  var C=4200, LV=2.26e6;
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function n3(x){var s=Number(x).toPrecision(3);if(/e/.test(s))s=String(Math.round(+s));return s.replace('.',',')}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

  // Nước khối lượng m (kg), nhiệt độ đầu t0, áp suất khí quyển chuẩn, bỏ qua hao phí. Q (kJ) là nhiệt lượng đã cấp.
  function info(s){
    var Qh=s.m*C*(100-s.t0)/1000, Qv=LV*s.m/1000, Qt=Qh+Qv, T, mv=0, ph;
    if(s.Q<Qh-1e-9){T=s.t0+s.Q*1000/(s.m*C);ph='nước đang nóng lên'}
    else if(s.Q<Qt-1e-9){T=100;mv=(s.Q-Qh)*1000/LV;ph=(s.Q<=Qh+1e-9)?'nước vừa sôi, chưa hóa hơi':'nước đang sôi, đang hóa hơi'}
    else{T=100;mv=s.m;ph=(Math.abs(s.Q-Qt)<1e-9)?'vừa hóa hơi hết':'đã hóa hơi hết'}
    return {Qh:Qh,Qv:Qv,Qt:Qt,T:T,mv:mv,frac:mv/s.m,ph:ph,done:s.Q>=Qt-1e-9};
  }
  var X0=250,XW=180,Y0=205;      // gốc đồ thị; y = Y0 - 1,3·T
  function lbl(x,y,txt,extra){return '<text x="'+x+'" y="'+y+'" font-size="13" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">'+txt+'</text>'}
  var SB='<tspan baseline-shift="sub" font-size="11">';

  window.LESSON={
    id:'VL12-B06', total:10, MINTH:9,
    title:'Bài 6: Nhiệt hóa hơi riêng',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Nêu được định nghĩa nhiệt hoá hơi riêng.",
      "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được nhiệt hoá hơi riêng bằng dụng cụ thực hành.",
      "Giải thích được các hiện tượng, làm được các bài tập có liên quan đến nhiệt hóa hơi riêng."],
    cond:'Nước tinh khiết, áp suất khí quyển chuẩn (sôi ở 100 °C), bỏ qua hao phí. Hằng số theo SGK: nhiệt hóa hơi riêng của nước L = 2,26×10^{6} J/kg, c nước = 4200 J/(kg·K). Đồ thị vẽ theo tỉ lệ nhiệt lượng; sau khi hóa hơi hết, hơi nóng lên tiếp (không xét ở bài này).',
    closer:'Nước sôi rồi mà vẫn “đứng yên” ở 100 °C: nhiệt lượng đang bận đưa phân tử đi du lịch xa nhau.',

    lab:{
      sliders:[
        {k:'m',label:'Khối lượng nước m (kg)',min:0.5,max:2,step:0.5,val:1,fmt:function(v){return dec(v,1)}},
        {k:'t0',label:'Nhiệt độ ban đầu của nước (°C)',min:20,max:100,step:10,val:30,fmt:function(v){return String(v)}},
        {k:'Q',label:'Nhiệt lượng đã cấp Q (kJ)',min:0,max:5200,step:100,val:0,fmt:function(v){return String(v)}}],
      vb:'0 0 460 250',
      anim:true,
      svg:function(s,t){
        var f=info(s), o='', base=185, H=105;
        o+='<path d="M30,60 L30,175 Q30,187 42,187 L158,187 Q170,187 170,175 L170,60" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        var hl=H*(1-f.frac);
        if(hl>0.5)o+='<rect x="33" y="'+(base-hl).toFixed(1)+'" width="134" height="'+hl.toFixed(1)+'" rx="4" style="fill:var(--particle)" fill-opacity=".5"/>';
        var boil=(f.T>=100-1e-9&&!f.done&&s.Q>0);
        if(boil&&hl>12){for(var i=0;i<7;i++){var cyc=(t*26+i*17)%(hl-6), bx=46+i*18+3*Math.sin(t*3+i), by=base-4-cyc;
          o+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="'+(3+(i%3)).toFixed(1)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5"/>'}}
        if(f.mv>0){var k=Math.min(1,f.frac*0.8+0.2);
          for(var j=0;j<3;j++){var sx=60+j*40, ph=t*2+j*2.1, dy=8+14*k;
            o+='<path d="M'+sx+',56 Q'+(sx+8*Math.sin(ph)).toFixed(1)+','+(62-dy/2).toFixed(1)+' '+sx+','+(62-dy).toFixed(1)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="'+(1.5+3*k).toFixed(1)+'" stroke-linecap="round" stroke-opacity=".6"/>'}}
        o+='<rect x="45" y="205" width="110" height="9" rx="3" style="fill:var(--svg-box)"/>';
        if(s.Q>0&&!(f.done&&s.Q>f.Qt+1e-9)){for(var q=0;q<5;q++){var fx=62+q*19, fh=11+5*Math.sin(t*9+q*1.7)+3*Math.sin(t*5.3+q);
          o+='<path d="M'+(fx-6)+',203 Q'+fx+','+(203-fh*1.5).toFixed(1)+' '+(fx+6)+',203 Z" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1"/>'}}
        o+=lbl(100,16,'t = '+(f.T>=100-1e-9?'100':Math.round(f.T))+' °C'+(f.done&&s.Q>f.Qt+1e-9?' (hơi nóng lên tiếp)':''),'text-anchor="middle" font-weight="700" font-size="15"');
        o+=lbl(100,33,'nước '+dec(s.m,1)+' kg · hơi: '+dec(f.mv,2)+' kg','text-anchor="middle" font-size="13"');
        // đồ thị
        var xmax=f.Qt*1.2, gx=function(q){return X0+XW*Math.min(q,xmax)/xmax}, gy=function(T){return Y0-1.3*T};
        var ax='style="stroke:var(--svg-box)" stroke-width="1.5"';
        o+='<line x1="'+X0+'" y1="'+(Y0-160)+'" x2="'+X0+'" y2="'+Y0+'" '+ax+'/><line x1="'+X0+'" y1="'+Y0+'" x2="'+(X0+XW+10)+'" y2="'+Y0+'" '+ax+'/>';
        o+='<text x="'+(X0+4)+'" y="'+(Y0-150)+'" font-size="13" font-weight="700" style="fill:var(--svg-label)">t (°C)</text>';
        o+='<text x="'+(X0+XW+10)+'" y="'+(Y0-8)+'" font-size="13" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">Q</text>';
        o+='<text x="'+(X0-5)+'" y="'+(gy(100)+4)+'" font-size="13" text-anchor="end" style="fill:var(--svg-label)">100</text>';
        o+='<line x1="'+X0+'" y1="'+gy(100)+'" x2="'+(X0+XW)+'" y2="'+gy(100)+'" style="stroke:var(--svg-box)" stroke-width=".8" stroke-dasharray="3 3"/>';
        var pts=X0+','+gy(s.t0).toFixed(1);
        if(f.Qh>0)pts+=' '+gx(f.Qh).toFixed(1)+','+gy(100);
        pts+=' '+gx(f.Qt).toFixed(1)+','+gy(100);
        o+='<polyline points="'+pts+'" fill="none" style="stroke:var(--svg-box)" stroke-width="3" stroke-linejoin="round"/>';
        o+='<polyline points="'+gx(f.Qt).toFixed(1)+','+gy(100)+' '+(X0+XW+4)+','+gy(112)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="2" stroke-dasharray="4 4"/>';
        if(f.Qh>0){o+='<line x1="'+gx(f.Qh).toFixed(1)+'" y1="'+gy(100)+'" x2="'+gx(f.Qh).toFixed(1)+'" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="3 3"/>';
          o+=lbl(Math.max(gx(f.Qh),X0+20).toFixed(1),Y0+17,'mcΔt = '+n3(f.Qh)+' kJ','text-anchor="middle" font-size="12"');}
        o+='<line x1="'+gx(f.Qt).toFixed(1)+'" y1="'+gy(100)+'" x2="'+gx(f.Qt).toFixed(1)+'" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="3 3"/>';
        o+=lbl(X0+XW+10,Y0+35,'đến hết hơi: '+n3(f.Qt)+' kJ','text-anchor="end" font-size="12"');
        var dx,dy;
        if(s.Q<=f.Qh){dx=gx(s.Q);dy=gy(f.T)}else if(s.Q<=f.Qt){dx=gx(s.Q);dy=gy(100)}else{var u=Math.min(1,(s.Q-f.Qt)/(0.2*f.Qt));dx=gx(f.Qt)+(X0+XW+4-gx(f.Qt))*u;dy=gy(100)-gy(100)+gy(100)-(gy(100)-gy(112))*u}
        o+='<circle cx="'+dx.toFixed(1)+'" cy="'+dy.toFixed(1)+'" r="6.5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="2"/>';
        return '<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nước đang đun trong ấm và đồ thị nhiệt độ theo nhiệt lượng">'+o+'</svg>';
      },
      out:function(s){
        var f=info(s);
        var h='Nước m = '+dec(s.m,1)+' kg, t_{0} = '+s.t0+' °C.<br>'+
          'Đun tới 100 °C: Q_{1} = mcΔt = <b>'+n3(f.Qh)+' kJ</b>. Hóa hơi hết ở 100 °C: Q_{2} = Lm = <b>'+n3(f.Qv)+' kJ</b>.<br>'+
          'Đã cấp Q = '+s.Q+' kJ → hơi nước: <b>'+dec(f.mv,2)+' kg</b> ('+Math.round(f.frac*100)+'% khối lượng).<br>';
        if(s.Q<f.Qh-1e-9)h+='Trạng thái: '+f.ph+', hiện '+dec(f.T,0)+' °C.';
        else if(!f.done)h+='Trạng thái: '+f.ph+'. Nhiệt độ <b>giữ nguyên 100 °C</b> dù vẫn cấp nhiệt.';
        else h+='Trạng thái: '+f.ph+'.'+(s.Q>f.Qt+1e-9?' Nhiệt lượng thừa '+n3(s.Q-f.Qt)+' kJ làm hơi nóng lên (ngoài phạm vi bài này).':'');
        return h;}
    },

    Q:[
      {t:'Dự đoán: một bếp có công suất không đổi (bỏ qua hao phí) đun 1 kg nước từ 20 °C tới sôi hết 5 phút. Cho c = 4200 J/(kg·K), L = 2,26×10^{6} J/kg. Nếu tiếp tục đun, bếp này làm 1 kg nước đang sôi hóa hơi hết trong khoảng:',
        o:['Khoảng 17 phút','Khoảng 5 phút','Khoảng 34 phút','Khoảng 1 phút'],c:2,
        h:'Tính nhiệt lượng đun nóng 80 °C và nhiệt lượng hóa hơi, rồi so tỉ số.',
        e:'Nhiệt lượng đun nóng Q_{1} = 1×4200×80 = 3,36×10^{5} J; hóa hơi Q_{2} = 2,26×10^{6} J, gấp khoảng 6,7 lần. Công suất không đổi nên thời gian cũng gấp khoảng 6,7 lần: 5 × 6,7 ≈ 34 phút.',
        r:{t:'Vì sao hóa hơi hết nước đang sôi lại cần nhiệt lượng lớn như vậy?',
          o:['Vì phải thắng lực hút giữa các phân tử để chúng bứt ra xa nhau, dù nhiệt độ không đổi',
             'Vì khi sôi nhiệt độ của nước tăng rất nhanh nên cần nhiều nhiệt hơn',
             'Vì hơi nước có nhiệt dung riêng lớn hơn nước nhiều lần',
             'Vì bếp toả nhiệt yếu hơn khi nước đã sôi'],c:0}},
      {t:'Nhiệt hóa hơi riêng của một chất lỏng là nhiệt lượng cần cung cấp để:',
        o:['1 kg chất lỏng đó tăng thêm 1 K mà vẫn ở thể lỏng','1 kg chất lỏng đó hóa hơi hoàn toàn ở nhiệt độ sôi',
           '1 kg chất rắn đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy','1 kg chất lỏng đó nóng lên tới nhiệt độ sôi của nó'],c:1,
        h:'“Hóa hơi” là chuyển từ lỏng sang khí; “riêng” là tính cho 1 kg.',
        e:'Nhiệt hóa hơi riêng L là nhiệt lượng để 1 kg chất lỏng hóa hơi hoàn toàn ở nhiệt độ sôi, đơn vị J/kg. Phương án “tăng 1 K” là nhiệt dung riêng, phương án “nóng chảy” là nhiệt nóng chảy riêng.'},
      {t:'Bỏng do hơi nước ở 100 °C thường nặng hơn bỏng do nước sôi ở 100 °C có cùng khối lượng. Nguyên nhân chính là:',
        o:['Hơi nước có nhiệt độ cao hơn nước sôi rất nhiều','Hơi ngưng tụ trên da và toả thêm nhiệt lượng Lm',
           'Hơi nước có khối lượng riêng lớn nên đè mạnh lên da','Nước sôi ở 100 °C không toả nhiệt khi chạm vào da'],c:1,
        h:'Hơi chạm da lạnh hơn sẽ biến thành nước. Quá trình đó thu hay toả nhiệt?',
        e:'Cả hai đều ở 100 °C. Nhưng hơi ngưng tụ thành nước ở 100 °C toả nhiệt lượng Lm (bằng nhiệt lượng thu vào khi hóa hơi cùng khối lượng) rồi nước mới nguội tiếp, nên da nhận nhiều nhiệt hơn.'},
      {t:'Đo nhiệt hóa hơi riêng của nước bằng ấm điện: khi nước sôi ổn định, công suất điện trung bình là P; sau khoảng thời gian Δτ khối lượng nước trong ấm giảm Δm. Bỏ qua hao phí thì L bằng:',
        o:['P·Δτ/Δm','P·Δm/Δτ','Δm/(P·Δτ)','P·Δτ·Δm'],c:0,
        h:'Nhiệt lượng làm hóa hơi là P·Δτ; L = Q/m với m là khối lượng đã hóa hơi.',
        e:'Điện năng P·Δτ làm Δm kg nước hóa hơi nên L = Q/Δm = P·Δτ/Δm (đơn vị W·s/kg = J/kg).'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Nước 1,0 kg. Kéo Q để nước đang sôi và đã hóa hơi một phần (khoảng 20% đến 80% khối lượng). Quan sát nhiệt độ ở bình và trên đồ thị.',
        start:{m:1,t0:30,Q:100},h:'Sau đoạn đun nóng, đồ thị nằm ngang ở 100 °C. Cần Q vượt mcΔt một đoạn khá lớn nhưng chưa tới hết hơi.',
        ok:function(s){var f=info(s);return s.m===1&&f.T>=100-1e-9&&f.frac>=0.2&&f.frac<=0.8},
        d:'Khi đang hóa hơi, nhiệt độ giữ nguyên.',
        k:'Khi nước đang sôi (áp suất không đổi), nhiệt độ giữ nguyên 100 °C dù vẫn nhận nhiệt; nhiệt lượng dùng để các phân tử thắng lực hút và bứt ra thành hơi.'},
      {t:'Nhiệm vụ 2: Nước 1,0 kg, nhiệt độ ban đầu không quá 50 °C. Kéo Q sao cho đúng một nửa khối lượng nước đã hóa hơi (khoảng 45% đến 55%). Q lúc đó có bằng L·(m/2) = 1130 kJ không? Vì sao?',
        start:{m:1,t0:30,Q:0},h:'Phải cộng cả nhiệt lượng đun nước từ nhiệt độ ban đầu tới 100 °C với nhiệt lượng hóa hơi một nửa khối lượng.',
        ok:function(s){var f=info(s);return s.m===1&&s.t0<=50&&f.frac>=0.45&&f.frac<=0.55},
        d:'Q = mcΔt + L·(m/2), không phải chỉ L·(m/2).',
        k:'Nhiệt lượng tổng cộng gồm hai giai đoạn: đun nóng tới 100 °C (mcΔt) rồi hóa hơi (Lm′). Chỉ tính phần hóa hơi thì thiếu phần đun nóng.'},
      {t:'Nhiệm vụ 3: Nước 0,5 kg. Kéo Q để toàn bộ nước vừa hóa hơi hết (không cấp dư quá 10% so với nhiệt lượng cần). So hai số mcΔt và Lm trên đồ thị: phần nào chiếm đa số?',
        start:{m:0.5,t0:20,Q:0},h:'Q cần thiết = mcΔt + Lm. Nhìn số trong hộp kết quả bên dưới.',
        ok:function(s){var f=info(s);return s.m===0.5&&f.done&&s.Q<=1.1*f.Qt+1e-9},
        d:'Phần hóa hơi chiếm tuyệt đại đa số nhiệt lượng.',
        k:'Để hóa hơi hết nước ở 20 °C, nhiệt lượng hóa hơi Lm lớn hơn nhiệt lượng đun nóng mcΔt khoảng 6,7 lần (với Δt = 80 °C): hóa hơi tốn nhiều nhiệt hơn nhiều so với đun nóng.'}
    ],

    retest:function(){
      var L_=LV, LAM=3.34e5;
      function pickOf(a){return a[Math.floor(Math.random()*a.length)]}
      var key='vl12:last:B06', last='', res, tries=0;
      try{last=localStorage.getItem(key)||''}catch(e){}
      do{
        var type=Math.floor(Math.random()*5), q;
        if(type===0){
          var mg=pickOf([50,100,150,200,250,400,500,800]), mk=mg/1000, Qa=L_*mk/1000, cond=Math.random()<0.5;
          q={t:'Cho nhiệt hóa hơi riêng của nước ở 100 °C là 2,26×10^{6} J/kg. '+(cond?'Hơi nước ở 100 °C ngưng tụ hoàn toàn thành '+mg+' g nước ở 100 °C thì toả ra nhiệt lượng bao nhiêu kJ?':'Nhiệt lượng cần cung cấp để '+mg+' g nước đang sôi ở 100 °C hóa hơi hoàn toàn là bao nhiêu kJ?'),
             v:[Qa,L_*mg/1000,LAM*mk/1000,L_/mk/1000],f:function(x){return n3(x)+' kJ'},
             e:'Q = Lm = 2,26×10^{6} × '+dec(mk,3)+' = '+n3(Qa*1000)+' J = '+n3(Qa)+' kJ (phải đổi '+mg+' g = '+dec(mk,3)+' kg).',
             h:'Đổi gam sang kilôgam, dùng Q = Lm, đổi kết quả sang kJ.',meta:{type:'A',mg:mg,cond:cond}};
        }else if(type===1){
          var m2=pickOf([0.2,0.5,0.8,1.2,1.5,2.5]), Lx=pickOf([8.5e5,9e5,1.2e6,1.5e6,2e6,3.5e5]);
          var Qk=+(Lx*m2/1000).toPrecision(3), lamv=Qk*1000/m2;
          q={t:'Để '+dec(m2,1)+' kg một chất lỏng đang ở nhiệt độ sôi hóa hơi hoàn toàn cần cung cấp '+n3(Qk)+' kJ. Nhiệt hóa hơi riêng của chất lỏng này bằng:',
             v:[lamv,Qk/m2,Qk*1000*m2,Qk*100/m2],f:function(x){return n3(x)+' J/kg'},
             e:'L = Q/m = ('+n3(Qk)+'×10^{3} J)/'+dec(m2,1)+' kg = '+n3(lamv)+' J/kg (phải đổi kJ sang J).',
             h:'Đổi kJ sang J rồi chia cho khối lượng: L = Q/m.',meta:{type:'B',Qk:Qk,m:m2}};
        }else if(type===2){
          var Q3=pickOf([200,300,400,500,800,1000]), mgram=Q3*1000/L_*1000;
          q={t:'Cho nhiệt hóa hơi riêng của nước ở 100 °C là 2,26×10^{6} J/kg. Nhiệt lượng '+Q3+' kJ làm hóa hơi hoàn toàn được bao nhiêu gam nước đang sôi ở 100 °C?',
             v:[mgram,Q3/L_*1000,Q3*1000/LAM*1000,Q3*1000/L_*100],f:function(x){return n3(x)+' g'},
             e:'m = Q/L = ('+Q3+'×10^{3} J)/(2,26×10^{6} J/kg) = '+n3(mgram/1000)+' kg = '+n3(mgram)+' g.',
             h:'Đổi kJ sang J; kết quả tính ra kg rồi đổi sang g.',meta:{type:'C',Q:Q3}};
        }else if(type===3){
          var m4=pickOf([0.5,1,1.5,2]), t0=pickOf([20,25,30,40,50,60]), dT=100-t0;
          var Q1=m4*C*dT, Q2=L_*m4, Qt=(Q1+Q2)/1000;
          q={t:'Nước '+dec(m4,1)+' kg ở '+t0+' °C được đun tới sôi rồi hóa hơi hoàn toàn ở 100 °C. Cho c = 4200 J/(kg·K) và L = 2,26×10^{6} J/kg. Nhiệt lượng cần cung cấp tổng cộng là bao nhiêu kJ?',
             v:[Qt,Q2/1000,Q1/1000,(m4*C*(dT+273)+Q2)/1000],f:function(x){return n3(x)+' kJ'},
             e:'Q_{1} = mcΔt = '+dec(m4,1)+' × 4200 × '+dT+' = '+n3(Q1/1000)+' kJ (đun tới 100 °C). Q_{2} = Lm = '+n3(Q2/1000)+' kJ (hóa hơi). Tổng Q = Q_{1} + Q_{2} = '+n3(Qt)+' kJ.',
             h:'Hai giai đoạn: đun nóng tới 100 °C (mcΔt) rồi hóa hơi (Lm). Cộng cả hai.',meta:{type:'D',m:m4,t0:t0}};
        }else{
          var P=pickOf([800,1000,1500,2000]), H=pickOf([0.8,0.9,0.75]), mg5=pickOf([100,200,250,400,500]), mk5=mg5/1000;
          var tt=L_*mk5/(H*P);
          q={t:'Ấm điện công suất '+P+' W, hiệu suất '+Math.round(H*100)+'%, đang đun sôi '+mg5+' g nước ở 100 °C. Cho L = 2,26×10^{6} J/kg. Thời gian để ấm làm lượng nước này hóa hơi hoàn toàn là bao nhiêu giây?',
             v:[tt,L_*mk5/P,L_*mk5*H/P,L_*mg5/(H*P)],f:function(x){return n3(x)+' s'},
             e:'Nhiệt lượng cần Q = Lm = 2,26×10^{6} × '+dec(mk5,3)+' = '+n3(L_*mk5)+' J. Nhiệt lượng nước nhận = H·P·t nên t = Q/(H·P) = '+n3(L_*mk5)+'/('+dec(H,2)+' × '+P+') = '+n3(tt)+' s.',
             h:'Chỉ phần H·P của công suất làm nước hóa hơi: H·P·t = Lm.',meta:{type:'E',P:P,H:H,mg:mg5}};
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
      {t:'Bẫy 1: “Nước đã sôi rồi thì không cần cấp thêm nhiệt nữa.”',
        w:'Thấy nhiệt độ không tăng nên tưởng không cần nhiệt.',
        f:'Muốn nước tiếp tục hóa hơi phải tiếp tục cấp nhiệt lượng Q = Lm; nhiệt độ giữ 100 °C vì nhiệt lượng dùng để phân tử bứt ra khỏi chất lỏng.'},
      {t:'Bẫy 2: “Hóa hơi hết nước ở 20 °C chỉ cần tính Q = Lm.”',
        w:'Chỉ nhớ công thức vừa học, quên nước chưa ở 100 °C.',
        f:'Phải cộng nhiệt lượng đun nóng tới 100 °C (mcΔt) với nhiệt lượng hóa hơi (Lm).'},
      {t:'Bẫy 3: “Đun nước từ 20 °C lên 100 °C tốn nhiều nhiệt hơn hóa hơi hết lượng nước đó, vì nhiệt độ tăng tới 80 °C.”',
        w:'Thấy nhiệt độ thay đổi nhiều thì nghĩ tốn nhiều nhiệt.',
        f:'Với 1 kg: đun nóng cần khoảng 3,36×10^{5} J, hóa hơi cần 2,26×10^{6} J, gấp khoảng 6,7 lần.'},
      {t:'Bẫy 4: “Khối lượng nước càng lớn thì nhiệt hóa hơi riêng L càng lớn.”',
        w:'Nhầm đại lượng riêng (tính cho 1 kg) với nhiệt lượng toàn phần.',
        f:'L chỉ phụ thuộc chất lỏng và nhiệt độ sôi (đơn vị J/kg). Q = Lm mới phụ thuộc khối lượng.'}
    ],

    MORE:[
      'Khi hơi ngưng tụ hoàn toàn ở nhiệt độ sôi, nó toả ra nhiệt lượng bằng nhiệt lượng thu vào khi hóa hơi cùng khối lượng chất đó: Q = Lm.',
      'Nhiệt hóa hơi riêng của nước (2,26×10^{6} J/kg) gấp khoảng 6,8 lần nhiệt nóng chảy riêng của nước đá (3,34×10^{5} J/kg).',
      'Nhiều đề thi làm tròn L của nước thành 2,3×10^{6} J/kg. Bộ bài này dùng giá trị 2,26×10^{6} J/kg theo SGK; khi làm bài thi, luôn dùng số mà đề bài cho.',
      'Cơ thể toát mồ hôi để hạ nhiệt vì mồ hôi bay hơi lấy nhiệt từ da. Nhiệt hóa hơi riêng của nước tăng khi nhiệt độ giảm (khoảng 2,39×10^{6} J/kg ở 50 °C, gần 2,4×10^{6} J/kg ở nhiệt độ cơ thể), nên mỗi gam nước bay hơi lấy đi khoảng 2,4 kJ.'],

    TF:[
      {t:'Câu 1. Về nhiệt hóa hơi riêng L của một chất lỏng:',
        s:[{t:'Đơn vị của nhiệt hóa hơi riêng là J/kg.',v:true,e:'Đúng: L = Q/m nên đơn vị J/kg.'},
           {t:'Nếu khối lượng chất lỏng hóa hơi tăng gấp đôi thì nhiệt hóa hơi riêng L cũng tăng gấp đôi.',v:false,
            e:'Sai: L chỉ phụ thuộc loại chất (và nhiệt độ sôi). Khối lượng gấp đôi thì nhiệt lượng Q = Lm gấp đôi, còn L không đổi.'},
           {t:'Khi nước đang sôi ở 100 °C (áp suất khí quyển chuẩn) và vẫn được cấp nhiệt, nhiệt độ của nước giữ nguyên.',v:true,
            e:'Đúng: nhiệt lượng dùng để hóa hơi, không làm tăng nhiệt độ.'},
           {t:'Đun 1 kg nước từ 20 °C đến sôi rồi hóa hơi hết, giai đoạn hóa hơi cần ít nhiệt lượng hơn giai đoạn đun nóng.',v:false,
            e:'Sai: đun nóng cần khoảng 3,36×10^{5} J, hóa hơi cần 2,26×10^{6} J, nhiều hơn khoảng 6,7 lần.'}]},
      {t:'Câu 2. Cho L = 2,26×10^{6} J/kg, c nước = 4200 J/(kg·K). Khối nước 0,50 kg đang sôi ở 100 °C, bỏ qua hao phí:',
        s:[{t:'Để hóa hơi hoàn toàn khối nước này cần nhiệt lượng 1,13×10^{6} J.',v:true,e:'Đúng: Q = Lm = 2,26×10^{6} × 0,50 = 1,13×10^{6} J.'},
           {t:'Để hóa hơi 0,20 kg nước trong khối này cần nhiệt lượng 4,52×10^{5} J.',v:true,e:'Đúng: Q = 2,26×10^{6} × 0,20 = 4,52×10^{5} J.'},
           {t:'Phải cộng thêm nhiệt lượng mcΔt với Δt = 100 °C để đưa nước lên nhiệt độ sôi trước khi hóa hơi.',v:false,
            e:'Sai: nước đã ở sẵn 100 °C nên không cần giai đoạn đun nóng; chỉ cần Q = Lm.'},
           {t:'Nhiệt độ của nước tăng lên trên 100 °C khi nhận 1,13×10^{6} J vì lượng nhiệt này rất lớn.',v:false,
            e:'Sai: nhiệt lượng này dùng để hóa hơi, nhiệt độ vẫn là 100 °C trong suốt quá trình.'}]}
    ]
  };
  window.LESSON.model=info;
  window.LESSON.fmt={n3:n3,dec:dec};
})();
