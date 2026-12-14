/* PHẦN MÃ của bài 12 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-12.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 12 – Vật lí 12: Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  var K=1.38e-23, NA=6.02e23, R=8.31;                // hằng số theo SGK (xem docs/nguon-bai-12.md)
  var NMOL=0.050, NN=NMOL*NA;                         // lượng khí cố định: 0,050 mol, N = 3,01×10^22 phân tử
  var GAS=[{s:'H_{2}',u:'H₂',M:2,nm:'hiđrô',r:3},{s:'He',u:'He',M:4,nm:'hêli',r:3.5},
           {s:'N_{2}',u:'N₂',M:28,nm:'nitơ',r:4.5},{s:'CO_{2}',u:'CO₂',M:44,nm:'cacbonic',r:5.5}];
  var REF={V:2.5,T:300,g:2};
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  function sf(x,s){
    if(x===0)return '0';
    var r=Number(x.toPrecision(s)), e=Math.floor(Math.log10(Math.abs(r))), d=Math.max(0,s-1-e);
    return r.toFixed(d).replace('.',',').replace('-','−');
  }
  function sci(x,d){var e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);if(+m.toFixed(d)>=10){m/=10;e++}return dec(m,d)+'×10^{'+(e<0?'−':'')+Math.abs(e)+'}'}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function calc(s){
    var g=GAS[s.g], m=g.M/1000/NA, V=s.V/1000, T=s.T;
    var E=1.5*K*T, v2=3*K*T/m, mu=NN/V, p=mu*m*v2/3;        // E_đ = (3/2)kT; p = (1/3)μ m v̄²
    return {g:g,m:m,E:E,v2:v2,v:Math.sqrt(v2),mu:mu,p:p,pk:p/1000,pn:NMOL*R*T/V};  // pn = nRT/V để đối chiếu
  }

  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var Gn=rng(2211), P=[];
  for(var i=0;i<18;i++)P.push({gx:Gn(),gy:Gn(),th:Gn()*6.283,f:0.8+0.4*Gn()});
  function tri(u,lo,hi){var L=hi-lo,m=((u-lo)%(2*L)+2*L)%(2*L);return lo+(m<L?m:2*L-m)}

  var X0=20, Y0=44, Y1=154, UL=46;
  var LBL='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function sup(t){return '<tspan baseline-shift="super" font-size="11">'+t+'</tspan>'}
  function bar(y,label,frac,ref,color){
    var w=164, x=246, o='';
    o+='<text x="'+x+'" y="'+(y-10)+'" font-size="12" font-weight="700" '+LBL+'>'+label+'</text>';
    o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="14" rx="3" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
    o+='<rect x="'+x+'" y="'+y+'" width="'+(w*Math.min(1,frac)).toFixed(1)+'" height="14" rx="3" style="fill:'+color+'" opacity=".85"/>';
    o+='<line x1="'+(x+w*ref).toFixed(1)+'" y1="'+(y-3)+'" x2="'+(x+w*ref).toFixed(1)+'" y2="'+(y+17)+'" style="stroke:var(--svg-label)" stroke-width="1.5" stroke-dasharray="3 2"/>';
    return o;
  }
  var UNI=['hiđrô (H₂)','hêli (He)','nitơ (N₂)','cacbonic (CO₂)'];

  window.LESSON = {
    id:'VL12-B12', total:10, MINTH:9,
    title:'Bài 12: Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Viết được biểu thức áp suất theo mô hình động học phân tử.",
      "Thiết lập và viết được biểu thức động năng phụ thuộc nhiệt độ.",
      "Nêu được áp suất phân tử lên thành bình tỉ lệ thuận với khối lượng phân tử, mật độ phân tử, trung bình của bình phương tốc độ phân tử.",
      "Vận dụng được công thức áp suất theo mô hình động học phân từ và công thức động năng trung bình của phân tử phụ thuộc nhiệt độ, giải thích được biểu thức liên hệ các thông số trạng thái của quá trình đẳng nhiệt và đẳng tích."],
    cond:'Lượng khí cố định 0,050 mol (N = 3,01×10^{22} phân tử; trong hình chỉ vẽ 18 hạt đại diện). k = 1,38×10^{-23} J/K, N_{A} = 6,02×10^{23} mol^{-1}, T = t + 273. Khối lượng phân tử m = M/N_{A}. Bỏ qua kích thước phân tử và lực tương tác. Vạch nét đứt: N₂ ở 300 K, V = 2,5 L.',
    closer:'Nóng lên thì phân tử không “giận dữ” hơn từng con, mà cả bầy chạy nhanh hơn trung bình.',

    lab:{
      sliders:[
        {k:'g',label:'Loại khí',min:0,max:3,step:1,val:2,fmt:function(v){return UNI[v]+', M = '+GAS[v].M+' g/mol'}},
        {k:'T',label:'Nhiệt độ T (kelvin)',min:100,max:700,step:20,val:300,fmt:function(v){return v+' K ('+(v-273)+' °C)'}},
        {k:'V',label:'Thể tích V (lít)',min:1.0,max:4.0,step:0.25,val:2.5,fmt:function(v){return dec(v,2)+' L'}}],
      vb:'0 0 420 200', anim:true,
      svg:function(s,t){
        var c=calc(s), r0=calc(REF), g=c.g, W=UL*s.V, xr=X0+W, o='';
        o+='<rect x="'+X0+'" y="'+Y0+'" width="'+W+'" height="'+(Y1-Y0)+'" rx="3" style="fill:var(--particle)" opacity=".10"/>';
        o+='<rect x="'+X0+'" y="'+Y0+'" width="'+W+'" height="'+(Y1-Y0)+'" rx="3" fill="none" style="stroke:var(--svg-box)" stroke-width="3"/>';
        var gx=X0+UL*REF.V;
        o+='<line x1="'+gx+'" y1="'+(Y0-6)+'" x2="'+gx+'" y2="'+(Y1+6)+'" style="stroke:var(--svg-label)" stroke-width="1.5" stroke-dasharray="4 3"/>';
        // hạt: tốc độ vẽ tỉ lệ căn(T/M) (đúng quy luật v ~ căn(T/m))
        var vis=14*Math.sqrt(s.T/g.M), lo=X0+g.r+2, hi=xr-g.r-2, top=Y0+g.r+2, bot=Y1-g.r-2;
        for(var i=0;i<P.length;i++){var p=P[i],f=vis*p.f;
          var x=tri(lo+p.gx*(hi-lo)+f*Math.cos(p.th)*t,lo,hi), y=tri(top+p.gy*(bot-top)+f*Math.sin(p.th)*t,top,bot);
          o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+g.r+'" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>';}
        // mũi tên lực lên thành bên phải: độ dài tỉ lệ áp suất (thang 0–300 kPa)
        var L=6+34*Math.min(1,c.pk/300);
        [Y0+22,(Y0+Y1)/2,Y1-22].forEach(function(y){
          o+='<line x1="'+(xr+3).toFixed(1)+'" y1="'+y+'" x2="'+(xr+3+L).toFixed(1)+'" y2="'+y+'" style="stroke:var(--accent)" stroke-width="3"/>';
          o+='<polygon points="'+(xr+3+L+7).toFixed(1)+','+y+' '+(xr+3+L).toFixed(1)+','+(y-5)+' '+(xr+3+L).toFixed(1)+','+(y+5)+'" style="fill:var(--accent)"/>';});
        o+='<text x="'+X0+'" y="28" font-size="13" font-weight="700" '+LBL+'>Khí '+g.u+' · M = '+g.M+' g/mol</text>';
        o+='<line x1="'+X0+'" y1="166" x2="'+xr+'" y2="166" style="stroke:var(--svg-label)" stroke-width="1.5"/>';
        o+='<text x="'+((X0+xr)/2).toFixed(1)+'" y="186" font-size="13" font-weight="700" text-anchor="middle" '+LBL+'>V = '+dec(s.V,2)+' L</text>';
        o+=bar(50,'p = '+dec(c.pk,1)+' kPa',c.pk/300,r0.pk/300,'var(--main)');
        o+=bar(96,'E<tspan baseline-shift="sub" font-size="11">đ</tspan> = '+dec(c.E*1e21,2)+'×10'+sup('−21')+' J',c.E*1e21/15,r0.E*1e21/15,'var(--bad)');
        o+=bar(142,'√(v̄²) = '+Math.round(c.v)+' m/s',c.v/3000,r0.v/3000,'var(--ok)');
        o+='<text x="246" y="186" font-size="11" '+LBL+'>Nét đứt: N₂, 300 K, 2,5 L</text>';
        return '<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hạt khí trong hộp và các thanh đo p, động năng, tốc độ">'+o+'</svg>';
      },
      out:function(s){var c=calc(s);
        return '<b>Khí '+c.g.s+'</b>: m = M/N_{A} = '+sci(c.m,2)+' kg · μ = N/V = '+sci(c.mu,2)+' m^{-3}'+
          '<br>E_{đ} = (3/2)kT = '+sci(c.E,2)+' J <small>(cùng T thì mọi khí như nhau)</small>'+
          '<br>v̄² = 3kT/m = '+sci(c.v2,2)+' m²/s² → √(v̄²) = '+Math.round(c.v)+' m/s'+
          '<br><b>p = (1/3)μ m v̄² = '+dec(c.pk,1)+' kPa</b> <small>(= NkT/V, trùng với nRT/V)</small>';}
    },

    Q:[
      {t:'Một bình kín chứa khí lí tưởng, số phân tử và thể tích không đổi. Tăng nhiệt độ tuyệt đối của khí lên gấp bốn lần. Tốc độ căn quân phương √(v̄²) của phân tử khí sẽ:',
        o:['Tăng gấp mười sáu lần','Tăng gấp bốn lần','Không đổi','Tăng gấp hai lần'],c:3,
        h:'Nhiệm vụ 1: động năng trung bình tỉ lệ với T, mà động năng gắn với v̄², không phải v.',
        e:'(1/2)m·v̄² = (3/2)kT nên v̄² tỉ lệ với T, do đó √(v̄²) tỉ lệ với √T. T gấp 4 thì √(v̄²) chỉ gấp 2.',
        r:{t:'Vì sao em chọn như vậy?',
          o:['Vì v tỉ lệ thuận với T nên T tăng bốn lần thì v cũng tăng bốn lần','Vì khối lượng phân tử giảm khi khí nóng lên nên tốc độ tăng nhiều hơn','Vì nhiệt độ chỉ làm tăng số va chạm chứ không làm đổi tốc độ phân tử','Vì E_{đ} tỉ lệ với T mà E_{đ} tỉ lệ với v̄², nên v tỉ lệ với căn của T'],c:3}},
      {t:'Lấy k = 1,38×10^{-23} J/K. Động năng tịnh tiến trung bình của một phân tử khí lí tưởng ở 27 °C là:',
        o:['4,14×10^{-21} J','6,21×10^{-21} J','5,59×10^{-22} J','1,24×10^{-20} J'],c:1,
        h:'Dùng E_{đ} = (3/2)kT với T tính bằng kelvin.',
        e:'T = 27 + 273 = 300 K. E_{đ} = (3/2)kT = 1,5·1,38×10^{-23}·300 ≈ 6,21×10^{-21} J.'},
      {t:'Khí nitơ có mật độ phân tử μ = 2,5×10^{25} m^{-3}, khối lượng một phân tử m = 4,65×10^{-26} kg, tốc độ căn quân phương √(v̄²) = 500 m/s. Áp suất khí lên thành bình xấp xỉ:',
        o:['1,94×10^{2} Pa','2,91×10^{5} Pa','1,45×10^{5} Pa','9,69×10^{4} Pa'],c:3,
        h:'p = (1/3)μ m v̄² và v̄² là bình phương của √(v̄²).',
        e:'v̄² = 500² = 2,5×10^{5} m²/s². p = (1/3)·2,5×10^{25}·4,65×10^{-26}·2,5×10^{5} ≈ 9,69×10^{4} Pa.'},
      {t:'Nung nóng khí trong bình kín (thể tích và số phân tử không đổi) thì áp suất khí tăng. Theo mô hình động học phân tử, nguyên nhân chính là:',
        o:['Mỗi phân tử khí nặng thêm nên xung lượng truyền cho thành bình lớn hơn nhiều','Phân tử khí chuyển động nhanh hơn nên va chạm với thành bình mạnh và dồn dập hơn','Số phân tử khí trong bình tăng lên nên va chạm với thành bình nhiều hơn hẳn','Thể tích bình tăng lên nên các phân tử khí có thêm chỗ để chuyển động mạnh'],c:1,
        h:'p = (1/3)μ m v̄²: đại lượng nào trong công thức thay đổi khi chỉ tăng nhiệt độ?',
        e:'Nhiệt độ tăng thì v̄² tăng; μ và m không đổi nên p tăng (p tỉ lệ với T khi V không đổi, đúng với quá trình đẳng tích).'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Chọn khí cacbonic (CO₂, phân tử nặng). Kéo nhiệt độ để động năng trung bình E_{đ} của phân tử gấp đôi giá trị ở 300 K (xem thanh E_{đ}). Rồi đổi sang khí khác xem E_{đ} có đổi không.',
        start:{g:2,T:300,V:2.5},h:'E_{đ} = (3/2)kT: muốn E_{đ} gấp đôi thì T (kelvin) phải gấp đôi.',
        ok:function(s){var r=calc(s).E/(1.5*K*300);return s.g===3&&r>=1.9&&r<=2.1},
        d:'Động năng trung bình chỉ phụ thuộc nhiệt độ tuyệt đối, không phụ thuộc loại khí.',
        k:'E_{đ} = (3/2)kT: động năng tịnh tiến trung bình của phân tử chỉ phụ thuộc T, không phụ thuộc loại khí; T gấp đôi (kelvin) thì E_{đ} gấp đôi.'},
      {t:'Nhiệm vụ 2: Giữ nhiệt độ khoảng 300 K (280–320 K). Chọn loại khí để tốc độ căn quân phương √(v̄²) nằm trong khoảng 450–560 m/s.',
        start:{g:0,T:300,V:2.5},h:'Cùng nhiệt độ thì phân tử nhẹ chạy nhanh hơn: √(v̄²) = √(3kT/m). Thử lần lượt các khí.',
        ok:function(s){var v=calc(s).v;return Math.abs(s.T-300)<=20&&v>=450&&v<=560},
        d:'Cùng nhiệt độ, tốc độ căn quân phương tỉ lệ nghịch với căn khối lượng phân tử.',
        k:'Cùng T thì E_{đ} bằng nhau, nên phân tử nhẹ có tốc độ lớn hơn: √(v̄²) = √(3kT/m) tỉ lệ với 1/√m. Ở khoảng 300 K, nitơ có √(v̄²) ≈ 517 m/s, hiđrô ≈ 1930 m/s.'},
      {t:'Nhiệm vụ 3: Giữ nhiệt độ khoảng 300 K (280–320 K). Nén khí từ V = 2,5 L để mật độ phân tử μ tăng ít nhất 1,8 lần. Quan sát v̄² và áp suất p.',
        start:{g:2,T:300,V:2.5},h:'μ = N/V: muốn μ tăng 1,8 lần thì V phải giảm còn khoảng 2,5/1,8 L hoặc nhỏ hơn.',
        ok:function(s){return Math.abs(s.T-300)<=20&&s.V<=2.5/1.8+1e-9},
        d:'Nén ở nhiệt độ gần không đổi: v̄² giữ nguyên, μ tăng nên p tăng.',
        k:'p = (1/3)μ m v̄². Đẳng nhiệt thì v̄² không đổi; V giảm làm μ = N/V tăng nên p tăng tỉ lệ nghịch với V (định luật Boyle).'}
    ],

    // ---------- Kiểm tra lại: đổi số ----------
    retest:function(){
      var kind=pick(['A','B','C','D','E']), it, tries=0;
      do{ it=make(kind); tries++ }while(!it.good&&tries<300);
      var idx=shuf([0,1,2,3]), o=[], c=0;
      idx.forEach(function(k,pos){o[pos]=it.opts[k];if(k===0)c=pos});
      return {t:it.t,o:o,c:c,h:it.h,e:it.e,meta:it.meta};
      function dist(a){for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++){if(Math.abs(a[i]-a[j])<0.04*Math.max(Math.abs(a[i]),Math.abs(a[j]),1e-30))return false}return true}
      function mant(x){var e=Math.floor(Math.log10(Math.abs(x)));return Math.abs(x)/Math.pow(10,e)}
      function sg(x){return (x<0?'−':'')+Math.abs(x)}
      function make(kd){
        var good=true,t,opts,h,e,meta,vals;
        if(kd==='A'){ // E_đ = (3/2)kT
          var tc=pick([7,27,47,127,227,327,427,527,727]), T=tc+273;
          vals=[1.5*K*T,1.5*K*tc,K*T,3*K*T];
          opts=vals.map(function(x){return sci(x,2)+' J'});
          good=dist(vals)&&dist(vals.map(mant));
          t='Lấy k = 1,38×10^{-23} J/K. Động năng tịnh tiến trung bình của một phân tử khí lí tưởng ở '+tc+' °C là:';
          h='E_{đ} = (3/2)kT với T = t + 273 (kelvin); đừng quên hệ số 3/2.';
          e='T = '+tc+' + 273 = '+T+' K. E_{đ} = (3/2)kT = 1,5·1,38×10^{-23}·'+T+' ≈ '+sci(vals[0],2)+' J.';
          meta={kind:'A',t:tc};
        }else if(kd==='B'){ // p = (1/3) μ m v̄²
          var mu=pick([1.0,1.5,2.0,2.5,3.0]), g=pick([['hêli',0.664],['nitơ',4.65],['ôxi',5.32],['cacbonic',7.31]]), v=pick([300,400,500,600,800]);
          var m=g[1]*1e-26, p=mu*1e25*m*v*v/3/1000;
          vals=[p,p*3,p*1.5,mu*1e25*m*v/3/1000];
          opts=vals.map(function(x){return sf(x,3)+' kPa'});
          good=dist(vals);
          t='Khí '+g[0]+' có mật độ phân tử μ = '+sf(mu,2)+'×10^{25} m^{-3}, khối lượng một phân tử m = '+sf(g[1],3)+'×10^{-26} kg, tốc độ căn quân phương √(v̄²) = '+v+' m/s. Áp suất khí lên thành bình xấp xỉ:';
          h='p = (1/3)μ m v̄², trong đó v̄² là bình phương của √(v̄²) (đừng quên bình phương, đừng quên 1/3).';
          e='v̄² = '+v+'² = '+sci(v*v,2)+' m²/s². p = (1/3)·'+sf(mu,2)+'×10^{25}·'+sf(g[1],3)+'×10^{-26}·'+sci(v*v,2)+' ≈ '+sf(p,3)+' kPa.';
          meta={kind:'B',mu:mu,m:g[1],v:v};
        }else if(kd==='C'){ // tỉ số tốc độ căn quân phương
          var t1=pick([7,27,47,87,127,227]), t2=pick([27,57,127,227,327,427,527,727]);
          if(t1===t2)return {good:false};
          var T1=t1+273,T2=t2+273;
          vals=[Math.sqrt(T2/T1),T2/T1,Math.sqrt(t2/t1),t2/t1];
          opts=vals.map(function(x){return sf(x,3)+' lần'});
          good=dist(vals);
          t='Một lượng khí lí tưởng được đưa từ '+t1+' °C đến '+t2+' °C. Tốc độ căn quân phương √(v̄²) của phân tử khí thay đổi thế nào so với lúc đầu? Gấp khoảng bao nhiêu lần?';
          h='√(v̄²) tỉ lệ với √T, với T tính bằng kelvin.';
          e='T_{1} = '+T1+' K, T_{2} = '+T2+' K. √(v̄²_{2})/√(v̄²_{1}) = √(T_{2}/T_{1}) = √('+T2+'/'+T1+') ≈ '+sf(vals[0],3)+' lần.';
          meta={kind:'C',t1:t1,t2:t2};
        }else if(kd==='D'){ // √(3kT/m)
          var gg=pick([['hiđrô',0.332],['hêli',0.664],['nitơ',4.65],['ôxi',5.32],['cacbonic',7.31]]), td=pick([7,27,47,127,227,327,527]);
          var mm=gg[1]*1e-26, Td=td+273;
          vals=[Math.sqrt(3*K*Td/mm),Math.sqrt(K*Td/mm),Math.sqrt(3*K*td/mm),Math.sqrt(2*K*Td/mm)];
          opts=vals.map(function(x){return sf(x,3)+' m/s'});
          good=dist(vals);
          t='Phân tử khí '+gg[0]+' có khối lượng m = '+sf(gg[1],3)+'×10^{-26} kg. Lấy k = 1,38×10^{-23} J/K. Ở '+td+' °C, tốc độ căn quân phương √(v̄²) của phân tử xấp xỉ:';
          h='Từ (1/2)m·v̄² = (3/2)kT suy ra v̄² = 3kT/m, rồi lấy căn bậc hai; T tính bằng kelvin.';
          e='T = '+td+' + 273 = '+Td+' K. v̄² = 3kT/m = 3·1,38×10^{-23}·'+Td+'/('+sf(gg[1],3)+'×10^{-26}) ≈ '+sci(3*K*Td/mm,2)+' m²/s²; √(v̄²) ≈ '+sf(vals[0],3)+' m/s.';
          meta={kind:'D',m:gg[1],t:td};
        }else{ // E_đ → nhiệt độ
          var TT=pick([350,400,500,600,800,1000,1200]), Eg=+(1.5*K*TT*1e21).toPrecision(3);
          var Ei=Eg*1e-21;
          vals=[2*Ei/(3*K)-273,2*Ei/(3*K),Ei/K-273,3*Ei/(2*K)-273].map(Math.round);
          opts=vals.map(function(x){return sg(x)+' °C'});
          good=dist(vals.map(Math.abs))&&Math.min.apply(null,vals.map(Math.abs))>=5;
          t='Động năng tịnh tiến trung bình của một phân tử khí lí tưởng là '+sf(Eg,3)+'×10^{-21} J. Lấy k = 1,38×10^{-23} J/K. Nhiệt độ của khí khoảng bao nhiêu °C (làm tròn đến °C)?';
          h='Từ E_{đ} = (3/2)kT suy ra T = 2E_{đ}/(3k) (kelvin), rồi đổi sang °C.';
          e='T = 2E_{đ}/(3k) = 2·'+sf(Eg,3)+'×10^{-21}/(3·1,38×10^{-23}) ≈ '+Math.round(2*Ei/(3*K))+' K, tức t ≈ '+sg(vals[0])+' °C.';
          meta={kind:'E',E:Eg};
        }
        return {good:good,t:t,opts:opts,h:h,e:e,meta:meta};
      }
    },

    TRAPS:[
      {t:'Bẫy 1: “v̄² là bình phương của tốc độ trung bình.”',
        w:'Thấy ký hiệu có dấu gạch ngang trên đầu nên tưởng đó là (v̄)².',
        f:'v̄² là trung bình của v² (trung bình của các bình phương). Công thức p = (1/3)μ m v̄² dùng đại lượng này; √(v̄²) là tốc độ căn quân phương.'},
      {t:'Bẫy 2: “Nhiệt độ gấp đôi thì tốc độ phân tử gấp đôi.”',
        w:'Thấy “nóng gấp đôi” nên nghĩ “chạy nhanh gấp đôi”.',
        f:'E_{đ} = (3/2)kT tỉ lệ với T, mà E_{đ} gắn với v̄². Nên T gấp đôi (kelvin) thì √(v̄²) chỉ gấp √2 lần.'},
      {t:'Bẫy 3: “Cùng nhiệt độ thì phân tử nào cũng chạy nhanh như nhau.”',
        w:'Nhớ E_{đ} chỉ phụ thuộc T rồi suy ra tốc độ cũng thế.',
        f:'Cùng T thì động năng trung bình bằng nhau, nhưng tốc độ thì khác: phân tử nhẹ (hiđrô) nhanh hơn phân tử nặng (cacbonic).'},
      {t:'Bẫy 4: “Áp suất khí lên thành bình là do trọng lượng của các phân tử.”',
        w:'Quen với áp suất chất lỏng do trọng lượng cột nước.',
        f:'Áp suất chất khí trong bình chủ yếu do các phân tử va chạm vào thành bình; trọng lượng của chúng trong bình nhỏ là không đáng kể.'}
    ],

    MORE:[
      'Công thức p = (1/3)μ m v̄² kết hợp với E_{đ} = (1/2)m v̄² = (3/2)kT cho p = μkT = NkT/V, tức pV = NkT. Vì k = R/N_{A} nên pV = nRT: đây chính là phương trình Claperon của Bài 11.',
      'Ở khoảng 300 K, √(v̄²) của phân tử nitơ cỡ 517 m/s và của hiđrô cỡ 1930 m/s, đều lớn hơn tốc độ âm trong không khí (khoảng 340 m/s).',
      'Hằng số k = R/N_{A} = 8,31/6,02×10^{23} ≈ 1,38×10^{-23} J/K.'],

    TF:[
      {t:'Câu 1. Về áp suất khí theo mô hình động học phân tử, p = (1/3)μ m v̄²:',
        s:[{t:'Áp suất khí tỉ lệ thuận với mật độ phân tử, khối lượng một phân tử và trung bình bình phương tốc độ.',v:true,
            e:'Đúng: ba đại lượng μ, m, v̄² đều nằm ở tử số của công thức.'},
           {t:'Áp suất khí lên thành bình chủ yếu do trọng lượng các phân tử khí đè xuống đáy bình.',v:false,
            e:'Sai: áp suất khí do các phân tử va chạm vào thành bình, theo mọi phương như nhau.'},
           {t:'Nếu giữ nguyên μ và m, v̄² tăng gấp đôi thì áp suất tăng gấp đôi.',v:true,
            e:'Đúng: p tỉ lệ thuận với v̄².'},
           {t:'Nếu giữ nguyên μ và m, tốc độ của mỗi phân tử tăng gấp đôi thì áp suất cũng chỉ tăng gấp đôi.',v:false,
            e:'Sai: v̄² tăng gấp bốn nên áp suất tăng gấp bốn.'}]},
      {t:'Câu 2. Về quan hệ giữa động năng phân tử và nhiệt độ:',
        s:[{t:'Ở cùng nhiệt độ, động năng tịnh tiến trung bình của phân tử hêli và phân tử nitơ bằng nhau.',v:true,
            e:'Đúng: E_{đ} = (3/2)kT chỉ phụ thuộc T.'},
           {t:'Ở cùng nhiệt độ, tốc độ căn quân phương của phân tử hêli và phân tử nitơ bằng nhau.',v:false,
            e:'Sai: hêli nhẹ hơn nên √(v̄²) = √(3kT/m) lớn hơn.'},
           {t:'Nhiệt độ tuyệt đối của khí tỉ lệ thuận với động năng tịnh tiến trung bình của phân tử.',v:true,
            e:'Đúng: E_{đ} = (3/2)kT.'},
           {t:'Khi nhiệt độ khí tăng từ 27 °C lên 54 °C thì động năng trung bình của phân tử tăng gấp đôi.',v:false,
            e:'Sai: phải dùng kelvin, 300 K lên 327 K nên chỉ tăng khoảng 9%.'}]}
    ]
  };
  window.LESSON.calc=calc;
})();
