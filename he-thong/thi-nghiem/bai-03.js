/* PHẦN MÃ của bài 3 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-03.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 3 – Vật lí 12: Nhiệt độ. Thang nhiệt độ - Nhiệt kế
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình ----------
  // Hai khối cùng chất tiếp xúc nhau, cách nhiệt với bên ngoài: vật A (cỡ chuẩn) và vật B (khối lượng gấp k lần A).
  // Chiều truyền nhiệt chỉ phụ thuộc nhiệt độ: từ vật có nhiệt độ cao sang vật có nhiệt độ thấp.
  // T(K) = t(°C) + 273. Hạt chỉ minh hoạ: tốc độ tỉ lệ căn T (Kelvin).
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(77), P=[];
  for(var i=0;i<40;i++){P.push({gx:R(),gy:R(),th:R()*6.283,f:(0.65+0.7*R())/0.99})}
  var KV=3.1;
  function tri(u,Lo,Hi){var L=Hi-Lo,m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function T(t){return t+273}
  function geo(k){var wb=90+10*(k-1), hb=90+5*(k-1);return {wb:wb,hb:hb,nb:Math.round(10*wb*hb/8100)}}
  function xs(Tk){return 30+Math.max(0,Math.min(410,Tk))/410*400}
  function sg(v){return v>0?'+'+v:v<0?'−'+(-v):'0'}
  function mn(v){return v<0?'−'+(-v):String(v)}
  var LB='fill:var(--svg-label);stroke:var(--svg-stroke)';
  function txt(x,y,s,anchor,size,w){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||13)+'" '+(w?'font-weight="700" ':'')+'style="'+LB+'" stroke-width="3.5" paint-order="stroke">'+s+'</text>'}
  function arrow(x1,y1,x2,y2,w){
    var a=Math.atan2(y2-y1,x2-x1),h=7+w,ca=Math.cos(a),sa=Math.sin(a);
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-ca*h*0.9).toFixed(1)+'" y2="'+(y2-sa*h*0.9).toFixed(1)+'" stroke-width="'+w+'"/>'+
      '<polygon points="'+x2+','+y2+' '+(x2-ca*h+sa*h*0.55).toFixed(1)+','+(y2-sa*h-ca*h*0.55).toFixed(1)+' '+(x2-ca*h-sa*h*0.55).toFixed(1)+','+(y2-sa*h+ca*h*0.55).toFixed(1)+'" stroke="none"/>';
  }
  function particles(n,x0,y0,w,h,Tk,t){
    var o='',v0=KV*Math.sqrt(Tk);
    for(var i=0;i<n;i++){var p=P[i],v=v0*p.f;
      var x=tri(x0+6+p.gx*(w-12)+v*Math.cos(p.th)*t,x0+6,x0+w-6), y=tri(y0+6+p.gy*(h-12)+v*Math.sin(p.th)*t,y0+6,y0+h-6);
      o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4.5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
    return o;
  }
  function flow(s){return s.tA>s.tB?'AB':s.tA<s.tB?'BA':'='}

  window.LESSON = {
    id:'VL12-B03', total:10, MINTH:9,
    title:'Bài 3: Nhiệt độ. Thang nhiệt độ - Nhiệt kế',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Thực hiện thí nghiệm cho thấy chiều truyền nhiệt giữa hai vật tiếp xúc nhau; từ đó nêu được khi hai vật tiếp xúc với nhau, ở cùng nhiệt độ, sẽ không có sự truyền năng lượng nhiệt giữa chúng.",
      "Phân biệt được thang nhiệt độ Celsius và thang nhiệt độ Kelvin, nêu được định nghĩa độ không tuyệt đối.",
      "Chuyển đổi được nhiệt độ đo theo thang nhiệt độ Celsius sang nhiệt độ đo theo thang nhiệt độ Kelvin và ngược lại."],
    cond:'Hai khối cùng chất tiếp xúc nhau, cách nhiệt với bên ngoài; vật B có khối lượng gấp k lần vật A. Chuyển đổi: T(K) = t(°C) + 273. Độ không tuyệt đối 0 K ứng với khoảng −273 °C và không thể đạt tới, nên thanh trượt dừng ở −270 °C. Các hạt chỉ minh hoạ: tốc độ tỉ lệ căn của T (Kelvin).',
    closer:'Nhiệt đi từ nơi nóng sang nơi lạnh, giống tin đồn đi từ người biết sang người chưa biết.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'tA',label:'Nhiệt độ vật A (°C)',min:-270,max:130,step:10,val:20,fmt:function(v){return mn(v)+' °C'}},
        {k:'tB',label:'Nhiệt độ vật B (°C)',min:-270,max:130,step:10,val:20,fmt:function(v){return mn(v)+' °C'}},
        {k:'k',label:'Khối lượng vật B gấp k lần vật A',min:1,max:10,step:1,val:1,fmt:function(v){return '×'+v}}],
      vb:'0 0 460 288', anim:true,
      svg:function(s,t){
        var g=geo(s.k), TA=T(s.tA), TB=T(s.tB), o='', fl=flow(s);
        var xa=30, ya=96, wa=90, ha=90, xb=120, yb=186-g.hb;
        // vật A, B
        o+='<rect x="'+xa+'" y="'+ya+'" width="'+wa+'" height="'+ha+'" rx="4" style="fill:var(--accent);fill-opacity:'+(0.04+0.34*TA/403).toFixed(3)+';stroke:var(--svg-box)" stroke-width="3"/>';
        o+='<rect x="'+xb+'" y="'+yb+'" width="'+g.wb+'" height="'+g.hb+'" rx="4" style="fill:var(--accent);fill-opacity:'+(0.04+0.34*TB/403).toFixed(3)+';stroke:var(--svg-box)" stroke-width="3"/>';
        o+=particles(10,xa,ya,wa,ha,TA,t)+particles(g.nb,xb,yb,g.wb,g.hb,TB,t);
        o+=txt(xa+8,ya-6,'A','start',15,1)+txt(xb+g.wb-8,yb-6,'B (×'+s.k+')','end',15,1);
        // mũi tên truyền nhiệt
        var cxa=xa+wa/2, cxb=xb+g.wb/2;
        if(fl==='AB'){o+='<g style="fill:var(--accent);stroke:var(--accent)">'+arrow(cxa,32,cxb,32,4)+'</g>'+txt((cxa+cxb)/2,16,'nhiệt truyền từ A sang B','middle',12,1)}
        else if(fl==='BA'){o+='<g style="fill:var(--accent);stroke:var(--accent)">'+arrow(cxb,32,cxa,32,4)+'</g>'+txt((cxa+cxb)/2,16,'nhiệt truyền từ B sang A','middle',12,1)}
        else o+=txt((cxa+cxb)/2,22,'cùng nhiệt độ: không truyền nhiệt','middle',12,1);
        // số đo bên phải
        o+=txt(322,110,'Vật A','start',13,1)+txt(322,128,'t = '+mn(s.tA)+' °C','start',13)+txt(322,146,'T = '+TA+' K','start',13);
        o+=txt(322,172,'Vật B','start',13,1)+txt(322,190,'t = '+mn(s.tB)+' °C','start',13)+txt(322,208,'T = '+TB+' K','start',13);
        // trục hai thang
        var ay=244;
        o+='<line x1="30" y1="'+ay+'" x2="430" y2="'+ay+'" style="stroke:var(--svg-box)" stroke-width="2"/>';
        for(var q=0;q<=400;q+=100){var x=xs(q);
          o+='<line x1="'+x.toFixed(1)+'" y1="'+(ay-5)+'" x2="'+x.toFixed(1)+'" y2="'+(ay+5)+'" style="stroke:var(--svg-box)" stroke-width="2"/>';
          o+=txt(x.toFixed(1),ay-12,String(q),'middle',12)+txt(x.toFixed(1),ay+22,mn(q-273),'middle',12)}
        o+=txt(446,ay-12,'K','end',12,1)+txt(446,ay+22,'°C','end',12,1);
        o+='<line x1="30" y1="'+(ay-34)+'" x2="30" y2="'+(ay-26)+'" style="stroke:var(--bad)" stroke-width="2.5"/>';
        o+=txt(38,ay-30,'0 K: độ không tuyệt đối','start',11);
        o+='<circle cx="'+xs(TB).toFixed(1)+'" cy="'+ay+'" r="11" fill="none" style="stroke:var(--accent)" stroke-width="3"/>';
        o+='<circle cx="'+xs(TA).toFixed(1)+'" cy="'+ay+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
        o+=txt(30,282,'● vật A','start',12)+txt(100,282,'○ vật B','start',12);
        return '<svg viewBox="0 0 460 288" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hai vật tiếp xúc, chiều truyền nhiệt và hai thang nhiệt độ Celsius, Kelvin">'+o+'</svg>';
      },
      out:function(s){
        var TA=T(s.tA), TB=T(s.tB), d=Math.abs(s.tA-s.tB), fl=flow(s), h;
        if(fl==='=')h='Hai vật <b>cùng nhiệt độ</b> ('+mn(s.tA)+' °C = '+TA+' K): không có sự truyền năng lượng nhiệt giữa chúng (cân bằng nhiệt).';
        else h='Nhiệt truyền <b>từ '+(fl==='AB'?'A sang B':'B sang A')+'</b> vì '+(fl==='AB'?'A':'B')+' có nhiệt độ cao hơn '+d+' K (= '+d+' °C), dù khối lượng của B gấp '+s.k+' lần A.';
        return 'Vật A: '+mn(s.tA)+' °C ↔ <b>'+TA+' K</b> · Vật B: '+mn(s.tB)+' °C ↔ <b>'+TB+' K</b><br>'+h+
          '<br><small style="color:var(--muted)">Chênh lệch nhiệt độ như nhau trên cả hai thang: Δt = ΔT = '+d+'. Quy đổi: T = t + 273.'+(TA<=13?' Vật A rất gần độ không tuyệt đối (0 K): chuyển động nhiệt của các hạt yếu hẳn đi.':'')+'</small>';
      }
    },

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: hai khối kim loại giống hệt nhau, A ở 80 °C và B ở 20 °C, được đặt tiếp xúc nhau và cách nhiệt với bên ngoài. Sau một thời gian dài sẽ xảy ra điều gì?',
        o:['Nhiệt truyền từ B sang A cho tới khi hai khối cùng nhiệt độ',
           'Nhiệt truyền từ A sang B cho tới khi hai khối cùng nhiệt độ',
           'Nhiệt độ mỗi khối giữ nguyên vì hai khối giống hệt nhau',
           'Nhiệt truyền qua lại liên tục nên nhiệt độ mỗi khối cứ dao động mãi'],c:1,
        h:'Nhìn mũi tên trong phòng thí nghiệm: nó chỉ từ vật nào sang vật nào?',
        e:'Năng lượng nhiệt truyền từ vật có nhiệt độ cao (A) sang vật có nhiệt độ thấp (B) cho tới khi nhiệt độ hai vật bằng nhau: trạng thái cân bằng nhiệt.',
        r:{t:'Vì sao khi đã cân bằng nhiệt thì hai khối không còn trao đổi nhiệt?',
          o:['Vì nội năng của hai khối đã trở nên bằng nhau',
             'Vì các phân tử của hai khối đã dừng chuyển động',
             'Vì hai khối cùng nhiệt độ nên không còn sự truyền năng lượng nhiệt giữa chúng',
             'Vì mỗi khối đã tỏa hết nhiệt lượng mà nó chứa'],c:2}},
      {t:'Nhiệt độ cơ thể người khỏe mạnh khoảng 37 °C. Dùng T = t + 273, nhiệt độ này trên thang Kelvin là:',
        o:['T = 310 K','T = -236 K','T = 37 K','T = 373 K'],c:0,
        h:'Chuyển từ Celsius sang Kelvin thì cộng 273.',
        e:'T = t + 273 = 37 + 273 = 310 K.'},
      {t:'Độ không tuyệt đối (0 K) là:',
        o:['Nhiệt độ thấp nhất có thể có, ứng với khoảng -273 °C','Nhiệt độ mà nước đóng băng ở áp suất khí quyển chuẩn',
           'Nhiệt độ 0 °C trên thang Celsius','Nhiệt độ thấp nhất mà nhiệt kế thủy ngân có thể đo được'],c:0,
        h:'Nhìn đầu bên trái của trục: 0 K ứng với bao nhiêu °C?',
        e:'0 K ứng với khoảng -273 °C, là nhiệt độ thấp nhất có thể có; theo mô hình động học phân tử cổ điển, động năng chuyển động nhiệt của phân tử khi đó bằng không (cơ học lượng tử còn cho một dao động nhỏ không loại bỏ được). Trên thang Kelvin không có nhiệt độ âm.'},
      {t:'Nhiệt độ của một vật tăng thêm 25 °C. Trên thang Kelvin, độ tăng nhiệt độ của vật là:',
        o:['25 K','298 K','248 K','273 K'],c:0,
        h:'Cộng 273 chỉ dùng để đổi một nhiệt độ; còn độ chênh nhiệt độ thì sao?',
        e:'Một độ chia trên thang Kelvin bằng một độ chia trên thang Celsius nên Δt = ΔT: độ tăng là 25 K.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Xuất phát: hai vật cùng 20 °C, B bằng A. Hãy làm cho vật B có khối lượng gấp ít nhất 8 lần A nhưng vẫn nhận nhiệt từ A, vì A nóng hơn B ít nhất 50 °C.',
        start:{tA:20,tB:20,k:1},h:'Kéo k lên 8 trở lên; đặt nhiệt độ A cao hơn B từ 50 °C trở lên. Mũi tên chỉ chiều truyền nhiệt.',
        ok:function(s){return s.k>=8&&s.tA-s.tB>=50},
        d:'Vật nhỏ mà nóng vẫn truyền nhiệt cho vật lớn mà lạnh.',
        k:'Chiều truyền nhiệt chỉ phụ thuộc nhiệt độ: nhiệt truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp, dù vật lạnh có khối lượng lớn hơn nhiều.'},
      {t:'Nhiệm vụ 2: Xuất phát: A ở 80 °C, B ở 20 °C. Hãy đưa hai vật về cùng một nhiệt độ, không nhỏ hơn 40 °C, để mũi tên truyền nhiệt biến mất.',
        start:{tA:80,tB:20,k:1},h:'Đặt hai thanh nhiệt độ về cùng một giá trị, từ 40 °C trở lên.',
        ok:function(s){return s.tA===s.tB&&s.tA>=40},
        d:'Cùng nhiệt độ thì không có mũi tên.',
        k:'Hai vật tiếp xúc nhau ở cùng nhiệt độ thì không có sự truyền năng lượng nhiệt giữa chúng (cân bằng nhiệt). Cùng nhiệt độ thì số đo trên thang Kelvin cũng bằng nhau.'},
      {t:'Nhiệm vụ 3: Hãy hạ nhiệt độ vật A xuống gần độ không tuyệt đối, sao cho nhiệt kế Kelvin của A chỉ không quá 13 K (dùng T = t + 273). Nhìn trục: số đo theo °C là số âm còn theo K thì dương.',
        start:{tA:20,tB:20,k:1},h:'Kéo thanh nhiệt độ vật A về phía −270 °C; dùng công thức T = t + 273 để kiểm tra số Kelvin.',
        ok:function(s){return s.tA<=-260},
        d:'Số Kelvin không bao giờ âm.',
        k:'Độ không tuyệt đối 0 K ứng với khoảng −273 °C là nhiệt độ thấp nhất có thể có; trên thang Kelvin không có nhiệt độ âm. Càng gần 0 K, chuyển động nhiệt của các hạt càng yếu.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      function pick(c,cands){var seen={},o=[c];seen[c]=1;for(var i=0;i<cands.length&&o.length<4;i++){if(!seen[cands[i]]){seen[cands[i]]=1;o.push(cands[i])}}return o.length===4?o:null}
      var typ=ri(0,2), res=null;
      while(!res){
        var vals,fm,q,e,h,meta,c;
        if(typ===0){
          var t=ri(-100,900); if(t===0)continue;
          c=t+273; vals=pick(c,[t-273,t,273-t,t+373]); if(!vals)continue;
          fm=function(v){return 'T = '+v+' K'};
          q='Nhiệt độ của một khối khí là t = '+t+' °C. Theo công thức T = t + 273, nhiệt độ này trên thang Kelvin là:';
          h='Đổi từ °C sang K: cộng 273.';
          e='T = t + 273 = '+t+' + 273 = '+c+' K.';
          meta={type:0,t:t,ans:c};
        }else if(typ===1){
          var TK=ri(40,2000); if(TK===273)continue;
          c=TK-273; vals=pick(c,[TK+273,TK,273-TK]); if(!vals)continue;
          fm=function(v){return 't = '+v+' °C'};
          q='Nhiệt độ của một vật là T = '+TK+' K. Theo công thức T = t + 273, nhiệt độ này trên thang Celsius là:';
          h='Đổi từ K sang °C: trừ 273.';
          e='t = T − 273 = '+TK+' − 273 = '+c+' °C.';
          meta={type:1,T:TK,ans:c};
        }else{
          var t1=ri(-50,100), dt=10*ri(1,40), t2=t1+dt;
          c=dt; vals=pick(c,[dt+273,t2+273,t2+t1]); if(!vals)continue;
          fm=function(v){return 'ΔT = '+v+' K'};
          q='Nhiệt độ của một vật tăng từ '+t1+' °C lên '+t2+' °C. Độ tăng nhiệt độ của vật trên thang Kelvin (T = t + 273) là:';
          h='Độ chênh nhiệt độ: một độ chia Kelvin bằng một độ chia Celsius.';
          e='Δt = '+t2+' − ('+t1+') = '+dt+' °C, nên ΔT = '+dt+' K (đổi hai nhiệt độ sang Kelvin rồi trừ cũng ra '+(t2+273)+' − '+(t1+273)+' = '+dt+' K).';
          meta={type:2,t1:t1,t2:t2,ans:dt};
        }
        var ord=shuffle([0,1,2,3]);
        res={t:q,o:ord.map(function(i){return fm(vals[i])}),c:ord.indexOf(0),h:h,e:e,meta:meta};
      }
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Vật nào nặng hơn hoặc có nội năng lớn hơn thì truyền nhiệt cho vật kia.”',
        w:'Nghĩ vật “to” thì “nhiều nhiệt” hơn nên phải cho đi.',
        f:'Chiều truyền nhiệt chỉ do nhiệt độ quyết định: từ nhiệt độ cao sang nhiệt độ thấp. Một giọt nước sôi vẫn truyền nhiệt cho cả hồ nước lạnh.'},
      {t:'Bẫy 2: “Chạm vào sắt thấy lạnh hơn gỗ, nghĩa là sắt có nhiệt độ thấp hơn.”',
        w:'Tin vào cảm giác của tay như một chiếc nhiệt kế.',
        f:'Để trong phòng đủ lâu thì sắt và gỗ cùng nhiệt độ phòng. Sắt dẫn nhiệt tốt hơn nên lấy nhiệt khỏi tay nhanh hơn, làm tay thấy lạnh hơn. Tay cảm nhận tốc độ truyền nhiệt, không đo nhiệt độ.'},
      {t:'Bẫy 3: “20 °C lên 40 °C là nóng gấp đôi.”',
        w:'Lấy tỉ số hai số đo trên thang Celsius, mà số 0 của thang này chỉ là mốc nước đóng băng.',
        f:'Thang Celsius không có gốc tuyệt đối. Trên thang Kelvin: 293 K lên 313 K, chỉ tăng khoảng 7%. Chỉ nên lấy tỉ số nhiệt độ trên thang Kelvin.'},
      {t:'Bẫy 4: “Đổi K sang °C thì cộng 273.”',
        w:'Nhớ “273” nhưng nhầm chiều đổi.',
        f:'T = t + 273 nên t = T − 273. Kiểm tra nhanh: nước đóng băng ở 0 °C ứng với 273 K, nên số Kelvin luôn lớn hơn số Celsius.'}
    ],

    MORE:[
      'Thang Celsius được chia với hai mốc: 0 °C là nhiệt độ nước đá tinh khiết đang tan và 100 °C là nhiệt độ nước tinh khiết đang sôi, cả hai ở áp suất khí quyển chuẩn. Một độ chia Kelvin bằng một độ chia Celsius.',
      'Nhiệt kế chất lỏng (rượu, thủy ngân) hoạt động dựa vào sự dãn nở vì nhiệt của chất lỏng; nhiệt kế điện tử dùng cảm biến điện; nhiệt kế hồng ngoại đo bức xạ do vật phát ra.',
      'Nhiều sách ghi giá trị chính xác hơn là 0 K = −273,15 °C, tức T = t + 273,15; trong các bài tập ở lớp 12 thường làm tròn T = t + 273, đề bài sẽ nói rõ.',
      'Các phòng thí nghiệm đã làm lạnh vật tới rất gần độ không tuyệt đối (cỡ nanokelvin hoặc thấp hơn) nhưng chưa bao giờ chạm đúng 0 K.'],

    // ---------- Đúng/sai: 2 câu × 4 ý ----------
    TF:[
      {t:'Câu 1. Hai vật tiếp xúc nhau và cách nhiệt với bên ngoài:',
        s:[{t:'Nếu nhiệt độ hai vật khác nhau thì năng lượng nhiệt truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp.',v:true,
            e:'Đúng: đây là chiều truyền nhiệt.'},
           {t:'Năng lượng nhiệt luôn truyền từ vật có khối lượng lớn hơn sang vật có khối lượng nhỏ hơn.',v:false,
            e:'Sai: chiều truyền nhiệt do nhiệt độ quyết định, không phụ thuộc khối lượng.'},
           {t:'Khi hai vật có cùng nhiệt độ thì không có sự truyền năng lượng nhiệt giữa chúng.',v:true,
            e:'Đúng: hai vật ở trạng thái cân bằng nhiệt.'},
           {t:'Khi hai vật đã cân bằng nhiệt, các phân tử của chúng ngừng chuyển động.',v:false,
            e:'Sai: các phân tử vẫn chuyển động nhiệt; chỉ là không còn sự truyền năng lượng nhiệt giữa hai vật.'}]},
      {t:'Câu 2. Về nhiệt kế và các thang nhiệt độ (lấy T = t + 273):',
        s:[{t:'Nhiệt kế thủy ngân hoạt động dựa vào sự dãn nở vì nhiệt của thủy ngân.',v:true,
            e:'Đúng: thể tích thủy ngân thay đổi theo nhiệt độ nên mực thủy ngân trong ống thay đổi.'},
           {t:'Một độ chia trên thang Kelvin bằng một độ chia trên thang Celsius.',v:true,
            e:'Đúng: nên độ chênh nhiệt độ Δt (°C) và ΔT (K) có cùng số đo.'},
           {t:'Nước sôi ở áp suất khí quyển chuẩn có nhiệt độ 100 K.',v:false,
            e:'Sai: nước sôi ở 100 °C, tức 373 K.'},
           {t:'Trên thang Kelvin có thể có nhiệt độ âm, chẳng hạn -50 K.',v:false,
            e:'Sai: 0 K là độ không tuyệt đối, thấp nhất có thể có; nhiệt độ âm trên thang Celsius vẫn ứng với số Kelvin dương (chẳng hạn -50 °C = 223 K).'}]}
    ]
  };
  window.LESSON.sim={T:T,geo:geo,xs:xs,flow:flow};
})();
