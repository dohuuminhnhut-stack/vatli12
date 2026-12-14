/* PHẦN MÃ của bài 11 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-11.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 11 – Vật lí 12: Phương trình trạng thái khí lí tưởng
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  var R=8.31, NA=6.02e23, ATM=1.013e5;          // hằng số theo SGK (xem docs/nguon-bai-11.md)
  var REF={V:2.0,T:300,n:80};                    // trạng thái ban đầu: V (lít), T (K), n (mmol)
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  function sf(x,s){ // làm tròn s chữ số có nghĩa, dấu phẩy, không dùng số mũ
    if(x===0)return '0';
    var r=Number(x.toPrecision(s)), e=Math.floor(Math.log10(Math.abs(r))), d=Math.max(0,s-1-e);
    return r.toFixed(d).replace('.',',').replace('-','−');
  }
  function sci(x){var e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);if(+m.toFixed(2)>=10){m/=10;e++}return dec(m,2)+'×10^{'+e+'}'}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  // p (Pa) = nRT/V, với n tính bằng mmol, V bằng lít: (n/1000)·R·T/(V/1000) = n·R·T/V
  function calc(s){var p=s.n*R*s.T/s.V;return {p:p,pk:p/1000,k:s.n*R/1000}}   // k = pV/T = nR (J/K)

  // ---------- Hạt trong xilanh ----------
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var G=rng(1123), P=[];
  for(var i=0;i<20;i++)P.push({gx:G(),gy:G(),th:G()*6.283,f:0.75+0.5*G()});
  function tri(u,lo,hi){var L=hi-lo,m=((u-lo)%(2*L)+2*L)%(2*L);return lo+(m<L?m:2*L-m)}

  var X0=24, Y0=46, Y1=156, UL=42;     // mép trái xilanh, mép trên/dưới, số đơn vị viewBox cho 1 lít
  var LBL='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function bar(y,label,frac,ref,color){
    var w=164, x=246, o='';
    o+='<text x="'+x+'" y="'+(y-6)+'" font-size="13" font-weight="700" '+LBL+'>'+label+'</text>';
    o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="14" rx="3" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
    o+='<rect x="'+x+'" y="'+y+'" width="'+(w*Math.min(1,frac)).toFixed(1)+'" height="14" rx="3" style="fill:'+color+'" opacity=".85"/>';
    o+='<line x1="'+(x+w*ref).toFixed(1)+'" y1="'+(y-3)+'" x2="'+(x+w*ref).toFixed(1)+'" y2="'+(y+17)+'" style="stroke:var(--svg-label)" stroke-width="1.5" stroke-dasharray="3 2"/>';
    return o;
  }

  window.LESSON = {
    id:'VL12-B11', total:10, MINTH:9,
    title:'Bài 11: Phương trình trạng thái khí lí tưởng',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Bằng kiến thức cũ về quá trình đẳng nhiệt và đẳng áp, HS thiết lập được mối liên hệ p, V, T của một khối khí lí tưởng xác định.",
      "Viết được phương trình trạng thái của khí lí tưởng.",
      "Viết được phương trình Claperon.",
      "Tính toán để tìm được hằng số khí lí tưởng R = 8,31 J/mol.K.",
      "Áp dụng phương trình trạng thái của khí lí tưởng giải được một số bài tập.",
      "Vận dụng được phương trình trạng thái của khí lí tưởng giải thích được một số hiện tượng đơn giản, giải thích được nguyên lí hoạt động của một số thiết bị như bóng thám không, túi khí trong xe ô tô,..."],
    cond:'Khí lí tưởng, R = 8,31 J/(mol·K), N_{A} = 6,02×10^{23} mol^{-1}, T = t + 273. Ban đầu n = 80 mmol, V = 2,0 L, T = 300 K, p ≈ 99,7 kPa (vạch nét đứt). Xilanh kín không rò: lượng khí chỉ đổi khi em chỉnh thanh “Lượng khí”.',
    closer:'Khí không biết đọc nhiệt kế Celsius: cứ đổi sang kelvin rồi hãy tính.',

    lab:{
      sliders:[
        {k:'V',label:'Thể tích V (lít)',min:1.0,max:4.0,step:0.25,val:2.0,fmt:function(v){return dec(v,2)+' L'}},
        {k:'T',label:'Nhiệt độ T (kelvin)',min:200,max:600,step:10,val:300,fmt:function(v){return v+' K ('+(v-273)+' °C)'}},
        {k:'n',label:'Lượng khí n (milimol)',min:20,max:200,step:20,val:80,fmt:function(v){return v+' mmol (= '+dec(v/1000,2)+' mol)'}}],
      vb:'0 0 420 200', anim:true,
      svg:function(s,t){
        var c=calc(s), r0=calc(REF), px=X0+UL*s.V, o='';
        o+='<rect x="'+X0+'" y="'+Y0+'" width="'+(px-X0).toFixed(1)+'" height="'+(Y1-Y0)+'" style="fill:var(--particle)" opacity=".12"/>';
        o+='<line x1="'+X0+'" y1="'+(Y0-6)+'" x2="'+X0+'" y2="'+(Y1+6)+'" style="stroke:var(--svg-box)" stroke-width="4"/>';
        o+='<line x1="'+X0+'" y1="'+Y0+'" x2="206" y2="'+Y0+'" style="stroke:var(--svg-box)" stroke-width="3"/>';
        o+='<line x1="'+X0+'" y1="'+Y1+'" x2="206" y2="'+Y1+'" style="stroke:var(--svg-box)" stroke-width="3"/>';
        var gx=X0+UL*REF.V;
        o+='<line x1="'+gx+'" y1="'+(Y0-8)+'" x2="'+gx+'" y2="'+(Y1+8)+'" style="stroke:var(--svg-label)" stroke-width="1.5" stroke-dasharray="4 3"/>';
        // pít-tông và cán
        o+='<line x1="'+(px+8).toFixed(1)+'" y1="'+((Y0+Y1)/2)+'" x2="228" y2="'+((Y0+Y1)/2)+'" style="stroke:var(--svg-box)" stroke-width="3"/>';
        o+='<rect x="224" y="'+((Y0+Y1)/2-12)+'" width="8" height="24" rx="2" style="fill:var(--svg-box)"/>';
        o+='<rect x="'+px.toFixed(1)+'" y="'+(Y0+1)+'" width="8" height="'+(Y1-Y0-2)+'" style="fill:var(--svg-box)"/>';
        // hạt: số hạt tỉ lệ với n, tốc độ tỉ lệ căn T
        var N=Math.round(s.n/10), lo=X0+8, hi=px-8, top=Y0+8, bot=Y1-8, v=62*Math.sqrt(s.T/300);
        for(var i=0;i<N;i++){var p=P[i],f=v*p.f;
          var x=tri(lo+p.gx*(hi-lo)+f*Math.cos(p.th)*t,lo,hi), y=tri(top+p.gy*(bot-top)+f*Math.sin(p.th)*t,top,bot);
          o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>';}
        // kích thước V
        o+='<line x1="'+X0+'" y1="170" x2="'+px.toFixed(1)+'" y2="170" style="stroke:var(--svg-label)" stroke-width="1.5"/>';
        o+='<text x="'+((X0+px)/2).toFixed(1)+'" y="188" font-size="13" font-weight="700" text-anchor="middle" '+LBL+'>V = '+dec(s.V,2)+' L</text>';
        o+='<text x="'+gx+'" y="'+(Y0-14)+'" font-size="11" text-anchor="middle" '+LBL+'>V<tspan baseline-shift="sub" font-size="11">0</tspan> (ban đầu)</text>';
        // các thanh đo
        o+=bar(46,'p = '+dec(c.pk,1)+' kPa',c.pk/1000,r0.pk/1000,'var(--main)');
        o+=bar(92,'T = '+s.T+' K ('+(s.T-273)+' °C)',s.T/600,REF.T/600,'var(--bad)');
        o+=bar(138,'pV/T = '+dec(c.k,3)+' J/K',c.k/1.8,r0.k/1.8,'var(--ok)');
        o+='<text x="246" y="186" font-size="11" '+LBL+'>Vạch nét đứt: trạng thái ban đầu</text>';
        return '<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khí trong xilanh và các thanh đo p, T, pV/T">'+o+'</svg>';
      },
      out:function(s){var c=calc(s), r0=calc(REF), N=s.n/1000*NA;
        return '<b>p = nRT/V = '+dec(c.pk,1)+' kPa</b> (≈ '+dec(c.p/ATM,2)+' atm)'+
          '<br>pV/T = nR = '+dec(c.k,3)+' J/K'+(s.n===REF.n?' — lượng khí không đổi nên pV/T giữ nguyên như lúc đầu ('+dec(r0.k,3)+' J/K)':' — lượng khí đã đổi nên pV/T khác lúc đầu ('+dec(r0.k,3)+' J/K)')+
          '<br>Số phân tử N = nN_{A} ≈ '+sci(N)+
          '<br>So với lúc đầu: n ×'+dec(s.n/REF.n,2)+' · V ×'+dec(s.V/REF.V,2)+' · T ×'+dec(s.T/REF.T,2)+' → p ×'+dec(c.p/r0.p,2);}
    },

    Q:[
      {t:'Một khối khí xác định trong xilanh có pít-tông. Giữ nguyên áp suất, làm cho nhiệt độ tuyệt đối của khối khí tăng gấp đôi. Thể tích khí sẽ thay đổi thế nào?',
        o:['Tăng gấp bốn lần','Không thay đổi','Tăng gấp đôi','Giảm đi một nửa'],c:2,
        h:'Nhiệm vụ 1 trong phòng thí nghiệm: khi p không đổi thì V và T liên hệ với nhau ra sao?',
        e:'Với khối khí xác định, pV/T = hằng số. Khi p không đổi thì V/T = hằng số, nên T (kelvin) gấp đôi thì V gấp đôi.',
        r:{t:'Vì sao em chọn như vậy?',
          o:['Vì V tỉ lệ nghịch với T khi p không đổi, nên T tăng thì V giảm','Vì V tỉ lệ với nhiệt độ Celsius nên nhiệt độ gấp đôi thì V gấp đôi','Vì pV/T không đổi và p không đổi, nên V tỉ lệ thuận với T tuyệt đối','Vì số phân tử khí tăng gấp đôi khi nhiệt độ tuyệt đối tăng gấp đôi'],c:2}},
      {t:'Khối khí lí tưởng ở 27 °C có p_{1} = 1 atm, V_{1} = 6 L. Sau khi bị nén, khí có p_{2} = 2 atm, V_{2} = 2 L. Nhiệt độ của khí lúc này là:',
        o:['177 °C','18 °C','−73 °C','200 °C'],c:2,
        h:'Đổi 27 °C sang kelvin trước, rồi mới dùng pV/T = hằng số; cuối cùng đổi kết quả về °C.',
        e:'T_{1} = 27 + 273 = 300 K. T_{2} = T_{1}·p_{2}V_{2}/(p_{1}V_{1}) = 300·(2·2)/(1·6) = 200 K, tức t_{2} = 200 − 273 = −73 °C.'},
      {t:'Bình kín dung tích 5,0 L chứa khí lí tưởng ở 27 °C, áp suất 2,0×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Số mol khí trong bình xấp xỉ:',
        o:['4,46 mol','2,49 mol','0,40 mol','401 mol'],c:2,
        h:'pV = nRT dùng đơn vị SI: p theo Pa, V theo m³, T theo K.',
        e:'V = 5,0 L = 5,0×10^{-3} m³, T = 300 K. n = pV/(RT) = 2,0×10^{5}·5,0×10^{-3}/(8,31·300) ≈ 0,40 mol.'},
      {t:'Bóng thám không chứa khí ở mặt đất có p_{1} = 1,0×10^{5} Pa, t_{1} = 27 °C. Lên cao, khí trong bóng có p_{2} = 0,25×10^{5} Pa, t_{2} = −33 °C (lượng khí không đổi). Thể tích bóng khi đó gấp bao nhiêu lần lúc đầu?',
        o:['4,0 lần','5,0 lần','3,2 lần','0,2 lần'],c:2,
        h:'V_{2}/V_{1} = (p_{1}/p_{2})·(T_{2}/T_{1}) với T tính bằng kelvin.',
        e:'T_{1} = 300 K, T_{2} = 240 K. V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}) = 4·0,8 = 3,2 lần: áp suất giảm mạnh nên bóng nở to dù khí lạnh đi.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Giữ nguyên lượng khí (80 mmol). Tìm trạng thái mà áp suất vẫn xấp xỉ lúc đầu (khoảng 99,7 kPa, lệch không quá 6%) nhưng thể tích đã tăng lên ít nhất 3,0 L. Nhiệt độ phải đổi thế nào?',
        start:{V:1.0,T:300,n:80},h:'p không đổi thì V/T không đổi: V gấp bao nhiêu lần thì T (kelvin) gấp bấy nhiêu lần.',
        ok:function(s){var c=calc(s);return s.n===80&&Math.abs(c.p-calc(REF).p)<=0.06*calc(REF).p&&s.V>=3.0},
        d:'Thể tích tăng mà áp suất không đổi thì nhiệt độ tuyệt đối tăng theo cùng tỉ lệ.',
        k:'Với khối khí xác định, pV/T = hằng số. Khi p không đổi thì V/T = hằng số: V gấp bao nhiêu lần thì T (kelvin, không phải °C) gấp bấy nhiêu lần.'},
      {t:'Nhiệm vụ 2: Giữ thể tích khoảng 2 L (từ 1,5 đến 2,5 L) và nhiệt độ khoảng 300 K (từ 260 đến 340 K). Hãy bơm thêm khí vào xilanh để áp suất lên khoảng gấp đôi lúc đầu (từ 1,7 đến 2,3 lần).',
        start:{V:2.0,T:300,n:80},h:'Lượng khí đã đổi nên pV/T không còn giữ nguyên. Ở V và T không đổi, p tỉ lệ với n (pV = nRT).',
        ok:function(s){var r=calc(s).p/calc(REF).p;return Math.abs(s.V-2)<=0.5+1e-9&&Math.abs(s.T-300)<=40&&s.n>REF.n&&r>=1.7&&r<=2.3},
        d:'Cùng V và T, lượng khí gấp đôi thì áp suất gấp đôi.',
        k:'Khi lượng khí thay đổi (bơm thêm, rò ra) không dùng được pV/T = hằng số cho hai trạng thái. Dùng pV = nRT: V, T không đổi thì p tỉ lệ thuận với n.'},
      {t:'Nhiệm vụ 3 (bóng thám không): Giữ nguyên lượng khí 80 mmol. Tìm trạng thái ở độ cao lớn: nhiệt độ không quá 250 K và áp suất chỉ còn không quá 55% lúc đầu (không quá 54,8 kPa). Quan sát thể tích khí khi đó.',
        start:{V:2.0,T:300,n:80},h:'Khối khí không đổi: V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}). Áp suất giảm nhiều hơn nhiệt độ thì V tăng.',
        ok:function(s){return s.n===80&&s.T<=250&&calc(s).p<=0.55*calc(REF).p+1e-9},
        d:'Áp suất giảm mạnh, nhiệt độ giảm ít hơn: thể tích khí tăng, bóng nở to.',
        k:'Lượng khí không đổi: p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2}. Khi lên cao p giảm nhiều hơn T nên V_{2} > V_{1}: bóng thám không nở dần.'}
    ],

    // ---------- Kiểm tra lại: đổi số ----------
    retest:function(){
      var kind=pick(['A','B','C','D']), it, tries=0;
      do{ it=make(kind); tries++ }while(!it.good&&tries<200);
      var correct=it.opts[0], idx=shuf([0,1,2,3]), o=[], c=0;
      idx.forEach(function(k,pos){o[pos]=it.opts[k];if(k===0)c=pos});
      return {t:it.t,o:o,c:c,h:it.h,e:it.e,meta:it.meta};
      function make(kd){
        var good=true, t, opts, h, e, meta;
        if(kd==='A'){ // pV/T = hằng số, tìm nhiệt độ cuối (°C)
          var p1=pick([1.0,1.5,2.0,2.5,3.0]), V1=pick([2,3,4,5,6,8]), t1=pick([7,17,27,37,47]);
          var p2=pick([1.0,1.5,2.0,3.0,4.0,5.0]), V2=pick([1,2,3,4,6,8]);
          var T1=t1+273, ratio=p2*V2/(p1*V1), T2=T1*ratio, t2=T2-273;
          var fr=Math.abs(t2-Math.floor(t2)-0.5);
          good=T2>=180&&T2<=700&&Math.abs(ratio-1)>0.2&&fr>0.06;
          var a=Math.round(t2), e1=Math.round(t1*ratio), e2=Math.round(T1/ratio-273), e3=Math.round(T2);
          var sg=function(x){return (x<0?'−':'')+Math.abs(x)+' °C'};
          opts=[sg(a),sg(e1),sg(e2),sg(e3)];
          good=good&&dist([Math.abs(a),Math.abs(e1),Math.abs(e2),Math.abs(e3)],4);
          t='Khối khí lí tưởng ở '+t1+' °C có p_{1} = '+sf(p1,2)+' atm, V_{1} = '+V1+' L. Sau khi biến đổi, khí có p_{2} = '+sf(p2,2)+' atm, V_{2} = '+V2+' L. Nhiệt độ cuối của khí là bao nhiêu °C (làm tròn đến °C)?';
          h='Đổi t sang kelvin trước (T = t + 273); chỉ cần dùng cùng đơn vị cho p (và cho V) ở hai vế, rồi đổi kết quả về °C.';
          e='T_{1} = '+t1+' + 273 = '+T1+' K. T_{2} = T_{1}·p_{2}V_{2}/(p_{1}V_{1}) = '+T1+'·('+sf(p2,2)+'·'+V2+')/('+sf(p1,2)+'·'+V1+') ≈ '+Math.round(T2)+' K, tức t_{2} ≈ '+sg(a)+'.';
          meta={kind:'A',p1:p1,V1:V1,t1:t1,p2:p2,V2:V2};
        }else if(kd==='B'){ // pV = nRT, số mol
          var form=pick([1,2]), tc=pick([7,17,27,37,57,127]), T=tc+273, n, vals;
          if(form===1){var pa=pick([1.0,1.5,2.0,3.0]), VL=pick([2.0,3.0,5.0,10.0,20.0]);
            n=pa*ATM*VL*1e-3/(R*T);
            vals=[n,pa*VL/(R*T),n*1000,pa*ATM*VL*1e-3/(R*tc)];
            t='Bình kín chứa khí lí tưởng ở '+tc+' °C, áp suất '+sf(pa,2)+' atm, dung tích '+sf(VL,2)+' L. Lấy R = 8,31 J/(mol·K), 1 atm = 1,013×10^{5} Pa. Số mol khí trong bình xấp xỉ:';
            e='p = '+sf(pa,2)+'·1,013×10^{5} Pa, V = '+sf(VL,2)+'×10^{-3} m³, T = '+T+' K. n = pV/(RT) ≈ '+sf(n,3)+' mol. Nếu quên đổi atm và L sang Pa và m³ sẽ lệch hàng trăm lần; nếu dùng t thay T cũng sai.';
            meta={kind:'B',form:1,p:pa,V:VL,t:tc};
          }else{var pp=pick([1.0,1.5,2.0,2.5,4.0]), Vc=pick([250,400,500,800,1500]);
            n=pp*1e5*Vc*1e-6/(R*T);
            vals=[n,n*1e6,n*1e3,pp*1e5*Vc*1e-6/(R*tc)];
            t='Một bình kín chứa khí lí tưởng ở '+tc+' °C, áp suất '+sf(pp,2)+'×10^{5} Pa, thể tích '+Vc+' cm³. Lấy R = 8,31 J/(mol·K). Số mol khí trong bình xấp xỉ:';
            e='V = '+Vc+' cm³ = '+Vc+'×10^{-6} m³, T = '+T+' K. n = pV/(RT) ≈ '+sf(n,3)+' mol. Quên đổi cm³ sang m³ thì kết quả lớn gấp 10^{6} lần; nếu chỉ đổi cm³ sang lít thì lớn gấp 10^{3} lần.';
            meta={kind:'B',form:2,p:pp,V:Vc,t:tc};}
          opts=vals.map(function(x){return sf(x,3)+' mol'});
          good=dist(vals.map(function(x){return +sf(x,3).replace(',','.')}),4);
          h='Đổi về đơn vị SI: p theo Pa, V theo m³, T = t + 273 theo K, rồi dùng pV = nRT.';
        }else if(kd==='C'){ // khối lượng khí
          var gs=pick([['ôxi',32],['nitơ',28],['hêli',4],['cacbonic',44],['hiđrô',2]]), tcc=pick([7,27,37,47,87]), Tc=tcc+273;
          var pc=pick([1.0,2.0,3.0,4.0,5.0]), Vl=pick([2.0,4.0,5.0,8.0,10.0]);
          var nn=pc*1e5*Vl*1e-3/(R*Tc), m=nn*gs[1];
          var vals2=[m,m*1000,m/1000,pc*1e5*Vl*1e-3/(R*tcc)*gs[1]];
          opts=vals2.map(function(x){return sf(x,3)+' g'});
          good=dist(vals2.map(function(x){return +sf(x,3).replace(',','.')}),4);
          t='Bình dung tích '+sf(Vl,2)+' L chứa khí '+gs[0]+' (khối lượng mol '+gs[1]+' g/mol) ở '+tcc+' °C, áp suất '+sf(pc,2)+'×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Khối lượng khí trong bình xấp xỉ:';
          h='Tìm số mol n = pV/(RT) bằng đơn vị SI, rồi nhân với khối lượng mol (g/mol) để ra gam.';
          e='n = pV/(RT) = '+sf(pc,2)+'×10^{5}·'+sf(Vl,2)+'×10^{-3}/(8,31·'+Tc+') ≈ '+sf(nn,3)+' mol; m = nM ≈ '+sf(m,3)+' g. Đổi sai V sang m³ làm kết quả lệch 1000 lần; nhầm g với kg cũng lệch 1000 lần.';
          meta={kind:'C',M:gs[1],p:pc,V:Vl,t:tcc};
        }else{ // bóng thám không: V2/V1
          var q1=pick([1.0,1.0,0.9]), tz1=pick([7,17,27,37]), q2=pick([0.50,0.40,0.25,0.20]), tz2=pick([-3,-13,-23,-33,-43,-53]);
          var T1b=tz1+273, T2b=tz2+273, rv=(q1/q2)*(T2b/T1b);
          var vals3=[rv,q1/q2,(q1/q2)*(T1b/T2b),(q2/q1)*(T2b/T1b)];
          opts=vals3.map(function(x){return sf(x,3)+' lần'});
          good=dist(vals3.map(function(x){return +sf(x,3).replace(',','.')}),4);
          t='Bóng thám không chứa một lượng khí lí tưởng không đổi. Ở mặt đất khí có p_{1} = '+sf(q1,2)+' atm, t_{1} = '+tz1+' °C. Ở độ cao lớn khí có p_{2} = '+sf(q2,2)+' atm, t_{2} = '+(tz2<0?'−'+Math.abs(tz2):tz2)+' °C. Thể tích bóng khi đó gấp bao nhiêu lần lúc đầu?';
          h='V_{2}/V_{1} = (p_{1}/p_{2})·(T_{2}/T_{1}); nhớ đổi t sang T = t + 273 và đặt đúng p_{1} ở tử số.';
          e='T_{1} = '+T1b+' K, T_{2} = '+T2b+' K. V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}) = ('+sf(q1,2)+'/'+sf(q2,2)+')·('+T2b+'/'+T1b+') ≈ '+sf(rv,3)+' lần.';
          meta={kind:'D',p1:q1,t1:tz1,p2:q2,t2:tz2};
        }
        return {good:good,t:t,opts:opts,h:h,e:e,meta:meta};
      }
      function dist(a,n){ // các giá trị phải khác nhau rõ (chênh ≥ 3%)
        for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++){if(Math.abs(a[i]-a[j])<0.03*Math.max(Math.abs(a[i]),Math.abs(a[j]),1e-9))return false}
        return true}
    },

    TRAPS:[
      {t:'Bẫy 1: “Cứ thay nhiệt độ °C vào pV/T = hằng số cho nhanh.”',
        w:'Đề cho 27 °C và 127 °C nên dễ lấy luôn hai số này để tính tỉ số.',
        f:'Phải dùng nhiệt độ tuyệt đối T = t + 273 (K). Từ 27 °C lên 127 °C, T tăng từ 300 K lên 400 K (gấp 1,33 lần) chứ không phải gấp 4,7 lần.'},
      {t:'Bẫy 2: “R = 8,31 nên dùng được với p theo atm và V theo lít.”',
        w:'Thấy đề cho sẵn atm và lít nên thay thẳng vào pV = nRT.',
        f:'R = 8,31 J/(mol·K) chỉ đi với p theo Pa, V theo m³. Với p theo atm và V theo lít phải đổi (1 atm = 1,013×10^{5} Pa; 1 L = 10^{-3} m³). Còn khi lập tỉ số p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2} thì p, V chỉ cần cùng đơn vị ở hai vế.'},
      {t:'Bẫy 3: “pV/T = hằng số đúng cho mọi trường hợp.”',
        w:'Nhớ công thức nhưng quên điều kiện.',
        f:'Chỉ đúng với một khối khí xác định (lượng khí không đổi). Khi bơm thêm hoặc rò khí, hãy viết pV = nRT cho từng trạng thái rồi so sánh n.'},
      {t:'Bẫy 4: “Nhiệt độ tăng gấp đôi thì áp suất tăng gấp đôi.”',
        w:'Thấy nhiệt độ từ 20 °C lên 40 °C là gấp đôi.',
        f:'Phải so sánh T (kelvin): 293 K lên 313 K chỉ tăng khoảng 6,8%. Và áp suất chỉ tỉ lệ với T khi V và lượng khí không đổi.'}
    ],

    MORE:[
      'Hằng số R suy ra từ điều kiện chuẩn: 1 mol khí lí tưởng ở 0 °C (273 K) và 1,013×10^{5} Pa chiếm thể tích khoảng 22,4 L, nên R = pV/(nT) = 1,013×10^{5}·22,4×10^{-3}/273 ≈ 8,31 J/(mol·K).',
      'Nếu dùng đơn vị atm và lít thì R ≈ 0,082 atm·L/(mol·K). Đừng trộn 8,31 với atm hay lít.',
      'Khí thực chỉ gần đúng với khí lí tưởng khi áp suất không quá lớn và nhiệt độ không quá thấp (so với nhiệt độ hóa lỏng).',
      'Túi khí ô tô: khi va chạm, phản ứng hóa học sinh ra nhanh một lượng khí nitơ, n tăng rất nhanh nên p tăng và túi phồng lên trong khoảng vài chục mili giây.'],

    TF:[
      {t:'Câu 1. Về phương trình trạng thái của khí lí tưởng:',
        s:[{t:'Với một khối khí xác định, tích pV chia cho T giữ nguyên giá trị khi cả ba đại lượng p, V, T cùng thay đổi.',v:true,
            e:'Đúng: pV/T = hằng số cho khối khí có lượng khí không đổi.'},
           {t:'Khi dùng pV/T = hằng số, có thể thay T bằng nhiệt độ Celsius nếu dùng cùng một thang cho hai trạng thái.',v:false,
            e:'Sai: tỉ lệ chỉ đúng với nhiệt độ tuyệt đối T = t + 273; gốc 0 °C của thang Celsius không phải là không độ tuyệt đối (0 K).'},
           {t:'Hằng số R = 8,31 J/(mol·K) có thể tính từ điều kiện chuẩn: 1 mol khí ở 273 K, 1,013×10^{5} Pa chiếm 22,4 L.',v:true,
            e:'Đúng: R = pV/(nT) = 1,013×10^{5}·22,4×10^{-3}/273 ≈ 8,31 J/(mol·K).'},
           {t:'Bơm thêm khí vào bình kín (V, T không đổi) thì tỉ số pV/T không đổi.',v:false,
            e:'Sai: pV/T = nR nên tăng khi n tăng; công thức pV/T = hằng số chỉ dùng cho lượng khí không đổi.'}]},
      {t:'Câu 2. Vận dụng phương trình trạng thái giải thích hiện tượng:',
        s:[{t:'Túi khí ô tô phồng lên vì phản ứng sinh ra khí làm số mol khí trong túi tăng rất nhanh.',v:true,
            e:'Đúng: p = nRT/V, n tăng nhanh nên khí chiếm thể tích lớn hơn và căng túi.'},
           {t:'Bóng thám không nở to khi lên cao chủ yếu vì áp suất khí quyển giảm (mặc dù nhiệt độ cũng giảm).',v:true,
            e:'Đúng: V_{2}/V_{1} = (p_{1}/p_{2})(T_{2}/T_{1}); p giảm nhiều hơn T nên V tăng.'},
           {t:'Lốp xe để ngoài nắng có áp suất tăng vì số phân tử khí trong lốp tăng.',v:false,
            e:'Sai: n gần như không đổi; V cũng gần như không đổi nên p tăng do nhiệt độ T tăng.'},
           {t:'Một khối khí có áp suất tăng gấp đôi và thể tích tăng gấp đôi thì nhiệt độ tuyệt đối tăng gấp bốn.',v:true,
            e:'Đúng: T_{2}/T_{1} = (p_{2}V_{2})/(p_{1}V_{1}) = 2·2 = 4.'}]}
    ]
  };
  window.LESSON.calc=calc;
})();
