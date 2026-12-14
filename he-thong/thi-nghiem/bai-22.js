/* PHẦN MÃ của bài 22 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-22.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 22 – Vật lí 12: Phản ứng hạt nhân và năng lượng liên kết
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ. Kí hiệu hạt nhân viết ^{A}_{Z}X.
// Quy ước khối lượng: m(hạt nhân) = M(nguyên tử, NIST) − Z·m_e (bỏ qua năng lượng liên kết electron); u = 931,5 MeV/c².
(function(){
  var ME=0.000548579909, MP=1.007276467, MN=1.00866491595, U=931.5;   // u (CODATA 2018)
  // khối lượng NGUYÊN TỬ (u) theo NIST: [Z, N, M]
  var NUC={
    'H-2':[1,1,2.01410177812],'H-3':[1,2,3.0160492779],'He-3':[2,1,3.0160293201],'He-4':[2,2,4.00260325413],
    'Li-6':[3,3,6.0151228874],'Li-7':[3,4,7.0160034366],'Be-9':[4,5,9.012183065],
    'C-12':[6,6,12],'C-13':[6,7,13.00335483507],'C-14':[6,8,14.0032419884],
    'N-13':[7,6,13.00573861],'N-14':[7,7,14.00307400443],'O-16':[8,8,15.99491461957],'O-17':[8,9,16.9991317565],
    'Ne-20':[10,10,19.9924401762],'Mg-24':[12,12,23.985041697],'Si-30':[14,16,29.973770136],'Ca-40':[20,20,39.962590863],
    'Fe-56':[26,30,55.93493633],'Kr-94':[36,58,93.934140],'Ba-139':[56,83,138.9088411],
    'Pb-206':[82,124,205.9744657],'Po-210':[84,126,209.9828741],'Rn-222':[86,136,222.0175782],'Ra-226':[88,138,226.0254103],
    'U-235':[92,143,235.0439301],'U-238':[92,146,238.0507884]};
  function sym(k){return k.split('-')[0]}
  function massNum(k){var d=NUC[k];return d[0]+d[1]}
  function mNuc(k){var d=NUC[k];return d[2]-d[0]*ME}                       // khối lượng hạt nhân (u)
  function dm(k){var d=NUC[k];return d[0]*MP+d[1]*MN-mNuc(k)}                // độ hụt khối (u)
  function Elk(k){return dm(k)*U}                                           // MeV
  function eps(k){return Elk(k)/massNum(k)}                                 // MeV/nucleon
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function d5(x){return Math.round(x*1e5)/1e5}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function sci(x,u){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);if(Math.round(m*100)/100>=10){m/=10;e++}return dec(m,2)+'×10^{'+e+'}'+(u?' '+u:'')}

  // Các hạt có thể là hạt "X" chưa biết: [id, A, Z, kí hiệu hiển thị, khối lượng hạt (u), nhãn thanh trượt]
  var CAND=[
    {id:'n', A:1,Z:0, s:'n',  m:MN,      lab:'nơtron ¹₀n'},
    {id:'p', A:1,Z:1, s:'p',  m:MP,      lab:'prôtôn ¹₁p'},
    {id:'D', A:2,Z:1, s:'H',  m:2.01410177812-ME, lab:'đơteri ²₁H'},
    {id:'T', A:3,Z:1, s:'H',  m:3.0160492779-ME,  lab:'triti ³₁H'},
    {id:'h3',A:3,Z:2, s:'He', m:3.0160293201-2*ME,lab:'heli-3 ³₂He'},
    {id:'a', A:4,Z:2, s:'He', m:4.00260325413-2*ME,lab:'hạt α ⁴₂He'},
    {id:'e-',A:0,Z:-1,s:'e',  m:ME,      lab:'electron ⁰₋₁e'},
    {id:'e+',A:0,Z:1, s:'e',  m:ME,      lab:'pôzitron ⁰₊₁e'},
    {id:'g', A:0,Z:0, s:'γ',  m:0,       lab:'phôtôn γ'}];
  // Sáu phản ứng. L: chất phản ứng, Rt: sản phẩm đã biết, xc: hệ số của hạt X chưa biết, x: chỉ số đáp án đúng trong CAND, nu: hạt nơtrinô đi kèm (chỉ để ghi)
  var RX=[
    {name:'¹⁴N + α → ¹⁷O + X',        L:[['N-14',1],['He-4',1]], Rt:[['O-17',1]], xc:1, x:1, nu:'', kind:'phản ứng hạt nhân nhân tạo'},
    {name:'²²⁶Ra → ²²²Rn + X',        L:[['Ra-226',1]],          Rt:[['Rn-222',1]], xc:1, x:5, nu:'', kind:'phóng xạ α'},
    {name:'¹⁴C → ¹⁴N + X + ν̄',       L:[['C-14',1]],            Rt:[['N-14',1]],  xc:1, x:6, nu:'ν̄', kind:'phóng xạ β⁻'},
    {name:'²H + ³H → ⁴He + X',        L:[['H-2',1],['H-3',1]],   Rt:[['He-4',1]],  xc:1, x:0, nu:'', kind:'tổng hợp hạt nhân'},
    {name:'²³⁵U + n → ¹³⁹Ba + ⁹⁴Kr + 3X', L:[['U-235',1],['n',1]], Rt:[['Ba-139',1],['Kr-94',1]], xc:3, x:0, nu:'', kind:'phân hạch'},
    {name:'¹³N → ¹³C + X + ν',        L:[['N-13',1]],            Rt:[['C-13',1]],  xc:1, x:7, nu:'ν', kind:'phóng xạ β⁺'}];
  // ¹³C chỉ dùng để cân bằng A, Z (không cần khối lượng): bổ sung vào bảng khối lượng
  NUC['C-13']=[6,7,13.00335483507];
  var PART={'n':{A:1,Z:0,m:MN,s:'n'}};
  function info(k){ // A, Z, khối lượng hạt nhân (u), kí hiệu
    if(k==='n')return PART.n;
    var d=NUC[k];return {A:d[0]+d[1],Z:d[0],m:mNuc(k),s:sym(k)}}
  function side(list){var A=0,Z=0,m=0;list.forEach(function(t){var i=info(t[0]);A+=t[1]*i.A;Z+=t[1]*i.Z;m+=t[1]*i.m});return {A:A,Z:Z,m:m}}
  function balance(r,xi){var c=CAND[xi],l=side(r.L),rt=side(r.Rt);
    return {lA:l.A,lZ:l.Z,rA:rt.A+r.xc*c.A,rZ:rt.Z+r.xc*c.Z,ok:l.A===rt.A+r.xc*c.A&&l.Z===rt.Z+r.xc*c.Z,
      dm:l.m-rt.m-r.xc*c.m}}
  function Qof(r,xi){var b=balance(r,xi);return b.dm*U}

  // Các hạt nhân để "thăm dò" ε (xếp theo A)
  var PROBE=['H-2','He-4','Li-7','C-12','O-16','Ne-20','Mg-24','Si-30','Ca-40','Fe-56','Ba-139','Pb-206','U-235','U-238'];
  var PLOT=Object.keys(NUC).filter(function(k){return k!=='H-3'||true}).sort(function(a,b){return massNum(a)-massNum(b)});

  // ---------- Hình ----------
  function halo(){return 'style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke"'}
  function tok(x,y,A,Z,s,fs,col,coef){ // vẽ ^{A}_{Z}s; trả về [svg, chiều rộng]
    var fi=Math.round(fs*0.62*10)/10, zs=(Z<0?'−'+(-Z):(Z>0&&A===0?'+'+Z:String(Z))), as=String(A);
    var iw=Math.max(as.length,zs.length)*fi*0.6, o='', w=0;
    if(coef>1){o+='<text x="'+x+'" y="'+y+'" font-size="'+fs+'" font-weight="700" style="fill:'+col+'">'+coef+'</text>';w+=fs*0.7}
    if(s!=='γ'){
      o+='<text x="'+(x+w+iw).toFixed(1)+'" y="'+(y-fs*0.42).toFixed(1)+'" font-size="'+fi+'" text-anchor="end" style="fill:'+col+'">'+as+'</text>';
      o+='<text x="'+(x+w+iw).toFixed(1)+'" y="'+(y+fs*0.18).toFixed(1)+'" font-size="'+fi+'" text-anchor="end" style="fill:'+col+'">'+zs+'</text>';
      o+='<text x="'+(x+w+iw+2).toFixed(1)+'" y="'+y+'" font-size="'+fs+'" font-weight="700" style="fill:'+col+'">'+s+'</text>';
      w+=iw+2+s.length*fs*0.62;
    }else{
      o+='<text x="'+(x+w)+'" y="'+y+'" font-size="'+fs+'" font-weight="700" style="fill:'+col+'">γ</text>';w+=fs*0.62;
    }
    return [o,w];
  }
  function op(x,y,t,fs){return ['<text x="'+x+'" y="'+y+'" font-size="'+fs+'" style="fill:var(--svg-label)">'+t+'</text>',t.length*fs*0.62+6]}
  function eqn(r,xi,y){
    var fs=19,x=14,o='',cx=x,acc=function(p){o+=p[0];cx+=p[1]+4};
    var tL=r.L.map(function(t){var i=info(t[0]);return {A:i.A,Z:i.Z,s:i.s,c:1}});
    var tR=r.Rt.map(function(t){var i=info(t[0]);return {A:i.A,Z:i.Z,s:i.s,c:1}});
    tL.forEach(function(t,i){if(i)acc(op(cx,y,'+',fs));acc(tok(cx,y,t.A,t.Z,t.s,fs,'var(--svg-label)',1))});
    acc(op(cx,y,'→',fs));
    tR.forEach(function(t,i){if(i)acc(op(cx,y,'+',fs));acc(tok(cx,y,t.A,t.Z,t.s,fs,'var(--svg-label)',1))});
    acc(op(cx,y,'+',fs));
    var c=CAND[xi],bx=cx-3,p=tok(cx+2,y,c.A,c.Z,c.s,fs,'var(--bad)',r.xc);
    o+='<rect x="'+bx+'" y="'+(y-fs-3)+'" width="'+(p[1]+10)+'" height="'+(fs+14)+'" rx="5" fill="none" style="stroke:var(--bad)" stroke-width="1.6" stroke-dasharray="4 3"/>'+p[0];cx+=p[1]+12;
    if(r.nu){acc(op(cx,y,'+',fs));o+='<text x="'+cx+'" y="'+y+'" font-size="'+fs+'" style="fill:var(--svg-label)">'+r.nu+'</text>'}
    return o;
  }
  var GX0=48,GX1=446,GY0=354,GY1=152;
  function gx(A){return GX0+(GX1-GX0)*A/250}
  function gy(e){return GY0-(GY0-GY1)*e/9.5}
  function graph(pi,ri){
    var o='',ax='style="stroke:var(--svg-box)" stroke-width="1.5"',tx='font-size="11" style="fill:var(--svg-label)"';
    o+='<text x="6" y="128" font-size="13" font-weight="700" style="fill:var(--svg-label)">Năng lượng liên kết riêng ε theo số khối A</text>';
    o+='<line x1="'+GX0+'" y1="'+(GY1-8)+'" x2="'+GX0+'" y2="'+GY0+'" '+ax+'/><line x1="'+GX0+'" y1="'+GY0+'" x2="'+(GX1+4)+'" y2="'+GY0+'" '+ax+'/>';
    [0,2,4,6,8].forEach(function(e){o+='<text x="'+(GX0-5)+'" y="'+(gy(e)+4)+'" text-anchor="end" '+tx+'>'+e+'</text>';
      if(e>0)o+='<line x1="'+GX0+'" y1="'+gy(e)+'" x2="'+GX1+'" y2="'+gy(e)+'" style="stroke:var(--svg-box)" stroke-opacity=".25" stroke-width="1" stroke-dasharray="3 3"/>'});
    [0,50,100,150,200,250].forEach(function(a){o+='<text x="'+gx(a)+'" y="'+(GY0+14)+'" text-anchor="middle" '+tx+'>'+a+'</text>'});
    o+='<text x="'+(GX0+4)+'" y="'+(GY1-10)+'" font-size="11" style="fill:var(--svg-label)">ε (MeV/nucleon)</text>';
    o+='<text x="'+GX1+'" y="'+(GY0+28)+'" text-anchor="end" font-size="11" style="fill:var(--svg-label)">số khối A</text>';
    var pts=PLOT.map(function(k){return gx(massNum(k)).toFixed(1)+','+gy(eps(k)).toFixed(1)}).join(' ');
    o+='<polyline points="'+pts+'" fill="none" style="stroke:var(--svg-box)" stroke-opacity=".35" stroke-width="1.5"/>';
    PLOT.forEach(function(k){o+='<circle cx="'+gx(massNum(k)).toFixed(1)+'" cy="'+gy(eps(k)).toFixed(1)+'" r="3.2" style="fill:var(--svg-box)" fill-opacity=".85"/>'});
    var r=RX[ri],n=0;
    r.L.forEach(function(t){if(t[0]==='n')return;var k=t[0];o+='<circle cx="'+gx(massNum(k)).toFixed(1)+'" cy="'+gy(eps(k)).toFixed(1)+'" r="7" fill="none" style="stroke:var(--bad)" stroke-width="2.2"/>';
      var lx0=gx(massNum(k)),nl=lx0<GX0+30;o+='<text x="'+(nl?lx0+9:lx0).toFixed(1)+'" y="'+(gy(eps(k))+22)+'" text-anchor="'+(nl?'start':'middle')+'" font-size="11" '+halo()+'>'+k+'</text>'});
    r.Rt.forEach(function(t){var k=t[0];o+='<circle cx="'+gx(massNum(k)).toFixed(1)+'" cy="'+gy(eps(k)).toFixed(1)+'" r="7" fill="none" style="stroke:var(--ok)" stroke-width="2.2"/>';
      var lx1=gx(massNum(k)),nl1=lx1<GX0+30;o+='<text x="'+(nl1?lx1+9:lx1).toFixed(1)+'" y="'+(gy(eps(k))-11)+'" text-anchor="'+(nl1?'start':'middle')+'" font-size="11" '+halo()+'>'+k+'</text>'});
    var pk=PROBE[pi];
    o+='<circle cx="'+gx(massNum(pk)).toFixed(1)+'" cy="'+gy(eps(pk)).toFixed(1)+'" r="5.5" style="fill:var(--accent);stroke:var(--svg-label)" stroke-width="1.8"/>';
    var near=gx(massNum(pk))<130,lx=near?gx(massNum(pk))+11:Math.min(Math.max(gx(massNum(pk)),70),420),ly=near?gy(eps(pk))+4:gy(eps(pk))+(eps(pk)>5?34:-12);
    o+='<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="'+(near?'start':'middle')+'" font-size="12" font-weight="700" '+halo()+'>'+pk+': ε = '+dec(eps(pk),2)+'</text>';
    // chú giải
    o+='<circle cx="'+(GX1-150)+'" cy="'+(GY0-10)+'" r="6" fill="none" style="stroke:var(--bad)" stroke-width="2.2"/><text x="'+(GX1-140)+'" y="'+(GY0-6)+'" font-size="11" style="fill:var(--svg-label)">trước phản ứng</text>';
    o+='<circle cx="'+(GX1-150)+'" cy="'+(GY0-28)+'" r="6" fill="none" style="stroke:var(--ok)" stroke-width="2.2"/><text x="'+(GX1-140)+'" y="'+(GY0-24)+'" font-size="11" style="fill:var(--svg-label)">sau phản ứng</text>';
    return o;
  }

  window.LESSON = {
    id:'VL12-B22', total:10, MINTH:9,
    title:'Bài 22: Phản ứng hạt nhân và năng lượng liên kết',
    grade:'Vật lí 12 · Chương 4. Vật lí hạt nhân',
    yccd:[
      "Viết được đúng phương trình phân rã hạt nhân đơn giản.",
      "Nêu được mối liên hệ giữa năng lượng liên kết riêng và độ bền vững của hạt nhân.",
      "Thảo luận hệ thức E = mc2, nêu được liên hệ giữa khối lượng và năng lượng.",
      "Nêu được sự phân hạch và sự tổng hợp hạt nhân."],
    cond:'u = 931,5 MeV/c^{2}. Khối lượng hạt nhân tính từ khối lượng nguyên tử (NIST) trừ khối lượng các electron. Hạt nơtrinô (ν, ν̄) có A = 0, Z = 0 và khối lượng nghỉ coi như bằng 0. Hạt thăm dò ε là các hạt nhân thật (số liệu NIST); đường nối chỉ để dễ nhìn.',
    closer:'Muốn đổi khối lượng thành năng lượng, chỉ cần nhân với c^{2}: giá của một ít khối lượng là rất nhiều năng lượng.',

    lab:{
      sliders:[
        {k:'R',label:'Phản ứng đang xét (sáu phản ứng)',min:0,max:5,step:1,val:3,fmt:function(v){return RX[v].name}},
        {k:'X',label:'Chọn hạt X chưa biết trong phương trình',min:0,max:8,step:1,val:0,fmt:function(v){return CAND[v].lab}},
        {k:'P',label:'Hạt nhân thăm dò ε (chấm vàng trên đồ thị)',min:0,max:13,step:1,val:0,fmt:function(v){return PROBE[v]}}],
      vb:'0 0 460 392', anim:false,
      svg:function(s){
        var r=RX[s.R],b=balance(r,s.X),o='';
        o+='<text x="6" y="16" font-size="13" font-weight="700" style="fill:var(--svg-label)">Phương trình phản ứng ('+r.kind+')</text>';
        o+=eqn(r,s.X,52);
        var col=b.ok?'var(--ok)':'var(--bad)';
        o+='<text x="14" y="80" font-size="13" style="fill:var(--svg-label)">Số khối: vế trái '+b.lA+' · vế phải '+b.rA+'  </text><text x="250" y="80" font-size="13" font-weight="700" style="fill:'+(b.lA===b.rA?'var(--ok)':'var(--bad)')+'">'+(b.lA===b.rA?'bằng nhau ✓':'khác nhau ✗')+'</text>';
        o+='<text x="14" y="100" font-size="13" style="fill:var(--svg-label)">Điện tích: vế trái '+b.lZ+' · vế phải '+b.rZ+'  </text><text x="250" y="100" font-size="13" font-weight="700" style="fill:'+(b.lZ===b.rZ?'var(--ok)':'var(--bad)')+'">'+(b.lZ===b.rZ?'bằng nhau ✓':'khác nhau ✗')+'</text>';
        o+=graph(s.P,s.R);
        return '<svg viewBox="0 0 460 392" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phương trình phản ứng hạt nhân và đồ thị năng lượng liên kết riêng theo số khối">'+o+'</svg>';
      },
      out:function(s){
        var r=RX[s.R],b=balance(r,s.X),pk=PROBE[s.P],h='';
        if(b.ok){var Q=b.dm*U;
          h+='<b>Phương trình đã cân bằng</b> (A: '+b.lA+' = '+b.rA+'; Z: '+b.lZ+' = '+b.rZ+'). Δm = m_{trước} − m_{sau} = '+dec(b.dm,5)+' u, Q = Δm·931,5 = <b>'+(Q>=0?'+':'−')+dec(Math.abs(Q),2)+' MeV</b>: '+(Q>0?'phản ứng <b>tỏa</b> năng lượng':'phản ứng <b>thu</b> năng lượng')+'.';
        }else h+='<b>Phương trình chưa cân bằng:</b> '+[b.lA!==b.rA?'số khối '+b.lA+' ≠ '+b.rA:'',b.lZ!==b.rZ?'điện tích '+b.lZ+' ≠ '+b.rZ:''].filter(Boolean).join('; ')+'. Hãy chọn lại hạt X (không tính được Q).';
        var d=NUC[pk];
        h+='<br><b>Hạt nhân thăm dò ^{'+massNum(pk)+'}_{'+d[0]+'}'+sym(pk)+':</b> Δm = '+dec(dm(pk),5)+' u, E_{lk} = '+dec(Elk(pk),1)+' MeV, ε = E_{lk}/A = <b>'+dec(eps(pk),2)+' MeV/nucleon</b>.';
        return h;
      }
    },

    Q:[
      {t:'Dự đoán: Hạt nhân ^{4}_{2}He gồm 2 proton và 2 neutron. So với tổng khối lượng của 2 proton và 2 neutron đứng riêng rẽ, khối lượng của hạt nhân ^{4}_{2}He:',
        o:['nhỏ hơn tổng đó một lượng Δm','bằng tổng đó vì số nucleon vẫn là 4','lớn hơn tổng đó vì có thêm năng lượng liên kết','nhỏ hơn hay lớn hơn tuỳ theo nhiệt độ'],c:0,
        h:'Nhìn đồ thị ε: chấm thăm dò He-4 có Δm dương hay âm? Đọc Δm ở phần số liệu.',
        e:'Khối lượng hạt nhân nhỏ hơn tổng khối lượng các nucleon: Δm = Z m_{p} + N m_{n} − m > 0, gọi là độ hụt khối.',
        r:{t:'Phần khối lượng hao hụt Δm ứng với đại lượng nào?',
          o:['Khối lượng các electron của nguyên tử bị mất đi khi hạt nhân hình thành',
             'Năng lượng liên kết E_{lk} = Δm·c^{2} toả ra khi các nucleon kết hợp thành hạt nhân',
             'Một phần các nucleon biến mất khi chúng kết hợp lại với nhau thành hạt nhân',
             'Nhiệt lượng toả ra do các nucleon cọ xát khi chuyển động trong hạt nhân'],c:1}},
      {t:'Hạt nhân ^{16}_{8}O có năng lượng liên kết khoảng 127,6 MeV; hạt nhân ^{235}_{92}U có năng lượng liên kết khoảng 1784 MeV. Hạt nhân nào bền vững hơn?',
        o:['^{235}_{92}U, vì năng lượng liên kết của nó lớn hơn rất nhiều','^{16}_{8}O, vì năng lượng liên kết riêng của nó lớn hơn (7,98 so với 7,59 MeV/nucleon)',
           '^{235}_{92}U, vì có nhiều nucleon hơn nên các nucleon liên kết chắc hơn','Hai hạt nhân bền như nhau vì đều là hạt nhân có trong tự nhiên'],c:1,
        h:'Độ bền phụ thuộc năng lượng liên kết tính trên mỗi nucleon. Chia E_{lk} cho A.',
        e:'ε(O-16) = 127,6/16 ≈ 7,98 MeV/nucleon; ε(U-235) = 1784/235 ≈ 7,59 MeV/nucleon. ε lớn hơn thì bền vững hơn, dù E_{lk} toàn phần của U-235 lớn hơn.'},
      {t:'Phản ứng nào dưới đây là phản ứng tổng hợp hạt nhân?',
        o:['^{235}_{92}U + ^{1}_{0}n → ^{139}_{56}Ba + ^{94}_{36}Kr + 3 ^{1}_{0}n','^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n',
           '^{226}_{88}Ra → ^{222}_{86}Rn + ^{4}_{2}He','^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p'],c:1,
        h:'Tổng hợp: hai hạt nhân rất nhẹ kết hợp thành một hạt nhân nặng hơn. Chọn lại phản ứng có hai hạt nhẹ ở vế trái.',
        e:'^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n: hai hạt nhân nhẹ hợp thành hạt nhân nặng hơn. Phản ứng đầu là phân hạch, phản ứng thứ ba là phóng xạ α, phản ứng thứ tư là biến đổi hạt nhân bằng bắn hạt α.'},
      {t:'Một hạt nhân đứng yên phân rã và toả năng lượng dưới dạng động năng các hạt sinh ra. Phát biểu nào đúng về khối lượng nghỉ?',
        o:['Tổng khối lượng nghỉ các hạt sinh ra nhỏ hơn khối lượng hạt nhân mẹ; phần giảm Δm ứng với năng lượng toả ra Δm·c^{2}',
           'Tổng khối lượng nghỉ các hạt sinh ra bằng khối lượng hạt nhân mẹ vì số khối luôn được bảo toàn',
           'Tổng khối lượng nghỉ các hạt sinh ra lớn hơn khối lượng hạt nhân mẹ vì chúng còn có thêm động năng',
           'Một phần khối lượng mất đi hoàn toàn mà không ứng với bất kì dạng năng lượng nào'],c:0,
        h:'Năng lượng nghỉ E = mc^{2}. Muốn có động năng thì năng lượng nghỉ phải giảm.',
        e:'Năng lượng toàn phần (gồm năng lượng nghỉ mc^{2} và động năng) được bảo toàn, còn khối lượng nghỉ thì không: khối lượng nghỉ giảm Δm, động năng các hạt tăng Δm·c^{2}.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Phản ứng đang xét là phân rã β⁻ của cacbon-14: ^{14}_{6}C → ^{14}_{7}N + X + ν̄. Chọn hạt X để số khối và điện tích hai vế cân bằng.',
        start:{R:2,X:0},h:'Vế trái Z = 6; vế phải đã có Z = 7 nên X phải có Z = −1. Số khối hai vế đã bằng nhau (14) nên X có A = 0.',
        ok:function(s){return s.R===2&&s.X===6},
        d:'X là electron ^{0}_{-1}e: A = 0, Z = −1.',
        k:'Phương trình phản ứng phải bảo toàn số khối và điện tích. Trong phân rã β⁻, một neutron biến thành proton, sinh ra electron ^{0}_{-1}e và phản nơtrinô; hạt nhân con có Z lớn hơn 1, A không đổi.'},
      {t:'Nhiệm vụ 2: Trong sáu phản ứng chỉ có một phản ứng thu năng lượng. Hãy cân bằng từng phản ứng (chọn hạt X) và tìm ra phản ứng đó.',
        start:{R:3,X:0},h:'Đọc dấu của Q ở phần số liệu. Phản ứng thu năng lượng có tổng khối lượng sau lớn hơn tổng khối lượng trước. Thử lần lượt từng phản ứng, nhớ chọn X cân bằng trước.',
        ok:function(s){var b=balance(RX[s.R],s.X);return b.ok&&b.dm<0},
        d:'Chỉ có phản ứng của nitơ bị bắn bằng hạt α thu năng lượng (Q ≈ −1,19 MeV).',
        k:'Q > 0 (tổng khối lượng giảm): phản ứng toả năng lượng. Q < 0 (tổng khối lượng tăng): phản ứng thu năng lượng, phải cung cấp động năng cho hạt đạn. Phản ứng ^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p thu khoảng 1,19 MeV.'},
      {t:'Nhiệm vụ 3: Kéo thanh “hạt nhân thăm dò” để chọn hạt nhân bền vững nhất trong danh sách, tức là hạt nhân có năng lượng liên kết riêng ε lớn nhất.',
        start:{P:0},h:'Đỉnh của đồ thị nằm ở khoảng A = 56 đến 62. Đọc giá trị ε của từng hạt nhân.',
        ok:function(s){return PROBE[s.P]==='Fe-56'},
        d:'^{56}_{26}Fe có ε ≈ 8,79 MeV/nucleon, lớn nhất trong danh sách.',
        k:'Năng lượng liên kết riêng ε càng lớn thì hạt nhân càng bền vững. Các hạt nhân trung bình quanh A = 56 có ε lớn nhất (≈ 8,8 MeV/nucleon); hạt nhân rất nhẹ và rất nặng có ε nhỏ hơn.'}
    ],

    retest:function(){
      var NZ=['Li-7','Be-9','C-13','C-14','O-17','Si-30','Fe-56'];   // N khác Z
      var RN=[ // phản ứng dùng cho dạng tính Q: chỉ liệt kê khối lượng hạt nhân đã làm tròn 5 chữ số
        {k:'DT', L:['H-2','H-3'], Rt:['He-4','n'], txt:'^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n', forget:'n'},
        {k:'Ra', L:['Ra-226'], Rt:['Rn-222','He-4'], txt:'^{226}_{88}Ra → ^{222}_{86}Rn + ^{4}_{2}He', forget:'He-4'},
        {k:'Po', L:['Po-210'], Rt:['Pb-206','He-4'], txt:'^{210}_{84}Po → ^{206}_{82}Pb + ^{4}_{2}He', forget:'He-4'},
        {k:'NaO',L:['N-14','He-4'], Rt:['O-17','p'], txt:'^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p', forget:'p'},
        {k:'LiP',L:['p','Li-7'], Rt:['He-4','He-4'], txt:'^{1}_{1}p + ^{7}_{3}Li → 2 ^{4}_{2}He', forget:'He-4'},
        {k:'DD', L:['H-2','H-2'], Rt:['He-3','n'], txt:'^{2}_{1}H + ^{2}_{1}H → ^{3}_{2}He + ^{1}_{0}n', forget:'n'},
        {k:'U',  L:['U-235','n'], Rt:['Ba-139','Kr-94','n','n','n'], txt:'^{235}_{92}U + ^{1}_{0}n → ^{139}_{56}Ba + ^{94}_{36}Kr + 3 ^{1}_{0}n', forget:'n'}];
      var DEC=[ // [kí hiệu cha, loại, kí hiệu con]; Z lấy từ bảng
        ['U-238','a'],['Ra-226','a'],['Rn-222','a'],['Po-210','a'],['Th-232','a'],['U-235','a'],['Am-241','a'],['Pu-239','a'],['Th-230','a'],
        ['C-14','b-'],['Co-60','b-'],['I-131','b-'],['Sr-90','b-'],['Cs-137','b-'],['P-32','b-'],['Na-24','b-'],['H-3','b-'],
        ['N-13','b+'],['F-18','b+'],['Na-22','b+'],['C-11','b+'],['O-15','b+']];
      var ZOF={'U':92,'Ra':88,'Rn':86,'Po':84,'Th':90,'Am':95,'Pu':94,'C':6,'Co':27,'I':53,'Sr':38,'Cs':55,'P':15,'Na':11,'H':1,'N':7,'F':9,'O':8};
      var SY=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm'];
      function nm(A,Z){return '^{'+A+'}_{'+Z+'}'+SY[Z-1]}
      function mrej(k){ // khối lượng hạt nhân làm tròn 5 chữ số (u)
        if(k==='n')return 1.00866; if(k==='p')return 1.00728; return d5(mNuc(k))}
      for(var tries=0;tries<100;tries++){
        var kind=Math.floor(Math.random()*6),t,o,e,h,meta={kind:kind};
        if(kind===0){ // năng lượng liên kết
          var k=pick(NZ),d=NUC[k],Z=d[0],N=d[1],A=Z+N,m=mrej(k),mp=1.00728,mn=1.00866;
          var E=(Z*mp+N*mn-m)*U, w1=(A*mp-m)*U, w2=(N*mp+Z*mn-m)*U, w3=-E;
          t='Hạt nhân '+nm(A,Z)+' có khối lượng '+dec(m,5)+' u. Biết khối lượng proton là '+dec(mp,5)+' u, khối lượng neutron là '+dec(mn,5)+' u và 1 u = 931,5 MeV/c^{2}. Năng lượng liên kết của hạt nhân này là bao nhiêu?';
          o=[dec(E,1)+' MeV',dec(w1,1)+' MeV',dec(w2,1)+' MeV',dec(w3,1)+' MeV'];
          h='Tính độ hụt khối Δm = Z m_{p} + N m_{n} − m (nhớ Z proton và N neutron), rồi nhân với 931,5.';
          e='Z = '+Z+', N = '+N+'. Δm = '+Z+'·'+dec(mp,5)+' + '+N+'·'+dec(mn,5)+' − '+dec(m,5)+' = '+dec(Z*mp+N*mn-m,5)+' u; E_{lk} = Δm·931,5 = '+dec(E,1)+' MeV.';
          meta.k=k;meta.m=m;
        }else if(kind===1){ // năng lượng liên kết riêng
          var k=pick(NZ),d=NUC[k],Z=d[0],N=d[1],A=Z+N,m=mrej(k),mp=1.00728,mn=1.00866;
          var El=(Z*mp+N*mn-m)*U, ep=El/A;
          t='Hạt nhân '+nm(A,Z)+' có khối lượng '+dec(m,5)+' u. Biết m_{p} = '+dec(mp,5)+' u, m_{n} = '+dec(mn,5)+' u và 1 u = 931,5 MeV/c^{2}. Năng lượng liên kết riêng của hạt nhân này là bao nhiêu MeV/nucleon?';
          o=[dec(ep,2),dec(El/Z,2),dec(El/N,2),dec(El,2)];
          h='Năng lượng liên kết riêng là năng lượng liên kết tính trên một nucleon: chia E_{lk} cho số khối A.';
          e='Δm = '+dec(Z*mp+N*mn-m,5)+' u nên E_{lk} = '+dec(El,1)+' MeV; ε = E_{lk}/A = '+dec(El,1)+'/'+A+' = '+dec(ep,2)+' MeV/nucleon.';
          meta.k=k;meta.m=m;
          o=o.map(function(x){return x+' MeV/nucleon'});
        }else if(kind===2){ // năng lượng phản ứng
          var rx=pick(RN),sumL=0,sumR=0;
          rx.L.forEach(function(k){sumL+=mrej(k)});rx.Rt.forEach(function(k){sumR+=mrej(k)});
          var dmm=sumL-sumR, Q=dmm*U, fk=mrej(rx.forget), f2=(rx.k==='LiP'?2:(rx.k==='U'?2:1)); // lượng bị bỏ sót
          var wForget=(dmm+fk*f2)*U;
          function sg(x,n){return (x>=0?'+':'-')+dec(Math.abs(x),n)}
          var fm=function(x){return 'Q = '+sg(x,Math.abs(x)<0.1?5:(Math.abs(x)<1?3:2))+' MeV'};
          var ms=[];rx.L.concat(rx.Rt).forEach(function(k){if(ms.indexOf(k)<0)ms.push(k)});
          var lbl={'H-2':'^{2}_{1}H','H-3':'^{3}_{1}H','He-4':'^{4}_{2}He','He-3':'^{3}_{2}He','n':'^{1}_{0}n','p':'^{1}_{1}p','Ra-226':'^{226}_{88}Ra','Rn-222':'^{222}_{86}Rn','Po-210':'^{210}_{84}Po','Pb-206':'^{206}_{82}Pb','N-14':'^{14}_{7}N','O-17':'^{17}_{8}O','Li-7':'^{7}_{3}Li','U-235':'^{235}_{92}U','Ba-139':'^{139}_{56}Ba','Kr-94':'^{94}_{36}Kr'};
          var mt=ms.map(function(k){return 'm('+lbl[k]+') = '+dec(mrej(k),5)+' u'}).join('; ');
          t='Cho phản ứng '+rx.txt+'. Khối lượng các hạt nhân: '+mt+'. Lấy 1 u = 931,5 MeV/c^{2}. Năng lượng của phản ứng Q (Q > 0: toả ra; Q < 0: thu vào) bằng bao nhiêu?';
          o=[fm(Q),fm(-Q),fm(dmm),fm(wForget)];
          h='Δm = tổng khối lượng trước − tổng khối lượng sau (đủ mọi hạt, kể cả hệ số); sau đó Q = Δm·931,5.';
          e='Δm = '+dec(sumL,5)+' − '+dec(sumR,5)+' = '+dec(dmm,5)+' u '+(dmm>0?'(> 0)':'(< 0)')+', nên Q = '+dec(dmm,5)+'·931,5 = '+dec(Q,2)+' MeV: phản ứng '+(Q>0?'toả':'thu')+' năng lượng '+dec(Math.abs(Q),2)+' MeV.';
          meta.rx=rx.k;
        }else if(kind===3){ // năng lượng phân hạch 1 gam
          var mg=pick([0.5,1,2,2.5,4,5,10]), NA=6.02e23, Ef=200, MeV=1.6e-13;
          var n=mg/235*NA, E=n*Ef*MeV, w1=mg*NA*Ef*MeV, w2=mg/235*Ef*MeV, w3=n*Ef;
          t='Mỗi phân hạch hạt nhân ^{235}_{92}U toả ra trung bình 200 MeV. Cho N_{A} = 6,02×10^{23} mol^{-1}, khối lượng mol của urani-235 là 235 g/mol, 1 MeV = 1,6×10^{-13} J. Năng lượng toả ra khi phân hạch hoàn toàn '+dec(mg,1)+' g ^{235}_{92}U là bao nhiêu?';
          o=[sci(E,'J'),sci(w1,'J'),sci(w2,'J'),sci(w3,'J')];
          h='Số hạt nhân N = (m/A)·N_{A}; mỗi hạt toả 200 MeV; đổi MeV sang J.';
          e='N = '+dec(mg,1)+'/235·6,02×10^{23} = '+sci(n)+' hạt; E = N·200·1,6×10^{-13} = '+sci(E,'J')+'. Lưu ý: 200 MeV là năng lượng trung bình toả ra cho mỗi phân hạch (kể cả phân rã β sau đó của các mảnh); riêng độ hụt khối của kênh ^{235}_{92}U + ^{1}_{0}n → ^{139}_{56}Ba + ^{94}_{36}Kr + 3 ^{1}_{0}n chỉ cho Q ≈ 171 MeV, hai số này không mâu thuẫn.';
          meta.mg=mg;
        }else if(kind===4){ // so sánh độ bền
          var eP=Math.round((7.9+Math.random()*0.9)*10)/10, AP=10+Math.floor(Math.random()*5)*5+Math.floor(Math.random()*5);
          var AQ=150+Math.floor(Math.random()*90), eQ=Math.round((eP-0.2-Math.random()*0.6)*10)/10;
          var EP=Math.round(eP*AP), EQ=Math.round(eQ*AQ);
          var ePr=EP/AP, eQr=EQ/AQ;
          if(!(EQ>EP&&ePr>eQr+0.05))continue;
          t='Hạt nhân P có số khối A = '+AP+' và năng lượng liên kết '+EP+' MeV; hạt nhân Q có số khối A = '+AQ+' và năng lượng liên kết '+EQ+' MeV. Hạt nhân nào bền vững hơn?';
          o=['P, vì năng lượng liên kết riêng của P lớn hơn','Q, vì năng lượng liên kết của Q lớn hơn','P, vì số khối của P nhỏ hơn','Q, vì Q có nhiều nucleon hơn'];
          h='So sánh ε = E_{lk}/A của hai hạt nhân.';
          e='ε(P) = '+EP+'/'+AP+' = '+dec(ePr,2)+' MeV/nucleon; ε(Q) = '+EQ+'/'+AQ+' = '+dec(eQr,2)+' MeV/nucleon. ε(P) lớn hơn nên P bền vững hơn, dù E_{lk} của Q lớn hơn.';
          meta.AP=AP;meta.EP=EP;meta.AQ=AQ;meta.EQ=EQ;
        }else{ // viết phương trình phân rã
          var dc=pick(DEC),par=dc[0],ty=dc[1],sy=par.split('-')[0],A=+par.split('-')[1],Z=ZOF[sy];
          var cA,cZ,pa,pz,wr,lab,nu;
          if(ty==='a'){cA=A-4;cZ=Z-2;wr=[[A-4,Z],[A,Z-1],[A,Z+1]];lab='phóng xạ α';pa='^{4}_{2}He';}
          else if(ty==='b-'){cA=A;cZ=Z+1;wr=[[A,Z-1],[A,Z],[A-4,Z-2]];lab='phóng xạ β⁻';pa='^{0}_{-1}e + ν̄';}
          else{cA=A;cZ=Z-1;wr=[[A,Z+1],[A,Z],[A-4,Z-2]];lab='phóng xạ β⁺';pa='^{0}_{+1}e + ν';}
          if(cZ<1)continue;
          var fo=function(p){return p[1]<1?null:'Z = '+p[1]+', A = '+p[0]+' ('+SY[p[1]-1]+')'};
          o=[fo([cA,cZ])].concat(wr.map(fo));
          if(o.indexOf(null)>=0)continue;
          t='Hạt nhân '+nm(A,Z)+' là chất '+lab+'. Áp dụng định luật bảo toàn số khối và bảo toàn điện tích để xác định số proton Z và số khối A của hạt nhân con sinh ra.';
          h='Viết phương trình, rồi cân bằng tổng A và tổng Z hai vế. Hạt α là ^{4}_{2}He, electron là ^{0}_{-1}e, pôzitron là ^{0}_{+1}e (A = 0).';
          e='Phương trình: '+nm(A,Z)+' → '+nm(cA,cZ)+' + '+pa+'. Kiểm tra: A: '+A+' = '+cA+' + '+(ty==='a'?4:0)+'; Z: '+Z+' = '+cZ+' + '+(ty==='a'?2:(ty==='b-'?-1:1))+'.';
          meta.par=par;meta.ty=ty;meta.cA=cA;meta.cZ=cZ;
        }
        if(new Set(o).size!==4)continue;
        var nums=o.map(function(x){var m=/-?\d+(?:[.,]\d+)?/.exec(x);return m?parseFloat(m[0].replace(',','.')):null});
        if(nums.every(function(x){return x!==null})&&new Set(nums).size<4)continue;
        var pos=Math.floor(Math.random()*4),good=o[0],rest=o.slice(1);rest.splice(pos,0,good);
        return {t:t,o:rest,c:pos,h:h,e:e,meta:meta};
      }
      throw new Error('retest không sinh được đề');
    },

    TRAPS:[
      {t:'Bẫy 1: “Số khối được bảo toàn nên khối lượng cũng được bảo toàn trong phản ứng hạt nhân.”',
        w:'Số khối A là số nucleon, trông giống khối lượng nên dễ đánh đồng.',
        f:'Số khối, điện tích và năng lượng toàn phần được bảo toàn; khối lượng nghỉ thì không. Phản ứng toả năng lượng có tổng khối lượng nghỉ giảm Δm, và Q = Δm·c^{2}.'},
      {t:'Bẫy 2: “Năng lượng liên kết E_{lk} của hạt nhân càng lớn thì hạt nhân càng bền.”',
        w:'Thấy U-235 có E_{lk} = 1784 MeV, lớn hơn Fe-56 (492 MeV), nên nghĩ U-235 bền hơn.',
        f:'Độ bền được đánh giá bằng năng lượng liên kết riêng ε = E_{lk}/A. ε của Fe-56 (8,79 MeV/nucleon) lớn hơn ε của U-235 (7,59 MeV/nucleon) nên Fe-56 bền hơn.'},
      {t:'Bẫy 3: “Mọi phản ứng hạt nhân đều toả năng lượng.”',
        w:'Thường chỉ gặp phân rã, phân hạch, tổng hợp là những phản ứng toả năng lượng.',
        f:'Phản ứng thu năng lượng khi tổng khối lượng nghỉ sau phản ứng lớn hơn tổng khối lượng nghỉ trước. Ví dụ ^{14}_{7}N + ^{4}_{2}He → ^{17}_{8}O + ^{1}_{1}p thu khoảng 1,19 MeV.'},
      {t:'Bẫy 4: “Trong phân rã β⁻, hạt nhân mất một electron nên điện tích hạt nhân giảm 1.”',
        w:'Thấy electron bay ra khỏi hạt nhân nên nghĩ điện tích hạt nhân giảm.',
        f:'Một neutron biến thành một proton, đồng thời sinh ra electron và phản nơtrinô. Số proton tăng 1 nên Z tăng 1, số khối A không đổi. Điện tích được bảo toàn: Z = (Z + 1) + (−1).'}
    ],

    MORE:[
      'Hạt nhân quanh sắt và niken (A khoảng 56 đến 62) có năng lượng liên kết riêng lớn nhất, khoảng 8,8 MeV/nucleon. Vì vậy phân hạch hạt nhân rất nặng và tổng hợp hạt nhân rất nhẹ đều tạo ra hạt nhân có ε lớn hơn và toả năng lượng.',
      'Một phân hạch ^{235}_{92}U toả trung bình khoảng 200 MeV (Q ≈ 171 MeV tính từ độ hụt khối của riêng kênh Ba-139 + Kr-94 + 3 neutron; các mảnh còn phân rã β tiếp nên tổng năng lượng lớn hơn). Phân hạch hoàn toàn 1 g urani-235 toả khoảng 8,2×10^{10} J, tương đương nhiệt lượng khi đốt khoảng 2,8 tấn than (nhiệt trị 2,9×10^{7} J/kg).',
      'Mặt Trời bức xạ công suất khoảng 3,8×10^{26} W nhờ tổng hợp hiđro thành heli. Theo E = mc^{2}, khối lượng Mặt Trời giảm khoảng 4×10^{9} kg mỗi giây.'],

    TF:[
      {t:'Câu 1. Về các phương trình và định luật bảo toàn trong phản ứng hạt nhân, hãy xét từng phát biểu sau:',
        s:[{t:'^{14}_{6}C → ^{14}_{7}N + ^{0}_{-1}e + ν̄ là phương trình đúng của phân rã β⁻ vì số khối và điện tích hai vế đều bằng nhau.',v:true,
            e:'Đúng: số khối 14 = 14 + 0; điện tích 6 = 7 + (−1).'},
           {t:'^{210}_{84}Po → ^{206}_{83}Bi + ^{4}_{2}He là phương trình đúng của phân rã α của poloni.',v:false,
            e:'Sai: điện tích vế phải là 83 + 2 = 85 khác 84. Hạt nhân con phải là ^{206}_{82}Pb.'},
           {t:'Trong phản ứng hạt nhân, tổng khối lượng nghỉ của các hạt trước và sau phản ứng luôn bằng nhau.',v:false,
            e:'Sai: khối lượng nghỉ không được bảo toàn; chỉ số khối, điện tích và năng lượng toàn phần được bảo toàn.'},
           {t:'Trong phản ứng hạt nhân, tổng số khối và tổng điện tích của các hạt trước và sau phản ứng đều bằng nhau.',v:true,
            e:'Đúng: đó là hai định luật bảo toàn dùng để viết phương trình phản ứng.'}]},
      {t:'Câu 2. Về năng lượng liên kết và năng lượng của phản ứng hạt nhân, hãy xét từng phát biểu sau:',
        s:[{t:'Năng lượng liên kết của hạt nhân là năng lượng tối thiểu cần cung cấp để tách hạt nhân thành các nucleon riêng lẻ.',v:true,
            e:'Đúng: bằng E_{lk} = Δm·c^{2}, cũng là năng lượng toả ra khi các nucleon kết hợp thành hạt nhân.'},
           {t:'Hạt nhân có năng lượng liên kết E_{lk} càng lớn thì càng bền vững.',v:false,
            e:'Sai: độ bền do năng lượng liên kết riêng ε = E_{lk}/A quyết định.'},
           {t:'Phản ứng hạt nhân toả năng lượng khi tổng khối lượng nghỉ các hạt sau phản ứng nhỏ hơn tổng khối lượng nghỉ các hạt trước phản ứng.',v:true,
            e:'Đúng: Δm = m_{trước} − m_{sau} > 0 nên Q = Δm·c^{2} > 0.'},
           {t:'Phân hạch ^{235}_{92}U toả năng lượng vì các hạt nhân sản phẩm có năng lượng liên kết riêng nhỏ hơn của ^{235}_{92}U.',v:false,
            e:'Sai: sản phẩm (A khoảng 90 đến 140) có ε lớn hơn (≈ 8,4 so với 7,6 MeV/nucleon), bền hơn nên toả năng lượng.'}]}
    ]
  };
  window.LESSON.sim={NUC:NUC,CAND:CAND,RX:RX,PROBE:PROBE,balance:balance,Qof:Qof,Elk:Elk,eps:eps,dm:dm,mNuc:mNuc,U:U,MP:MP,MN:MN,ME:ME,massNum:massNum};
})();
