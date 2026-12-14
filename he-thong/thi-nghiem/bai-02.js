/* PHẦN MÃ của bài 2 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-02.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 2 – Vật lí 12: Nội năng. Định luật I của nhiệt động lực học
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình ----------
  // Khí lí tưởng trong xi-lanh có pít-tông. Quy ước (SGK): ΔU = A + Q;
  //   Q > 0: khí nhận nhiệt, Q < 0: khí tỏa nhiệt;  A > 0: khí nhận công (bị nén), A < 0: khí sinh công (dãn nở).
  // Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ: U tỉ lệ với T (Kelvin) nên T/T_0 = U/U_0 = 1 + ΔU/U_0.
  // Chọn U_0 = 1000 J (số cho trước, để so sánh). Tốc độ căn quân phương của phân tử tỉ lệ căn T.
  var U0=1000;
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  var R=rng(2024), N=16, P=[];
  for(var i=0;i<N;i++){var u=R();P.push({g0x:R(),g0y:R(),th:R()*6.283,f:(0.65+0.7*u)/0.99})}
  function tri(u,Lo,Hi){var L=Hi-Lo,m=((u-Lo)%(2*L)+2*L)%(2*L);return Lo+(m<L?m:2*L-m)}
  function dU(s){return s.Q+s.A}
  function ratio(s){return 1+dU(s)/U0}
  function ypist(s){return 110+s.A/150*25}      // minh hoạ: A > 0 (nén) pít-tông đi xuống, A < 0 (dãn) đi lên
  function sg(v){return v>0?'+'+v:v<0?'−'+(-v):'0'}
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  var KV=34;
  function arrow(x1,y1,x2,y2,w){
    var a=Math.atan2(y2-y1,x2-x1),h=7+w,ca=Math.cos(a),sa=Math.sin(a);
    var bx=x2-ca*h*0.9,by=y2-sa*h*0.9;
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke-width="'+w+'"/>'+
      '<polygon points="'+x2+','+y2+' '+(x2-ca*h+sa*h*0.55).toFixed(1)+','+(y2-sa*h-ca*h*0.55).toFixed(1)+' '+(x2-ca*h-sa*h*0.55).toFixed(1)+','+(y2-sa*h+ca*h*0.55).toFixed(1)+'" stroke="none"/>';
  }
  var LB='fill:var(--svg-label);stroke:var(--svg-stroke)';
  function txt(x,y,s,anchor,size,w){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||13)+'" '+(w?'font-weight="700" ':'')+'style="'+LB+'" stroke-width="3.5" paint-order="stroke">'+s+'</text>'}
  function tempWord(d){return d>0?'tăng':d<0?'giảm':'không đổi'}

  window.LESSON = {
    id:'VL12-B02', total:10, MINTH:9,
    title:'Bài 2: Nội năng. Định luật I của nhiệt động lực học',
    grade:'Vật lí 12 · Chương 1. Vật lí nhiệt',
    yccd:[
      "Thực hiện thí nghiệm, nêu được: mối liên hệ nội năng của vật với năng lượng của các phân tử tạo nên vật, định luật I của nhiệt động lực học.",
      "Vận dụng được định luật I của nhiệt động lực học trong một số trường hợp đơn giản."],
    cond:'Khí lí tưởng trong xi-lanh có pít-tông. Quy ước: Q > 0 khí nhận nhiệt, Q < 0 khí tỏa nhiệt; A > 0 khí nhận công (bị nén), A < 0 khí sinh công (dãn nở). Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ; lấy nội năng ban đầu U_{0} = 1000 J để so sánh. Vị trí pít-tông chỉ minh hoạ chiều của công.',
    closer:'Năng lượng giống tiền trong sổ sách: chuyển chỗ, đổi dạng thì được, nhưng tổng thì luôn khớp.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'Q',label:'Nhiệt lượng Q khí nhận được (J)',min:-150,max:150,step:10,val:0,fmt:function(v){return sg(v)+' J'}},
        {k:'A',label:'Công A thực hiện lên khí (J)',min:-150,max:150,step:10,val:0,fmt:function(v){return sg(v)+' J'}}],
      vb:'0 0 460 256', anim:true,
      svg:function(s,t){
        var d=dU(s), r=ratio(s), yp=ypist(s), o='';
        // xi-lanh
        o+='<polyline points="150,60 150,205 270,205 270,60" fill="none" style="stroke:var(--svg-box)" stroke-width="3.5" stroke-linejoin="round"/>';
        // pít-tông + cần
        o+='<rect x="152" y="'+(yp-8).toFixed(1)+'" width="116" height="8" rx="2" style="fill:var(--svg-box);stroke:var(--svg-stroke)" stroke-width="1"/>';
        o+='<line x1="210" y1="'+(yp-8).toFixed(1)+'" x2="210" y2="30" style="stroke:var(--svg-box)" stroke-width="4"/>';
        o+='<line x1="190" y1="30" x2="230" y2="30" style="stroke:var(--svg-box)" stroke-width="5" stroke-linecap="round"/>';
        // hạt khí
        var Lo=yp+8, Hi=197, v0=KV*Math.sqrt(r);
        for(var i=0;i<N;i++){var p=P[i], v=v0*p.f;
          var x=tri(158+p.g0x*104+v*Math.cos(p.th)*t,158,262), y=tri(Lo+p.g0y*(Hi-Lo)+v*Math.sin(p.th)*t,Lo,Hi);
          o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1"/>'}
        // mũi tên nhiệt
        var wq=2+Math.abs(s.Q)/150*7;
        if(s.Q>0){o+='<g style="fill:var(--accent);stroke:var(--accent)">'+arrow(34,165,140,165,wq)+'</g>'+txt(87,148,'Q = +'+s.Q+' J','middle',13,1)+txt(87,187,'khí nhận nhiệt','middle',12)}
        else if(s.Q<0){o+='<g style="fill:var(--accent);stroke:var(--accent)">'+arrow(140,165,34,165,wq)+'</g>'+txt(87,148,'Q = −'+(-s.Q)+' J','middle',13,1)+txt(87,187,'khí tỏa nhiệt','middle',12)}
        else o+=txt(87,160,'Q = 0','middle',13,1)+txt(87,178,'không truyền nhiệt','middle',12);
        // mũi tên công
        var wa=2+Math.abs(s.A)/150*7;
        if(s.A>0){o+='<g style="fill:var(--main);stroke:var(--main)">'+arrow(172,16,172,52,wa)+'</g>'+txt(160,28,'A = +'+s.A+' J','end',13,1)+txt(160,45,'khí nhận công','end',12)}
        else if(s.A<0){o+='<g style="fill:var(--main);stroke:var(--main)">'+arrow(172,52,172,16,wa)+'</g>'+txt(160,28,'A = −'+(-s.A)+' J','end',13,1)+txt(160,45,'khí sinh công','end',12)}
        else o+=txt(160,28,'A = 0','end',13,1)+txt(160,45,'không có công','end',12);
        // cột Q, A, ΔU
        var z=140, k=0.3, bx=[322,362,402];
        o+='<line x1="306" y1="'+z+'" x2="446" y2="'+z+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        var vals=[s.Q,s.A,d], cols=['var(--accent)','var(--main)',d>0?'var(--ok)':d<0?'var(--bad)':'var(--svg-box)'], nm=['Q','A','ΔU'];
        for(var j=0;j<3;j++){var h=vals[j]*k, y0=h>=0?z-h:z, hh=Math.max(Math.abs(h),vals[j]===0?2:0);
          o+='<rect x="'+bx[j]+'" y="'+(h>=0?z-hh:z)+'" width="26" height="'+hh+'" style="fill:'+cols[j]+';stroke:var(--svg-stroke)" stroke-width="1"/>';
          o+=txt(bx[j]+13,h>=0?z-hh-5:z+hh+14,sg(vals[j]),'middle',12);
          o+=txt(bx[j]+13,252,nm[j],'middle',13,1)}
        o+=txt(300,22,'ΔU = A + Q','start',13,1);
        // nhiệt độ
        o+=txt(8,248,'T/T<tspan baseline-shift="sub" font-size="9">0</tspan> = '+dec(r,2)+' · nhiệt độ khí '+tempWord(d),'start',12);
        return '<svg viewBox="0 0 460 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Xi-lanh chứa khí, nhiệt lượng Q, công A và độ biến thiên nội năng">'+o+'</svg>';
      },
      out:function(s){
        var d=dU(s), r=ratio(s);
        var qs=s.Q>0?'nhận nhiệt':s.Q<0?'tỏa nhiệt':'không truyền nhiệt', as=s.A>0?'nhận công':s.A<0?'sinh công':'không có công';
        return 'Q = '+sg(s.Q)+' J ('+qs+') · A = '+sg(s.A)+' J (khí '+as+')<br>'+
          '<b>ΔU = A + Q = '+sg(s.A)+' + ('+sg(s.Q)+') = '+sg(d)+' J</b> → nội năng '+tempWord(d)+
          '<br>U = '+Math.round(U0+d)+' J, T/T_{0} = '+dec(r,2)+' → nhiệt độ khí '+tempWord(d)+
          '<br><small style="color:var(--muted)">Khí lí tưởng: U chỉ phụ thuộc T nên ΔU > 0 ⇔ nhiệt độ tăng. Lấy U_{0} = 1000 J để so sánh.</small>';
      }
    },

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: ấn thật nhanh pít-tông của một bơm xe đạp để nén khí trong ống bơm. Coi như khí chưa kịp truyền nhiệt ra ngoài. Nhiệt độ của khí trong ống bơm sẽ thế nào?',
        o:['Nhiệt độ khí tăng lên','Nhiệt độ khí giảm xuống','Nhiệt độ khí không thay đổi','Nhiệt độ khí dao động quanh giá trị cũ'],c:0,
        h:'Bơm xe đạp dùng nhiều thì ống bơm nóng lên. Hãy nhìn nhiệm vụ 1 trong phòng thí nghiệm.',
        e:'Khí nhận công (A > 0) mà không truyền nhiệt (Q = 0) nên ΔU = A > 0: nội năng tăng, nhiệt độ khí tăng.',
        r:{t:'Vì sao khí nóng lên dù không nhận nhiệt lượng từ nguồn nóng nào?',
          o:['Vì nhiệt lượng tự sinh ra khi thể tích khí giảm đi',
             'Vì khí nhận công từ bên ngoài, công này làm tăng nội năng của khí',
             'Vì khối lượng khí trong ống bơm tăng lên khi bị nén',
             'Vì từng phân tử khí tự nóng lên khi bị đẩy lại gần nhau'],c:1}},
      {t:'Khí trong xi-lanh nhận nhiệt lượng 100 J và đồng thời sinh công 40 J. Theo định luật I (ΔU = A + Q, A > 0 khi khí nhận công), độ biến thiên nội năng của khí là:',
        o:['ΔU = +60 J','ΔU = +140 J','ΔU = -60 J','ΔU = -140 J'],c:0,
        h:'Khí nhận nhiệt thì Q dương; khí sinh công thì A âm.',
        e:'Q = +100 J, A = -40 J nên ΔU = A + Q = -40 + 100 = +60 J: nội năng tăng 60 J.'},
      {t:'Hệ thức ΔU = A + Q với A < 0 và Q < 0 diễn tả quá trình nào của khí?',
        o:['Khí sinh công và tỏa nhiệt','Khí sinh công và nhận nhiệt','Khí nhận công và tỏa nhiệt','Khí nhận công và nhận nhiệt'],c:0,
        h:'Theo quy ước: A < 0 là khí sinh công; Q < 0 là khí tỏa nhiệt.',
        e:'A < 0: khí sinh công; Q < 0: khí tỏa nhiệt. Cả hai đều làm nội năng giảm (ΔU < 0).'},
      {t:'Nội năng của một vật được định nghĩa là:',
        o:['Tổng động năng và thế năng của các phân tử cấu tạo nên vật','Động năng và thế năng của vật khi chuyển động trong trọng trường',
           'Nhiệt lượng mà vật nhận được từ các vật xung quanh','Tổng động năng chuyển động nhiệt của các phân tử, không kể thế năng'],c:0,
        h:'Nội năng nói về năng lượng của các phân tử, không phải của cả vật.',
        e:'Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật; nó khác cơ năng của cả vật và khác nhiệt lượng.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Thanh trượt xuất phát ở Q = +60 J, A = 0. Hãy làm nội năng của khí tăng mà KHÔNG truyền nhiệt (Q = 0), chỉ nhờ công: ΔU ≥ +50 J.',
        start:{Q:60,A:0},h:'Đưa Q về 0, sau đó tăng A: A > 0 nghĩa là khí nhận công (bị nén).',
        ok:function(s){return s.Q===0&&s.A>=50},
        d:'Không có nhiệt truyền vào mà khí vẫn nóng lên.',
        k:'Có hai cách làm thay đổi nội năng: thực hiện công và truyền nhiệt. Khi nén khí mà không truyền nhiệt (Q = 0) thì ΔU = A > 0: nội năng và nhiệt độ khí tăng.'},
      {t:'Nhiệm vụ 2: Thanh trượt xuất phát ở Q = +100 J, A = 0. Hãy làm khí nhận nhiệt (Q ≥ +60 J) và đồng thời sinh công, sao cho nhiệt độ của khí không đổi (ΔU = 0).',
        start:{Q:100,A:0},h:'Muốn ΔU = 0 thì A và Q phải trái dấu và có độ lớn bằng nhau.',
        ok:function(s){return s.Q>=60&&s.A+s.Q===0},
        d:'Khí vẫn nhận nhiệt nhưng nhiệt độ không đổi.',
        k:'ΔU = 0 khi công khí sinh ra đúng bằng nhiệt lượng khí nhận (A = -Q): toàn bộ nhiệt lượng chuyển thành công, nội năng và nhiệt độ khí không đổi (đẳng nhiệt với khí lí tưởng).'},
      {t:'Nhiệm vụ 3: Thanh trượt xuất phát ở Q = +100 J, A = 0. Hãy làm khí vẫn NHẬN nhiệt (Q ≥ +50 J) nhưng nhiệt độ của khí giảm (ΔU ≤ -50 J).',
        start:{Q:100,A:0},h:'Cho khí sinh công nhiều hơn nhiệt lượng nhận vào: A âm và có độ lớn lớn hơn Q.',
        ok:function(s){return s.Q>=50&&s.A+s.Q<=-50},
        d:'Nhận nhiệt mà vẫn lạnh đi.',
        k:'Nhận nhiệt không có nghĩa là nóng lên. Nếu khí sinh công lớn hơn nhiệt lượng nhận (|A| > Q) thì ΔU = A + Q < 0: nội năng và nhiệt độ khí giảm.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
      function sgn(v){return v>0?'+'+v:v<0?'-'+(-v):'0'}
      function pickOpts(c,cands){var seen={},out=[c];seen[c]=1;
        for(var i=0;i<cands.length&&out.length<4;i++){var v=cands[i];if(v!==0&&!seen[v]){seen[v]=1;out.push(v)}}
        return out.length===4?out:null}
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      var typ=ri(0,2), res=null;
      while(!res){
        if(typ===0){ // tìm ΔU
          var Q=10*ri(3,40), A=10*ri(2,40), qs=ri(0,1)?1:-1, as=ri(0,1)?1:-1;
          var c=qs*Q+as*A, q=qs*Q, a=as*A;
          var ops=pickOpts(c,[-c,q-a,a-q,Q+A,Q-A]);
          if(!ops)continue;
          var ot=ops.map(function(v){return 'ΔU = '+sgn(v)+' J, nội năng '+(v>0?'tăng':'giảm')});
          var ord=shuffle([0,1,2,3]);
          res={t:'Khí trong xi-lanh '+(qs>0?'nhận nhiệt lượng ':'tỏa nhiệt lượng ')+Q+' J và đồng thời '+(as>0?'nhận công ':'sinh công ')+A+' J. Theo định luật I (ΔU = A + Q, A > 0 khi khí nhận công), độ biến thiên nội năng của khí là:',
            o:ord.map(function(i){return ot[i]}),c:ord.indexOf(0),
            h:'Đổi mỗi dữ kiện thành số có dấu: nhận nhiệt Q > 0, tỏa nhiệt Q < 0; nhận công A > 0, sinh công A < 0.',
            e:'Q = '+sgn(q)+' J; A = '+sgn(a)+' J. ΔU = A + Q = '+sgn(a)+' + ('+sgn(q)+') = '+sgn(c)+' J: nội năng '+(c>0?'tăng ':'giảm ')+Math.abs(c)+' J.',
            meta:{type:0,Q:Q,A:A,qs:qs,as:as,ans:c}};
        }else if(typ===1){ // tìm Q khi biết ΔU và A
          var U=10*ri(2,30)*(ri(0,1)?1:-1), W=10*ri(2,30), as2=ri(0,1)?1:-1, a2=as2*W, c2=U-a2;
          var ops2=pickOpts(c2,[U+a2,a2-U,U,-U,a2]);
          if(!ops2||c2===0)continue;
          var ot2=ops2.map(function(v){return 'Q = '+sgn(v)+' J, khí '+(v>0?'nhận':'tỏa')+' nhiệt'});
          var ord2=shuffle([0,1,2,3]);
          res={t:'Nội năng của một khối khí '+(U>0?'tăng ':'giảm ')+Math.abs(U)+' J trong khi khí '+(as2>0?'nhận công ':'sinh công ')+W+' J. Nhiệt lượng Q khí trao đổi (Q > 0 khi khí nhận nhiệt) là:',
            o:ord2.map(function(i){return ot2[i]}),c:ord2.indexOf(0),
            h:'Từ ΔU = A + Q suy ra Q = ΔU − A; chú ý dấu của ΔU và của A.',
            e:'ΔU = '+sgn(U)+' J; A = '+sgn(a2)+' J. Q = ΔU − A = '+sgn(U)+' − ('+sgn(a2)+') = '+sgn(c2)+' J: khí '+(c2>0?'nhận':'tỏa')+' nhiệt '+Math.abs(c2)+' J.',
            meta:{type:1,dU:U,A:a2,as:as2,ans:c2}};
        }else{ // đẳng nhiệt
          var Wk=10*ri(3,40), dil=ri(0,1)===1; // dil: dãn nở, khí sinh công
          var a3=dil?-Wk:Wk, c3=-a3; // ΔU = 0 nên Q = -A
          var ot3=['Q = '+sgn(c3)+' J, khí '+(c3>0?'nhận':'tỏa')+' nhiệt','Q = '+sgn(-c3)+' J, khí '+(c3>0?'tỏa':'nhận')+' nhiệt','Q = 0, khí không trao đổi nhiệt','Q = '+sgn(2*c3)+' J, khí '+(c3>0?'nhận':'tỏa')+' nhiệt'];
          var ord3=shuffle([0,1,2,3]);
          res={t:'Một lượng khí lí tưởng '+(dil?'dãn nở, sinh công ':'bị nén, nhận công ')+Wk+' J trong quá trình đẳng nhiệt (nhiệt độ không đổi). Nhiệt lượng Q khí trao đổi (Q > 0 khi khí nhận nhiệt) là:',
            o:ord3.map(function(i){return ot3[i]}),c:ord3.indexOf(0),
            h:'Khí lí tưởng đẳng nhiệt thì nội năng không đổi: ΔU = 0.',
            e:'Nhiệt độ không đổi nên ΔU = 0, suy ra Q = −A = '+sgn(c3)+' J: khí '+(c3>0?'nhận':'tỏa')+' nhiệt '+Wk+' J (không phải "không trao đổi nhiệt").',
            meta:{type:2,W:Wk,dil:dil,ans:c3}};
        }
      }
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Vật nóng hơn thì chứa nhiều nhiệt lượng hơn.”',
        w:'Quen nói “vật này có nhiều nhiệt”, nên tưởng nhiệt lượng là thứ vật chứa bên trong.',
        f:'Vật chứa nội năng, còn nhiệt lượng là phần năng lượng được truyền từ vật này sang vật khác trong quá trình truyền nhiệt. Không có “nhiệt lượng của vật” nằm sẵn bên trong.'},
      {t:'Bẫy 2: “Nội năng của vật là động năng cộng thế năng của vật.”',
        w:'Gặp từ “động năng, thế năng” là nghĩ ngay tới cơ năng của cả vật.',
        f:'Nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Nâng một vật lên cao hay ném nó đi thì cơ năng đổi, nhưng nội năng không đổi nếu nhiệt độ và thể tích không đổi.'},
      {t:'Bẫy 3: “Nhiệt độ tăng nghĩa là vật đã nhận nhiệt.”',
        w:'Chỉ nghĩ tới việc đun nóng bằng lửa.',
        f:'Nội năng còn tăng nhờ nhận công: nén khí nhanh, cọ xát, đóng búa. Ngược lại, khí nhận nhiệt mà sinh công đủ lớn vẫn có thể lạnh đi.'},
      {t:'Bẫy 4: “Nhận nhiệt thì Q âm” hoặc “nhận công thì A âm”.',
        w:'Nhầm chiều quy ước, nhất là khi trong bài Cơ học “công của lực” lại tính theo cách khác.',
        f:'Trong ΔU = A + Q, dấu được tính theo khối khí: nhận năng lượng thì dương (Q > 0, A > 0), mất năng lượng thì âm (Q < 0 khi tỏa nhiệt, A < 0 khi sinh công). Luôn đổi đề bài thành số có dấu trước khi cộng.'}
    ],

    MORE:[
      'Với khí lí tưởng, bỏ qua lực tương tác giữa các phân tử nên nội năng chỉ gồm tổng động năng của các phân tử và chỉ phụ thuộc nhiệt độ. Với chất lỏng, chất rắn và khí thực, nội năng còn gồm thế năng tương tác nên phụ thuộc cả nhiệt độ lẫn thể tích.',
      'Định luật I là dạng của định luật bảo toàn năng lượng cho các quá trình nhiệt: năng lượng không tự sinh ra hay mất đi mà chỉ truyền đi hoặc chuyển hoá. Vì vậy không thể chế tạo máy cứ chạy mãi mà không nhận năng lượng từ bên ngoài (động cơ vĩnh cửu loại một).',
      'Khi khí dãn đều ở áp suất p không đổi và thể tích tăng ΔV thì khí sinh công p·ΔV, tức A = -pΔV theo quy ước trong bài này.'],

    // ---------- Đúng/sai: 2 câu × 4 ý ----------
    TF:[
      {t:'Câu 1. Nói về nội năng của một vật:',
        s:[{t:'Nội năng của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật.',v:true,
            e:'Đúng: đây là định nghĩa nội năng.'},
           {t:'Nâng một khối sắt lên cao hơn thì nội năng của khối sắt tăng vì thế năng trọng trường tăng.',v:false,
            e:'Sai: thế năng trọng trường của cả khối sắt thuộc cơ năng. Nội năng chỉ tính năng lượng của các phân tử, và không đổi khi nhiệt độ, thể tích không đổi.'},
           {t:'Đóng búa liên tục lên thanh sắt có thể làm tăng nội năng của thanh sắt dù không cấp nhiệt cho nó.',v:true,
            e:'Đúng: búa thực hiện công lên thanh sắt nên nội năng tăng (A > 0, Q ≈ 0).'},
           {t:'Nội năng của một vật chỉ có thể thay đổi bằng cách truyền nhiệt.',v:false,
            e:'Sai: nội năng còn thay đổi nhờ thực hiện công.'}]},
      {t:'Câu 2. Xét khí trong xi-lanh với hệ thức ΔU = A + Q (A > 0: khí nhận công; Q > 0: khí nhận nhiệt):',
        s:[{t:'Khí nhận nhiệt lượng 50 J và sinh công 20 J thì nội năng của khí tăng 30 J.',v:true,
            e:'Đúng: Q = +50 J, A = -20 J nên ΔU = +30 J.'},
           {t:'Khí tỏa nhiệt lượng 30 J và nhận công 30 J thì nội năng của khí không đổi.',v:true,
            e:'Đúng: Q = -30 J, A = +30 J nên ΔU = 0.'},
           {t:'Khí đã nhận nhiệt thì nhiệt độ của khí chắc chắn tăng.',v:false,
            e:'Sai: nếu khí sinh công lớn hơn nhiệt lượng nhận thì ΔU < 0, nhiệt độ khí giảm.'},
           {t:'Nén khí trong xi-lanh cách nhiệt (Q = 0) thì ΔU = A > 0 nên nhiệt độ khí giảm.',v:false,
            e:'Sai: ΔU > 0 thì nội năng tăng, nhiệt độ khí tăng chứ không giảm.'}]}
    ]
  };
  window.LESSON.sim={ratio:ratio,dU:dU,ypist:ypist,U0:U0};
})();
