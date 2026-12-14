/* PHẦN MÃ của bài 19 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-19.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 19 – Vật lí 12: Điện từ trường. Mô hình sóng điện từ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình sóng điện từ phẳng, truyền theo +x trong chân không ----------
  // E = E_0 cos(2π(x/λ − t/T)) hướng theo y;  B = B_0 cos(2π(x/λ − t/T)) hướng theo z (cùng pha);  ŷ × ẑ = x̂ (E × B cùng chiều truyền).
  // λ = c/f, c = 3×10^8 m/s.  Thanh trượt tần số theo lg(f/Hz), bước 0,25 từ 4 đến 20.
  var C=3e8;
  var BANDS=[ // ranh giới theo bước sóng (gần đúng, các vùng chồng lấn nhau)
    {n:'sóng vô tuyến',lam:'λ > 1 mm',lo:4,hi:Math.log10(C/1e-3)},
    {n:'tia hồng ngoại',lam:'760 nm–1 mm',lo:Math.log10(C/1e-3),hi:Math.log10(C/760e-9)},
    {n:'ánh sáng nhìn thấy',lam:'380–760 nm',lo:Math.log10(C/760e-9),hi:Math.log10(C/380e-9)},
    {n:'tia tử ngoại',lam:'10–380 nm',lo:Math.log10(C/380e-9),hi:Math.log10(C/10e-9)},
    {n:'tia X',lam:'10 pm–10 nm',lo:Math.log10(C/10e-9),hi:Math.log10(C/10e-12)},
    {n:'tia gamma',lam:'λ &lt; 10 pm',lo:Math.log10(C/10e-12),hi:20}];
  var SHORT=['vô tuyến','hồng ngoại','ánh sáng','tử ngoại','tia X','tia γ'];
  function bandOf(lg){for(var i=0;i<BANDS.length-1;i++)if(lg<BANDS[i].hi)return i;return BANDS.length-1}
  function nearEdge(lg){for(var i=0;i<BANDS.length-1;i++)if(Math.abs(lg-BANDS[i].hi)<0.05)return true;return false}
  function sig3(x){return parseFloat(x.toPrecision(3))}
  function num(x){return String(sig3(x)).replace('.',',')}
  function fUnit(f){var U=[['EHz',1e18],['PHz',1e15],['THz',1e12],['GHz',1e9],['MHz',1e6],['kHz',1e3],['Hz',1]];
    for(var i=0;i<U.length;i++)if(f>=U[i][1]*0.9995)return num(f/U[i][1])+' '+U[i][0];return num(f)+' Hz'}
  function lUnit(l){var U=[['km',1e3],['m',1],['mm',1e-3],['µm',1e-6],['nm',1e-9],['pm',1e-12]];
    for(var i=0;i<U.length;i++)if(l>=U[i][1]*0.9995)return num(l/U[i][1])+' '+U[i][0];return num(l/1e-12)+' pm'}
  function tUnit(T){var U=[['s',1],['ms',1e-3],['µs',1e-6],['ns',1e-9],['ps',1e-12],['fs',1e-15],['as',1e-18],['zs',1e-21]];
    for(var i=0;i<U.length;i++)if(T>=U[i][1]*0.9995)return num(T/U[i][1])+' '+U[i][0];return num(T/1e-21)+' zs'}
  function calc(s){
    var lg=s.lgf, f=Math.pow(10,lg), lam=C/f, ph=2*Math.PI*(s.x-s.t), v=Math.cos(ph);
    return {lg:lg,f:f,lam:lam,T:1/f,x:s.x,t:s.t,ph:ph,E:v,B:v,band:bandOf(lg)};
  }
  function dec(x,d){return x.toFixed(d).replace('.',',')}
  var LB='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  var OX=52, OY=128, KX=188, AMP=56, BX=-0.62, BY=0.62;   // B vẽ theo phương chéo xuống-trái (trục z hướng ra phía người xem)
  function wave(s){
    var c=calc(s), o='';
    // chú giải
    o+='<line x1="12" y1="14" x2="40" y2="14" style="stroke:var(--accent)" stroke-width="3.5"/><text x="46" y="19" font-size="13" '+LB+'>E: dọc trục y, vuông góc phương truyền</text>';
    o+='<line x1="12" y1="34" x2="40" y2="34" style="stroke:var(--main)" stroke-width="3.5"/><text x="46" y="39" font-size="13" '+LB+'>B: dọc trục z, vuông góc cả E lẫn phương truyền</text>';
    // trục truyền
    o+='<line x1="'+OX+'" y1="'+OY+'" x2="428" y2="'+OY+'" style="stroke:var(--svg-box)" stroke-width="1.6"/>';
    o+='<polygon points="436,'+OY+' 426,'+(OY-5)+' 426,'+(OY+5)+'" style="fill:var(--svg-box)"/>';
    var eP='',bP='',i,xs,v,px;
    // vectơ E và B tại 33 điểm
    for(i=0;i<=32;i++){
      xs=i/16; v=Math.cos(2*Math.PI*(xs-s.t)); px=OX+KX*xs;
      o+='<line x1="'+px.toFixed(1)+'" y1="'+OY+'" x2="'+px.toFixed(1)+'" y2="'+(OY-AMP*v).toFixed(1)+'" style="stroke:var(--accent)" stroke-width="1" stroke-opacity=".55"/>';
      o+='<line x1="'+px.toFixed(1)+'" y1="'+OY+'" x2="'+(px+BX*AMP*v).toFixed(1)+'" y2="'+(OY+BY*AMP*v).toFixed(1)+'" style="stroke:var(--main)" stroke-width="1" stroke-opacity=".55"/>';
    }
    for(i=0;i<=128;i++){
      xs=i/64; v=Math.cos(2*Math.PI*(xs-s.t)); px=OX+KX*xs;
      eP+=px.toFixed(1)+','+(OY-AMP*v).toFixed(1)+' ';
      bP+=(px+BX*AMP*v).toFixed(1)+','+(OY+BY*AMP*v).toFixed(1)+' ';
    }
    o+='<polyline points="'+bP+'" fill="none" style="stroke:var(--main)" stroke-width="2.5" stroke-linejoin="round"/>';
    o+='<polyline points="'+eP+'" fill="none" style="stroke:var(--accent)" stroke-width="3" stroke-linejoin="round"/>';
    // điểm quan sát
    var ox=OX+KX*s.x, ey=OY-AMP*c.E, bx=ox+BX*AMP*c.B, by=OY+BY*AMP*c.B;
    o+='<line x1="'+ox.toFixed(1)+'" y1="'+(OY-AMP-10)+'" x2="'+ox.toFixed(1)+'" y2="'+(OY+AMP*0.62+10)+'" style="stroke:var(--svg-label)" stroke-width="1" stroke-dasharray="3 3"/>';
    o+='<circle data-k="E" cx="'+ox.toFixed(2)+'" cy="'+ey.toFixed(2)+'" r="6" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
    o+='<circle data-k="B" cx="'+bx.toFixed(2)+'" cy="'+by.toFixed(2)+'" r="6" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="2"/>';
    o+='<circle cx="'+ox.toFixed(1)+'" cy="'+OY+'" r="3" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="1"/>';
    // vạch chia theo bước sóng
    o+='<text x="'+OX+'" y="204" font-size="13" text-anchor="middle" '+LB+'>0</text>';
    o+='<text x="'+(OX+KX)+'" y="204" font-size="13" text-anchor="middle" '+LB+'>λ = '+lUnit(c.lam)+'</text>';
    o+='<text x="'+(OX+2*KX)+'" y="204" font-size="13" text-anchor="middle" '+LB+'>2λ</text>';
    return o;
  }
  // thang sóng điện từ (mỗi vùng vẽ rộng bằng nhau, vị trí điểm đánh dấu chia theo lg f trong từng vùng)
  var BW=72, BX0=4, BY0=252, BH=40;
  function markerX(lg){var i=bandOf(lg),b=BANDS[i];return BX0+BW*i+BW*Math.max(0,Math.min(1,(lg-b.lo)/(b.hi-b.lo)))}
  function spectrum(s){
    var c=calc(s), o='', i;
    for(i=0;i<6;i++){
      var act=(i===c.band);
      o+='<rect x="'+(BX0+BW*i)+'" y="'+BY0+'" width="'+BW+'" height="'+BH+'" style="fill:'+(i===2?'var(--accent)':'var(--main)')+';fill-opacity:'+(act?0.55:(i===2?0.3:0.14))+';stroke:var(--svg-box)" stroke-width="'+(act?2.5:1)+'"/>';
      o+='<text x="'+(BX0+BW*i+BW/2)+'" y="'+(BY0+16)+'" font-size="12" font-weight="700" text-anchor="middle" style="fill:var(--svg-label)">'+SHORT[i]+'</text>';
      o+='<text x="'+(BX0+BW*i+BW/2)+'" y="'+(BY0+32)+'" font-size="11" text-anchor="middle" style="fill:var(--svg-label)">'+BANDS[i].lam.replace('λ ','')+'</text>';
    }
    var mx=markerX(c.lg);
    o+='<polygon data-k="mk" points="'+(mx-7).toFixed(1)+','+(BY0-12)+' '+(mx+7).toFixed(1)+','+(BY0-12)+' '+mx.toFixed(1)+','+(BY0-1)+'" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
    var tx=Math.max(150,Math.min(290,mx));
    o+='<text x="'+tx.toFixed(1)+'" y="'+(BY0-18)+'" font-size="14" font-weight="700" text-anchor="middle" '+LB+'>f = '+fUnit(c.f)+' · '+BANDS[c.band].n+'</text>';
    o+='<text x="4" y="'+(BY0+BH+18)+'" font-size="12" '+LB+'>Thang sóng (mỗi vùng vẽ rộng bằng nhau, không đúng tỉ lệ)</text>';
    return o;
  }

  var SL=[
    {k:'lgf',label:'Tần số f của sóng điện từ',min:4,max:20,step:0.25,val:8,fmt:function(v){return fUnit(Math.pow(10,v))}},
    {k:'x',label:'Điểm quan sát: vị trí x (tính theo bước sóng λ)',min:0,max:2,step:0.125,val:0.5,fmt:function(v){return dec(v,3)+' λ'}},
    {k:'t',label:'Thời điểm t (tính theo chu kì T)',min:0,max:1,step:0.125,val:0,fmt:function(v){return dec(v,3)+' T'}}
  ];

  window.LESSON = {
    id:'VL12-B19', total:10, MINTH:9,
    title:'Bài 19: Điện từ trường. Mô hình sóng điện từ',
    grade:'Vật lí 12 · Chương 3. Từ trường',
    yccd:[
      "Nêu được mối liên hệ giữa điện trường biến thiên và từ trường biến thiên.",
      "Mô tả được mô hình sóng điện từ.",
      "Sử dụng mô hình sóng điện từ để giải thích được tính chất của sóng điện từ."],
    cond:'Sóng điện từ phẳng, truyền theo trục x trong chân không với tốc độ c = 3×10^{8} m/s; E dọc trục y, B dọc trục z. Ranh giới giữa các vùng của thang sóng chỉ gần đúng (các vùng chồng lấn nhau). Hình vẽ rút gọn: số bước sóng hiển thị luôn là 2 dù tần số thay đổi.',
    closer:'Ánh sáng, sóng wifi và sóng radio thật ra là “họ hàng”: cùng là sóng điện từ, chỉ khác nhau về tần số.',

    lab:{
      sliders:SL, vb:'0 0 440 322', anim:false,
      svg:function(s){
        return '<svg viewBox="0 0 440 322" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sóng điện từ: vectơ E và B vuông góc, cùng pha, và thang sóng điện từ">'+wave(s)+spectrum(s)+'</svg>';
      },
      out:function(s){
        var c=calc(s), vv=dec(c.E,2), sg=c.E>1e-9?'+':(c.E<-1e-9?'−':'');
        return '<b>Tần số f = '+fUnit(c.f)+'</b> · chu kì T = 1/f = '+tUnit(c.T)+
          '<br>Bước sóng λ = c/f = <b>'+lUnit(c.lam)+'</b> (c = 3×10^{8} m/s)'+
          '<br>Vùng: <b>'+BANDS[c.band].n+'</b> ('+BANDS[c.band].lam+')'+(nearEdge(c.lg)?' · gần ranh giới vùng bên cạnh':'')+
          '<br>Tại x = '+dec(c.x,3)+'λ, t = '+dec(c.t,3)+'T: E/E_{0} = cos 2π(x/λ − t/T) = <b>'+vv+'</b>; B/B_{0} = <b>'+vv+'</b>'+
          (c.E>1e-9?'<br>E hướng +y, B hướng +z: E × B hướng theo +x (chiều truyền).':(c.E<-1e-9?'<br>E hướng −y, B hướng −z: E × B vẫn hướng theo +x (chiều truyền).':'<br>E = 0 và B = 0 cùng lúc.'));
      }
    },

    Q:[
      {t:'Dự đoán: sóng điện từ truyền trong chân không theo trục +x. Tại một điểm, vectơ cường độ điện trường E hướng theo trục y. Vectơ cảm ứng từ B tại điểm đó nằm dọc theo:',
        o:['Trục z, vuông góc với cả E lẫn phương truyền','Trục x, cùng phương với phương truyền sóng','Trục y, cùng phương với vectơ E','Trục y nhưng luôn ngược chiều với vectơ E'],c:0,
        h:'Nhìn hình: nét xanh chàm (B) và nét vàng (E) nằm trong hai mặt phẳng nào so với trục truyền?',
        e:'Trong sóng điện từ, E và B vuông góc với nhau và cùng vuông góc với phương truyền: ba phương x, y, z vuông góc đôi một.',
        r:{t:'Điều đó cho thấy sóng điện từ là sóng gì?',
          o:['Sóng ngang, vì E và B vuông góc với phương truyền sóng',
             'Sóng dọc, vì E và B dao động dọc theo phương truyền sóng',
             'Sóng cơ, vì phải có môi trường vật chất đàn hồi để truyền đi',
             'Sóng dừng, vì E và B đứng yên tại các điểm cố định'],c:0}},
      {t:'Tại một điểm trên phương truyền của sóng điện từ, vào thời điểm cường độ điện trường E bằng không thì cảm ứng từ B tại điểm đó:',
        o:['Cũng bằng không, vì E và B cùng pha','Đạt giá trị cực đại, vì E và B lệch pha π/2','Đạt cực đại theo chiều ngược lại, vì E và B ngược pha','Bằng một nửa giá trị cực đại, vì E và B lệch pha π/4'],c:0,
        h:'Kéo thời điểm t trên hình và xem hai chấm (vàng và xanh) có cùng về vị trí cân bằng không.',
        e:'E và B biến thiên cùng tần số và cùng pha: cùng đạt cực đại, cùng bằng không tại cùng một điểm và cùng một thời điểm.'},
      {t:'Theo lí thuyết điện từ, điện trường biến thiên theo thời gian trong một vùng không gian (kể cả chân không) sẽ:',
        o:['Sinh ra từ trường biến thiên bao quanh vùng không gian đó','Chỉ sinh ra từ trường nếu ở đó có dòng điện chạy qua dây dẫn','Không sinh ra gì, vì điện trường và từ trường hoàn toàn độc lập','Sinh ra một điện trường không đổi bao quanh vùng đó'],c:0,
        h:'Nhớ lại: từ trường biến thiên sinh điện trường xoáy. Chiều ngược lại thì sao?',
        e:'Điện trường biến thiên sinh ra từ trường biến thiên, từ trường biến thiên lại sinh điện trường biến thiên; cứ thế lan truyền trong không gian thành sóng điện từ, không cần dây dẫn hay môi trường.'},
      {t:'Phát biểu nào sau đây về sóng điện từ trong chân không là đúng?',
        o:['Cần có môi trường vật chất đàn hồi như không khí để truyền đi','Là sóng dọc vì E và B cùng phương với phương truyền sóng','Sóng có tần số cao truyền nhanh hơn sóng có tần số thấp','Truyền với tốc độ c ≈ 3×10^{8} m/s với mọi tần số'],c:3,
        h:'Ánh sáng Mặt Trời truyền tới Trái Đất qua khoảng chân không. Sóng điện từ có cần môi trường không, và tốc độ phụ thuộc gì?',
        e:'Sóng điện từ truyền được cả trong chân không với tốc độ c ≈ 3×10^{8} m/s, không phụ thuộc tần số; là sóng ngang (E, B vuông góc phương truyền).'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Chọn vị trí x và thời điểm t sao cho tại điểm quan sát, E và B đồng thời đạt giá trị cực đại dương (E/E_{0} và B/B_{0} đều từ 0,99 trở lên).',
        start:{lgf:8,x:0.5,t:0.25},h:'Xem số E/E_{0} và B/B_{0}: chúng luôn bằng nhau. Cần x/λ − t/T là một số nguyên (0, 1, 2…).',
        ok:function(s){var v=Math.cos(2*Math.PI*(s.x-s.t));return v>=0.99},
        d:'E và B cùng đạt cực đại tại cùng điểm và cùng lúc.',
        k:'Trong sóng điện từ, E và B biến thiên cùng pha: hai đại lượng cùng đạt cực đại, cùng bằng không, đồng thời đổi chiều. E, B và phương truyền vuông góc đôi một (E × B hướng theo chiều truyền).'},
      {t:'Nhiệm vụ 2: Chọn tần số để bước sóng λ = c/f đạt 3 m (sai lệch không quá 3%). Đó là bước sóng của sóng vô tuyến phát thanh FM.',
        start:{lgf:6,x:0.5,t:0.25},h:'λ = c/f nên f = c/λ = 3×10^{8}/3 = 10^{8} Hz.',
        ok:function(s){var l=3e8/Math.pow(10,s.lgf);return Math.abs(l-3)<=0.09},
        d:'Tần số 100 MHz ứng với bước sóng 3 m.',
        k:'λ = c/f: trong chân không, tần số càng cao thì bước sóng càng ngắn. Sóng FM 100 MHz có λ = 3×10^{8}/10^{8} = 3 m.'},
      {t:'Nhiệm vụ 3: Chọn tần số để sóng điện từ là ánh sáng nhìn thấy (bước sóng từ 380 nm đến 760 nm). Đọc tên vùng ở số liệu.',
        start:{lgf:8,x:0.5,t:0.25},h:'Ánh sáng nhìn thấy có f cỡ 4×10^{14} đến 8×10^{14} Hz, tức lg f khoảng 14,6 đến 14,9.',
        ok:function(s){var l=3e8/Math.pow(10,s.lgf);return l>=380e-9&&l<=760e-9},
        d:'Ánh sáng nhìn thấy chỉ là một dải rất hẹp của thang sóng điện từ.',
        k:'Ánh sáng nhìn thấy là sóng điện từ có bước sóng khoảng 380–760 nm (tần số khoảng 3,9×10^{14}–7,9×10^{14} Hz). Phía tần số thấp hơn là hồng ngoại, vi sóng, sóng vô tuyến; phía cao hơn là tử ngoại, tia X, tia gamma.'}
    ],

    retest:function(){
      var key='vl12:last:B19', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      function pick(a){return a[Math.floor(Math.random()*a.length)]}
      function f(x,d){var s=x.toFixed(d);if(d>0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
      function g3(x){return String(parseFloat(x.toPrecision(3))).replace('.',',')}
      var res=null,tries=0;
      while(!res){
        var ty=Math.floor(Math.random()*5),t,o,h,e,meta;
        if(ty===0){ // λ = c/f, f theo MHz
          var fm=pick([60,75,100,120,150,200,250,300,400,500,600,750]), lam=300/fm;
          var W=[lam*1000, lam/1000, lam/(2*Math.PI)];
          t='Một đài phát thanh phát sóng điện từ có tần số '+fm+' MHz truyền đi trong chân không. Hỏi bước sóng của sóng điện từ này bằng bao nhiêu?';
          o=[g3(lam)+' m',g3(W[0])+' m',g3(W[1])+' m',g3(W[2])+' m'];
          h='λ = c/f với c = 3×10^{8} m/s và f đổi ra Hz (1 MHz = 10^{6} Hz).';
          e='λ = c/f = 3×10^{8}/('+fm+'×10^{6}) = '+g3(lam)+' m.';
          meta={type:'lam',f:fm};
        }else if(ty===1){ // f = c/λ, λ theo nm → THz
          var ln=pick([400,450,500,550,600,650,700,750]), ft=3e5/ln;
          var W1=[ft/1000, ft*1000, 3e8*ln*1e-9];
          t='Một chùm ánh sáng đơn sắc có bước sóng '+ln+' nm khi truyền trong chân không. Hỏi tần số của ánh sáng đó bằng bao nhiêu?';
          o=[g3(ft)+' THz',g3(W1[0])+' THz',g3(W1[1])+' THz',g3(W1[2])+' Hz'];
          h='f = c/λ với λ đổi ra mét (1 nm = 10^{−9} m); 1 THz = 10^{12} Hz.';
          e='f = c/λ = 3×10^{8}/('+ln+'×10^{−9}) = '+g3(ft*1e12)+' Hz = '+g3(ft)+' THz.';
          meta={type:'freq',lam:ln};
        }else if(ty===2){ // radar, khứ hồi
          var d=pick([15,30,45,60,75,90,120,150,180,300]), tm=2*d*1000/3e8*1e6;
          var W2=[tm/2, tm*10, tm/10];
          t='Rađa phát sóng điện từ tới một máy bay ở cách rađa '+d+' km rồi thu sóng phản xạ trở lại. Thời gian từ lúc phát đến lúc thu sóng phản xạ là:';
          o=[g3(tm)+' µs',g3(W2[0])+' µs',g3(W2[1])+' µs',g3(W2[2])+' µs'];
          h='Sóng đi và về, quãng đường là 2d, tốc độ c = 3×10^{8} m/s; đổi km ra m.';
          e='t = 2d/c = 2×'+d+'×10^{3}/(3×10^{8}) = '+g3(tm)+' µs.';
          meta={type:'radar',d:d};
        }else if(ty===3){ // tần số tăng k lần
          var k=pick([2,3,4,5,10,20,100]);
          t='Một sóng điện từ truyền trong chân không từ nguồn ra xa. Nếu nguồn làm tần số của sóng tăng lên '+k+' lần thì bước sóng của sóng đó sẽ thay đổi như thế nào?';
          o=['giảm đi '+k+' lần','tăng lên '+k+' lần','không đổi','giảm đi '+(k*k)+' lần'];
          h='Trong chân không c không đổi, λ = c/f.';
          e='λ = c/f với c không đổi nên f tăng '+k+' lần thì λ giảm '+k+' lần.';
          meta={type:'k',k:k};
        }else{ // f theo λ (m) → MHz
          var lm=pick([1.5,2,2.5,3,4,5,6,10,30]), fq=300/lm;
          var W3=[fq*1000, fq/1000, 300*lm];
          t='Một sóng vô tuyến có bước sóng '+f(lm,1)+' m khi truyền trong chân không. Hỏi tần số của sóng vô tuyến này bằng bao nhiêu?';
          o=[g3(fq)+' MHz',g3(W3[0])+' MHz',g3(W3[1])+' MHz',g3(W3[2])+' MHz'];
          h='f = c/λ rồi đổi từ Hz sang MHz (1 MHz = 10^{6} Hz).';
          e='f = c/λ = 3×10^{8}/'+f(lm,1)+' = '+g3(fq*1e6)+' Hz = '+g3(fq)+' MHz.';
          meta={type:'freq2',lam:lm};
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
      {t:'Bẫy 1: “Sóng điện từ là sóng dọc, giống sóng âm.”',
        w:'Nhầm với sóng âm vì cả hai đều gọi là “sóng”.',
        f:'Sóng điện từ là sóng ngang: E và B vuông góc với nhau và cùng vuông góc với phương truyền. Hơn nữa, sóng điện từ truyền được trong chân không, còn sóng âm cần môi trường.'},
      {t:'Bẫy 2: “Khi E cực đại thì B bằng không.”',
        w:'Nhầm với mạch dao động LC, nơi điện tích và dòng điện lệch pha π/2.',
        f:'Trong sóng điện từ, tại mỗi điểm E và B cùng pha: cùng cực đại, cùng bằng không, đổi chiều đồng thời.'},
      {t:'Bẫy 3: “Sóng tần số cao truyền nhanh hơn sóng tần số thấp.”',
        w:'Nghĩ “tần số cao là dao động nhanh nên đi nhanh”.',
        f:'Trong chân không mọi sóng điện từ có cùng tốc độ c. Tần số tăng thì bước sóng giảm (λ = c/f), tốc độ không đổi.'},
      {t:'Bẫy 4: “Hồng ngoại, tia X là các tia khác hẳn, không phải sóng điện từ như ánh sáng.”',
        w:'Tên gọi “tia” làm ta tưởng chúng là loại khác.',
        f:'Sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X và tia gamma đều là sóng điện từ, chỉ khác nhau về tần số (bước sóng).'}
    ],

    MORE:[
      'Tốc độ ánh sáng trong chân không chính xác là c = 299 792 458 m/s, thường lấy gần đúng 3×10^{8} m/s.',
      'Wi-Fi 2,4 GHz có bước sóng khoảng λ = 3×10^{8}/(2,4×10^{9}) = 0,125 m (12,5 cm); lò vi sóng dùng sóng cỡ 2,45 GHz, bước sóng cỡ 12 cm.',
      'Ánh sáng nhìn thấy có bước sóng khoảng 380 nm (tím) đến 760 nm (đỏ), ứng với tần số khoảng 7,9×10^{14} Hz đến 3,9×10^{14} Hz.',
      'Ánh sáng Mặt Trời mất khoảng 8 phút 20 giây để tới Trái Đất (khoảng cách 1,5×10^{11} m).'],

    TF:[
      {t:'Câu 1. Sóng điện từ truyền trong chân không theo một phương xác định:',
        s:[{t:'Vectơ cường độ điện trường E và vectơ cảm ứng từ B tại mỗi điểm luôn vuông góc với nhau.',v:true,
            e:'Đúng: E vuông góc với B và cả hai vuông góc với phương truyền sóng.'},
           {t:'Vectơ E và vectơ B dao động dọc theo phương truyền sóng nên đây là sóng dọc.',v:false,
            e:'Sai: E và B vuông góc với phương truyền nên sóng điện từ là sóng ngang.'},
           {t:'Sóng điện từ truyền được cả trong chân không, không cần môi trường vật chất.',v:true,
            e:'Đúng: điện trường biến thiên sinh từ trường biến thiên và ngược lại nên sóng tự lan truyền trong không gian.'},
           {t:'Trong chân không, sóng điện từ có tần số cao truyền nhanh hơn sóng điện từ có tần số thấp.',v:false,
            e:'Sai: mọi sóng điện từ trong chân không đều có tốc độ c; khác nhau ở bước sóng λ = c/f.'}]},
      {t:'Câu 2. Thang sóng điện từ và bước sóng trong chân không:',
        s:[{t:'Ánh sáng nhìn thấy là một loại sóng điện từ có bước sóng khoảng từ 380 nm đến 760 nm.',v:true,
            e:'Đúng: ánh sáng nhìn thấy là một dải hẹp của thang sóng điện từ.'},
           {t:'Sóng FM tần số 100 MHz có bước sóng lớn hơn bước sóng của ánh sáng nhìn thấy.',v:true,
            e:'Đúng: λ = c/f = 3 m, lớn hơn rất nhiều so với vài trăm nm của ánh sáng.'},
           {t:'Tia X có tần số nhỏ hơn tần số của sóng vô tuyến vì tia X có năng lượng lớn.',v:false,
            e:'Sai: tia X có bước sóng ngắn hơn rất nhiều nên tần số lớn hơn nhiều so với sóng vô tuyến.'},
           {t:'Vì λ = c/f nên khi tần số tăng gấp đôi thì bước sóng cũng tăng gấp đôi.',v:false,
            e:'Sai: λ tỉ lệ nghịch với f; tần số tăng gấp đôi thì bước sóng giảm một nửa.'}]}
    ]
  };
  window.LESSON.calc=calc;
  window.LESSON.bands=BANDS;
})();
