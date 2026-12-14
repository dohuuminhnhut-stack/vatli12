/* PHẦN MÃ của bài 18 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-18.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 18 – Vật lí 12: Ứng dụng hiện tượng cảm ứng điện từ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình máy biến áp ----------
  // Điện áp: U_2 = U_1·N_2/N_1 (tỉ số vòng dây quyết định tỉ số điện áp hiệu dụng khi thứ cấp để hở hoặc có tải nhỏ).
  // Công suất: tải nhận P_2; nguồn cấp P_1 = P_2/H (H = hiệu suất; H = 100% là máy lí tưởng); hao phí ΔP = P_1 − P_2.
  // Dòng: I_2 = P_2/U_2, I_1 = P_1/U_1 (hệ số công suất bằng 1).
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  function dd(x){return dec(x,x<1?3:(x<10?2:1))}      // số chữ số thập phân tuỳ độ lớn (3 chữ số có nghĩa)
  function calc(s){
    var U1=s.U1,N1=s.N1,N2=s.N2,P2=s.P2,H=s.H/100;
    var U2=U1*N2/N1, I2=P2/U2, P1=P2/H, I1=P1/U1;
    return {U1:U1,N1:N1,N2:N2,P2:P2,H:s.H,U2:U2,I2:I2,P1:P1,I1:I1,dP:P1-P2,k:N2/N1};
  }
  function kind(c){return c.N2<c.N1?'Máy hạ áp (N_{2} < N_{1})':(c.N2>c.N1?'Máy tăng áp (N_{2} > N_{1})':'Máy giữ nguyên điện áp (N_{2} = N_{1})')}
  var LB='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function sb(t,s){return t+'<tspan baseline-shift="sub" font-size="11">'+s+'</tspan>'}
  function coil(cx,n,col){
    var nl=Math.max(1,Math.min(20,Math.round(n/100))), y0=106, y1=184, sp=(y1-y0)/(nl+1), ry=Math.min(3.2,sp*0.55), o='';
    for(var i=1;i<=nl;i++)o+='<ellipse cx="'+cx+'" cy="'+(y0+sp*i).toFixed(1)+'" rx="27" ry="'+ry.toFixed(1)+'" fill="none" style="stroke:'+col+'" stroke-width="2.2"/>';
    return o;
  }
  var SC=3.2; // px trên mỗi W ở thanh công suất (P_1 lớn nhất = 100/0,8 = 125 W → 400 px)
  function svg(s){
    var c=calc(s), o='';
    o+='<text x="220" y="24" font-size="16" font-weight="700" text-anchor="middle" '+LB+'>'+kind(c).replace(/_\{([^}]*)\}/g,'<tspan baseline-shift="sub" font-size="12">$1</tspan>')+'</text>';
    // lõi thép
    o+='<path d="M120 70 H320 V220 H120 Z M156 100 H284 V190 H156 Z" fill-rule="evenodd" style="fill:var(--svg-box);stroke:var(--svg-box);fill-opacity:.35" stroke-width="2"/>';
    o+='<rect x="162" y="106" width="116" height="78" rx="4" fill="none" style="stroke:var(--ok)" stroke-width="1.5" stroke-dasharray="5 4"/>';
    o+='<text x="220" y="150" font-size="13" text-anchor="middle" '+LB+'>Φ biến thiên</text>';
    o+='<text x="220" y="167" font-size="13" text-anchor="middle" '+LB+'>trong lõi</text>';
    // cuộn dây
    o+=coil(138,c.N1,'var(--accent)')+coil(302,c.N2,'var(--main)');
    // dây nối, nguồn, tải
    o+='<path d="M111 106 H60 V128 M111 184 H60 V172" fill="none" style="stroke:var(--svg-label)" stroke-width="1.6"/>';
    o+='<circle cx="60" cy="150" r="22" style="fill:var(--paper);stroke:var(--svg-label)" stroke-width="1.6"/>';
    o+='<text x="60" y="157" font-size="20" text-anchor="middle" style="fill:var(--svg-label)">~</text>';
    o+='<path d="M329 106 H380 V128 M329 184 H380 V172" fill="none" style="stroke:var(--svg-label)" stroke-width="1.6"/>';
    o+='<rect x="364" y="128" width="32" height="44" rx="4" style="fill:var(--paper);stroke:var(--svg-label)" stroke-width="1.6"/>';
    o+='<text x="380" y="155" font-size="13" text-anchor="middle" style="fill:var(--svg-label)">tải</text>';
    // nhãn
    o+='<text x="138" y="62" font-size="14" font-weight="700" text-anchor="middle" '+LB+'>'+sb('N','1')+' = '+c.N1+' vòng</text>';
    o+='<text x="302" y="62" font-size="14" font-weight="700" text-anchor="middle" '+LB+'>'+sb('N','2')+' = '+c.N2+' vòng</text>';
    o+='<text x="60" y="206" font-size="14" font-weight="700" text-anchor="middle" '+LB+'>'+sb('U','1')+' = '+c.U1+' V</text>';
    o+='<text x="60" y="224" font-size="13" text-anchor="middle" '+LB+'>'+sb('I','1')+' = '+dd(c.I1)+' A</text>';
    o+='<text x="380" y="206" font-size="14" font-weight="700" text-anchor="middle" '+LB+'>'+sb('U','2')+' = '+dd(c.U2)+' V</text>';
    o+='<text x="380" y="224" font-size="13" text-anchor="middle" '+LB+'>'+sb('I','2')+' = '+dd(c.I2)+' A</text>';
    // thanh công suất: P_1 = P_2 (tải) + ΔP (hao phí)
    var w2=c.P2*SC, wl=c.dP*SC;
    o+='<text x="20" y="252" font-size="14" font-weight="700" '+LB+'>'+sb('P','1')+' = '+dec(c.P1,1)+' W</text>';
    o+='<rect data-k="p2" x="20" y="260" width="'+w2.toFixed(2)+'" height="22" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="1"/>';
    o+='<rect data-k="loss" x="'+(20+w2).toFixed(2)+'" y="260" width="'+wl.toFixed(2)+'" height="22" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="1"/>';
    o+='<rect x="20" y="298" width="12" height="12" style="fill:var(--main)"/>';
    o+='<text x="38" y="309" font-size="13" '+LB+'>'+sb('P','2')+' = '+dec(c.P2,1)+' W (tải nhận)</text>';
    o+='<rect x="190" y="298" width="12" height="12" style="fill:var(--bad)"/>';
    o+='<text x="208" y="309" font-size="13" '+LB+'>ΔP = '+dec(c.dP,1)+' W (hao phí, toả nhiệt)</text>';
    return '<svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Máy biến áp với số vòng dây, điện áp, dòng điện và công suất">'+o+'</svg>';
  }

  var SL=[
    {k:'U1',label:'Điện áp hiệu dụng sơ cấp U1',min:100,max:240,step:20,val:220,fmt:function(v){return v+' V'}},
    {k:'N1',label:'Số vòng cuộn sơ cấp N1',min:100,max:2000,step:100,val:1000,fmt:function(v){return v+' vòng'}},
    {k:'N2',label:'Số vòng cuộn thứ cấp N2',min:10,max:400,step:10,val:100,fmt:function(v){return v+' vòng'}},
    {k:'P2',label:'Công suất tải P2',min:10,max:100,step:10,val:50,fmt:function(v){return v+' W'}},
    {k:'H',label:'Hiệu suất H (100% = máy lí tưởng)',min:80,max:100,step:5,val:100,fmt:function(v){return v+'%'}}
  ];

  window.LESSON = {
    id:'VL12-B18', total:10, MINTH:9,
    title:'Bài 18: Ứng dụng hiện tượng cảm ứng điện từ',
    grade:'Vật lí 12 · Chương 3. Từ trường',
    yccd:[
      "Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ.",
      "Vận dụng được định luật Faraday và định luật Lenz về cảm ứng điện từ."],
    cond:'Nguồn xoay chiều hình sin 50 Hz, hệ số công suất của tải bằng 1. Máy lí tưởng (H = 100%): điện trở cuộn dây bằng 0, không rò từ thông, lõi không có dòng Fu-cô và từ trễ. Máy thực (H < 100%) có hao phí do toả nhiệt trong cuộn dây và lõi; mô hình chỉ tính hao phí công suất và bỏ qua sụt áp nhỏ. Hình chỉ vẽ số vòng dây theo tỉ lệ rút gọn (mỗi vòng vẽ ứng với khoảng 100 vòng).',
    closer:'Máy biến áp không “làm ra” điện năng: nó chỉ đổi cặp (điện áp, dòng điện) và còn thu một chút “phí môi giới” dưới dạng nhiệt.',

    lab:{
      sliders:SL, vb:'0 0 440 320', anim:false,
      svg:function(s){return svg(s)},
      out:function(s){
        var c=calc(s);
        return '<b>'+kind(c)+'</b>: U_{2} = U_{1}N_{2}/N_{1} = '+c.U1+'×'+c.N2+'/'+c.N1+' = <b>'+dd(c.U2)+' V</b>'+
          '<br>Thứ cấp: I_{2} = P_{2}/U_{2} = <b>'+dd(c.I2)+' A</b> (tải P_{2} = '+c.P2+' W)'+
          '<br>Sơ cấp: P_{1} = P_{2}/H = <b>'+dec(c.P1,1)+' W</b>, I_{1} = P_{1}/U_{1} = <b>'+dd(c.I1)+' A</b>'+
          '<br>Hao phí ΔP = P_{1} − P_{2} = <b>'+dec(c.dP,1)+' W</b>'+(c.H===100?' (máy lí tưởng: không hao phí)':' (toả nhiệt trong dây quấn và lõi)')+
          '<br>Tỉ số: U_{2}/U_{1} = N_{2}/N_{1} = '+dec(c.k,3)+'; I_{2}/I_{1} = '+dec(c.I2/c.I1,2);
      }
    },

    Q:[
      {t:'Dự đoán: nối hai đầu cuộn sơ cấp của một máy biến áp với acquy 12 V (dòng điện không đổi). Khi dòng điện đã ổn định, điện áp giữa hai đầu cuộn thứ cấp để hở là:',
        o:['Bằng 0','Bằng 12 V','Bằng 12 V × (N_{2}/N_{1})','Dao động quanh 12 V'],c:0,
        h:'Suất điện động cảm ứng cần từ thông qua cuộn thứ cấp biến thiên. Dòng không đổi tạo từ thông thế nào?',
        e:'Dòng điện không đổi tạo từ thông không đổi trong lõi (ΔΦ = 0), nên ở cuộn thứ cấp không có suất điện động cảm ứng: điện áp bằng 0. Máy biến áp chỉ hoạt động với dòng điện xoay chiều.',
        r:{t:'Vì sao điện áp thứ cấp bằng 0?',
          o:['Dòng không đổi tạo từ thông không đổi trong lõi nên ở thứ cấp không có suất điện động cảm ứng',
             'Dòng điện không đổi không tạo ra từ trường trong lõi thép của máy biến áp',
             'Lõi thép là chất cách điện nên không cho dòng điện không đổi đi qua cuộn sơ cấp',
             'Cuộn thứ cấp để hở nên hoàn toàn không xảy ra hiện tượng cảm ứng điện từ'],c:0}},
      {t:'Lõi của máy biến áp thường ghép từ nhiều lá thép kĩ thuật điện mỏng, cách điện với nhau, thay vì một khối thép đặc. Mục đích chính của cách làm này là:',
        o:['Tăng số vòng dây quấn được trên lõi để điện áp thứ cấp lớn hơn','Giảm dòng Fu-cô trong lõi, nhờ đó giảm toả nhiệt và hao phí',
           'Làm điện trở của cuộn sơ cấp và thứ cấp nhỏ hơn rất nhiều','Giữ cho lõi bị nhiễm từ vĩnh cửu để từ trường luôn mạnh'],c:1,
        h:'Khối thép đặc là một vòng dây dẫn khổng lồ trong từ trường biến thiên. Chia lá mỏng thì dòng điện cảm ứng sẽ ra sao?',
        e:'Từ thông biến thiên sinh dòng điện cảm ứng khép kín (dòng Fu-cô) trong khối kim loại, làm toả nhiệt. Các lá thép mỏng, cách điện cắt nhỏ đường đi của dòng Fu-cô nên hao phí giảm.'},
      {t:'Bếp từ làm nóng đáy nồi kim loại đặt trên mặt bếp chủ yếu nhờ cơ chế nào?',
        o:['Từ trường biến thiên của cuộn dây dưới mặt bếp sinh dòng Fu-cô trong đáy nồi, dòng này toả nhiệt','Mặt bếp phát tia hồng ngoại rất mạnh làm nóng đáy nồi từ bên ngoài',
           'Dòng điện từ cuộn dây chạy thẳng sang đáy nồi giống như chạy qua dây điện trở','Nam châm vĩnh cửu trong bếp quay nhanh và cọ xát với đáy nồi'],c:0,
        h:'Cuộn dây trong bếp được cấp dòng xoay chiều tần số cao. Từ trường của nó biến đổi thế nào, và đáy nồi kim loại phản ứng ra sao?',
        e:'Dòng xoay chiều trong cuộn dây tạo từ trường biến thiên xuyên qua đáy nồi; trong đáy nồi xuất hiện dòng Fu-cô (cảm ứng điện từ) và toả nhiệt theo hiệu ứng Jun-Len-xơ.'},
      {t:'Muốn giảm hao phí khi truyền tải điện năng đi xa với cùng công suất, người ta dùng máy biến áp tăng điện áp ở đầu đường dây. Lí do là:',
        o:['Công suất của nguồn điện tăng lên nên điện năng đến nơi tiêu thụ nhiều hơn trước','Điện trở của dây dẫn giảm đi nên dòng điện chạy qua dễ dàng hơn',
           'Cường độ dòng điện trên dây giảm nên nhiệt toả ra trên dây (RI^{2}) giảm','Tần số của dòng điện tăng nên điện năng truyền đi với tốc độ lớn hơn'],c:2,
        h:'Với cùng công suất P = UI, tăng U thì I thay đổi thế nào? Hao phí nhiệt trên dây tính theo I và R ra sao?',
        e:'P = UI nên tăng U thì I giảm; công suất hao phí ΔP = RI² giảm theo bình phương cường độ dòng. Máy biến áp không làm tăng công suất và không đổi điện trở dây hay tần số.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Làm bộ nguồn hạ áp cho thiết bị cần 12 V: chọn số vòng dây của hai cuộn để điện áp thứ cấp U_{2} nằm trong khoảng 11,4 V đến 12,6 V (sai lệch không quá 5%).',
        start:{U1:220,N1:1000,N2:100,P2:50,H:100},h:'U_{2} = U_{1}N_{2}/N_{1}. Với U_{1} = 220 V cần N_{2}/N_{1} ≈ 0,055 (khoảng 1/18).',
        ok:function(s){var U2=s.U1*s.N2/s.N1;return U2>=11.4-1e-9&&U2<=12.6+1e-9},
        d:'Tỉ số điện áp bằng tỉ số vòng dây.',
        k:'Máy biến áp lí tưởng: U_{2}/U_{1} = N_{2}/N_{1}. N_{2} < N_{1} là máy hạ áp; N_{2} > N_{1} là máy tăng áp. Điện áp thứ cấp chỉ xuất hiện khi dòng sơ cấp là dòng xoay chiều, vì khi đó từ thông trong lõi biến thiên.'},
      {t:'Nhiệm vụ 2: Với máy lí tưởng (H = 100%), hãy chọn số vòng dây để dòng điện thứ cấp I_{2} lớn gấp 10 lần dòng sơ cấp I_{1} (sai lệch không quá 3%). Đọc cả hai dòng điện ở số liệu.',
        start:{U1:220,N1:1000,N2:300,P2:50,H:90},h:'Đặt H = 100%. Khi U giảm bao nhiêu lần thì I tăng bấy nhiêu lần: cần N_{1}/N_{2} = 10.',
        ok:function(s){var I2=s.P2/(s.U1*s.N2/s.N1),I1=s.P2/(s.H/100)/s.U1,r=I2/I1;return s.H===100&&r>=9.7&&r<=10.3},
        d:'Hạ áp 10 lần thì dòng điện tăng 10 lần.',
        k:'Máy lí tưởng không hao phí: U_{1}I_{1} = U_{2}I_{2}, suy ra I_{2}/I_{1} = U_{1}/U_{2} = N_{1}/N_{2}. Hạ áp thì dòng thứ cấp lớn hơn dòng sơ cấp (nên dây cuộn thứ cấp phải to); máy biến áp không tạo thêm công suất.'},
      {t:'Nhiệm vụ 3: Máy biến áp thực có hao phí. Hãy chọn hiệu suất H (nhỏ hơn 100%) và công suất tải P_{2} để công suất hao phí ΔP = P_{1} − P_{2} bằng 10 W (sai lệch không quá 0,5 W).',
        start:{U1:220,N1:1000,N2:100,P2:50,H:100},h:'ΔP = P_{2}(1/H − 1). Thử H = 90% và H = 80% với các giá trị P_{2} khác nhau.',
        ok:function(s){var dP=s.P2*(100/s.H-1);return s.H<100&&Math.abs(dP-10)<=0.5+1e-9},
        d:'Hiệu suất thấp hơn hoặc tải lớn hơn thì hao phí nhiều hơn.',
        k:'Máy thực có hao phí do toả nhiệt trong cuộn dây (điện trở), dòng Fu-cô và từ trễ trong lõi, từ thông rò. Hiệu suất H = P_{2}/P_{1} < 100%; phần ΔP = P_{1} − P_{2} biến thành nhiệt và tăng khi tải tăng hoặc hiệu suất giảm.'}
    ],

    retest:function(){
      var key='vl12:last:B18', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      function pick(a){return a[Math.floor(Math.random()*a.length)]}
      function f(x,d){var s=x.toFixed(d);if(d>0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
      var res=null,tries=0;
      while(!res){
        var ty=Math.floor(Math.random()*6),t,o,h,e,meta;
        if(ty===0){ // U2 = U1 N2/N1
          var U1=pick([220,110]), N1=pick([440,550,880,1100,2200]), N2=pick([20,30,40,50,60,100,200,440,880,1100,2200]);
          if(N1===N2)continue;
          var U2=U1*N2/N1, W=[U1*N1/N2, N2/N1, U1];
          t='Máy biến áp lí tưởng có cuộn sơ cấp '+N1+' vòng, cuộn thứ cấp '+N2+' vòng. Đặt vào cuộn sơ cấp điện áp xoay chiều hiệu dụng '+U1+' V. Điện áp hiệu dụng ở cuộn thứ cấp để hở là:';
          o=[f(U2,2)+' V',f(W[0],2)+' V',f(W[1],3)+' V',f(W[2],2)+' V'];
          h='Điện áp tỉ lệ thuận với số vòng dây: U_{2}/U_{1} = N_{2}/N_{1}.';
          e='U_{2} = U_{1}N_{2}/N_{1} = '+U1+'×'+N2+'/'+N1+' = '+f(U2,2)+' V.';
          meta={type:'U2',U1:U1,N1:N1,N2:N2};
        }else if(ty===1){ // I2 = I1 N1/N2
          var I1=pick([0.1,0.2,0.25,0.5,1,2,2.5]), Na=pick([500,1000,2000,2200]), Nb=pick([50,100,250,500,1100,4000]);
          if(Na===Nb)continue;
          var I2=I1*Na/Nb, W1=[I1*Nb/Na, I1, I1*Math.pow(Na/Nb,2)];
          t='Máy biến áp lí tưởng có cuộn sơ cấp '+Na+' vòng, cuộn thứ cấp '+Nb+' vòng. Cường độ dòng điện hiệu dụng trong cuộn sơ cấp là '+f(I1,2)+' A. Cường độ dòng điện hiệu dụng trong cuộn thứ cấp là:';
          o=[f(I2,3)+' A',f(W1[0],3)+' A',f(W1[1],3)+' A',f(W1[2],3)+' A'];
          h='Máy lí tưởng không hao phí: U_{1}I_{1} = U_{2}I_{2}, nên dòng điện tỉ lệ nghịch với số vòng dây.';
          e='I_{2}/I_{1} = N_{1}/N_{2} nên I_{2} = '+f(I1,2)+'×'+Na+'/'+Nb+' = '+f(I2,3)+' A.';
          meta={type:'I2',I1:I1,N1:Na,N2:Nb};
        }else if(ty===2){ // hao phí
          var P2=pick([20,40,50,60,80,100,150,200]), H=pick([80,85,90,95]);
          var dP=P2*(100/H-1), W2=[P2*(1-H/100), P2*100/H, P2*H/100];
          t='Máy biến áp có hiệu suất '+H+'%, cấp cho tải công suất '+P2+' W. Công suất hao phí trong máy biến áp (toả nhiệt) là:';
          o=[f(dP,1)+' W',f(W2[0],1)+' W',f(W2[1],1)+' W',f(W2[2],1)+' W'];
          h='Hiệu suất H = P_{2}/P_{1}. Hao phí là phần của công suất vào (sơ cấp) không đến được tải.';
          e='P_{1} = P_{2}/H = '+P2+'/'+f(H/100,2)+' = '+f(P2*100/H,1)+' W; ΔP = P_{1} − P_{2} = '+f(dP,1)+' W.';
          meta={type:'dP',P2:P2,H:H};
        }else if(ty===3){ // I1 từ P2, U1, H
          var P2b=pick([22,44,66,88,110,132]), U1b=pick([220,110]), Hb=pick([80,90,95]);
          var I1b=P2b/(Hb/100)/U1b, W3=[P2b/U1b, P2b*(Hb/100)/U1b, P2b*(1-Hb/100)/U1b];
          t='Máy biến áp có hiệu suất '+Hb+'% cấp điện cho tải công suất '+P2b+' W. Cuộn sơ cấp nối vào điện áp hiệu dụng '+U1b+' V (hệ số công suất bằng 1). Cường độ dòng điện hiệu dụng qua cuộn sơ cấp là:';
          o=[f(I1b*1000,0)+' mA',f(W3[0]*1000,0)+' mA',f(W3[1]*1000,0)+' mA',f(W3[2]*1000,0)+' mA'];
          h='Tìm công suất sơ cấp P_{1} từ P_{2} và H trước, rồi tính I_{1} = P_{1}/U_{1}.';
          e='P_{1} = P_{2}/H = '+f(P2b*100/Hb,1)+' W; I_{1} = P_{1}/U_{1} = '+f(I1b*1000,0)+' mA.';
          meta={type:'I1',P2:P2b,U1:U1b,H:Hb};
        }else if(ty===4){ // truyền tải
          var P=pick([50,100,200,500,1000]), U=pick([10,20,50,100]), R=pick([5,10,20,40]);
          var I=P/U, dPk=R*I*I/1000, W4=[R*I*I, R*I/1000, I*I/R/1000];
          if(dPk<0.05||dPk>0.1*P)continue;
          t='Truyền tải công suất '+P+' kW bằng đường dây có điện trở tổng cộng '+R+' Ω, điện áp hiệu dụng ở đầu đường dây là '+U+' kV (hệ số công suất bằng 1). Công suất hao phí trên đường dây là:';
          o=[f(dPk,3)+' kW',f(W4[0],3)+' kW',f(W4[1],3)+' kW',f(W4[2],3)+' kW'];
          h='Tính I = P/U (kW chia kV ra A), rồi ΔP = RI² (đơn vị W, đổi ra kW).';
          e='I = P/U = '+P+'/'+U+' = '+f(I,2)+' A; ΔP = RI² = '+R+'×'+f(I*I,2)+' = '+f(R*I*I,1)+' W = '+f(dPk,3)+' kW.';
          meta={type:'dP_line',P:P,U:U,R:R};
        }else{ // tăng U k lần
          var kk=pick([3,4,5,6,8,10,20,50]);
          t='Truyền tải điện năng đi xa với cùng công suất và cùng đường dây. Nếu dùng máy biến áp tăng điện áp ở đầu đường dây lên '+kk+' lần thì công suất hao phí trên dây giảm bao nhiêu lần?';
          o=[kk*kk+' lần',kk+' lần',f(Math.sqrt(kk),2)+' lần',(kk*kk*kk)+' lần'];
          h='Với cùng công suất, U tăng k lần thì I giảm k lần; hao phí tính theo bình phương của I.';
          e='I giảm '+kk+' lần nên ΔP = RI² giảm '+kk+'² = '+(kk*kk)+' lần.';
          meta={type:'k',k:kk};
        }
        if(new Set(o).size<4)continue;
        var id=JSON.stringify(meta);
        if(id===last&&++tries<30)continue;
        try{localStorage.setItem(key,id)}catch(e2){}
        var ord=[0,1,2,3];for(var ii=3;ii>0;ii--){var jj=Math.floor(Math.random()*(ii+1)),tt=ord[ii];ord[ii]=ord[jj];ord[jj]=tt}
        res={t:t,o:ord.map(function(i){return o[i]}),c:ord.indexOf(0),h:h,e:e,meta:meta};
      }
      return res;
    },

    TRAPS:[
      {t:'Bẫy 1: “Máy biến áp tăng điện áp thì cũng tăng công suất.”',
        w:'Thấy U lớn lên nên tưởng điện năng “nhiều hơn”.',
        f:'Máy biến áp không tạo ra năng lượng. Tăng áp k lần thì dòng điện giảm k lần (máy lí tưởng), công suất không đổi; máy thực còn mất một phần thành nhiệt.'},
      {t:'Bẫy 2: “Có thể dùng máy biến áp để đổi điện áp của pin, acquy.”',
        w:'Quên rằng nguyên lí cần từ thông biến thiên.',
        f:'Dòng điện không đổi tạo từ thông không đổi nên không có suất điện động cảm ứng ở thứ cấp. Máy biến áp chỉ làm việc với dòng xoay chiều (dòng biến thiên).'},
      {t:'Bẫy 3: “Điện áp tỉ lệ nghịch với số vòng dây.”',
        w:'Nhớ nhầm với dòng điện, vốn tỉ lệ nghịch với số vòng.',
        f:'U_{2}/U_{1} = N_{2}/N_{1} (tỉ lệ thuận), còn I_{2}/I_{1} = N_{1}/N_{2} (tỉ lệ nghịch) với máy lí tưởng.'},
      {t:'Bẫy 4: “Dòng Fu-cô lúc nào cũng có hại nên phải loại bỏ.”',
        w:'Chỉ thấy lõi máy biến áp nóng lên.',
        f:'Dòng Fu-cô gây hao phí trong lõi máy biến áp (nên phải giảm bằng lá thép mỏng), nhưng lại có ích trong bếp từ, phanh điện từ, lò cảm ứng nấu chảy kim loại.'}
    ],

    MORE:[
      'Máy biến áp công suất lớn của lưới điện có hiệu suất rất cao (thường trên 98%); bộ sạc nhỏ trong gia đình hiệu suất thấp hơn. Phần hao phí biến thành nhiệt nên máy biến áp nóng lên khi hoạt động.',
      'Phanh điện từ: khối kim loại chuyển động trong từ trường sinh dòng Fu-cô; theo định luật Len-xơ, dòng này tạo lực cản chuyển động, giúp hãm xe, tàu mà không cần ma sát.',
      'Bếp từ thường chỉ dùng được với nồi có đáy nhiễm từ (thép, gang, inox có từ tính); nhiệt toả ra chủ yếu ngay trong đáy nồi nên hiệu suất cao.'],

    TF:[
      {t:'Câu 1. Máy biến áp lí tưởng có số vòng dây cuộn thứ cấp nhiều gấp 10 lần cuộn sơ cấp, được nối với nguồn xoay chiều:',
        s:[{t:'Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.',v:true,
            e:'Đúng: từ thông biến thiên trong lõi gây ra suất điện động cảm ứng ở cuộn thứ cấp.'},
           {t:'Điện áp hiệu dụng ở cuộn thứ cấp lớn gấp 10 lần điện áp ở cuộn sơ cấp.',v:true,
            e:'Đúng: U_{2}/U_{1} = N_{2}/N_{1} = 10.'},
           {t:'Công suất ở cuộn thứ cấp lớn gấp 10 lần công suất ở cuộn sơ cấp.',v:false,
            e:'Sai: máy lí tưởng không hao phí nên P_{2} = P_{1}; điện áp tăng 10 lần thì dòng điện giảm 10 lần.'},
           {t:'Máy này vẫn tăng được điện áp nếu thay nguồn xoay chiều bằng nguồn điện một chiều không đổi.',v:false,
            e:'Sai: dòng không đổi tạo từ thông không đổi trong lõi nên không có suất điện động cảm ứng ở thứ cấp.'}]},
      {t:'Câu 2. Dòng điện Fu-cô và các ứng dụng:',
        s:[{t:'Dòng Fu-cô là dòng điện cảm ứng xuất hiện trong khối kim loại đặt trong từ trường biến thiên.',v:true,
            e:'Đúng: từ thông biến thiên qua khối kim loại gây dòng cảm ứng khép kín trong khối.'},
           {t:'Dòng Fu-cô luôn có hại nên không có ứng dụng nào trong đời sống.',v:false,
            e:'Sai: bếp từ, phanh điện từ, lò cảm ứng đều khai thác dòng Fu-cô.'},
           {t:'Đáy nồi trên bếp từ nóng lên vì có dòng Fu-cô chạy trong đáy nồi.',v:true,
            e:'Đúng: dòng Fu-cô toả nhiệt theo hiệu ứng Jun-Len-xơ trong đáy nồi.'},
           {t:'Lõi máy biến áp nên làm bằng khối thép đặc để dòng Fu-cô lớn nhất, làm tăng hiệu suất.',v:false,
            e:'Sai: dòng Fu-cô lớn làm lõi nóng và hao phí tăng; vì vậy lõi được ghép từ các lá thép mỏng cách điện.'}]}
    ]
  };
  window.LESSON.calc=calc;
})();
