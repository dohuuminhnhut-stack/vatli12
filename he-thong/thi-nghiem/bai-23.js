/* PHẦN MÃ của bài 23 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-23.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 23 – Vật lí 12: Hiện tượng phóng xạ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ. Kí hiệu hạt nhân viết ^{A}_{Z}X.
(function(){
  // ---------- Mô phỏng ngẫu nhiên có SEED CỐ ĐỊNH ----------
  // Mỗi hạt nhân phân rã tại thời điểm τ (đơn vị chu kì T) lấy từ phân bố mũ: P(τ > t) = 2^{-t}  ⇒  τ = −log2(1 − u), u ~ U[0,1).
  var SEED=2375;                       // cố định: mở lại bài cho đúng cùng kết quả
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var NMAX=400, R=rng(SEED), TAU=[];
  for(var i=0;i<NMAX;i++)TAU.push(-Math.log(1-R())/Math.LN2);
  var N0S=[25,50,100,200,400], COLS=[5,10,10,20,20], ROWS=[5,5,10,10,20];
  function remain(n,t){var c=0;for(var i=0;i<n;i++)if(TAU[i]>t)c++;return c}           // số hạt chưa phân rã (mô phỏng)
  function theory(n,t){return n*Math.pow(2,-t)}                                        // N = N0·2^{-t/T}
  function inWin(n,t,w){var c=0;for(var i=0;i<n;i++)if(TAU[i]>t-w&&TAU[i]<=t)c++;return c}
  // Tấm chắn giữa nguồn và đầu dò (đầu dò cách nguồn 2 cm trong không khí; α ≈ 5 MeV, β max ≈ 1 MeV, γ ≈ 1 MeV)
  // γ: I/I0 = exp(−(μ/ρ)ρd); NIST XCOM ở 1 MeV: Al μ/ρ = 0,0615 cm²/g (ρ = 2,70 g/cm³), Pb μ/ρ = 0,0710 cm²/g (ρ = 11,35 g/cm³)
  var SH=[{n:'không có',w:0,a:1,b:1,g:1},
          {n:'tờ giấy',w:3,a:0,b:1,g:1},
          {n:'nhôm dày 3 mm',w:10,a:0,b:0,g:Math.exp(-0.0615*2.70*0.3)},
          {n:'chì dày 5 cm',w:40,a:0,b:0,g:Math.exp(-0.0710*11.35*5)}];
  var LN2=Math.LN2;
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function sci(x,u){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);if(Math.round(m*100)/100>=10){m/=10;e++}return dec(m,2)+'×10^{'+e+'}'+(u?' '+u:'')}
  function halo(){return 'style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke"'}
  function pct(f){return f>=0.995?'100%':f<=0?'0%':(f*100<1?'<1%':Math.round(f*100)+'%')}

  function blade(cx,cy,a0,r1,r2){ // cánh quạt: hình vành khăn 60° bắt đầu từ góc a0 (độ)
    var p=function(r,a){return (cx+r*Math.cos(a*Math.PI/180)).toFixed(2)+' '+(cy-r*Math.sin(a*Math.PI/180)).toFixed(2)};
    return 'M'+p(r1,a0)+' A'+r1+' '+r1+' 0 0 0 '+p(r1,a0+60)+' L'+p(r2,a0+60)+' A'+r2+' '+r2+' 0 0 1 '+p(r2,a0)+' Z';
  }
  function sign(cx,cy){ // biển cảnh báo: tam giác nền vàng, ba cánh quạt
    var o='<polygon points="'+cx+','+(cy-24)+' '+(cx+22)+','+(cy+14)+' '+(cx-22)+','+(cy+14)+'" style="fill:var(--accent);stroke:var(--svg-box)" stroke-width="2" stroke-linejoin="round"/>';
    var c=cy+1;
    [90,210,330].forEach(function(a){o+='<path d="'+blade(cx,c,a-30,3.2,10)+'" style="fill:var(--svg-box)"/>'});
    o+='<circle cx="'+cx+'" cy="'+c+'" r="2" style="fill:var(--svg-box)"/>';
    return o;
  }

  window.LESSON = {
    id:'VL12-B23', total:10, MINTH:9,
    title:'Bài 23: Hiện tượng phóng xạ',
    grade:'Vật lí 12 · Chương 4. Vật lí hạt nhân',
    yccd:[
      "Thực hiện được thí nghiệm quan sát tia phóng xạ với buồng mây Wilson.",
      "Nêu được bản chất tự phát và ngẫu nhiên của sự phân rã phóng xạ.",
      "Mô tả được sơ lược một số tính chất của các phóng xạ α, β và γ.",
      "Định nghĩa được độ phóng xạ, hằng số phóng xạ và vận dụng được liên hệ H = λN.",
      "Vận dụng được công thức x = x0e-λt, với x là độ phóng xạ, số hạt chưa phân rã hoặc tốc độ số hạt đếm được.",
      "Định nghĩa được chu kì bán rã.",
      "Nhận biết được dấu hiệu vị trí có phóng xạ thông qua các biển báo.",
      "Nêu được các nguyên tắc an toàn phóng xạ; tuân thủ quy tắc an toàn phóng xạ."],
    cond:'N = N_{0}e^{-λt} = N_{0}·2^{-t/T}, λ = ln2/T, H = λN. Mô phỏng: mỗi hạt nhân có thời điểm phân rã ngẫu nhiên lấy từ bộ sinh số ngẫu nhiên với SEED CỐ ĐỊNH ('+SEED+'), nên mở lại bài luôn cho cùng kết quả; seed khác sẽ cho số hạt đếm được lệch khác. Đây là kết quả thống kê, không phải số chính xác. Tấm chắn: đầu dò cách nguồn 2 cm trong không khí; nguồn phát α ≈ 5 MeV, β (tối đa ≈ 1 MeV), γ ≈ 1 MeV; độ dày không vẽ đúng tỉ lệ.',
    closer:'Không ai đoán được hạt nhân nào sẽ phân rã trước, vậy mà cả đám đông lại tuân theo quy luật rất đều: ngẫu nhiên từng hạt, trật tự cả mẫu.',

    lab:{
      sliders:[
        {k:'t',label:'Thời gian t (tính bằng số chu kì bán rã T)',min:0,max:6,step:0.25,val:0,fmt:function(v){return dec(v,2)+' T'}},
        {k:'N0',label:'Số hạt nhân ban đầu của mẫu mô phỏng (chọn mức)',min:0,max:4,step:1,val:4,fmt:function(v){return String(N0S[v])}},
        {k:'S',label:'Tấm chắn đặt giữa nguồn và đầu dò',min:0,max:3,step:1,val:0,fmt:function(v){return SH[v].n}}],
      vb:'0 0 460 416', anim:true,
      svg:function(s,tm){
        var n=N0S[s.N0],cols=COLS[s.N0],rows=ROWS[s.N0],t=s.t,o='';
        // --- lưới hạt nhân ---
        o+='<text x="6" y="16" font-size="13" font-weight="700" style="fill:var(--svg-label)">Mẫu mô phỏng: N<tspan baseline-shift="sub" font-size="9">0</tspan> = '+n+' hạt nhân</text>';
        var cell=Math.min(184/cols,184/rows),gw=cell*cols,gh=cell*rows,gx0=8+(184-gw)/2,gy0=26+(184-gh)/2,rr=Math.min(cell*0.36,9);
        o+='<rect x="6" y="24" width="188" height="188" rx="8" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/>';
        for(var i=0;i<n;i++){
          var cx=gx0+(i%cols+0.5)*cell, cy=gy0+(Math.floor(i/cols)+0.5)*cell, tau=TAU[i], st;
          if(tau>t) st='fill:var(--svg-box)';
          else if(tau>t-0.25&&t>0) st='fill:var(--accent);stroke:var(--svg-box);stroke-width:1';
          else st='fill:none;stroke:var(--svg-box);stroke-opacity:.45;stroke-width:1';
          o+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+rr.toFixed(1)+'" style="'+st+'"/>';
        }
        // --- đồ thị N/N0 theo t/T ---
        var X0=250,X1=446,Y0=190,Y1=46,sx=(X1-X0)/6,sy=Y0-Y1;
        var gxf=function(a){return X0+a*sx},gyf=function(f){return Y0-f*sy};
        o+='<text x="232" y="16" font-size="13" font-weight="700" style="fill:var(--svg-label)">N / N<tspan baseline-shift="sub" font-size="9">0</tspan> theo t / T</text>';
        o+='<line x1="'+X0+'" y1="'+(Y1-6)+'" x2="'+X0+'" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="1.5"/><line x1="'+X0+'" y1="'+Y0+'" x2="'+(X1+4)+'" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        [[1,'1'],[0.5,'1/2'],[0.25,'1/4'],[0.125,'1/8']].forEach(function(p){
          o+='<line x1="'+X0+'" y1="'+gyf(p[0])+'" x2="'+X1+'" y2="'+gyf(p[0])+'" style="stroke:var(--svg-box)" stroke-opacity=".3" stroke-width="1" stroke-dasharray="3 3"/>';
          o+='<text x="'+(X0-4)+'" y="'+(gyf(p[0])+4)+'" text-anchor="end" font-size="11" style="fill:var(--svg-label)">'+p[1]+'</text>'});
        for(var a=0;a<=6;a++)o+='<text x="'+gxf(a)+'" y="'+(Y0+14)+'" text-anchor="middle" font-size="11" style="fill:var(--svg-label)">'+a+'</text>';
        o+='<text x="'+X1+'" y="'+(Y0+28)+'" text-anchor="end" font-size="11" style="fill:var(--svg-label)">t / T</text>';
        var th=[];for(var q=0;q<=60;q++){th.push(gxf(q/10).toFixed(1)+','+gyf(Math.pow(2,-q/10)).toFixed(1))}
        o+='<polyline points="'+th.join(' ')+'" fill="none" style="stroke:var(--bad)" stroke-width="2" stroke-dasharray="5 3"/>';
        // bậc thang mô phỏng đến thời điểm t
        var sorted=TAU.slice(0,n).sort(function(p,q){return p-q}),pts='M'+gxf(0).toFixed(1)+' '+gyf(1).toFixed(1),cnt=n;
        for(var k=0;k<n;k++){if(sorted[k]>t)break;cnt=n-k-1;pts+=' H'+gxf(sorted[k]).toFixed(1)+' V'+gyf(cnt/n).toFixed(1)}
        pts+=' H'+gxf(t).toFixed(1);
        o+='<path d="'+pts+'" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/>';
        o+='<line x1="'+gxf(t)+'" y1="'+(Y1-6)+'" x2="'+gxf(t)+'" y2="'+Y0+'" style="stroke:var(--svg-label)" stroke-opacity=".5" stroke-width="1"/>';
        o+='<circle cx="'+gxf(t).toFixed(1)+'" cy="'+gyf(Math.pow(2,-t)).toFixed(1)+'" r="4.5" fill="none" style="stroke:var(--bad)" stroke-width="2"/>';
        o+='<circle cx="'+gxf(t).toFixed(1)+'" cy="'+gyf(remain(n,t)/n).toFixed(1)+'" r="4" style="fill:var(--accent);stroke:var(--svg-label)" stroke-width="1.4"/>';
        o+='<line x1="'+(X0+96)+'" y1="'+(Y1+16)+'" x2="'+(X0+116)+'" y2="'+(Y1+16)+'" style="stroke:var(--svg-box)" stroke-width="2"/><text x="'+(X0+120)+'" y="'+(Y1+20)+'" font-size="11" style="fill:var(--svg-label)">mô phỏng</text>';
        o+='<line x1="'+(X0+96)+'" y1="'+(Y1+34)+'" x2="'+(X0+116)+'" y2="'+(Y1+34)+'" style="stroke:var(--bad)" stroke-width="2" stroke-dasharray="5 3"/><text x="'+(X0+120)+'" y="'+(Y1+38)+'" font-size="11" style="fill:var(--svg-label)">lí thuyết 2^{-t/T}</text>'.replace('2^{-t/T}','2<tspan baseline-shift="super" font-size="9">−t/T</tspan>');
        // --- tia phóng xạ và tấm chắn ---
        var sh=SH[s.S];
        o+='<g transform="translate(0,12)">';
        o+='<text x="6" y="224" font-size="13" font-weight="700" style="fill:var(--svg-label)">Tia phóng xạ gặp tấm chắn (đầu dò cách nguồn 2 cm)</text>';
        o+='<rect x="4" y="232" width="452" height="166" rx="8" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/>';
        o+=sign(34,262);
        o+='<circle cx="34" cy="318" r="12" style="fill:var(--accent);stroke:var(--svg-box)" stroke-width="2"/>';
        o+='<text x="34" y="352" text-anchor="middle" font-size="12" style="fill:var(--svg-label)">nguồn</text>';
        var rays=[['α',286,sh.a,'var(--bad)',4.6,60],['β',318,sh.b,'var(--particle)',2.8,110],['γ',350,sh.g,'var(--accent)',3.4,200]];
        var shx=200;
        if(sh.w>0)o+='<rect x="'+shx+'" y="252" width="'+sh.w+'" height="116" style="fill:var(--svg-box);stroke:var(--svg-box)" fill-opacity=".5" stroke-width="1.5"/><text x="'+(shx+sh.w/2)+'" y="246" text-anchor="middle" font-size="12" '+halo()+'>'+sh.n+'</text>';
        else o+='<text x="'+(shx)+'" y="246" text-anchor="middle" font-size="12" '+halo()+'>không có tấm chắn</text>';
        o+='<rect x="372" y="262" width="16" height="100" rx="3" style="fill:none;stroke:var(--svg-box)" stroke-width="2"/><text x="380" y="380" text-anchor="middle" font-size="12" style="fill:var(--svg-label)">đầu dò</text>';
        rays.forEach(function(r){
          var y=r[1],f=r[2],x0=64,xs=sh.w>0?shx:372,xend=f>0?372:xs;
          // đoạn từ nguồn đến tấm chắn
          o+='<line x1="'+x0+'" y1="'+y+'" x2="'+xs+'" y2="'+y+'" style="stroke:'+r[3]+'" stroke-width="2"/>';
          if(f>0&&sh.w>0)o+='<line x1="'+(shx+sh.w)+'" y1="'+y+'" x2="372" y2="'+y+'" style="stroke:'+r[3]+'" stroke-width="'+(1+2*f).toFixed(1)+'" stroke-opacity="'+Math.max(0.25,f).toFixed(2)+'"/>';
          if(f<=0)o+='<text x="'+(xs-12)+'" y="'+(y+5)+'" text-anchor="middle" font-size="13" font-weight="700" '+halo()+'>×</text>';
          o+='<text x="68" y="'+(y-7)+'" font-size="13" font-weight="700" '+halo()+'>'+r[0]+'</text>';
          // hạt chuyển động (chỉ trên đoạn tia còn tồn tại)
          for(var k=0;k<6;k++){var L=xend-x0-8,p=((tm*r[5]+k*L/6)%L),px=x0+8+p;
            if(sh.w>0&&px>xs&&px<shx+sh.w)continue; if(sh.w>0&&f>0&&px>shx+sh.w&&(k%2===1&&f<0.5))continue;
            o+='<circle cx="'+px.toFixed(1)+'" cy="'+y+'" r="'+r[4]+'" style="fill:'+r[3]+';stroke:var(--svg-stroke)" stroke-width="1"/>'}
          o+='<text x="396" y="'+(y+4)+'" font-size="12" font-weight="700" '+halo()+'>'+r[0]+': '+pct(f)+'</text>';
        });
        o+='</g>';
        return '<svg viewBox="0 0 460 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mô phỏng phân rã ngẫu nhiên của N0 hạt nhân, đồ thị N theo t và tia alpha, beta, gamma gặp tấm chắn">'+o+'</svg>';
      },
      out:function(s){
        var n=N0S[s.N0],t=s.t,Ns=remain(n,t),Nt=theory(n,t),sh=SH[s.S];
        var dv=Ns-Nt,h='<b>t = '+dec(t,2)+' T</b> (N_{0} = '+n+'): lí thuyết N = N_{0}·2^{-t/T} = <b>'+dec(Nt,1)+'</b> hạt; đếm được trong mô phỏng (seed '+SEED+') <b>'+Ns+'</b> hạt, lệch '+(dv>=0?'+':'−')+dec(Math.abs(dv),1)+' hạt ('+dec(Math.abs(dv)/Nt*100,0)+'% so với lí thuyết).';
        h+='<br>Độ phóng xạ H = λN tỉ lệ với N nên H/H_{0}: lí thuyết '+dec(Math.pow(2,-t)*100,1)+'%, mô phỏng '+dec(Ns/n*100,1)+'%.';
        if(t>=0.25){var nw=inWin(n,t,0.25),tw=n*(Math.pow(2,-(t-0.25))-Math.pow(2,-t));
          h+='<br>Số phân rã trong 0,25 T vừa qua (tốc độ đếm): đếm được <b>'+nw+'</b>, lí thuyết '+dec(tw,1)+'.'}
        h+='<br><b>Tấm chắn: '+sh.n+'.</b> Tới đầu dò: α '+pct(sh.a)+', β '+pct(sh.b)+', γ '+pct(sh.g)+'.';
        h+='<br><small style="color:var(--muted)">Đây là thống kê: cùng seed thì cùng kết quả, seed khác hay N_{0} nhỏ thì độ lệch khác; N_{0} càng lớn, độ lệch tương đối (%) càng nhỏ, dù số hạt lệch tuyệt đối có thể không giảm.</small>';
        return h;
      }
    },

    Q:[
      {t:'Dự đoán: Một chất phóng xạ có chu kì bán rã T. Sau khoảng thời gian bằng 2T kể từ lúc đầu, phần số hạt nhân ban đầu đã phân rã là bao nhiêu?',
        o:['100% số hạt nhân ban đầu','75% số hạt nhân ban đầu','50% số hạt nhân ban đầu','25% số hạt nhân ban đầu'],c:1,
        h:'Kéo t lên 2 T ở phòng thí nghiệm và nhìn đồ thị N/N_{0}: còn lại bao nhiêu?',
        e:'Sau 1T còn 1/2; sau 2T còn 1/4 số hạt ban đầu, nên đã phân rã 75%.',
        r:{t:'Vì sao sau 2T không phải đã phân rã hết (100%)?',
          o:['Vì sau chu kì thứ nhất các hạt nhân còn lại trở nên bền nên không phân rã nữa',
             'Vì mỗi chu kì chỉ một nửa số hạt đang còn phân rã; phần còn lại tiếp tục phân rã dần theo cùng quy luật',
             'Vì chu kì bán rã chỉ áp dụng cho nửa đầu của mẫu, nửa sau phân rã chậm hơn nhiều',
             'Vì quá trình phân rã tự dừng lại khi lượng chất giảm còn 25% lượng ban đầu'],c:1}},
      {t:'Cho tia α, tia β⁻ và tia γ bay vào vùng điện trường đều giữa hai bản tụ điện tích trái dấu. Phát biểu nào đúng?',
        o:['Tia α lệch về phía bản âm, tia β⁻ lệch về phía bản dương, tia γ không bị lệch',
           'Tia α lệch về phía bản dương, tia β⁻ lệch về phía bản âm, tia γ không bị lệch hướng',
           'Cả tia α và tia β⁻ đều lệch về phía bản âm, còn tia γ lệch về phía bản dương',
           'Cả ba tia đều không bị lệch vì chúng đều là các hạt chuyển động rất nhanh'],c:0,
        h:'Tia nào mang điện dương, mang điện âm, không mang điện? Điện tích dương bị hút về bản âm.',
        e:'Tia α là hạt nhân ^{4}_{2}He mang điện dương nên lệch về bản âm; tia β⁻ là electron mang điện âm nên lệch về bản dương; tia γ là sóng điện từ, không mang điện nên không lệch.'},
      {t:'Phát biểu nào đúng về bản chất của sự phân rã phóng xạ?',
        o:['Là quá trình tự phát và ngẫu nhiên: không đoán trước được hạt nhân cụ thể phân rã lúc nào, nhưng số hạt lớn thì phân rã theo quy luật thống kê',
           'Chỉ xảy ra khi hạt nhân bị kích thích bằng chùm neutron, vì vậy con người điều khiển được thời điểm phân rã của từng hạt nhân riêng lẻ',
           'Hạt nhân nào được tạo ra trước thì sẽ phân rã trước, hạt nhân tạo ra sau thì phân rã sau theo đúng thứ tự thời gian',
           'Tăng nhiệt độ và áp suất của mẫu thì tốc độ phân rã tăng lên rõ rệt, vì vậy có thể điều khiển được tốc độ đó'],c:0,
        h:'Nhìn các hạt nhân đổi màu trong mô phỏng: có thể dự đoán hạt nào đổi màu trước không?',
        e:'Phân rã là tự phát (không cần tác động bên ngoài) và ngẫu nhiên (xác suất phân rã trong mỗi đơn vị thời gian của một hạt nhân là như nhau). Quy luật chỉ rõ nét với số hạt lớn.'},
      {t:'Biện pháp nào phù hợp với nguyên tắc an toàn khi làm việc gần một nguồn phóng xạ phát tia γ?',
        o:['Rút ngắn thời gian tiếp xúc, đứng xa nguồn và dùng tấm chắn như chì hay bê tông dày',
           'Đứng sát nguồn để thao tác thật nhanh và chỉ cần đeo khẩu trang vải thông thường',
           'Chỉ cần đeo kính râm vì tia phóng xạ chủ yếu gây hại cho mắt của người làm việc',
           'Để nguồn ở nơi thật nóng cho chất phóng xạ phân rã nhanh hết rồi mới đến tiếp xúc với nó'],c:0,
        h:'Ở phần tấm chắn, tia γ bị làm yếu mạnh nhất bởi vật liệu nào? Liều nhận được còn phụ thuộc thời gian và khoảng cách.',
        e:'Ba nguyên tắc cơ bản: giảm thời gian, tăng khoảng cách, dùng vật che chắn. Nhiệt độ không làm thay đổi tốc độ phân rã.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Kéo thời gian t để số hạt nhân chưa phân rã, theo lí thuyết N = N_{0}·2^{-t/T}, còn đúng 1/8 số hạt ban đầu.',
        start:{t:0,N0:4,S:0},h:'Mỗi chu kì bán rã số hạt giảm một nửa: 1, 1/2, 1/4, 1/8. Cần mấy chu kì?',
        ok:function(s){return s.t===3},
        d:'Sau 3 chu kì còn 1/2·1/2·1/2 = 1/8.',
        k:'Chu kì bán rã T là thời gian để một nửa số hạt nhân phóng xạ ban đầu phân rã. N = N_{0}·2^{-t/T}; sau n chu kì còn N_{0}/2^{n}. Độ phóng xạ H = λN giảm theo cùng quy luật.'},
      {t:'Nhiệm vụ 2: Chọn tấm chắn sao cho chỉ còn tia γ tới đầu dò (γ còn từ 50% trở lên), còn tia α và tia β bị chặn hoàn toàn.',
        start:{t:0,N0:4,S:0},h:'Tia α bị chặn bởi tờ giấy; tia β cần vật chắn dày cỡ mm kim loại. Chì dày 5 cm làm yếu γ còn rất ít.',
        ok:function(s){var h=SH[s.S];return h.a===0&&h.b===0&&h.g>=0.5},
        d:'Tấm nhôm dày vài mm chặn α và β nhưng γ vẫn đi qua gần hết.',
        k:'Khả năng xuyên thấu tăng dần: α (bị giấy chặn) < β⁻ (bị vài mm nhôm chặn) < γ (xuyên sâu, chỉ bị làm yếu dần bởi vật liệu dày như chì, bê tông). Vì vậy che chắn γ cần tấm dày, nặng.'},
      {t:'Nhiệm vụ 3: Chọn mẫu nhỏ N_{0} = 25 và kéo t trong khoảng từ 1T đến 3T để tìm một thời điểm mà số hạt còn lại đếm được khác giá trị lí thuyết từ 2 hạt trở lên.',
        start:{t:0,N0:0,S:0},h:'So số hạt đếm được ở phần số liệu với N_{0}·2^{-t/T}. Thử vài giá trị t. Với mẫu nhỏ độ lệch thường lớn.',
        ok:function(s){return s.N0===0&&s.t>=1&&s.t<=3&&Math.abs(remain(25,s.t)-theory(25,s.t))>=2},
        d:'Mẫu nhỏ có độ lệch thống kê lớn so với lí thuyết.',
        k:'Phân rã là ngẫu nhiên: mỗi hạt nhân phân rã lúc nào không đoán trước được. Quy luật N = N_{0}·2^{-t/T} đúng cho giá trị trung bình; với mẫu rất nhỏ số đếm lệch rõ, mẫu càng lớn (N_{0} cỡ 10^{20}) thì độ lệch tương đối (tính theo phần trăm) càng nhỏ.'}
    ],

    retest:function(){
      var SUB=[{n:'I-131',T:8.02,u:'ngày',f:86400,fw:1440,ts:[5,10,16,20,24,30,40]},
               {n:'Co-60',T:5.27,u:'năm',f:3.15e7,fw:525600,ts:[2,4,8,10,12,15,20]},
               {n:'Po-210',T:138,u:'ngày',f:86400,fw:1440,ts:[60,100,200,300,400,500]},
               {n:'Rn-222',T:3.82,u:'ngày',f:86400,fw:1440,ts:[2,5,8,10,12,15]},
               {n:'Na-24',T:15.0,u:'giờ',f:3600,fw:60,ts:[5,10,20,30,40,50]},
               {n:'P-32',T:14.3,u:'ngày',f:86400,fw:1440,ts:[5,10,20,30,40,50,60]},
               {n:'Ra-226',T:1600,u:'năm',f:3.15e7,fw:525600,ts:[500,1000,2000,3000,4000,5000]},
               {n:'C-14',T:5730,u:'năm',f:3.15e7,fw:525600,ts:[1000,2000,4000,8000,10000,15000,20000]}];
      var NAME={'I-131':'iot-131','Co-60':'coban-60','Po-210':'poloni-210','Rn-222':'radon-222','Na-24':'natri-24','P-32':'photpho-32','Ra-226':'radi-226','C-14':'cacbon-14'};
      var SYM={'I-131':'^{131}_{53}I','Co-60':'^{60}_{27}Co','Po-210':'^{210}_{84}Po','Rn-222':'^{222}_{86}Rn','Na-24':'^{24}_{11}Na','P-32':'^{32}_{15}P','Ra-226':'^{226}_{88}Ra','C-14':'^{14}_{6}C'};
      function fn(T){return String(T).replace('.',',')}
      function firstNum(x){var m=/-?\d+(?:[.,]\d+)?/.exec(x);return m?parseFloat(m[0].replace(',','.')):null}
      for(var tries=0;tries<100;tries++){
        var kind=Math.floor(Math.random()*6),sb=pick(SUB),T=sb.T,t,o,e,h,q,meta={kind:kind,sub:sb.n,T:T};
        if(kind===0){ // % còn lại
          var tt=pick(sb.ts),r=tt/T;if(Math.abs(r-1)<0.05||r>8)continue;
          var p=100*Math.pow(2,-r),w1=100*Math.exp(-r),w2=100-p,w3=100*Math.pow(2,-1/r);
          q='Chất phóng xạ '+NAME[sb.n]+' ('+SYM[sb.n]+') có chu kì bán rã '+fn(T)+' '+sb.u+'. Ban đầu có một lượng chất này; sau '+tt+' '+sb.u+' số hạt nhân '+SYM[sb.n]+' chưa phân rã còn lại bao nhiêu phần trăm so với ban đầu?';
          o=[dec(p,1)+' %',dec(w1,1)+' %',dec(w2,1)+' %',dec(w3,1)+' %'];
          h='N = N_{0}·2^{-t/T} với t/T = '+dec(r,2)+'. Chú ý hàm mũ cơ số 2, không phải cơ số e.';
          e='t/T = '+tt+'/'+fn(T)+' = '+dec(r,2)+'; N/N_{0} = 2^{-'+dec(r,2)+'} = '+dec(p/100,3)+' = '+dec(p,1)+'%.';
          meta.t=tt;
        }else if(kind===1){ // thời gian để còn p %
          var pp=pick([60,40,30,25,20,15,10,5,2]),tt=T*Math.log(100/pp)/LN2;
          var w1=T*Math.log(100/pp),w2=T*100/pp,w3=T*(100-pp)/50;
          var dg=sb.n==='C-14'?0:1, fm=function(x){return dec(x,x>=100?0:(x>=10?1:2))+' '+sb.u};
          q='Chất phóng xạ '+NAME[sb.n]+' có chu kì bán rã '+fn(T)+' '+sb.u+'. Sau bao lâu thì số hạt nhân '+SYM[sb.n]+' chưa phân rã chỉ còn '+pp+'% so với số hạt nhân ban đầu?';
          o=[fm(tt),fm(w1),fm(w2),fm(w3)];
          h='Từ N/N_{0} = 2^{-t/T} suy ra t = T·log_{2}(N_{0}/N) = T·ln(N_{0}/N)/ln2.';
          e='t = T·ln(100/'+pp+')/ln2 = '+fn(T)+'·'+dec(Math.log(100/pp),3)+'/0,693 = '+fm(tt)+'.';
          meta.p=pp;
        }else if(kind===2){ // H = λN
          var mt=pick([1.0,1.5,2.0,2.5,3.0,4.0,5.0,6.0,8.0]),ex=12+Math.floor(Math.random()*8),Nn=mt*Math.pow(10,ex),Ts=T*sb.f;
          var H=Nn*LN2/Ts,w1=Nn/Ts,w2=Nn*LN2/(T*sb.fw),w3=Nn*Math.log10(2)/Ts;
          q='Một mẫu chứa '+sci(Nn)+' hạt nhân '+SYM[sb.n]+' ('+NAME[sb.n]+'), chu kì bán rã '+fn(T)+' '+sb.u+'. Lấy 1 giờ = 3600 s, 1 ngày = 8,64×10^{4} s, 1 năm = 3,15×10^{7} s. Độ phóng xạ của mẫu lúc này bằng bao nhiêu becơren?';
          o=[sci(H,'Bq'),sci(w1,'Bq'),sci(w2,'Bq'),sci(w3,'Bq')];
          h='Tính hằng số phóng xạ λ = ln2/T với T đổi ra giây, rồi H = λN.';
          e='T = '+fn(T)+' '+sb.u+' = '+sci(Ts,'s')+'; λ = ln2/T = '+sci(LN2/Ts,'s^{-1}')+'; H = λN = '+sci(H,'Bq')+'.';
          meta.N=Nn;
        }else if(kind===3){ // tìm chu kì từ tốc độ đếm
          var Tn=pick([2.5,3.2,4.0,5.5,6.8,8.0,10.0,12.5]),rat=pick([3,5,6,10,12,20]),tt=Math.round(Tn*Math.log(rat)/LN2*10)/10;
          var x0=pick([600,800,1200,2400,3000]),x=Math.round(x0/rat*10)/10;if(x<5)continue;
          var Tc=tt*LN2/Math.log(x0/x),w1=tt/Math.log(x0/x),w2=tt*Math.log(x0/x)/LN2,w3=tt*x/x0;
          q='Một máy đếm xung đo tốc độ đếm của một mẫu phóng xạ (đã trừ phông) là '+x0+' xung/phút lúc đầu và '+dec(x,1)+' xung/phút sau '+dec(tt,1)+' ngày. Chu kì bán rã của chất phóng xạ này xấp xỉ bao nhiêu ngày?';
          o=[dec(Tc,2)+' ngày',dec(w1,2)+' ngày',dec(w2,2)+' ngày',dec(w3,2)+' ngày'];
          h='Tốc độ đếm tỉ lệ với độ phóng xạ: x = x_{0}·e^{-λt} = x_{0}·2^{-t/T}. Lấy ln hai vế.';
          e='ln(x_{0}/x) = ln('+x0+'/'+dec(x,1)+') = '+dec(Math.log(x0/x),3)+'; λ = ln(x_{0}/x)/t, T = ln2/λ = t·ln2/ln(x_{0}/x) = '+dec(Tc,2)+' ngày.';
          meta.x0=x0;meta.x=x;meta.t=tt;meta.sub='-';
        }else if(kind===4){ // khối lượng đã phân rã
          var r=pick([0.3,0.5,0.6,0.7,0.8,1.2,1.4,1.6,1.8]),tt=Math.round(T*r*10)/10;if(tt<=0)continue;r=tt/T;if(r>1.9)continue;
          var m0=pick([2,4,5,8,10,20,40,50]),md=m0*(1-Math.pow(2,-r)),w1=m0*Math.pow(2,-r),w2=m0*(1-Math.exp(-r)),w3=m0*r/2;
          if(w3>=m0)continue;
          q='Ban đầu có '+m0+' g chất phóng xạ '+NAME[sb.n]+' ('+SYM[sb.n]+'), chu kì bán rã '+fn(T)+' '+sb.u+'. Sau '+fn(tt)+' '+sb.u+', khối lượng chất này đã bị phân rã là bao nhiêu gam?';
          o=[dec(md,2)+' g',dec(w1,2)+' g',dec(w2,2)+' g',dec(w3,2)+' g'];
          h='Khối lượng còn lại là m_{0}·2^{-t/T}; khối lượng đã phân rã bằng m_{0} trừ phần còn lại.';
          e='t/T = '+dec(r,2)+'; còn lại m = '+m0+'·2^{-'+dec(r,2)+'} = '+dec(w1,2)+' g; đã phân rã '+m0+' − '+dec(w1,2)+' = '+dec(md,2)+' g.';
          meta.m0=m0;meta.t=tt;
        }else{ // tuổi mẫu cổ C-14
          var pp=pick([85,80,70,60,45,40,35,30,25,15]),tt=5730*Math.log(100/pp)/LN2,w1=5730*Math.log(100/pp),w2=5730*100/pp,w3=5730*(100-pp)/50;
          q='Mẫu gỗ cổ có độ phóng xạ của đồng vị cacbon-14 (^{14}_{6}C) chỉ bằng '+pp+'% độ phóng xạ của một mẫu gỗ cùng loại và cùng khối lượng mới chặt. Chu kì bán rã của ^{14}_{6}C là 5730 năm. Tuổi của mẫu gỗ cổ xấp xỉ bao nhiêu năm?';
          var fy=function(x){return Math.round(x)+' năm'};
          o=[fy(tt),fy(w1),fy(w2),fy(w3)];sb={n:'C-14',T:5730};meta.sub='C-14';meta.T=5730;
          h='Độ phóng xạ H tỉ lệ với số hạt nhân N nên H/H_{0} = 2^{-t/T}. Giải ra t.';
          e='H/H_{0} = '+pp/100+' = 2^{-t/T} ⇒ t = T·ln(100/'+pp+')/ln2 = 5730·'+dec(Math.log(100/pp),3)+'/0,693 ≈ '+fy(tt)+'.';
          meta.p=pp;
        }
        var nums=o.map(firstNum);
        if(new Set(o).size!==4||new Set(nums).size!==4)continue;
        var pos=Math.floor(Math.random()*4),good=o[0],rest=o.slice(1);rest.splice(pos,0,good);
        return {t:q,o:rest,c:pos,h:h,e:e,meta:meta};
      }
      throw new Error('retest không sinh được đề');
    },

    TRAPS:[
      {t:'Bẫy 1: “Sau hai chu kì bán rã thì chất phóng xạ đã phân rã hết.”',
        w:'Nghĩ hai nửa ghép lại thành một khối.',
        f:'Mỗi chu kì chỉ một nửa số hạt đang còn lại phân rã. Sau 1T còn 1/2, sau 2T còn 1/4, sau 3T còn 1/8: số hạt giảm theo hàm mũ và về lí thuyết không bao giờ hết hẳn.'},
      {t:'Bẫy 2: “Đun nóng hay nén mạnh mẫu thì chất phóng xạ phân rã nhanh hơn.”',
        w:'Với phản ứng hoá học, nhiệt độ và áp suất ảnh hưởng đến tốc độ phản ứng, nên dễ suy ra điều tương tự.',
        f:'Chu kì bán rã chỉ phụ thuộc bản chất hạt nhân, không phụ thuộc nhiệt độ, áp suất hay lượng chất. Phân rã phóng xạ là quá trình tự phát trong hạt nhân.'},
      {t:'Bẫy 3: “Tia β⁻ là electron có sẵn trong hạt nhân bay ra.”',
        w:'Thấy electron bay ra từ hạt nhân nên nghĩ nó nằm sẵn trong đó.',
        f:'Hạt nhân chỉ chứa proton và neutron. Trong phân rã β⁻, một neutron biến thành proton, đồng thời sinh ra electron và phản nơtrinô; số khối giữ nguyên, Z tăng 1.'},
      {t:'Bẫy 4: “Sau đúng một chu kì, mẫu nào cũng còn đúng một nửa số hạt.”',
        w:'Công thức N = N_{0}·2^{-t/T} cho một con số cụ thể nên dễ tưởng đo được chính xác.',
        f:'Phân rã là ngẫu nhiên nên công thức cho giá trị trung bình. Với mẫu nhỏ (vài chục hạt) số hạt còn lại có thể lệch rõ so với một nửa; mẫu rất lớn mới cho kết quả sát lí thuyết.'}
    ],

    MORE:[
      'Phương pháp xác định tuổi bằng cacbon-14: cây sống hấp thụ CO_{2} nên tỉ lệ ^{14}C/^{12}C trong cây gần bằng tỉ lệ trong khí quyển; khi cây chết, ^{14}C không được bổ sung và giảm dần với chu kì 5730 năm. Đo độ phóng xạ còn lại, ta suy ra tuổi (dùng được đến cỡ vài chục nghìn năm).',
      'Iot-131 (chu kì bán rã khoảng 8,02 ngày) được dùng trong y học hạt nhân để chẩn đoán và điều trị bệnh tuyến giáp vì tuyến giáp hấp thụ iot; chu kì ngắn giúp chất này nhanh chóng giảm hoạt tính trong cơ thể.',
      'Thời gian sống trung bình của hạt nhân phóng xạ là τ = 1/λ = T/ln2 ≈ 1,44T. Đơn vị cũ của độ phóng xạ là curi: 1 Ci = 3,7×10^{10} Bq.'],

    TF:[
      {t:'Câu 1. Về bản chất và tính chất của các tia phóng xạ, hãy xét từng phát biểu sau:',
        s:[{t:'Tia α là dòng các hạt nhân ^{4}_{2}He và có thể bị một tờ giấy mỏng chặn lại.',v:true,
            e:'Đúng: tia α mang điện dương, khả năng xuyên thấu yếu, đi được vài cm trong không khí.'},
           {t:'Tia β⁻ là dòng electron, được sinh ra khi một neutron trong hạt nhân biến thành proton.',v:true,
            e:'Đúng: n → p + e⁻ + phản nơtrinô; electron không có sẵn trong hạt nhân.'},
           {t:'Tia γ là dòng hạt mang điện dương nên bị lệch về phía bản âm của tụ điện.',v:false,
            e:'Sai: tia γ là sóng điện từ có bước sóng rất ngắn, không mang điện nên không bị lệch trong điện trường.'},
           {t:'Trong buồng mây Wilson, vết của hạt α dài, mảnh và ngoằn ngoèo, còn vết của electron ngắn, thẳng và đậm.',v:false,
            e:'Sai: ngược lại. Hạt α nặng, ion hoá mạnh nên vết ngắn, thẳng, đậm; electron nhẹ nên vết mảnh, dài hơn và dễ bị lệch hướng.'}]},
      {t:'Câu 2. Về độ phóng xạ, chu kì bán rã và an toàn phóng xạ, hãy xét từng phát biểu sau:',
        s:[{t:'Hằng số phóng xạ λ liên hệ với chu kì bán rã T bởi hệ thức λ = ln2/T.',v:true,
            e:'Đúng: từ N = N_{0}e^{-λt} và N = N_{0}/2 khi t = T suy ra λT = ln2.'},
           {t:'Nung nóng mẫu hoặc đặt mẫu trong từ trường mạnh làm chu kì bán rã của nó giảm đi.',v:false,
            e:'Sai: chu kì bán rã không phụ thuộc điều kiện bên ngoài như nhiệt độ, áp suất hay từ trường.'},
           {t:'Đơn vị của độ phóng xạ là becơren (Bq), với 1 Bq bằng một phân rã trong một phút.',v:false,
            e:'Sai: 1 Bq bằng một phân rã trong một giây.'},
           {t:'Biển có kí hiệu ba cánh quạt trên nền vàng báo hiệu khu vực có chất phóng xạ hoặc bức xạ ion hoá, cần tuân thủ quy tắc an toàn.',v:true,
            e:'Đúng: đó là biển cảnh báo phóng xạ; khi thấy cần hạn chế thời gian ở lại, giữ khoảng cách và không tự ý lại gần nguồn.'}]}
    ]
  };
  window.LESSON.sim={TAU:TAU,SEED:SEED,N0S:N0S,remain:remain,theory:theory,inWin:inWin,SH:SH,rng:rng};
})();
