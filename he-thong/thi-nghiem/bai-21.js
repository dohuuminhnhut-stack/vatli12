/* PHẦN MÃ của bài 21 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-21.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 21 – Vật lí 12: Cấu trúc hạt nhân
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ. Kí hiệu hạt nhân viết ^{A}_{Z}X.
(function(){
  // ---------- Hằng số và công thức (Rutherford, bia vàng) ----------
  var KE2=1.44;        // k.e² = e²/(4πε₀) ≈ 1,44 MeV·fm  (1 fm = 10^-15 m)
  var ZAU=79;          // vàng
  var RAU=7;           // bán kính hạt nhân vàng ≈ 7 fm (≈ 1,2·197^{1/3})
  function d0(E){return 2*ZAU*KE2/E}                         // khoảng cách gần nhất khi bắn thẳng tâm (fm)
  function semi(E){return d0(E)/2}                            // a = d0/2
  function theta(E,b){var a=semi(E);return b<=0?180:2*Math.atan(a/b)*180/Math.PI}   // góc lệch (độ)
  function rmin(E,b){var a=semi(E);return a*(1+Math.sqrt(1+(b/a)*(b/a)))}              // khoảng cách gần nhất (fm)

  var SYM=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr','Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe','Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn','Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm'];
  var NAME=['hiđro','heli','liti','beri','bo','cacbon','nitơ','oxi','flo','neon'];
  // các hạt nhân bền (số neutron N) của Z = 1…10
  var STABLE={1:[0,1],2:[1,2],3:[3,4],4:[5],5:[5,6],6:[6,7],7:[7,8],8:[8,9,10],9:[10],10:[10,11,12]};
  function isStable(Z,N){return STABLE[Z].indexOf(N)>=0}
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function sci(x){ // 3 chữ số có nghĩa dạng a,bc×10^{n}
    var e=Math.floor(Math.log10(Math.abs(x))), m=x/Math.pow(10,e);
    if(Math.round(m*100)/100>=10){m/=10;e++}
    return dec(m,2)+'×10^{'+e+'}'}

  // ---------- Quỹ đạo Rutherford (lực đẩy Coulomb) ----------
  // Hạt nhân ở gốc; hạt α bay từ trái sang phải, tham số va chạm b (phía trên hạt nhân); trả về điểm (x,y) theo toạ độ toán học (y hướng lên)
  function kepler(a,b,H){ // vị trí theo tham số H (hyperbol), đã quay để vận tốc ban đầu hướng +x
    var c=Math.sqrt(a*a+b*b), x0=-a*Math.cosh(H)-c, y0=b*Math.sinh(H), cb=a/c, sb=b/c;
    return [x0*cb+y0*sb, -x0*sb+y0*cb];
  }
  function Hat(a,b,u){ // u in [0,1]: thời gian chuẩn hoá; thời gian tỉ lệ e·sinhH + H (phương trình Kepler cho hyperbol)
    var e=Math.sqrt(a*a+b*b)/a, Hm=3.4, Mm=e*Math.sinh(Hm)+Hm, M=-Mm+2*Mm*u, lo=-Hm, hi=Hm;
    for(var i=0;i<40;i++){var m=(lo+hi)/2; if(e*Math.sinh(m)+m<M)lo=m;else hi=m}
    return (lo+hi)/2;
  }
  function path(a,b,sgn,cx,cy,s){ // chuỗi điểm cho polyline (toạ độ màn hình)
    var pts=[], n=70;
    for(var i=0;i<=n;i++){var H=-3.4+6.8*i/n, p=kepler(a,b,H);pts.push((cx+s*p[0]).toFixed(1)+','+(cy-sgn*s*p[1]).toFixed(1))}
    return pts.join(' ');
  }
  function halo(){return 'style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke"'}

  var TIME_LOOP=7;
  window.LESSON = {
    id:'VL12-B21', total:10, MINTH:9,
    title:'Bài 21: Cấu trúc hạt nhân',
    grade:'Vật lí 12 · Chương 4. Vật lí hạt nhân',
    yccd:[
      "Rút ra được sự tồn tại và đánh giá được kích thước của hạt nhân từ phân tích kết quả thí nghiệm tán xạ hạt α.",
      "Mô tả được mô hình hành tinh nguyên tử của Rutherford.",
      "Nêu được đơn vị khối lượng nguyên tử là amu.",
      "Biểu diễn được kí hiệu hạt nhân của nguyên tử bằng số nucleon và số proton.",
      "Nêu được khái niệm đồng vị."],
    cond:'Phần trên: hạt α bắn vào hạt nhân vàng (Z = 79) đứng yên, chỉ có lực đẩy Coulomb, k e^{2} = 1,44 MeV·fm, 1 fm = 10^{-15} m; hình vẽ đúng tỉ lệ (1 fm = 1 đơn vị), riêng hạt α vẽ to hơn thật. Phần dưới: dựng hạt nhân từ proton và neutron (chỉ minh hoạ số hạt).',
    closer:'Nguyên tử gần như rỗng, vậy mà đặt bàn tay lên bàn không bị lọt xuống: nhờ lực điện chứ không nhờ “đặc”.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'E',label:'Động năng hạt α (MeV)',min:4,max:9,step:0.1,val:5,fmt:function(v){return dec(v,1)}},
        {k:'b',label:'Tham số va chạm b (fm): khoảng cách từ đường bay của α đến hạt nhân',min:0,max:72,step:2,val:40,fmt:function(v){return String(v)}},
        {k:'Z',label:'Số proton Z của hạt nhân dựng (hiện hạt nhân ở phần dưới)',min:1,max:10,step:1,val:6,fmt:function(v){return String(v)}},
        {k:'N',label:'Số neutron N của hạt nhân dựng',min:0,max:12,step:1,val:6,fmt:function(v){return String(v)}}],
      vb:'0 0 460 340', anim:true,
      svg:function(s,t){
        var E=s.E,b=s.b,Z=s.Z,N=s.N,A=Z+N, o='';
        var cx=176,cy=101,sc=1,a=semi(E);
        // --- Phần 1: tán xạ ---
        o+='<defs><clipPath id="clipA"><rect x="5" y="23" width="450" height="156"/></clipPath></defs>';
        o+='<text x="6" y="15" font-size="13" font-weight="700" style="fill:var(--svg-label)">Thí nghiệm tán xạ hạt α trên hạt nhân vàng</text>';
        o+='<rect x="4" y="22" width="452" height="158" rx="8" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/>';
        o+='<g clip-path="url(#clipA)">';
        // các đường tham chiếu (phía dưới), b = 6, 18, 36, 60
        var refs=[6,18,36,60];
        refs.forEach(function(rb){o+='<polyline points="'+path(a,rb,-1,cx,cy,sc)+'" fill="none" style="stroke:var(--svg-box)" stroke-opacity=".55" stroke-width="1.3"/>'});
        // vòng khoảng cách gần nhất
        var rm=rmin(E,b);
        o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(rm*sc).toFixed(1)+'" fill="none" style="stroke:var(--bad)" stroke-width="1.4" stroke-dasharray="4 3"/>';
        // đường bay được chọn
        o+='<polyline points="'+path(a,Math.max(b,1.2),1,cx,cy,sc)+'" fill="none" style="stroke:var(--bad)" stroke-width="2.4"/>';
        // đường b
        var bx=62;
        o+='<line x1="'+bx+'" y1="'+cy+'" x2="'+bx+'" y2="'+(cy-b)+'" style="stroke:var(--svg-label)" stroke-width="1.4" stroke-dasharray="3 2"/>';
        // mũi tên chỉ chiều bay của chùm (đầu vào, bên trái)
        refs.forEach(function(rb){o+='<polygon points="30,'+(cy+rb-4)+' 40,'+(cy+rb)+' 30,'+(cy+rb+4)+'" style="fill:var(--svg-box)" fill-opacity=".7"/>'});
        o+='<polygon points="30,'+(cy-Math.max(b,1.2)-4.5).toFixed(1)+' 41,'+(cy-Math.max(b,1.2)).toFixed(1)+' 30,'+(cy-Math.max(b,1.2)+4.5).toFixed(1)+'" style="fill:var(--bad)"/>';
        // hạt nhân vàng đúng tỉ lệ
        o+='<circle cx="'+cx+'" cy="'+cy+'" r="'+RAU+'" style="fill:var(--accent);stroke:var(--svg-box)" stroke-width="1.5"/>';
        // các hạt α chuyển động
        var ph=(0.38+t/TIME_LOOP)%1;
        var specs=[[Math.max(b,1.2),1,'sel']];refs.forEach(function(rb){specs.push([rb,-1,'ref'])});
        specs.forEach(function(sp){
          var H=Hat(a,sp[0],ph), p=kepler(a,sp[0],H);
          o+='<circle cx="'+(cx+sc*p[0]).toFixed(1)+'" cy="'+(cy-sp[1]*sc*p[1]).toFixed(1)+'" r="4.2" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1.2"/>';
        });
        o+='</g>';
        // nhãn
        if(b>=6)o+='<text x="'+(bx-14)+'" y="'+(cy-b/2+5)+'" font-size="13" font-weight="700" '+halo()+'>b</text>';
        o+='<text x="'+(cx+10)+'" y="'+(cy+22)+'" font-size="12" '+halo()+'>hạt nhân Au</text>';
        o+='<text x="10" y="40" font-size="12" '+halo()+'>chùm hạt α →</text>';
        o+='<text x="'+(cx+rm*sc*0.71+3).toFixed(1)+'" y="'+(cy-rm*sc*0.71-3).toFixed(1)+'" font-size="12" '+halo()+'>r<tspan baseline-shift="sub" font-size="9">min</tspan></text>';
        // thước 20 fm
        o+='<line x1="410" y1="168" x2="430" y2="168" style="stroke:var(--svg-label)" stroke-width="2"/>';
        o+='<text x="404" y="172" text-anchor="end" font-size="12" '+halo()+'>20 fm</text>';
        // --- Phần 2: dựng hạt nhân ---
        o+='<text x="6" y="196" font-size="13" font-weight="700" style="fill:var(--svg-label)">Dựng hạt nhân từ proton và neutron</text>';
        o+='<rect x="4" y="201" width="452" height="136" rx="8" fill="none" style="stroke:var(--svg-box)" stroke-width="2"/>';
        var ncx=72,ncy=270;
        for(var i=0;i<A;i++){
          var r=5.7*Math.sqrt(i+0.5), ang=i*2.399963, isP=Math.floor((i+1)*Z/A)>Math.floor(i*Z/A);
          o+='<circle cx="'+(ncx+r*Math.cos(ang)).toFixed(1)+'" cy="'+(ncy+r*Math.sin(ang)).toFixed(1)+'" r="4.6" style="fill:'+(isP?'var(--accent)':'var(--svg-box)')+';stroke:var(--svg-stroke)" stroke-width="1"/>';
        }
        var X=SYM[Z-1];
        o+='<text x="150" y="258" font-size="19" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">'+A+'</text>';
        o+='<text x="150" y="288" font-size="19" font-weight="700" text-anchor="end" style="fill:var(--svg-label)">'+Z+'</text>';
        o+='<text x="156" y="284" font-size="46" font-weight="700" style="fill:var(--svg-label)">'+X+'</text>';
        var st=isStable(Z,N);
        o+='<circle cx="226" cy="227" r="5" style="fill:var(--accent);stroke:var(--svg-box)" stroke-width="1.2"/><text x="236" y="232" font-size="13" style="fill:var(--svg-label)">proton: Z = '+Z+'</text>';
        o+='<circle cx="226" cy="251" r="5" style="fill:var(--svg-box);stroke:var(--svg-stroke)" stroke-width="1.2"/><text x="236" y="256" font-size="13" style="fill:var(--svg-label)">neutron: N = '+N+'</text>';
        o+='<text x="220" y="282" font-size="13" style="fill:var(--svg-label)">số khối A = Z + N = '+A+'</text>';
        o+='<text x="220" y="304" font-size="13" style="fill:var(--svg-label)">'+NAME[Z-1]+'-'+A+'</text>';
        o+='<text x="220" y="326" font-size="13" font-weight="700" style="fill:'+(st?'var(--ok)':'var(--bad)')+'">'+(st?'hạt nhân bền (có trong tự nhiên)':'không nằm trong các hạt nhân bền')+'</text>';
        return '<svg viewBox="0 0 460 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tán xạ hạt alpha trên hạt nhân vàng và mô hình hạt nhân gồm proton, neutron">'+o+'</svg>';
      },
      out:function(s){
        var E=s.E,b=s.b,Z=s.Z,N=s.N,A=Z+N,D=d0(E),th=theta(E,b),rm=rmin(E,b);
        var iso=STABLE[Z].map(function(n){return '^{'+(Z+n)+'}_{'+Z+'}'+SYM[Z-1]}).join(', ');
        return '<b>Tán xạ (bia vàng, E = '+dec(E,1)+' MeV):</b> bắn thẳng vào tâm (b = 0), α tiến gần nhất d_{0} = 2·79·1,44/E = <b>'+dec(D,1)+' fm</b> = '+sci(D*1e-15)+' m.'+
          '<br>Với b = '+b+' fm: góc lệch θ = <b>'+Math.round(th)+'°</b>, khoảng cách gần nhất r_{min} = '+dec(rm,1)+' fm. Bán kính hạt nhân vàng thực chỉ cỡ '+RAU+' fm, nhỏ hơn d_{0}.'+
          '<br><b>Hạt nhân dựng: ^{'+A+'}_{'+Z+'}'+SYM[Z-1]+'</b> ('+NAME[Z-1]+'): Z = '+Z+', N = '+N+', A = Z + N = '+A+'.'+
          '<br>Các đồng vị bền của '+NAME[Z-1]+': '+iso+'.';
      }
    },

    Q:[
      {t:'Dự đoán: Rutherford cho chùm hạt α (mang điện dương) đi qua một lá vàng rất mỏng và quan sát hướng bay của chúng. Kết quả nào xảy ra?',
        o:['Hầu hết hạt α bị lá vàng làm lệch mạnh khỏi phương ban đầu, chỉ rất ít hạt đi thẳng',
           'Hầu hết hạt α đi thẳng, rất ít hạt bị lệch mạnh, thậm chí bật ngược',
           'Toàn bộ hạt α bị lá vàng hấp thụ nên không có hạt nào ra khỏi lá',
           'Mọi hạt α bị lệch đều đặn về một phía với cùng một góc nhỏ'],c:1,
        h:'Nhìn phần tán xạ: ở b lớn thì đường bay của α ra sao? Có nhiều hạt bay sát hạt nhân không?',
        e:'Đa số hạt α xuyên thẳng; chỉ một phần rất nhỏ (cỡ một trên hàng nghìn đến hàng chục nghìn hạt) bị lệch góc lớn, vài hạt bật ngược.',
        r:{t:'Vì sao có rất ít hạt α bị bật ngược lại?',
          o:['Vì electron nặng hơn hạt α rất nhiều nên va chạm với electron làm α bật ngược lại',
             'Vì điện tích dương và khối lượng tập trung ở hạt nhân rất nhỏ, chỉ α bay sát hạt nhân mới bị đẩy mạnh',
             'Vì điện tích dương phân bố đều trong cả nguyên tử nên ở chỗ nào cũng đẩy α rất mạnh như nhau',
             'Vì lá vàng phản xạ hạt α giống như mặt gương ở mặt trước nên chỉ vài hạt xuyên qua được'],c:1}},
      {t:'Theo mô hình hành tinh nguyên tử của Rutherford, phát biểu nào đúng?',
        o:['Electron mang điện âm quay quanh hạt nhân mang điện dương ở tâm, như hành tinh quanh Mặt Trời',
           'Điện tích dương phân bố đều trong cả nguyên tử, các electron nằm rải rác bên trong khối điện tích dương đó',
           'Hạt nhân mang điện âm nằm ở tâm, còn các electron mang điện dương chuyển động xung quanh hạt nhân',
           'Electron nằm yên sát bề mặt hạt nhân nên nguyên tử là một khối đặc, không có khoảng trống'],c:0,
        h:'Nhớ kết quả thí nghiệm: nguyên tử gần như rỗng, điện tích dương tập trung ở đâu?',
        e:'Hạt nhân nhỏ, mang điện dương, chứa gần hết khối lượng; electron mang điện âm chuyển động xung quanh, phần lớn nguyên tử là khoảng trống.'},
      {t:'Trong các cặp hạt nhân dưới đây, cặp nào gồm hai đồng vị của cùng một nguyên tố hoá học (cùng chiếm một ô trong bảng tuần hoàn)?',
        o:['^{14}_{6}C và ^{14}_{7}N','^{23}_{11}Na và ^{23}_{12}Mg','^{12}_{6}C và ^{13}_{6}C','^{16}_{8}O và ^{14}_{7}N'],c:2,
        h:'Đồng vị: giống nhau ở đại lượng nào, khác nhau ở đại lượng nào trong bộ (Z, N)?',
        e:'Đồng vị có cùng số proton Z (cùng nguyên tố) nhưng khác số neutron N, nên khác số khối A. ^{12}_{6}C và ^{13}_{6}C cùng Z = 6.'},
      {t:'Đơn vị khối lượng nguyên tử (amu, còn kí hiệu u) được định nghĩa bằng:',
        o:['khối lượng của một nguyên tử hiđro ^{1}_{1}H ở trạng thái cơ bản','khối lượng của một nguyên tử cacbon ^{12}_{6}C đứng yên',
           '1/12 khối lượng của một nguyên tử cacbon ^{12}_{6}C','khối lượng của một hạt proton đứng yên'],c:2,
        h:'Cacbon-12 có khối lượng đúng 12 amu. Vậy 1 amu bằng bao nhiêu phần của nó?',
        e:'1 amu = 1/12 khối lượng một nguyên tử ^{12}_{6}C ≈ 1,66×10^{-27} kg, ứng với 931,5 MeV/c^{2}. Khối lượng mỗi nucleon xấp xỉ 1 amu.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Giữ E = 5 MeV. Hạt α ở b = 40 fm chỉ lệch nhẹ. Kéo b để α bay sát hạt nhân tới mức bị bật ngược về phía nguồn (góc lệch ít nhất 120°).',
        start:{E:5,b:40},h:'Nhìn góc lệch θ ở phần số liệu. Hạt lệch mạnh khi bay rất gần hạt nhân: b chỉ cỡ vài chục phần trăm của d_{0}, khoảng 10 fm.',
        ok:function(s){return theta(s.E,s.b)>=120},
        d:'Chỉ khi b rất nhỏ (cỡ 10^{-14} m) hạt α mới bị bật ngược.',
        k:'Hầu hết hạt α xuyên thẳng, chỉ hạt bay sát hạt nhân mới bị lệch góc lớn. Vậy điện tích dương và gần như toàn bộ khối lượng nguyên tử tập trung ở hạt nhân rất nhỏ; nguyên tử phần lớn là khoảng trống.'},
      {t:'Nhiệm vụ 2: Bắn α thẳng vào tâm hạt nhân vàng (b ≈ 0). Kéo E để α tiến gần hạt nhân nhất ở khoảng từ 40 đến 46 fm (cỡ 4×10^{-14} m).',
        start:{E:4,b:0},h:'Khi b = 0, khoảng cách gần nhất d_{0} = 2·79·1,44/E. Muốn d_{0} ≈ 43 fm thì E cỡ 5 đến 5,5 MeV.',
        ok:function(s){var r=rmin(s.E,s.b);return s.b<=4&&r>=40&&r<=46},
        d:'Động năng càng lớn thì α tới càng gần hạt nhân.',
        k:'Khi α bay thẳng vào tâm, động năng chuyển hết thành thế năng tĩnh điện ở điểm gần nhất: E = k·(2e)(Ze)/d. Vậy hạt nhân nhỏ hơn d (cỡ 10^{-14} m), tức nhỏ hơn nguyên tử (cỡ 10^{-10} m) ít nhất hàng nghìn lần; kích thước thật của hạt nhân còn nhỏ hơn d, cỡ 10^{-15} đến 10^{-14} m, tức nhỏ hơn nguyên tử cỡ 10^{4} đến 10^{5} lần.'},
      {t:'Nhiệm vụ 3: Ở phần dựng hạt nhân đang là ^{12}_{6}C. Giữ nguyên tố cacbon (Z = 6), kéo số neutron để tạo một đồng vị có số khối A = 13.',
        start:{Z:6,N:6},h:'Đồng vị giữ nguyên Z, chỉ đổi N; số khối A = Z + N = 13.',
        ok:function(s){return s.Z===6&&s.N===7},
        d:'^{13}_{6}C có Z = 6, N = 7, A = 13.',
        k:'Đồng vị là các hạt nhân cùng số proton Z (cùng nguyên tố) nhưng khác số neutron N nên khác số khối A. Kí hiệu ^{A}_{Z}X, với A = Z + N là số nucleon.'}
    ],

    retest:function(){
      var NUC=[['Li',3,7],['Be',4,9],['B',5,11],['C',6,14],['N',7,15],['O',8,17],['Ne',10,22],['Na',11,23],['Mg',12,25],['Al',13,27],
               ['Si',14,29],['Cl',17,35],['K',19,39],['Fe',26,56],['Co',27,59],['Cu',29,63],['Ag',47,107],['I',53,127],['Au',79,197],
               ['Pb',82,208],['Rn',86,222],['Ra',88,226],['U',92,235],['U',92,238]];
      for(var tries=0;tries<50;tries++){
        var nu=pick(NUC), X=nu[0], Z=nu[1], A=nu[2], N=A-Z, sym='^{'+A+'}_{'+Z+'}'+X;
        var kind=Math.floor(Math.random()*4), t,o,e,h,meta={kind:kind,Z:Z,A:A,N:N,X:X};
        if(kind===0){
          t='Hạt nhân của một nguyên tử được kí hiệu '+sym+', trong đó X là kí hiệu hoá học của nguyên tố. Hạt nhân này chứa bao nhiêu neutron (hạt không mang điện)?';
          o=[N+' neutron',(A+Z)+' neutron',Z+' neutron',A+' neutron'];
          h='Số khối A cho biết tổng số nucleon (proton và neutron).';
          e='Số khối A = Z + N nên N = A − Z = '+A+' − '+Z+' = '+N+'.';
        }else if(kind===1){
          var S=2*Z+N, k=2*Z-N;
          t='Một nguyên tử trung hoà có tổng số các hạt proton, neutron và electron là '+S+'; trong đó số hạt mang điện nhiều hơn số hạt không mang điện là '+k+'. Số khối của hạt nhân nguyên tử này là bao nhiêu?';
          o=[String(A),String(S),String(2*Z),String(N)];
          h='Nguyên tử trung hoà có số electron bằng số proton: hạt mang điện gồm Z proton và Z electron; hạt không mang điện là N neutron.';
          e='Hạt mang điện: 2Z; hạt không mang điện: N. Ta có 2Z + N = '+S+' và 2Z − N = '+k+', suy ra Z = '+Z+', N = '+N+', số khối A = Z + N = '+A+'.';
          meta.S=S;meta.k=k;
        }else if(kind===2){
          var Zt=pick([29,47,78,79,82]), E=Math.round((4.5+Math.random()*4)*10)/10, d=2*Zt*KE2/E;
          t='Hạt α có động năng '+dec(E,1)+' MeV bắn thẳng vào hạt nhân có Z = '+Zt+' của một lá kim loại (coi hạt nhân đứng yên, chỉ có lực đẩy Coulomb). Biết k e^{2} = 1,44 MeV·fm, với 1 fm = 10^{-15} m. Khoảng cách gần nhất giữa hạt α và hạt nhân là bao nhiêu fm?';
          o=[dec(d,1)+' fm',dec(d/2,1)+' fm',dec(2*d,1)+' fm',dec(d/10,1)+' fm'];
          h='Ở điểm gần nhất α dừng lại, toàn bộ động năng đã đổi thành thế năng tĩnh điện giữa điện tích 2e và Ze.';
          e='Bảo toàn năng lượng: E = k·(2e)(Ze)/d, nên d = 2Z·k e^{2}/E = 2·'+Zt+'·1,44/'+dec(E,1)+' = '+dec(d,1)+' fm (cỡ '+sci(d*1e-15)+' m).';
          meta.Zt=Zt;meta.E=E;
        }else{
          t='Coi khối lượng của hạt nhân '+sym+' xấp xỉ A amu, với 1 amu = 1,66×10^{-27} kg. Khối lượng của hạt nhân này khoảng bao nhiêu kilôgam?';
          o=[sci(A*1.66e-27)+' kg',sci(Z*1.66e-27)+' kg',sci(N*1.66e-27)+' kg',sci(1.66e-27/A)+' kg'];
          h='Mỗi nucleon có khối lượng xấp xỉ 1 amu; hạt nhân có A nucleon.';
          e='m ≈ A·1 amu = '+A+'·1,66×10^{-27} = '+sci(A*1.66e-27)+' kg.';
        }
        if(new Set(o).size===4&&new Set(o.map(function(x){return parseFloat(x.replace(',','.'))})).size===4){
          var pos=Math.floor(Math.random()*4), good=o[0], rest=o.slice(1); rest.splice(pos,0,good);
          return {t:t,o:rest,c:pos,h:h,e:e,meta:meta};}
      }
      throw new Error('retest không sinh được đề');
    },

    TRAPS:[
      {t:'Bẫy 1: “Các hạt α bị lệch vì va chạm với electron của nguyên tử vàng.”',
        w:'Electron cũng mang điện nên dễ nghĩ chúng đẩy hạt α.',
        f:'Khối lượng electron chỉ bằng khoảng 1/7300 khối lượng hạt α, không thể làm α lệch mạnh hay bật ngược. Lực đẩy mạnh đến từ hạt nhân mang điện dương, nặng và rất nhỏ.'},
      {t:'Bẫy 2: “^{14}_{6}C và ^{14}_{7}N cùng số khối 14 nên là đồng vị.”',
        w:'Thấy cùng số 14 là kết luận ngay.',
        f:'Đồng vị phải cùng số proton Z (cùng nguyên tố), chỉ khác số neutron. ^{14}_{6}C và ^{14}_{7}N khác Z nên là hai nguyên tố khác nhau.'},
      {t:'Bẫy 3: “Hạt nhân chiếm gần hết thể tích nguyên tử.”',
        w:'Hình vẽ mô hình thường vẽ hạt nhân to cho dễ nhìn.',
        f:'Nguyên tử cỡ 10^{-10} m, hạt nhân chỉ cỡ 10^{-15} đến 10^{-14} m: nhỏ hơn hàng chục nghìn lần, nhưng chứa hầu hết khối lượng nguyên tử.'},
      {t:'Bẫy 4: “Số khối A chính là khối lượng hạt nhân tính theo amu, đúng chính xác.”',
        w:'Thấy khối lượng hạt nhân gần bằng A amu nên coi như bằng nhau.',
        f:'A là số nucleon (một số nguyên). Khối lượng hạt nhân tính theo amu chỉ xấp xỉ A và hơi khác A (ví dụ ^{4}_{2}He khoảng 4,0015 amu).'}
    ],

    MORE:[
      'Bán kính hạt nhân có thể ước lượng bằng công thức thực nghiệm R ≈ 1,2·A^{1/3} fm. Với vàng (A = 197), R ≈ 7 fm, nhỏ hơn khoảng cách gần nhất 45 fm mà α 5 MeV tới được; vì vậy tán xạ của α 5 MeV trên vàng chỉ do lực đẩy Coulomb.',
      'Thí nghiệm do Geiger và Marsden thực hiện năm 1909, dưới sự hướng dẫn của Rutherford; năm 1911 Rutherford phân tích kết quả và đề xuất mô hình hành tinh nguyên tử.',
      'Khối lượng riêng của vật chất hạt nhân khoảng 2×10^{17} kg/m^{3}: một thìa cà phê (cỡ 5 cm^{3}) vật chất hạt nhân nặng cỡ một tỉ tấn.'],

    TF:[
      {t:'Câu 1. Trong thí nghiệm tán xạ hạt α của Rutherford trên lá vàng mỏng:',
        s:[{t:'Đa số hạt α đi qua lá vàng mà gần như không bị lệch hướng.',v:true,
            e:'Đúng: nguyên tử phần lớn là khoảng trống nên đa số α không bay sát hạt nhân.'},
           {t:'Kết quả cho thấy hạt nhân có kích thước cỡ 10^{-10} m, bằng kích thước nguyên tử.',v:false,
            e:'Sai: hạt nhân cỡ 10^{-15} đến 10^{-14} m, còn 10^{-10} m là kích thước nguyên tử.'},
           {t:'Một số ít hạt α bị lệch góc lớn vì bị các electron của vàng đẩy mạnh.',v:false,
            e:'Sai: electron quá nhẹ. Lệch mạnh là do lực đẩy của hạt nhân dương, nặng và rất nhỏ.'},
           {t:'Hạt α càng có động năng lớn thì khi bắn thẳng vào tâm hạt nhân càng tiến gần hạt nhân hơn.',v:true,
            e:'Đúng: khoảng cách gần nhất d = 2Z·k e^{2}/E tỉ lệ nghịch với động năng E.'}]},
      {t:'Câu 2. Về kí hiệu hạt nhân ^{A}_{Z}X và khái niệm đồng vị, hãy cho biết mỗi phát biểu sau đúng hay sai:',
        s:[{t:'^{12}_{6}C và ^{13}_{6}C là hai đồng vị của cacbon.',v:true,
            e:'Đúng: cùng Z = 6, khác số neutron (6 và 7).'},
           {t:'^{14}_{6}C và ^{14}_{7}N là đồng vị của nhau vì có cùng số khối.',v:false,
            e:'Sai: đồng vị phải cùng Z. Hai hạt nhân này khác Z (6 và 7) nên là hai nguyên tố khác nhau.'},
           {t:'Hạt nhân ^{238}_{92}U có 146 neutron.',v:true,
            e:'Đúng: N = A − Z = 238 − 92 = 146.'},
           {t:'1 amu bằng khối lượng của một nguyên tử hiđro ^{1}_{1}H.',v:false,
            e:'Sai: 1 amu bằng 1/12 khối lượng nguyên tử ^{12}_{6}C; nguyên tử ^{1}_{1}H nặng khoảng 1,0078 amu.'}]}
    ]
  };
  window.LESSON.sim={d0:d0,semi:semi,theta:theta,rmin:rmin,kepler:kepler,Hat:Hat,SYM:SYM,STABLE:STABLE,KE2:KE2,ZAU:ZAU,RAU:RAU};
})();
