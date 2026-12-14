/* PHẦN MÃ của bài 13 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-13.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 13 – Vật lí 12: Bài tập về khí lí tưởng (tổng hợp Chương 2)
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  var K=1.38e-23, R=8.31, ATM=1.013e5;               // hằng số theo SGK (xem docs/nguon-bai-13.md)
  var P1=100, V1=2.0, T1=300;                          // trạng thái 1: kPa, lít, kelvin
  var PROC=['đẳng nhiệt','đẳng áp','đẳng tích'];
  var PFULL=['đẳng nhiệt (T không đổi)','đẳng áp (p không đổi)','đẳng tích (V không đổi)'];
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  function sf(x,s){
    if(x===0)return '0';
    var r=Number(x.toPrecision(s)), e=Math.floor(Math.log10(Math.abs(r))), d=Math.max(0,s-1-e);
    return r.toFixed(d).replace('.',',').replace('-','−');
  }
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  // trạng thái 2 từ quá trình q và hệ số x: đẳng nhiệt x = V2/V1; đẳng áp x = V2/V1 = T2/T1; đẳng tích x = p2/p1 = T2/T1
  function st(q,x){
    if(q===0)return {p:P1/x,V:V1*x,T:T1};
    if(q===1)return {p:P1,V:V1*x,T:T1*x};
    return {p:P1*x,V:V1,T:T1*x};
  }
  var PAN=[{t:'p–V',X:'V',Y:'p',xm:4.4,ym:220,fx:function(S){return S.V},fy:function(S){return S.p}},
           {t:'V–T',X:'T',Y:'V',xm:660,ym:4.4,fx:function(S){return S.T},fy:function(S){return S.V}},
           {t:'p–T',X:'T',Y:'p',xm:660,ym:220,fx:function(S){return S.T},fy:function(S){return S.p}}];
  var OX0=24, OXD=138, PW=104, OY=168, PH=118;
  var LBL='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  var SHAPE=[['cung hypebol','đoạn thẳng đứng','đoạn thẳng đứng'],
             ['đoạn nằm ngang','đoạn thẳng, kéo dài đi qua O','đoạn nằm ngang'],
             ['đoạn thẳng đứng','đoạn nằm ngang','đoạn thẳng, kéo dài đi qua O']];

  window.LESSON = {
    id:'VL12-B13', total:10, MINTH:9,
    title:'Bài 13: Bài tập về khí lí tưởng',
    grade:'Vật lí 12 · Chương 2. Khí lí tưởng',
    yccd:[
      "Vận dụng phương trình trạng thái của khí lí tưởng giải thích được hiện tượng, nguyên lí hoạt động của một số thiết bị trong cuộc sống.",
      "Áp dụng được phương trình trạng thái của khí lí tưởng để giải một số bài tập định lượng: tính toán tìm đại lượng, bài tập liên quan đến đồ thị...",
      "Phân tích được bảng số liệu nghiên cứu một quá trình biến đổi trạng thái nào đó (như quá trình đẳng áp, đẳng nhiệt, đẳng tích) để tìm ra quy luật, xử lí được số liệu, rút ra kết luận, vẽ được đồ thị."],
    cond:'Khối khí lí tưởng xác định (lượng khí không đổi). Trạng thái 1: p_{1} = 100 kPa, V_{1} = 2,0 L, T_{1} = 300 K (27 °C). Hệ số x: đẳng nhiệt x = V_{2}/V_{1}; đẳng áp x = V_{2}/V_{1} = T_{2}/T_{1}; đẳng tích x = p_{2}/p_{1} = T_{2}/T_{1}. T = t + 273 (K).',
    closer:'Bài nhiều bước chỉ là nhiều bài một bước đứng xếp hàng: lập bảng trạng thái, rồi giải từng bước một.',

    lab:{
      sliders:[
        {k:'q',label:'Quá trình biến đổi',min:0,max:2,step:1,val:0,fmt:function(v){return PFULL[v]}},
        {k:'x',label:'Hệ số biến đổi x (lần)',min:0.5,max:2.0,step:0.05,val:1.0,fmt:function(v){return 'x = '+dec(v,2)}}],
      vb:'0 0 420 216', anim:true,
      svg:function(s,t){
        var S2=st(s.q,s.x), o='';
        var u=0.5-0.5*Math.cos(t*1.3), Sc=st(s.q,1+(s.x-1)*u);
        o+='<text x="12" y="20" font-size="14" font-weight="700" '+LBL+'>Quá trình '+PROC[s.q]+' · x = '+dec(s.x,2)+'</text>';
        PAN.forEach(function(P,i){
          var ox=OX0+OXD*i;
          var X=function(v){return ox+v/P.xm*PW}, Y=function(w){return OY-w/P.ym*PH};
          o+='<line x1="'+ox+'" y1="'+OY+'" x2="'+(ox+PW+6)+'" y2="'+OY+'" style="stroke:var(--svg-box)" stroke-width="2"/>';
          o+='<line x1="'+ox+'" y1="'+OY+'" x2="'+ox+'" y2="'+(OY-PH-6)+'" style="stroke:var(--svg-box)" stroke-width="2"/>';
          o+='<text x="'+(ox+PW-2)+'" y="'+(OY+16)+'" font-size="12" font-weight="700" '+LBL+'>'+P.X+'</text>';
          o+='<text x="'+(ox-4)+'" y="'+(OY-PH-12)+'" font-size="12" font-weight="700" '+LBL+'>'+P.Y+'</text>';
          o+='<text x="'+(ox+PW/2-12)+'" y="'+(OY+16)+'" font-size="12" font-weight="700" '+LBL+'>'+P.t+'</text>';
          o+='<text x="'+(ox-10)+'" y="'+(OY+13)+'" font-size="11" '+LBL+'>O</text>';
          // ba đường tham chiếu qua trạng thái 1 (nét đứt mờ)
          for(var r=0;r<3;r++){
            var through=(i===1&&r===1)||(i===2&&r===2), lo=through?0:0.5, pts=[];
            for(var x=lo;x<=2.0001;x+=0.05){var Sx=st(r,x);pts.push(X(P.fx(Sx)).toFixed(1)+','+Y(P.fy(Sx)).toFixed(1))}
            o+='<polyline points="'+pts.join(' ')+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5" stroke-dasharray="4 3" opacity="'+(r===s.q?0.9:0.4)+'"/>';
          }
          // đoạn đang xét (đậm)
          var seg=[],n=Math.max(2,Math.round(Math.abs(s.x-1)/0.025)+1);
          for(var k=0;k<=n;k++){var xx=1+(s.x-1)*k/n,Sx=st(s.q,xx);seg.push(X(P.fx(Sx)).toFixed(1)+','+Y(P.fy(Sx)).toFixed(1))}
          o+='<polyline points="'+seg.join(' ')+'" fill="none" style="stroke:var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
          var S1=st(s.q,1);
          o+='<circle cx="'+X(P.fx(S1)).toFixed(1)+'" cy="'+Y(P.fy(S1)).toFixed(1)+'" r="5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
          o+='<circle cx="'+X(P.fx(S2)).toFixed(1)+'" cy="'+Y(P.fy(S2)).toFixed(1)+'" r="5" style="fill:var(--ok);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
          o+='<circle cx="'+X(P.fx(Sc)).toFixed(1)+'" cy="'+Y(P.fy(Sc)).toFixed(1)+'" r="3" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="1"/>';
          var same=Math.abs(s.x-1)<1e-9;
          o+='<text x="'+(X(P.fx(S1))+(same?-18:7)).toFixed(1)+'" y="'+(Y(P.fy(S1))-7).toFixed(1)+'" font-size="12" font-weight="700" '+LBL+'>1</text>';
          if(!same)o+='<text x="'+(X(P.fx(S2))+7).toFixed(1)+'" y="'+(Y(P.fy(S2))-7).toFixed(1)+'" font-size="12" font-weight="700" '+LBL+'>2</text>';
        });
        o+='<text x="12" y="208" font-size="12" '+LBL+'>p: '+Math.round(P1)+' → '+Math.round(S2.p)+' kPa · V: '+dec(V1,2)+' → '+dec(S2.V,2)+' L · T: '+T1+' → '+Math.round(S2.T)+' K</text>';
        return '<svg viewBox="0 0 420 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ba đồ thị p–V, V–T, p–T của quá trình biến đổi trạng thái">'+o+'</svg>';
      },
      out:function(s){var S2=st(s.q,s.x), sh=SHAPE[s.q];
        return '<b>Quá trình '+PFULL[s.q]+'</b>, x = '+dec(s.x,2)+
          '<br>Trạng thái 1: p_{1} = '+Math.round(P1)+' kPa, V_{1} = '+dec(V1,2)+' L, T_{1} = '+T1+' K ('+(T1-273)+' °C)'+
          '<br>Trạng thái 2: p_{2} = '+dec(S2.p,1)+' kPa, V_{2} = '+dec(S2.V,2)+' L, T_{2} = '+Math.round(S2.T)+' K ('+Math.round(S2.T-273)+' °C)'+
          '<br>Kiểm tra: p_{1}V_{1}/T_{1} = '+dec(P1*V1/T1,3)+' J/K; p_{2}V_{2}/T_{2} = '+dec(S2.p*S2.V/S2.T,3)+' J/K (bằng nhau vì lượng khí không đổi)'+
          '<br>Dạng đồ thị — p–V: '+sh[0]+' · V–T: '+sh[1]+' · p–T: '+sh[2];}
    },

    Q:[
      {t:'Một lượng khí lí tưởng bị nén đẳng nhiệt đến thể tích bằng một nửa, sau đó được nung nóng đẳng tích sao cho nhiệt độ tuyệt đối tăng gấp đôi. So với lúc đầu, áp suất cuối cùng:',
        o:['Gấp 2 lần','Gấp 8 lần','Gấp 4 lần','Không đổi'],c:2,
        h:'Làm từng bước: sau bước nén đẳng nhiệt p đổi bao nhiêu lần, rồi bước đẳng tích p đổi bao nhiêu lần?',
        e:'Bước 1 (đẳng nhiệt): pV không đổi, V giảm một nửa nên p gấp 2. Bước 2 (đẳng tích): p/T không đổi, T gấp 2 nên p gấp 2 nữa. Vậy p cuối gấp 2·2 = 4 lần.',
        r:{t:'Vì sao em chọn như vậy?',
          o:['Vì áp suất chỉ phụ thuộc nhiệt độ nên chỉ bước nung nóng làm p gấp đôi','Vì cả hai bước đều làm p tăng gấp đôi, các hệ số nhân với nhau (2×2)','Vì pV/T không đổi nên áp suất sau hai bước vẫn bằng áp suất ban đầu','Vì hai hệ số cộng với nhau: giảm V đi 2 và tăng T lên 2 thành p tăng 4'],c:1}},
      {t:'Khí lí tưởng ở 27 °C có p_{1} = 1 atm, V_{1} = 600 cm³. Sau khi bị nén, khí có p_{2} = 12 atm, V_{2} = 100 cm³. Nhiệt độ của khí lúc này là:',
        o:['600 °C','54 °C','327 °C','−123 °C'],c:2,
        h:'Đổi 27 °C sang kelvin; ở hai vế của pV/T = hằng số, cm³ và atm chỉ cần giữ nguyên đơn vị.',
        e:'T_{1} = 300 K. T_{2} = T_{1}·p_{2}V_{2}/(p_{1}V_{1}) = 300·(12·100)/(1·600) = 600 K, tức t_{2} = 600 − 273 = 327 °C.'},
      {t:'Bình thể tích 10 L chứa khí lí tưởng ở 27 °C và 2,0×10^{5} Pa. Cho một phần khí thoát ra, rồi đóng van; nhiệt độ vẫn 27 °C và áp suất còn 1,2×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Số mol khí đã thoát ra xấp xỉ:',
        o:['0,48 mol','3,57 mol','321 mol','0,32 mol'],c:3,
        h:'Lượng khí thay đổi nên dùng pV = nRT cho từng trạng thái; đổi 10 L ra m³.',
        e:'n_{1} = pV/(RT) = 2,0×10^{5}·10^{-2}/(8,31·300) ≈ 0,802 mol; n_{2} = 1,2×10^{5}·10^{-2}/(8,31·300) ≈ 0,481 mol. Đã thoát ra: n_{1} − n_{2} ≈ 0,32 mol.'},
      {t:'Trên đồ thị p–T (T là nhiệt độ tuyệt đối), quá trình 1 → 2 của một khối khí là đoạn thẳng có đường kéo dài đi qua gốc toạ độ O. Biết p_{1} = 1,0×10^{5} Pa, T_{1} = 300 K và T_{2} = 450 K. Áp suất p_{2} và thể tích khí trong quá trình này là:',
        o:['p_{2} = 1,5×10^{5} Pa; thể tích khí tăng 1,5 lần','p_{2} = 0,67×10^{5} Pa; thể tích khí không đổi','p_{2} = 1,0×10^{5} Pa; thể tích khí tăng 1,5 lần','p_{2} = 1,5×10^{5} Pa; thể tích khí không đổi'],c:3,
        h:'Đoạn thẳng qua gốc O trên đồ thị p–T cho biết p/T không đổi: đó là quá trình nào?',
        e:'Đường thẳng qua O trên p–T là quá trình đẳng tích: p_{2} = p_{1}T_{2}/T_{1} = 1,0×10^{5}·450/300 = 1,5×10^{5} Pa và thể tích không đổi.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Nhìn đồ thị p–V. Chọn quá trình mà trên đồ thị p–V là đoạn nằm ngang, đồng thời nhiệt độ tuyệt đối cuối gấp ít nhất 1,5 lần nhiệt độ đầu.',
        start:{q:0,x:1.0},h:'Đoạn nằm ngang trên p–V nghĩa là p không đổi. Hệ số x lúc đó chính là T_{2}/T_{1}.',
        ok:function(s){return s.q===1&&s.x>=1.5-1e-9},
        d:'Đoạn nằm ngang trên p–V là quá trình đẳng áp; V tăng thì T tăng cùng tỉ lệ.',
        k:'Đẳng áp: p không đổi, V/T = hằng số. Trên p–V là đoạn nằm ngang; trên V–T là đoạn thẳng có đường kéo dài đi qua O (T tính bằng kelvin).'},
      {t:'Nhiệm vụ 2: Nén khí ở nhiệt độ không đổi sao cho áp suất cuối gấp ít nhất 1,8 lần áp suất đầu.',
        start:{q:1,x:1.0},h:'Đẳng nhiệt: pV không đổi. Muốn p tăng ít nhất 1,8 lần thì V phải giảm còn không quá 1/1,8 thể tích đầu.',
        ok:function(s){return s.q===0&&1/s.x>=1.8-1e-9},
        d:'Ở nhiệt độ không đổi, p tăng bao nhiêu lần thì V giảm bấy nhiêu lần.',
        k:'Đẳng nhiệt (định luật Boyle): pV = hằng số. Trên p–V là cung hypebol; trên V–T và p–T là đoạn thẳng đứng.'},
      {t:'Nhiệm vụ 3: Làm lạnh khí ở thể tích không đổi cho đến khi áp suất giảm còn không quá 0,6 lần áp suất đầu (không quá 60 kPa).',
        start:{q:1,x:1.0},h:'Đẳng tích: p/T không đổi. p giảm còn 0,6 lần thì T cũng giảm còn 0,6 lần.',
        ok:function(s){return s.q===2&&s.x<=0.6+1e-9},
        d:'Ở thể tích không đổi, áp suất giảm cùng tỉ lệ với nhiệt độ tuyệt đối.',
        k:'Đẳng tích (định luật Charles về áp suất): p/T = hằng số, p tỉ lệ với T (kelvin). Trên p–T là đoạn thẳng có đường kéo dài đi qua O; trên p–V là đoạn thẳng đứng.'}
    ],

    // ---------- Kiểm tra lại: câu nhiều bước, đổi số ----------
    retest:function(){
      var kind=pick(['A','B','C','E']), it, tries=0;
      do{ it=make(kind); tries++ }while(!it.good&&tries<300);
      var idx=shuf([0,1,2,3]), o=[], c=0;
      idx.forEach(function(k,pos){o[pos]=it.opts[k];if(k===0)c=pos});
      return {t:it.t,o:o,c:c,h:it.h,e:it.e,meta:it.meta};
      function dist(a){for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++){if(Math.abs(a[i]-a[j])<0.04*Math.max(Math.abs(a[i]),Math.abs(a[j]),1e-30))return false}return true}
      function make(kd){
        var good=true,t,opts,h,e,meta,vals;
        if(kd==='A'){ // nén đẳng nhiệt rồi đun đẳng tích: p cuối (atm)
          var p1=pick([1.0,1.5,2.0,2.5,3.0]), Va=pick([3,4,6,8,10]), Vb=pick([1,2,3,4,5]), t1=pick([7,27,47]), t2=pick([87,127,177,227,327,427]);
          if(Vb>=Va)return {good:false};
          var Ta=t1+273,Tb=t2+273, pm=p1*Va/Vb, p3=pm*Tb/Ta;
          vals=[p3,pm*t2/t1,p1*Tb/Ta,pm];
          opts=vals.map(function(x){return sf(x,3)+' atm'});
          good=dist(vals)&&p3<30;
          t='Một lượng khí lí tưởng ở '+t1+' °C có p_{1} = '+sf(p1,2)+' atm và thể tích '+Va+' L. Khí được nén đẳng nhiệt đến thể tích '+Vb+' L, sau đó được nung nóng đẳng tích đến '+t2+' °C. Áp suất cuối cùng của khí là:';
          h='Chia hai bước: bước đẳng nhiệt dùng pV = hằng số; bước đẳng tích dùng p/T = hằng số với T = t + 273.';
          e='Bước 1: p_{2} = p_{1}V_{1}/V_{2} = '+sf(p1,2)+'·'+Va+'/'+Vb+' = '+sf(pm,3)+' atm. Bước 2: T_{1} = '+Ta+' K, T_{2} = '+Tb+' K, p_{3} = p_{2}T_{2}/T_{1} = '+sf(pm,3)+'·'+Tb+'/'+Ta+' ≈ '+sf(p3,3)+' atm.';
          meta={kind:'A',p1:p1,Va:Va,Vb:Vb,t1:t1,t2:t2};
        }else if(kd==='B'){ // khí thoát ra: Δn (mol)
          var V=pick([5,10,20,30,40]), tc=pick([7,27,37,47]), pa=pick([2.0,3.0,4.0,5.0]), pb=pick([1.0,1.5,2.0,2.5]);
          if(pb>=pa)return {good:false};
          var T=tc+273, dn=(pa-pb)*1e5*V*1e-3/(R*T), nb=pb*1e5*V*1e-3/(R*T);
          vals=[dn,nb,(pa-pb)*1e5*V*1e-3/(R*tc),dn*1000];
          opts=vals.map(function(x){return sf(x,3)+' mol'});
          good=dist(vals);
          t='Bình thể tích '+V+' L chứa khí lí tưởng ở '+tc+' °C và '+sf(pa,2)+'×10^{5} Pa. Cho một phần khí thoát ra, rồi đóng van; nhiệt độ không đổi và áp suất còn '+sf(pb,2)+'×10^{5} Pa. Lấy R = 8,31 J/(mol·K). Số mol khí đã thoát ra xấp xỉ:';
          h='Lượng khí đổi nên dùng pV = nRT cho từng trạng thái (SI: Pa, m³, K) rồi lấy hiệu hai số mol.';
          e='T = '+tc+' + 273 = '+T+' K, V = '+V+'×10^{-3} m³. Δn = (p_{1} − p_{2})V/(RT) = ('+sf(pa,2)+' − '+sf(pb,2)+')×10^{5}·'+V+'×10^{-3}/(8,31·'+T+') ≈ '+sf(dn,3)+' mol.';
          meta={kind:'B',V:V,t:tc,pa:pa,pb:pb};
        }else if(kd==='C'){ // thể tích cuối (cm³)
          var Vc=pick([200,300,400,500,600]), tc1=pick([7,27,47,67]), q1=pick([1.0,1.5,2.0,3.0]), q2=pick([1.0,1.5,2.0,2.5,4.0,5.0]), tc2=pick([57,127,177,227,327,427]);
          var Ta2=tc1+273,Tb2=tc2+273, V2=Vc*q1*Tb2/(q2*Ta2);
          vals=[V2,Vc*q1*tc2/(q2*tc1),Vc*q1*Ta2/(q2*Tb2),Vc*q2*Tb2/(q1*Ta2)];
          opts=vals.map(function(x){return sf(x,3)+' cm³'});
          good=dist(vals)&&V2>=30&&V2<=3000;
          t='Một lượng khí lí tưởng ở '+tc1+' °C có p_{1} = '+sf(q1,2)+' atm và thể tích '+Vc+' cm³. Khí biến đổi sang trạng thái có p_{2} = '+sf(q2,2)+' atm và nhiệt độ '+tc2+' °C. Thể tích khí ở trạng thái sau xấp xỉ:';
          h='pV/T = hằng số: viết V_{2} theo p, T của hai trạng thái, đổi t sang T = t + 273; cm³ và atm giữ nguyên đơn vị ở hai vế.';
          e='T_{1} = '+Ta2+' K, T_{2} = '+Tb2+' K. V_{2} = V_{1}·(p_{1}/p_{2})·(T_{2}/T_{1}) = '+Vc+'·('+sf(q1,2)+'/'+sf(q2,2)+')·('+Tb2+'/'+Ta2+') ≈ '+sf(V2,3)+' cm³.';
          meta={kind:'C',V1:Vc,t1:tc1,p1:q1,p2:q2,t2:tc2};
        }else{ // số phân tử (đơn vị 10^22)
          var pe=pick([1.0,1.5,2.0,3.0]), Ve=pick([1.0,2.0,3.0,5.0]), te=pick([7,27,47,127,227]);
          var Te=te+273, N=pe*ATM*Ve*1e-3/(K*Te)/1e22;
          vals=[N,N*1000,N/1000,N*Te/te];
          opts=vals.map(function(x){return sf(x,3)+'×10^{22}'});
          good=dist(vals);
          t='Bình thể tích '+sf(Ve,2)+' L chứa khí lí tưởng ở '+te+' °C, áp suất '+sf(pe,2)+' atm. Lấy k = 1,38×10^{-23} J/K và 1 atm = 1,013×10^{5} Pa. Số phân tử khí trong bình xấp xỉ:';
          h='Dùng pV = NkT (SI: p theo Pa, V theo m³, T theo K) rồi viết kết quả theo đơn vị 10^{22} phân tử.';
          e='p = '+sf(pe,2)+'·1,013×10^{5} Pa, V = '+sf(Ve,2)+'×10^{-3} m³, T = '+Te+' K. N = pV/(kT) ≈ '+sf(N,3)+'×10^{22} phân tử.';
          meta={kind:'E',p:pe,V:Ve,t:te};
        }
        return {good:good,t:t,opts:opts,h:h,e:e,meta:meta};
      }
    },

    TRAPS:[
      {t:'Bẫy 1: “Thay thẳng nhiệt độ Celsius vào công thức cho nhanh.”',
        w:'Đề toàn cho °C nên dùng luôn.',
        f:'Mọi công thức của khí lí tưởng đều dùng nhiệt độ tuyệt đối T = t + 273 (K). Với bài nhiều bước, hãy đổi t sang T ngay ở bước đầu và ghi vào bảng trạng thái.'},
      {t:'Bẫy 2: “Bài nào có khí cũng dùng pV/T = hằng số.”',
        w:'Quen công thức nên áp dụng ngay.',
        f:'Công thức đó chỉ dùng cho lượng khí không đổi. Khi khí thoát ra, được bơm thêm, hoặc đổ sang bình khác: viết pV = nRT cho từng trạng thái (hoặc từng phần khí) rồi so sánh số mol.'},
      {t:'Bẫy 3: “Đồ thị V–T là đường thẳng thì chắc chắn là quá trình đẳng áp.”',
        w:'Thấy đường thẳng là kết luận luôn.',
        f:'Cần đường thẳng mà đường kéo dài đi qua gốc toạ độ O khi T tính bằng kelvin. Đường thẳng không qua O thì V không tỉ lệ với T nên không phải đẳng áp của khí lí tưởng.'},
      {t:'Bẫy 4: “R = 8,31 dùng được cho mọi đơn vị.”',
        w:'Thấy đề cho atm, lít, cm³ vẫn thay thẳng vào pV = nRT.',
        f:'R = 8,31 J/(mol·K) chỉ đi với p (Pa), V (m³). Đổi: 1 atm = 1,013×10^{5} Pa; 1 L = 10^{-3} m³; 1 cm³ = 10^{-6} m³. Khi chỉ lập tỉ số p_{1}V_{1}/T_{1} = p_{2}V_{2}/T_{2} thì p, V cùng đơn vị ở hai vế là đủ.'}
    ],

    MORE:[
      'Mẹo giải bài nhiều bước: lập bảng trạng thái (p, V, T) cho từng bước, ghi rõ đại lượng nào không đổi ở mỗi bước, rồi chọn công thức tương ứng (pV, V/T hoặc p/T = hằng số).',
      'Đồ thị V–T với nhiệt độ Celsius là đường thẳng cắt trục nhiệt độ tại khoảng −273 °C: đó là ý nghĩa của độ không tuyệt đối (khi đã kéo dài đường thẳng).',
      'Khi cần so sánh hai lượng khí trong hai bình thông nhau hay một bình đang rò khí, hãy dùng pV = nRT cho từng phần: tổng số mol được bảo toàn.',
      'Một số bình khí nén, bơm xe đạp, nồi áp suất đều hoạt động theo phương trình trạng thái; lốp xe nóng lên sau khi chạy vì T tăng làm áp suất trong lốp tăng.'],

    TF:[
      {t:'Câu 1. Về các đồ thị biểu diễn quá trình biến đổi trạng thái của khối khí xác định:',
        s:[{t:'Trên đồ thị p–V, quá trình đẳng nhiệt được biểu diễn bằng một phần đường hypebol.',v:true,
            e:'Đúng: pV = hằng số nên p tỉ lệ nghịch với V.'},
           {t:'Trên đồ thị V–T (T tính bằng kelvin), quá trình đẳng áp là đoạn thẳng có đường kéo dài đi qua gốc toạ độ O.',v:true,
            e:'Đúng: V/T = hằng số nên V tỉ lệ thuận với T.'},
           {t:'Trên đồ thị p–t (t tính bằng °C), quá trình đẳng tích là đường thẳng đi qua gốc toạ độ.',v:false,
            e:'Sai: p tỉ lệ với T = t + 273, nên đường thẳng cắt trục t tại −273 °C chứ không qua gốc toạ độ (0 °C).'},
           {t:'Trên đồ thị p–V, quá trình đẳng tích là đoạn nằm ngang.',v:false,
            e:'Sai: đẳng tích có V không đổi nên là đoạn thẳng đứng; đoạn nằm ngang là đẳng áp.'}]},
      {t:'Câu 2. Một nhóm học sinh ghi bảng số liệu của một khối khí khi nén chậm (p tính bằng atm, V tính bằng lít): (1,0; 6,0), (1,5; 4,0), (2,0; 3,0), (3,0; 2,0).',
        s:[{t:'Tích pV xấp xỉ bằng nhau (6,0 atm·L), nên có thể kết luận quá trình gần như đẳng nhiệt.',v:true,
            e:'Đúng: cả bốn cặp đều có pV = 6,0 atm·L.'},
           {t:'Đồ thị p theo 1/V của bảng số liệu này là đường thẳng đi qua gốc toạ độ.',v:true,
            e:'Đúng: p = 6,0·(1/V) nên p tỉ lệ thuận với 1/V.'},
           {t:'Nhiệt độ khối khí tăng dần trong quá trình này vì thể tích giảm dần.',v:false,
            e:'Sai: pV không đổi cho thấy nhiệt độ gần như không đổi.'},
           {t:'Nếu tiếp tục nén đến V = 1,5 L thì áp suất khoảng 3,0 atm.',v:false,
            e:'Sai: p = 6,0/1,5 = 4,0 atm (p tỉ lệ nghịch với V, không phải tăng tuyến tính khi V giảm).'}]}
    ]
  };
  window.LESSON.st=st;
})();
