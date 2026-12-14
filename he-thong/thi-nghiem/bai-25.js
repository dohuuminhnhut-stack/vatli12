/* PHẦN MÃ của bài 25 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-25.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 25 – Vật lí 12: Bài tập về vật lí hạt nhân (tổng hợp Chương 4)
// Quy ước chữ: X_{sub}, X^{sup}. Nuclit viết ^{A}_{Z}X, nơtron ^{1}_{0}n, electron ^{0}_{-1}e, pôzitron ^{0}_{1}e.
(function(){
  // ---------- Số liệu ----------
  // Khối lượng NGUYÊN TỬ (u) lấy từ bảng khối lượng nguyên tử (OpenStax College Physics, Phụ lục A, theo NIST).
  // Khối lượng HẠT NHÂN = khối lượng nguyên tử − Z·m_e (bỏ qua năng lượng liên kết của electron), làm tròn 5 chữ số thập phân.
  var ME=0.00054858, MP=1.00728, MN=1.00866, UMEV=931.5;
  function r5(x){return Math.round(x*1e5)/1e5}
  var NUC=[ // theo thứ tự tăng dần của A
    {s:'H',  A:2,  Z:1,  at:2.014102},
    {s:'He', A:4,  Z:2,  at:4.002603},
    {s:'Li', A:6,  Z:3,  at:6.015121},
    {s:'Li', A:7,  Z:3,  at:7.016003},
    {s:'C',  A:12, Z:6,  at:12.000000},
    {s:'N',  A:14, Z:7,  at:14.003074},
    {s:'O',  A:16, Z:8,  at:15.994915},
    {s:'Fe', A:56, Z:26, at:55.934939},
    {s:'Co', A:60, Z:27, at:59.933819},
    {s:'U',  A:235,Z:92, at:235.043924},
    {s:'U',  A:238,Z:92, at:238.050784}];
  NUC.forEach(function(n){n.m=r5(n.at-n.Z*ME);n.N=n.A-n.Z;n.dm=n.Z*MP+n.N*MN-n.m;n.elk=n.dm*UMEV;n.eps=n.elk/n.A;n.name=n.s+'-'+n.A});
  // các hạt nhân dùng riêng trong câu đổi số (khối lượng hạt nhân, u)
  var MD=r5(2.014102-1*ME), MT=r5(3.016050-1*ME), MHE=NUC[1].m, MNEU=MN;
  var MRA=r5(226.025402-88*ME), MRN=r5(222.017570-86*ME);

  // ---------- Phản ứng ----------
  var RX=[
    {name:'Phóng xạ α',   short:'α: Ra-226',      L:[{c:1,A:226,Z:88,s:'Ra'}], R:[{c:1,A:222,Z:86,s:'Rn'},{c:1,A:4,Z:2,s:'He'}]},
    {name:'Phóng xạ β−',  short:'β−: C-14',       L:[{c:1,A:14,Z:6,s:'C'}],   R:[{c:1,A:14,Z:7,s:'N'},{c:1,A:0,Z:-1,s:'e'}]},
    {name:'Phóng xạ β+',  short:'β+: N-13',       L:[{c:1,A:13,Z:7,s:'N'}],   R:[{c:1,A:13,Z:6,s:'C'},{c:1,A:0,Z:1,s:'e'}]},
    {name:'Phân hạch',    short:'Phân hạch U-235',L:[{c:1,A:1,Z:0,s:'n'},{c:1,A:235,Z:92,s:'U'}], R:[{c:1,A:141,Z:56,s:'Ba'},{c:1,A:92,Z:36,s:'Kr'},{c:3,A:1,Z:0,s:'n'}]},
    {name:'Tổng hợp hạt nhân (nhiệt hạch)',short:'Nhiệt hạch D+T',L:[{c:1,A:2,Z:1,s:'H'},{c:1,A:3,Z:1,s:'H'}], R:[{c:1,A:4,Z:2,s:'He'},{c:1,A:1,Z:0,s:'n'}]}];
  function sum(side,k){return side.reduce(function(a,t){return a+t.c*t[k]},0)}

  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function sig(x,n){return String(Number(x.toPrecision(n))).replace('.',',')}
  function sci(x,n){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e),s=m.toFixed(n-1);if(parseFloat(s)>=10){e++;s=(x/Math.pow(10,e)).toFixed(n-1)}return s.replace('.',',')+'×10^{'+e+'}'}
  function minus(v){return v<0?'−'+(-v):String(v)}
  function frac(x){return Math.pow(2,-x)}

  // ---------- Vẽ ----------
  var TXT='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function tok(x,y,t){ // trả về [svg, độ rộng]
    var o='', w=0;
    if(t.c>1){o+='<text x="'+x+'" y="'+(y+5)+'" font-size="17" '+TXT+'>'+t.c+'</text>';w+=12}
    var a=String(t.A), z=minus(t.Z), nw=7*Math.max(a.length,z.length);
    o+='<text x="'+(x+w+nw)+'" y="'+(y-5)+'" font-size="12" text-anchor="end" '+TXT+'>'+a+'</text>';
    o+='<text x="'+(x+w+nw)+'" y="'+(y+9)+'" font-size="12" text-anchor="end" '+TXT+'>'+z+'</text>';
    o+='<text x="'+(x+w+nw+2)+'" y="'+(y+6)+'" font-size="18" font-weight="700" '+TXT+'>'+t.s+'</text>';
    w+=nw+2+11*t.s.length+2;
    return [o,w];
  }
  function eqSvg(rx,y,W){W=W||450;
    var parts=[],i;
    function side(arr){arr.forEach(function(t,j){if(j)parts.push({op:'+'});parts.push({t:t})})}
    side(rx.L);parts.push({op:'→'});side(rx.R);
    parts.forEach(function(p){p.w=p.op?(p.op==='+'?24:36):null});
    // đo trước
    var tmp=0;parts.forEach(function(p){if(p.t){var r=tok(0,0,p.t);p.w=r[1]}tmp+=p.w});
    var sc=Math.min(1,(W-8)/tmp), x=(W-tmp*sc)/2/sc, o='';
    parts.forEach(function(p){
      if(p.op)o+='<text x="'+(x+p.w/2)+'" y="'+(y+6)+'" font-size="18" text-anchor="middle" '+TXT+'>'+p.op+'</text>';
      else o+=tok(x,y,p.t)[0];
      x+=p.w});
    return sc<1?'<g transform="translate('+(W/2)+','+y+') scale('+sc.toFixed(3)+') translate('+(-W/2)+','+(-y)+')">'+o+'</g>':o;
  }
  function labelStyle(){return TXT}

  window.LESSON = {
    id:'VL12-B25', total:10, MINTH:9,
    title:'Bài 25: Bài tập về vật lí hạt nhân',
    grade:'Vật lí 12 · Chương 4. Vật lí hạt nhân',
    yccd:[
      "Trình bày được nội dung kiến thức của phần Vật lí hạt nhân: Cấu trúc hạt nhân, phóng xạ và ứng dụng công nghiệp hạt nhân.",
      "Áp dụng các nội dung kiến thức để giải các bài tập ví dụ và bài tập."],
    cond:'Dùng khối lượng HẠT NHÂN làm tròn 5 chữ số thập phân; m_{p} = 1,00728 u, m_{n} = 1,00866 u, 1 u = 931,5 MeV/c². Phản ứng β bỏ qua phản nơtrinô/nơtrinô. Đồ thị ε theo A chỉ gồm 11 hạt nhân trong bảng.',
    closer:'Bài tập hạt nhân: cân A, cân Z, rồi mới dám cân năng lượng.',

    // ---------- Phòng thí nghiệm: ba bảng của chương, mỗi bảng một thanh trượt ----------
    lab:{
      sliders:[
        {k:'rx',label:'Phản ứng hạt nhân',min:0,max:4,step:1,val:0,fmt:function(v){return RX[v].short}},
        {k:'nuc',label:'Hạt nhân (đồ thị ε theo A)',min:0,max:NUC.length-1,step:1,val:0,fmt:function(v){return NUC[v].name}},
        {k:'x',label:'Thời gian t chia chu kì bán rã T',min:0,max:6,step:0.25,val:0,fmt:function(v){return dec(v,2)+' T'}}],
      vb:'0 0 380 372',
      anim:false,
      svg:function(s){
        var rx=RX[s.rx], n=NUC[s.nuc], o='';
        var hd='font-size="13" font-weight="700" style="fill:var(--svg-label)"';
        var LB='font-size="13" style="fill:var(--svg-label)"';
        // --- Bảng 1: bảo toàn A và Z
        o+='<text x="4" y="15" '+hd+'>1. '+rx.name+': bảo toàn A và Z</text>';
        o+=eqSvg(rx,46,380);
        var sAL=sum(rx.L,'A'),sAR=sum(rx.R,'A'),sZL=sum(rx.L,'Z'),sZR=sum(rx.R,'Z');
        o+='<text x="190" y="72" '+LB+' text-anchor="middle">Σ A: '+sAL+' (vế trái) = '+sAR+' (vế phải) ✓</text>';
        o+='<text x="190" y="89" '+LB+' text-anchor="middle">Σ Z: '+minus(sZL)+' (vế trái) = '+minus(sZR)+' (vế phải) ✓</text>';
        o+='<line x1="4" y1="97" x2="376" y2="97" style="stroke:var(--svg-box)" stroke-width="1" stroke-opacity=".5"/>';
        // --- Bảng 2: ε theo A
        o+='<text x="4" y="113" '+hd+'>2. Năng lượng liên kết riêng ε theo A</text>';
        var X0=36,X1=368,YB=216,UY=10.8, px=function(A){return X0+A*(X1-X0)/250}, py=function(e){return YB-e*UY};
        o+='<line x1="'+X0+'" y1="122" x2="'+X0+'" y2="'+YB+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        o+='<line x1="'+X0+'" y1="'+YB+'" x2="'+X1+'" y2="'+YB+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        [0,2,4,6,8].forEach(function(e){
          o+='<text x="'+(X0-5)+'" y="'+(py(e)+4)+'" '+LB+' text-anchor="end">'+e+'</text>';
          if(e)o+='<line x1="'+X0+'" y1="'+py(e)+'" x2="'+X1+'" y2="'+py(e)+'" style="stroke:var(--svg-box)" stroke-width=".5" stroke-dasharray="2 4" stroke-opacity=".6"/>'});
        [0,50,100,150,200,250].forEach(function(A){o+='<text x="'+Math.min(px(A),X1-6)+'" y="231" '+LB+' text-anchor="middle">'+A+'</text>'});
        o+='<text x="'+((X0+X1)/2)+'" y="246" '+LB+' text-anchor="middle">A (số khối) · trục đứng: ε (MeV/nuclôn)</text>';
        o+='<polyline points="'+NUC.map(function(q){return px(q.A).toFixed(1)+','+py(q.eps).toFixed(1)}).join(' ')+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5" stroke-opacity=".7"/>';
        NUC.forEach(function(q,i){if(i!==s.nuc)o+='<circle cx="'+px(q.A).toFixed(1)+'" cy="'+py(q.eps).toFixed(1)+'" r="3.5" style="fill:var(--svg-box);stroke:var(--svg-stroke)" stroke-width="1"/>'});
        var cx=px(n.A), cy=py(n.eps), lab=n.name+': ε = '+dec(n.eps,2), up=n.eps<5, ly=up?cy-12:cy+24;
        var anc=cx-70<X0?'start':cx+70>X1?'end':'middle', lx=anc==='start'?cx+12:anc==='end'?cx-12:cx;
        if(anc==='start')ly=cy+5; if(anc==='end')ly=cy+5;
        o+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="7" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        o+='<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" font-size="14" font-weight="700" text-anchor="'+anc+'" '+TXT+'>'+lab+'</text>';
        o+='<line x1="4" y1="254" x2="376" y2="254" style="stroke:var(--svg-box)" stroke-width="1" stroke-opacity=".5"/>';
        // --- Bảng 3: phóng xạ
        o+='<text x="4" y="270" '+hd+'>3. Phóng xạ: N/N<tspan baseline-shift="sub" font-size="10">0</tspan> = 2<tspan baseline-shift="super" font-size="10">−t/T</tspan></text>';
        var Y1=286,YB3=344,QX=function(x){return X0+x*(X1-X0)/6}, QY=function(v){return YB3-v*(YB3-Y1)};
        o+='<line x1="'+X0+'" y1="'+(Y1-4)+'" x2="'+X0+'" y2="'+YB3+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        o+='<line x1="'+X0+'" y1="'+YB3+'" x2="'+X1+'" y2="'+YB3+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        [[1,'100%'],[0.5,'50%'],[0.25,''],[0.125,'12,5%']].forEach(function(p){
          if(p[1])o+='<text x="'+(X0-4)+'" y="'+(QY(p[0])+(p[0]===0.125?9:p[0]===1?9:4))+'" '+LB+' text-anchor="end">'+p[1]+'</text>';
          o+='<line x1="'+X0+'" y1="'+QY(p[0])+'" x2="'+X1+'" y2="'+QY(p[0])+'" style="stroke:var(--svg-box)" stroke-width=".5" stroke-dasharray="2 4" stroke-opacity=".6"/>'});
        for(var i=0;i<=6;i++)o+='<text x="'+QX(i)+'" y="359" '+LB+' text-anchor="middle">'+i+'</text>';
        o+='<text x="'+((X0+X1)/2)+'" y="371" '+LB+' text-anchor="middle">t / T (số chu kì bán rã)</text>';
        var pts=[];for(var j=0;j<=60;j++){var xx=j/10;pts.push(QX(xx).toFixed(1)+','+QY(frac(xx)).toFixed(1))}
        o+='<polyline points="'+pts.join(' ')+'" fill="none" style="stroke:var(--main)" stroke-width="2.5"/>';
        var fx=QX(s.x), fy=QY(frac(s.x));
        o+='<line x1="'+fx.toFixed(1)+'" y1="'+fy.toFixed(1)+'" x2="'+fx.toFixed(1)+'" y2="'+YB3+'" style="stroke:var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>';
        o+='<circle cx="'+fx.toFixed(1)+'" cy="'+fy.toFixed(1)+'" r="6.5" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
        var pl=dec(frac(s.x)*100,frac(s.x)*100>=10?1:2)+'%', lx3=s.x>4.4?fx-10:fx+10, ly3=frac(s.x)>0.7?fy+22:fy-10;
        o+='<text x="'+lx3.toFixed(1)+'" y="'+ly3.toFixed(1)+'" font-size="14" font-weight="700" text-anchor="'+(s.x>4.4?'end':'start')+'" '+TXT+'>còn '+pl+'</text>';
        return '<svg viewBox="0 0 380 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ba bảng tổng kết chương: bảo toàn A và Z, năng lượng liên kết riêng theo số khối, quy luật phóng xạ">'+o+'</svg>';
      },
      out:function(s){
        var rx=RX[s.rx], n=NUC[s.nuc], f=frac(s.x);
        return '<b>'+rx.name+'</b>: Σ A = '+sum(rx.L,'A')+' → '+sum(rx.R,'A')+'; Σ Z = '+minus(sum(rx.L,'Z'))+' → '+minus(sum(rx.R,'Z'))+' (A và Z đều được bảo toàn)'+
          '<br><b>'+n.name+'</b>: Z = '+n.Z+', N = '+n.N+', Δm = '+dec(n.dm,5)+' u, E_{lk} = '+dec(n.elk,1)+' MeV, ε = <b>'+dec(n.eps,2)+' MeV/nuclôn</b>'+
          '<br>t = '+dec(s.x,2)+' T: còn lại N/N_{0} = 2^{−'+dec(s.x,2)+'} = <b>'+dec(f*100,f*100>=10?1:2)+'%</b>, đã phân rã '+dec((1-f)*100,f*100>=10?1:2)+'%'+
          '<br><small style="color:var(--muted)">Ba bảng độc lập: mỗi thanh trượt điều khiển một bảng. Hình chỉ gồm 11 hạt nhân của bảng nên đường nối chỉ để dễ nhìn xu hướng.</small>';
      }
    },
    model:{NUC:NUC,RX:RX,MP:MP,MN:MN,UMEV:UMEV,ME:ME,MD:MD,MT:MT,MHE:MHE,MRA:MRA,MRN:MRN},

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: trong ba hạt nhân ^{4}_{2}He, ^{56}_{26}Fe và ^{235}_{92}U, hạt nhân nào có năng lượng liên kết riêng ε lớn nhất?',
        o:['U-235, vì có nhiều nuclôn nhất nên liên kết mạnh nhất','Fe-56, vì nằm gần đỉnh đường cong ε theo A','He-4, vì là hạt nhân nhẹ rất bền vững','Ba hạt nhân có ε xấp xỉ bằng nhau'],c:1,
        h:'Hãy nhớ đường cong ε theo A: tăng nhanh, đạt cực đại, rồi giảm chậm.',
        e:'Fe-56 có ε ≈ 8,79 MeV/nuclôn; He-4 khoảng 7,07; U-235 khoảng 7,59. Đường cong ε theo A đạt cực đại ở vùng A khoảng 50 đến 60.',
        r:{t:'U-235 có năng lượng liên kết E_{lk} ≈ 1784 MeV, lớn hơn nhiều Fe-56 (≈ 492 MeV). Vì sao ε của U-235 lại nhỏ hơn?',
          o:['Vì ε = E_{lk}/A: U-235 có A rất lớn nên mỗi nuclôn chỉ chịu liên kết trung bình nhỏ hơn',
             'Vì ε là năng lượng liên kết riêng của các prôtôn, mà U-235 có ít prôtôn',
             'Vì U-235 có khối lượng lớn hơn nên độ hụt khối của nó nhỏ hơn Fe-56',
             'Vì U-235 là hạt nhân phóng xạ nên không có năng lượng liên kết'],c:0}},
      {t:'Hạt nhân ^{218}_{84}Po phóng xạ α, hạt nhân con tạo thành lại phóng xạ β^{-}. Hạt nhân sau cùng có số khối A và số prôtôn Z là bao nhiêu?',
        o:['A = 214, Z = 82','A = 216, Z = 83','A = 214, Z = 83','A = 214, Z = 81'],c:2,
        h:'Phóng xạ α làm A giảm 4, Z giảm 2. Phóng xạ β^{-} giữ A, tăng Z thêm 1.',
        e:'^{218}_{84}Po → ^{214}_{82}Pb + ^{4}_{2}He, rồi ^{214}_{82}Pb → ^{214}_{83}Bi + ^{0}_{-1}e. Hạt nhân cuối là ^{214}_{83}Bi: A = 214, Z = 83.'},
      {t:'Một chất phóng xạ có chu kì bán rã 8 ngày. Sau 24 ngày, phần trăm số hạt nhân ban đầu đã phân rã là bao nhiêu?',
        o:['12,5%','75%','37,5%','87,5%'],c:3,
        h:'24 ngày bằng mấy chu kì? Mỗi chu kì số hạt còn lại giảm một nửa; câu hỏi hỏi phần đã phân rã.',
        e:'24 ngày = 3 chu kì nên còn lại 2^{-3} = 1/8 = 12,5%; đã phân rã 100% − 12,5% = 87,5%.'},
      {t:'Mỗi phân hạch của U-235 toả khoảng 200 MeV. Lấy 1 MeV = 1,6×10^{-13} J, N_{A} = 6,02×10^{23} mol^{-1}. Năng lượng toả ra khi 1 g U-235 phân hạch hết gần nhất với giá trị nào?',
        o:['5,1×10^{23} J','8,2×10^{10} J','8,2×10^{4} J','1,9×10^{13} J'],c:1,
        h:'Số hạt nhân trong 1 g là (1/235)·N_{A}; nhớ đổi MeV sang J.',
        e:'Số hạt nhân = 6,02×10^{23}/235 ≈ 2,56×10^{21}. Năng lượng = 2,56×10^{21}×200×1,6×10^{-13} ≈ 8,2×10^{10} J.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Ở bảng 2, hạt nhân nào bền vững nhất? Kéo thanh “Hạt nhân” tới hạt nhân có năng lượng liên kết riêng ε lớn nhất trong 11 hạt nhân của bảng (nhìn điểm cao nhất trên đồ thị).',
        start:{nuc:0},h:'Điểm cao nhất của đồ thị nằm ở vùng số khối khoảng 50 đến 60.',
        ok:function(s){return NUC[s.nuc].eps>=8.77},
        d:'Fe-56 có ε ≈ 8,79 MeV/nuclôn, lớn nhất trong bảng.',
        k:'ε càng lớn thì hạt nhân càng bền vững. Đường cong ε theo A đạt cực đại ở A khoảng 56 đến 60 (Fe, Ni): tổng hợp hạt nhân rất nhẹ hay phân hạch hạt nhân rất nặng đều tạo hạt nhân có ε lớn hơn nên toả năng lượng.'},
      {t:'Nhiệm vụ 2: Ở bảng 1, hãy chọn phản ứng là phóng xạ β^{-}: hạt nhân con có cùng số khối với hạt nhân mẹ nhưng điện tích Z lớn hơn 1 đơn vị. Đối chiếu Σ A và Σ Z của hai vế.',
        start:{rx:0},h:'Trong β^{-} hạt nhân con có A không đổi; hạt phát ra là electron (A = 0, Z = −1).',
        ok:function(s){return s.rx===1},
        d:'C-14 phóng xạ β^{-} thành N-14: A giữ nguyên 14, Z từ 6 lên 7.',
        k:'Mọi phản ứng hạt nhân bảo toàn số khối A và điện tích Z. Phóng xạ α: A giảm 4, Z giảm 2. Phóng xạ β^{-}: A không đổi, Z tăng 1 (một nơtron thành prôtôn). Phóng xạ β^{+}: A không đổi, Z giảm 1.'},
      {t:'Nhiệm vụ 3: Ở bảng 3, kéo thanh thời gian để số hạt nhân chưa phân rã còn từ 10% đến 15% số ban đầu (khoảng 1/8). Nhìn điểm vàng trên đường cong.',
        start:{x:0},h:'Mỗi chu kì bán rã số hạt còn lại giảm một nửa: 1/2, 1/4, 1/8, ...',
        ok:function(s){var f=frac(s.x);return f>=0.10-1e-9&&f<=0.15+1e-9},
        d:'Sau khoảng 3 chu kì bán rã còn lại khoảng 12,5%.',
        k:'Quy luật phóng xạ: N = N_{0}·2^{-t/T}. Sau mỗi chu kì bán rã, số hạt nhân chưa phân rã giảm một nửa; sau 3 chu kì còn 1/8. Đường cong giảm dần nhưng không bao giờ về 0 sau một số nguyên chu kì.'}
    ],

    // ---------- Kiểm tra lại: đổi số, nhiều bước ----------
    retest:function(){
      function ri(a){return a[Math.floor(Math.random()*a.length)]}
      function pick3(arr){var a=arr.slice(),r=[];while(r.length<3)r.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return r}
      function first(s){var m=/-?\d+(?:,\d+)?/.exec(s);return m?m[0]:s}
      var NA=6.02e23, MEV=1.6e-13, pick=Math.random(), tries=0, res, f;
      do{
        tries++;
        if(pick<0.3){
          // E1: ε từ khối lượng hạt nhân
          var q=ri([NUC[1],NUC[3],NUC[5],NUC[7],NUC[8],NUC[9],NUC[10]]);
          var elk=q.dm*UMEV, eps=elk/q.A;
          var wr=[elk, elk/q.Z, (q.Z*(MP+MN)-q.m)*UMEV/q.A, (q.A*MP-q.m)*UMEV/q.A];
          f=function(x){return sig(x,3)+' MeV/nuclôn'};
          var ix=pick3([0,1,2,3]);
          res={t:'Hạt nhân ^{'+q.A+'}_{'+q.Z+'}'+q.s+' có khối lượng '+dec(q.m,5)+' u. Cho m_{p} = 1,00728 u; m_{n} = 1,00866 u; 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của hạt nhân này gần nhất với giá trị nào?',
            o:[f(eps)].concat(ix.map(function(i){return f(wr[i])})),c:0,
            h:'Tính số nơtron N = A − Z, độ hụt khối Δm, năng lượng liên kết rồi chia cho số nuclôn.',
            e:'N = '+q.A+' − '+q.Z+' = '+q.N+'. Δm = '+q.Z+'×1,00728 + '+q.N+'×1,00866 − '+dec(q.m,5)+' = '+dec(q.dm,5)+' u. E_{lk} = Δm·931,5 = '+dec(elk,1)+' MeV. ε = E_{lk}/A = '+f(eps)+'.',
            meta:{v:'E1',A:q.A,Z:q.Z,sym:q.s,m:q.m}};
        }else if(pick<0.55){
          // E2: độ phóng xạ còn lại
          var I=ri([{n:'Co-60',T:5.27,u:'năm',ts:[10,15,20,25,40]},{n:'Sr-90',T:28.8,u:'năm',ts:[10,20,40,50,60]},{n:'Cs-137',T:30.2,u:'năm',ts:[10,20,40,50,60]},
                    {n:'I-131',T:8.02,u:'ngày',ts:[10,20,30,40,50]},{n:'P-32',T:14.3,u:'ngày',ts:[10,20,30,40,50]},{n:'Tc-99m',T:6.01,u:'giờ',ts:[10,12,18,24,30]}]);
          var t=ri(I.ts), H0=ri([400,500,800,1200,2000]), x=t/I.T, H=H0*frac(x);
          var wr2=[H0*(1-frac(x)), H0*Math.pow(2,-1/x), H0*Math.exp(-x)];
          f=function(v){return sig(v,3)+' kBq'};
          res={t:'Mẫu '+I.n+' có chu kì bán rã '+String(I.T).replace('.',',')+' '+I.u+'. Độ phóng xạ ban đầu của mẫu là '+H0+' kBq. Sau '+t+' '+I.u+' độ phóng xạ của mẫu gần nhất với giá trị nào?',
            o:[f(H)].concat(wr2.map(f)),c:0,
            h:'Tính t/T trước, rồi dùng H = H_{0}·2^{-t/T}. Chú ý phân biệt độ phóng xạ còn lại và phần đã mất.',
            e:'t/T = '+t+'/'+String(I.T).replace('.',',')+' = '+sig(x,4)+'. H = '+H0+'×2^{-'+sig(x,4)+'} = '+sig(frac(x),4)+'×'+H0+' ≈ '+f(H)+'.',
            meta:{v:'E2',T:I.T,t:t,H0:H0,iso:I.n}};
        }else if(pick<0.7){
          // E3: số hạt α và β- trong chuỗi phóng xạ
          var C=ri([{A:238,Z:92,s:'U',A2:206,Z2:82},{A:232,Z:90,s:'Th',A2:208,Z2:82},{A:235,Z:92,s:'U',A2:207,Z2:82}]);
          var xa=(C.A-C.A2)/4, yb=C.Z2-C.Z+2*xa;
          var xh=(C.A-C.A2)/2, yh=C.Z2-C.Z+2*xh;
          var g=function(y,xx){return y+' hạt β^{-} và '+xx+' hạt α'};
          var cand=[g(yb,xa),g(xa,yb),g(yh,xh),g(C.Z-C.Z2,xa)];
          res={t:'Hạt nhân ^{'+C.A+'}_{'+C.Z+'}'+C.s+' biến đổi thành hạt nhân bền ^{'+C.A2+'}_{'+C.Z2+'}Pb sau một chuỗi các phóng xạ α và β^{-} liên tiếp. Số hạt β^{-} và số hạt α phát ra trong cả chuỗi lần lượt là bao nhiêu?',
            o:[cand[0],cand[1],cand[2],cand[3]],c:0,
            h:'Dùng số khối để tìm số hạt α, rồi dùng điện tích để tìm số hạt β^{-}.',
            e:'Số khối: '+C.A+' − '+C.A2+' = 4x nên x = '+xa+'. Điện tích: '+C.Z+' − 2×'+xa+' + y = '+C.Z2+' nên y = '+yb+'. Vậy '+g(yb,xa)+'.',
            meta:{v:'E3',A:C.A,Z:C.Z,A2:C.A2,Z2:C.Z2}};
        }else if(pick<0.87){
          // E4: nhiệt hạch D + T: năng lượng của m gam He-4
          var mg=ri([1,2,5,10]);
          var Q=(MD+MT-MHE-MNEU)*UMEV, E=mg/4*NA*Q*MEV;
          var Qb=(MD+MT-MHE)*UMEV, wr4=[E*4, E*4/5, mg/4*NA*Qb*MEV];
          f=function(v){return sci(v,2)+' J'};
          res={t:'Phản ứng ^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n có khối lượng hạt nhân: m_{D} = '+dec(MD,5)+' u; m_{T} = '+dec(MT,5)+' u; m_{He} = '+dec(MHE,5)+' u; m_{n} = '+dec(MNEU,5)+' u. Lấy 1 u = 931,5 MeV/c², 1 MeV = 1,6×10^{-13} J, N_{A} = 6,02×10^{23} mol^{-1}, khối lượng mol của He-4 là 4 g/mol. Năng lượng toả ra khi tổng hợp được '+mg+' g He-4 gần nhất với giá trị nào?',
            o:[f(E)].concat(wr4.map(f)),c:0,
            h:'Tính năng lượng của một phản ứng từ độ hụt khối, rồi nhân với số hạt nhân He-4 trong khối lượng đã cho.',
            e:'Δm = '+dec(MD+MT-MHE-MNEU,5)+' u nên Q = '+dec(Q,2)+' MeV. Số hạt nhân He-4 = '+mg+'/4×6,02×10^{23} = '+sci(mg/4*NA,3)+'. E = '+sci(mg/4*NA,3)+'×'+dec(Q,2)+'×1,6×10^{-13} ≈ '+f(E)+'.',
            meta:{v:'E4',m:mg}};
        }else{
          // E5: năng lượng phân rã α của Ra-226
          var Qa=(MRA-MRN-MHE)*UMEV, wr5=[-Qa,(MRA-MRN-MHE),(MRA-MRN)*UMEV];
          f=function(v){return sig(v,3)+' MeV'};
          res={t:'Hạt nhân ^{226}_{88}Ra phóng xạ α thành ^{222}_{86}Rn theo phương trình ^{226}_{88}Ra → ^{222}_{86}Rn + ^{4}_{2}He. Khối lượng hạt nhân: m_{Ra} = '+dec(MRA,5)+' u; m_{Rn} = '+dec(MRN,5)+' u; m_{He} = '+dec(MHE,5)+' u. Lấy 1 u = 931,5 MeV/c². Năng lượng toả ra trong một phân rã gần nhất với giá trị nào?',
            o:[f(Qa)].concat(wr5.map(f)),c:0,
            h:'Năng lượng toả ra bằng (tổng khối lượng trước − tổng khối lượng sau)·931,5; kiểm tra dấu và đơn vị.',
            e:'Δm = '+dec(MRA,5)+' − '+dec(MRN,5)+' − '+dec(MHE,5)+' = '+dec(MRA-MRN-MHE,5)+' u > 0 nên phản ứng toả năng lượng: Q = '+dec(MRA-MRN-MHE,5)+'×931,5 ≈ '+f(Qa)+'.',
            meta:{v:'E5'}};
        }
        var seen={},ok=true;res.o.forEach(function(x){var k=first(x);if(seen[k])ok=false;seen[k]=1});
        if(ok)break;
      }while(tries<40);
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Hạt nhân có năng lượng liên kết E_{lk} lớn hơn thì bền hơn.”',
        w:'Thấy E_{lk} lớn là nghĩ liên kết mạnh, quên rằng hạt nhân nặng có nhiều nuclôn hơn.',
        f:'Độ bền vững do năng lượng liên kết riêng ε = E_{lk}/A quyết định. U-235 có E_{lk} ≈ 1784 MeV lớn hơn Fe-56 (≈ 492 MeV) nhưng ε của U-235 (≈ 7,59 MeV/nuclôn) nhỏ hơn của Fe-56 (≈ 8,79 MeV/nuclôn), nên Fe-56 bền hơn.'},
      {t:'Bẫy 2: “Sau hai chu kì bán rã, chất phóng xạ đã phân rã hết.”',
        w:'Nghĩ mỗi chu kì phân rã được một nửa của lượng ban đầu, nên hai chu kì là hết.',
        f:'Mỗi chu kì chỉ phân rã một nửa lượng còn lại. Sau 1 chu kì còn 1/2, sau 2 chu kì còn 1/4, sau 3 chu kì còn 1/8, và số hạt nhân chưa phân rã giảm dần mà không về 0 sau một số nguyên chu kì.'},
      {t:'Bẫy 3: “Phản ứng hạt nhân bảo toàn khối lượng.”',
        w:'Nhớ định luật bảo toàn khối lượng của hoá học.',
        f:'Phản ứng hạt nhân bảo toàn số khối A, điện tích Z, năng lượng toàn phần và động lượng. Tổng khối lượng nghỉ của các hạt không bảo toàn: độ giảm khối lượng Δm tương ứng với năng lượng toả ra theo E = Δm·c².'},
      {t:'Bẫy 4: “Phóng xạ γ biến hạt nhân thành nguyên tố khác.”',
        w:'Nghĩ mọi tia phóng xạ đều làm đổi hạt nhân như tia α hay β.',
        f:'Phóng xạ γ không làm đổi A và Z: hạt nhân chỉ chuyển từ mức năng lượng kích thích về mức thấp hơn và phát ra phôtôn năng lượng cao. Tia γ thường đi kèm sau phóng xạ α hoặc β.'}
    ],

    MORE:[
      'Hạt nhân có ε lớn nhất thực ra là Ni-62 (khoảng 8,79 MeV/nuclôn), nhỉnh hơn Fe-56 một chút; trong bảng 11 hạt nhân ở bài này Fe-56 là lớn nhất.',
      'Trong phóng xạ β^{-}, một nơtron trong hạt nhân biến thành prôtôn, đồng thời phát ra electron và một phản nơtrinô; bài này bỏ qua phản nơtrinô vì không ảnh hưởng đến việc cân bằng A và Z.',
      'Khi tính độ hụt khối cần dùng khối lượng hạt nhân. Nếu bảng cho khối lượng nguyên tử thì phải trừ khối lượng electron (Z·m_{e}), hoặc dùng khối lượng nguyên tử hiđrô thay cho prôtôn; các cách làm đúng cho cùng kết quả.',
      'Với một bài nhiều bước, nên đi theo trình tự: (1) viết phương trình và cân bằng A, Z; (2) tính độ hụt khối hoặc số chu kì bán rã; (3) đổi đơn vị (u sang MeV, MeV sang J, ngày sang giây); (4) kiểm tra dấu và bậc độ lớn của kết quả.'],

    // ---------- Đúng/sai ----------
    TF:[
      {t:'Câu 1. Xét phản ứng phân hạch ^{1}_{0}n + ^{235}_{92}U → ^{141}_{56}Ba + ^{92}_{36}Kr + 3^{1}_{0}n:',
        s:[{t:'Tổng số khối của hai vế đều bằng 236 và tổng điện tích hai vế đều bằng 92 (tính theo đơn vị điện tích nguyên tố).',v:true,
            e:'Đúng: 1 + 235 = 141 + 92 + 3×1 = 236 và 0 + 92 = 56 + 36 + 0 = 92.'},
           {t:'Ba-141 và Kr-92 có ε lớn hơn U-235, nên tổng khối lượng các hạt sau phản ứng lớn hơn trước và phản ứng thu năng lượng.',v:false,
            e:'Sai ở vế sau: ε lớn hơn nghĩa là bền hơn, tổng khối lượng sau phản ứng nhỏ hơn nên phản ứng toả năng lượng.'},
           {t:'Phản ứng toả năng lượng vì tổng khối lượng các hạt sau phản ứng nhỏ hơn tổng khối lượng các hạt trước phản ứng.',v:true,
            e:'Đúng: độ giảm khối lượng Δm chuyển thành năng lượng toả ra theo E = Δm·c².'},
           {t:'Đây là phản ứng nhiệt hạch vì nó tạo ra nhiều nơtron hơn số nơtron ban đầu.',v:false,
            e:'Sai: đây là phản ứng phân hạch (hạt nhân nặng vỡ thành hai hạt nhân trung bình), không phải nhiệt hạch (hạt nhân nhẹ hợp lại).'}]},
      {t:'Câu 2. Một mẫu Co-60 có chu kì bán rã T = 5,27 năm:',
        s:[{t:'Sau 5,27 năm, số hạt nhân Co-60 chưa phân rã còn một nửa số ban đầu.',v:true,
            e:'Đúng: đó chính là định nghĩa của chu kì bán rã.'},
           {t:'Sau 10,54 năm mẫu đã phân rã hết.',v:false,
            e:'Sai: 10,54 năm là 2 chu kì nên còn lại 1/4 số hạt nhân ban đầu.'},
           {t:'Hằng số phóng xạ của Co-60 là λ = ln2/T ≈ 0,13 năm^{-1}.',v:true,
            e:'Đúng: 0,693/5,27 ≈ 0,1315 năm^{-1}.'},
           {t:'Sau 15,81 năm, độ phóng xạ của mẫu còn 3/8 độ phóng xạ ban đầu.',v:false,
            e:'Sai: 15,81 năm là 3 chu kì nên H = H_{0}·2^{-3} = H_{0}/8, không phải 3/8.'}]}
    ]
  };
})();
