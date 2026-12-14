/* PHẦN MÃ của bài 17 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-17.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 17 – Vật lí 12: Máy phát điện xoay chiều
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
(function(){
  // ---------- Mô hình khung dây quay trong từ trường đều ----------
  // B = 0,20 T; S = 0,05 m² => B·S = 0,010 Wb cho mỗi vòng dây.
  // θ = góc quay kể từ lúc mặt phẳng khung VUÔNG GÓC với B (đó là gốc thời gian).
  //   Φ = N·B·S·cos θ,  e = −dΦ/dt = N·B·S·ω·sin θ = E_0 cos(ωt − π/2),  ω = 2πn = 2πf (mô hình 1 cặp cực: f = n).
  var BS=0.010, SQ2=Math.SQRT2;
  function dec(x,d){var r=x.toFixed(d);if(parseFloat(r)===0)r=(0).toFixed(d);return r.replace('.',',')}   // không hiện "-0"
  function fv(x){var a=Math.abs(x);return dec(x,a<10?2:(a<100?1:0))}   // 3 chữ số có nghĩa cho suất điện động
  function rad(d){return d*Math.PI/180}
  function calc(s){
    var n=s.n, N=s.N, th=s.theta;
    var w=2*Math.PI*n, P0=N*BS, E0=w*P0, E=E0/SQ2;
    return {n:n,N:N,th:th,w:w,f:n,T:1000/n,P0:P0,E0:E0,E:E,
      Phi:P0*Math.cos(rad(th)), e:E0*Math.sin(rad(th)), t:th/360*1000/n};
  }
  // ---------- Hình ----------
  var LB='style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
  function sub(txt,s){return txt+'<tspan baseline-shift="sub" font-size="11">'+s+'</tspan>'}
  function arrowX(x1,x2,y,cls){ // đường sức nằm ngang có đầu mũi tên hướng sang phải (từ cực N sang cực S)
    return '<line x1="'+x1+'" y1="'+y+'" x2="'+(x2-7)+'" y2="'+y+'" '+cls+' stroke-width="2"/>'+
      '<polygon points="'+x2+','+y+' '+(x2-8)+','+(y-4)+' '+(x2-8)+','+(y+4)+'" '+cls.replace('stroke:','fill:')+'/>';
  }
  var YC=100, XC=220, HL=46;  // tâm khung, nửa chiều dài khung (mặt cắt)
  function figure(s){
    var c=calc(s), th=rad(c.th), o='';
    // hai cực nam châm
    o+='<rect x="26" y="30" width="46" height="140" rx="6" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="2"/>';
    o+='<rect x="368" y="30" width="46" height="140" rx="6" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="2"/>';
    o+='<text x="49" y="108" font-size="22" font-weight="700" text-anchor="middle" style="fill:#fff">N</text>';
    o+='<text x="391" y="108" font-size="22" font-weight="700" text-anchor="middle" style="fill:#fff">S</text>';
    // hình chiếu khung lên phương vuông góc đường sức: các đường sức xuyên qua khung
    var half=HL*Math.abs(Math.cos(th)), lines=[44,60,76,92,108,124,140,156];
    var dx=Math.sin(th), dy=Math.cos(th);   // phương của khung (mặt cắt)
    lines.forEach(function(y){
      var inside=Math.abs(y-YC)<half-0.01;
      var cls='style="stroke:'+(inside?'var(--accent)':'var(--svg-box)')+'"';
      o+=arrowX(76,364,y,cls).replace('stroke-width="2"','stroke-width="'+(inside?3:1.4)+'"');
    });
    // khung dây: mặt cắt là một đoạn thẳng; hai cạnh là hai chấm
    var x1=XC-HL*dx, y1=YC-HL*dy, x2=XC+HL*dx, y2=YC+HL*dy;
    o+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" style="stroke:var(--svg-label)" stroke-width="6" stroke-linecap="round"/>';
    o+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" style="stroke:var(--accent)" stroke-width="3" stroke-linecap="round"/>';
    o+='<circle cx="'+x1.toFixed(1)+'" cy="'+y1.toFixed(1)+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
    o+='<circle cx="'+x2.toFixed(1)+'" cy="'+y2.toFixed(1)+'" r="6" style="fill:var(--particle);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
    o+='<circle cx="'+XC+'" cy="'+YC+'" r="3" style="fill:var(--svg-stroke);stroke:var(--svg-label)" stroke-width="1"/>';
    // pháp tuyến n
    var nx=XC+36*Math.cos(th), ny=YC-36*Math.sin(th);
    o+='<line x1="'+XC+'" y1="'+YC+'" x2="'+nx.toFixed(1)+'" y2="'+ny.toFixed(1)+'" style="stroke:var(--ok)" stroke-width="2.5"/>';
    o+='<circle cx="'+nx.toFixed(1)+'" cy="'+ny.toFixed(1)+'" r="4" style="fill:var(--ok)"/>';
    o+='<text x="'+(nx+(Math.cos(th)>=0?8:-8)).toFixed(1)+'" y="'+(ny-6).toFixed(1)+'" font-size="14" font-weight="700" text-anchor="'+(Math.cos(th)>=0?'start':'end')+'" '+LB+'>n</text>';
    o+='<text x="86" y="22" font-size="14" font-weight="700" '+LB+'>B</text>';
    o+='<text x="100" y="22" font-size="13" '+LB+'>(đường sức từ, từ N sang S)</text>';
    o+='<text x="'+XC+'" y="188" font-size="13" text-anchor="middle" '+LB+'>Nhìn từ trên xuống, trục quay vuông góc mặt giấy</text>';
    o+='<text x="430" y="22" font-size="15" font-weight="700" text-anchor="end" '+LB+'>θ = '+c.th+'°</text>';
    return o;
  }
  // đồ thị e(θ), Φ(θ) trong hai chu kì
  var GX0=52, GX1=420, GYC=278, GAMP=58;   // thang dọc tự co giãn theo E_0 (giá trị E_0 ghi ở phần số liệu)
  function gx(th){return GX0+(GX1-GX0)*th/720}
  function graph(s){
    var c=calc(s), o='', k=GAMP/c.E0;
    o+='<line x1="'+GX0+'" y1="'+(GYC-GAMP-10)+'" x2="'+GX0+'" y2="'+(GYC+GAMP+10)+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
    o+='<line x1="'+GX0+'" y1="'+GYC+'" x2="'+(GX1+8)+'" y2="'+GYC+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
    // E_0 và E (hiệu dụng)
    var yE0=GYC-c.E0*k, yE=GYC-c.E*k;
    o+='<line x1="'+GX0+'" y1="'+yE0.toFixed(1)+'" x2="'+GX1+'" y2="'+yE0.toFixed(1)+'" style="stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="4 3"/>';
    o+='<line x1="'+GX0+'" y1="'+yE.toFixed(1)+'" x2="'+GX1+'" y2="'+yE.toFixed(1)+'" style="stroke:var(--bad)" stroke-width="1" stroke-dasharray="2 3"/>';
    o+='<text x="438" y="'+(yE0-4).toFixed(1)+'" font-size="13" font-weight="700" text-anchor="end" '+LB+'>'+sub('E','0')+'</text>';
    o+='<text x="438" y="'+(yE+14).toFixed(1)+'" font-size="13" font-weight="700" text-anchor="end" '+LB+'>E</text>';
    // Φ (thang riêng, biên độ cố định)
    var pp='',ep='';
    for(var a=0;a<=720;a+=5){
      pp+=gx(a).toFixed(1)+','+(GYC-GAMP*0.62*Math.cos(rad(a))).toFixed(1)+' ';
      ep+=gx(a).toFixed(1)+','+(GYC-c.E0*k*Math.sin(rad(a))).toFixed(1)+' ';
    }
    o+='<polyline points="'+pp+'" fill="none" style="stroke:var(--main)" stroke-width="2" stroke-dasharray="6 4"/>';
    o+='<polyline points="'+ep+'" fill="none" style="stroke:var(--accent)" stroke-width="3" stroke-linejoin="round"/>';
    // con trỏ
    var mx=gx(c.th), my=GYC-c.e*k, py=GYC-GAMP*0.62*Math.cos(rad(c.th));
    o+='<line x1="'+mx.toFixed(1)+'" y1="'+(GYC-GAMP-10)+'" x2="'+mx.toFixed(1)+'" y2="'+(GYC+GAMP+10)+'" style="stroke:var(--svg-label)" stroke-width="1" stroke-dasharray="3 3"/>';
    o+='<circle data-k="phi" cx="'+mx.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="5" style="fill:var(--main);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
    o+='<circle data-k="e" cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="6" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="2"/>';
    // trục thời gian
    var T=dec(c.T,c.T%1===0?0:1);
    o+='<text x="'+GX0+'" y="'+(GYC+GAMP+18)+'" font-size="13" text-anchor="middle" '+LB+'>0</text>';
    o+='<text x="'+gx(360).toFixed(1)+'" y="'+(GYC+GAMP+18)+'" font-size="13" text-anchor="middle" '+LB+'>T = '+T+' ms</text>';
    o+='<text x="'+gx(720).toFixed(1)+'" y="'+(GYC+GAMP+18)+'" font-size="13" text-anchor="middle" '+LB+'>2T</text>';
    o+='<text x="'+(GX0+4)+'" y="206" font-size="13" '+LB+'>e: nét liền vàng · Φ: nét đứt (thang riêng)</text>';
    return o;
  }
  var SL=[
    {k:'theta',label:'Góc quay θ của khung (từ vị trí vuông góc với B)',min:0,max:360,step:5,val:0,fmt:function(v){return v+'°'}},
    {k:'n',label:'Tốc độ quay n (vòng/giây)',min:5,max:50,step:5,val:50,fmt:function(v){return v+' vòng/s'}},
    {k:'N',label:'Số vòng dây N',min:20,max:200,step:20,val:100,fmt:function(v){return v+' vòng'}}
  ];

  window.LESSON = {
    id:'VL12-B17', total:10, MINTH:9,
    title:'Bài 17: Máy phát điện xoay chiều',
    grade:'Vật lí 12 · Chương 3. Từ trường',
    yccd:[
      "Trình bày được phương án tạo ra dòng điện xoay chiều, cấu tạo và nguyên tắc hoạt động của dòng điện xoay chiều.",
      "Nêu được chu kì, tần số, giá trị cực đại, giá trị hiệu dụng của cường độ dòng điện và điện áp xoay chiều.",
      "Nêu được một số quy tắc an toàn khi sử dụng dòng điện xoay chiều trong cuộc sống.",
      "Nêu được một số ứng dụng của dòng điện xoay chiều trong cuộc sống."],
    cond:'Khung dây quay đều trong từ trường đều B = 0,20 T, diện tích mỗi vòng S = 0,05 m², gốc thời gian lúc khung vuông góc với B nên e = E_{0} cos(ωt − π/2). Mô hình một cặp cực (f = n); máy nhiều cặp cực có f = np. Bỏ qua điện trở của khung.',
    closer:'Ổ điện ghi 220 V nhưng điện áp tức thời chỉ bằng 220 V vài lần mỗi chu kì: hiệu dụng là con số “trung thực” về nhiệt, không phải về đỉnh.',

    lab:{
      sliders:SL, vb:'0 0 440 360', anim:false,
      svg:function(s){
        return '<svg viewBox="0 0 440 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khung dây quay trong từ trường và đồ thị suất điện động theo thời gian">'+figure(s)+graph(s)+'</svg>';
      },
      out:function(s){
        var c=calc(s), tms=c.t;
        return '<b>Khung quay được θ = '+c.th+'°</b> (sau t = '+dec(tms,tms%1===0?0:1)+' ms) · n = '+c.n+' vòng/s'+
          '<br>Tần số f = n = <b>'+c.f+' Hz</b> · chu kì T = <b>'+dec(c.T,c.T%1===0?0:1)+' ms</b> · ω = 2πn = <b>'+dec(c.w,1)+' rad/s</b>'+
          '<br>Từ thông Φ = Φ_{0} cos θ = <b>'+dec(c.Phi,3)+' Wb</b> (Φ_{0} = NBS = '+dec(c.P0,2)+' Wb)'+
          '<br>Suất điện động e = E_{0} sin θ = <b>'+fv(c.e)+' V</b>, với E_{0} = ωΦ_{0} = <b>'+fv(c.E0)+' V</b>'+
          '<br>Giá trị hiệu dụng E = E_{0}/√2 = <b>'+fv(c.E)+' V</b>';
      }
    },

    Q:[
      {t:'Dự đoán: khung dây dẫn phẳng quay đều trong từ trường đều quanh trục vuông góc với đường sức từ. Tại thời điểm mặt phẳng khung song song với đường sức từ, độ lớn suất điện động cảm ứng trong khung là:',
        o:['Bằng 0','Cực đại','Bằng một nửa giá trị cực đại','Bằng giá trị hiệu dụng'],c:1,
        h:'Nhìn vị trí khung trên hình và so với đường cong e: đỉnh của e ứng với khung nằm thế nào?',
        e:'Khi khung song song với đường sức từ thì từ thông qua khung bằng 0 nhưng biến thiên nhanh nhất, nên độ lớn suất điện động cực đại.',
        r:{t:'Vì sao kết quả đó đúng?',
          o:['Từ thông qua khung bằng 0 nhưng biến thiên nhanh nhất, tức là đồ thị Φ theo t dốc nhất',
             'Từ thông qua khung đạt cực đại nên suất điện động cảm ứng cũng đạt cực đại',
             'Khung quay nhanh nhất ở vị trí này nên suất điện động cảm ứng lớn nhất',
             'Từ thông bằng 0 nên không còn gì để cảm ứng, vì vậy suất điện động bằng 0'],c:0}},
      {t:'Cường độ dòng điện hiệu dụng của dòng điện xoay chiều có ý nghĩa nào sau đây?',
        o:['Bằng trung bình cộng của các giá trị tức thời trong một chu kì','Bằng giá trị lớn nhất mà dòng điện đạt được trong một chu kì',
           'Bằng cường độ dòng điện không đổi toả cùng nhiệt lượng trên cùng điện trở trong cùng thời gian','Bằng giá trị tức thời của dòng điện ở thời điểm bắt đầu tính giờ'],c:2,
        h:'Giá trị hiệu dụng được định nghĩa qua tác dụng nhiệt, so với dòng không đổi.',
        e:'Giá trị hiệu dụng I = I_{0}/√2 là cường độ của dòng không đổi toả ra cùng nhiệt lượng như dòng xoay chiều trên cùng điện trở, trong cùng thời gian. Trung bình cộng của giá trị tức thời trong một chu kì bằng 0.'},
      {t:'Từ thông qua khung dây quay đều biến thiên theo Φ = Φ_{0} cos(ωt). Suất điện động cảm ứng e = −ΔΦ/Δt trong khung biến thiên theo biểu thức nào?',
        o:['e = ωΦ_{0} cos(ωt)','e = ωΦ_{0} cos(ωt + π/2)','e = ωΦ_{0} cos(ωt − π/2)','e = Φ_{0} cos(ωt − π/2)'],c:2,
        h:'Lấy đạo hàm Φ theo t rồi đổi dấu; −sin(ωt) và sin(ωt) khác nhau cách nhau π về pha.',
        e:'e = −dΦ/dt = ωΦ_{0} sin(ωt) = ωΦ_{0} cos(ωt − π/2). Biên độ E_{0} = ωΦ_{0}; e chậm pha π/2 so với Φ.'},
      {t:'Quy tắc nào sau đây là an toàn khi sử dụng điện xoay chiều 220 V trong gia đình?',
        o:['Dùng dây đồng thay cho cầu chì để thiết bị không bị ngắt khi quá tải','Cắm nhiều thiết bị công suất lớn vào cùng một ổ cắm để tiết kiệm chỗ',
           'Ngắt aptomat hoặc rút phích cắm trước khi sửa chữa, thay linh kiện thiết bị điện','Chạm vào dây điện hở được vì chỉ chạm bằng một tay thì không bị giật'],c:2,
        h:'Loại các cách làm khiến dòng điện lớn không bị ngắt hoặc cho phép tiếp xúc trực tiếp với phần mang điện.',
        e:'Phải ngắt nguồn điện trước khi sửa chữa. Cầu chì, aptomat dùng để ngắt khi quá tải; quá tải ổ cắm gây nóng, cháy; chạm dây điện hở rất nguy hiểm dù chỉ một tay.'}
    ],

    MS:[
      {t:'Nhiệm vụ 1: Đặt khung ở vị trí để độ lớn suất điện động |e| gần cực đại (từ 99% E_{0} trở lên). Đọc từ thông Φ ở vị trí đó và so với Φ_{0}.',
        start:{theta:0,n:50,N:100},h:'Đỉnh của đường e nằm ở θ gần 90° (và 270°): khung nằm song song với các đường sức.',
        ok:function(s){return Math.abs(Math.sin(rad(s.theta)))>=0.99},
        d:'|e| cực đại thì từ thông qua khung bằng 0.',
        k:'Suất điện động tỉ lệ với tốc độ biến thiên của từ thông, không tỉ lệ với từ thông. Khung song song với B: Φ = 0 nhưng biến thiên nhanh nhất nên |e| cực đại; khung vuông góc với B: Φ cực đại nhưng e = 0. Vậy e chậm pha π/2 so với Φ.'},
      {t:'Nhiệm vụ 2: Máy phát chạy chậm: rôto chỉ quay 25 vòng/s (tần số 25 Hz). Chọn số vòng dây N để suất điện động hiệu dụng E vẫn khoảng 220 V (sai lệch không quá 3%).',
        start:{theta:0,n:50,N:100},h:'E = NBSω/√2 với BS = 0,01 Wb mỗi vòng: khi n giảm một nửa thì N phải gấp đôi.',
        ok:function(s){var E=s.N*BS*2*Math.PI*s.n/SQ2;return s.n===25&&Math.abs(E-220)<=0.03*220},
        d:'Quay chậm hơn thì cần nhiều vòng dây hơn mới giữ được điện áp.',
        k:'E_{0} = NBSω nên E tỉ lệ với N, B, S và ω (tức tỉ lệ với n). Quay chậm thì phải tăng N (hoặc B, S) mới giữ được điện áp; còn tần số chỉ phụ thuộc tốc độ quay: f = np (ở đây p = 1).'},
      {t:'Nhiệm vụ 3: Tìm vị trí khung để suất điện động tức thời e dương và bằng giá trị hiệu dụng E (sai lệch không quá 10%).',
        start:{theta:0,n:50,N:100},h:'E = E_{0}/√2 ≈ 0,71 E_{0}; e = E_{0} sin θ, vậy cần sin θ ≈ 0,71.',
        ok:function(s){var r=SQ2*Math.sin(rad(s.theta));return r>=0.9&&r<=1.1},
        d:'e chỉ bằng E ở những góc nhất định, không phải lúc cực đại.',
        k:'Giá trị hiệu dụng E = E_{0}/√2 ≈ 0,71 E_{0} không phải là giá trị đỉnh và cũng không phải giá trị trung bình: suất điện động tức thời chỉ bằng E tại những thời điểm nhất định (sin θ = 1/√2, tức θ = 45° hoặc 135° trong nửa chu kì dương).'}
    ],

    retest:function(){
      var key='vl12:last:B17', last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      function pick(a){return a[Math.floor(Math.random()*a.length)]}
      function f0(x,d){var s=x.toFixed(d);if(d>0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
      var res,tries=0;
      do{
        var ty=Math.floor(Math.random()*4), t,o,c,h,e,meta;
        if(ty===0){ // f = np/60
          var p=pick([2,3,4,5,6,8,10,12]), f=pick([50,60]), n=60*f/p;
          if(n!==Math.round(n)){continue}
          var A=n*p/60, W=[n*p, n/60, 2*n*p/60];
          t='Rôto của máy phát điện xoay chiều có '+p+' cặp cực quay đều với tốc độ '+n+' vòng/phút. Tần số của dòng điện do máy phát ra là bao nhiêu?';
          o=[f0(A,1)+' Hz',f0(W[0],1)+' Hz',f0(W[1],1)+' Hz',f0(W[2],1)+' Hz'];c=0;
          h='Đổi vòng/phút sang vòng/giây trước, rồi nhân với số cặp cực.';
          e='n = '+n+'/60 = '+f0(n/60,2)+' vòng/s; f = np = '+f0(n/60,2)+'×'+p+' = '+f0(A,1)+' Hz. (Số cặp cực là '+p+', số cực là '+(2*p)+'.)';
          meta={type:'f',p:p,nrpm:n,f:A};
        }else if(ty===1){ // n = 60 f / p
          var p1=pick([2,3,4,5,6,8,10,12]), f1=pick([50,60]), n1=60*f1/p1;
          if(n1!==Math.round(n1)){continue}
          var W1=[f1/p1, 60*f1*p1, 60*p1/f1];
          t='Máy phát điện xoay chiều có '+p1+' cặp cực cần phát dòng điện tần số '+f1+' Hz. Rôto phải quay đều với tốc độ bao nhiêu vòng/phút?';
          o=[f0(n1,1)+' vòng/phút',f0(W1[0],1)+' vòng/phút',f0(W1[1],1)+' vòng/phút',f0(W1[2],1)+' vòng/phút'];c=0;
          h='Từ f = np với n tính bằng vòng/giây, tính n rồi đổi sang vòng/phút.';
          e='n = f/p = '+f1+'/'+p1+' = '+f0(f1/p1,2)+' vòng/s = '+f0(n1,1)+' vòng/phút.';
          meta={type:'n',p:p1,f:f1,nrpm:n1};
        }else if(ty===2){ // U = U0/√2
          var U0=pick([60,80,100,120,150,200,250,300,400,500]), U=U0/Math.SQRT2;
          var W2=[U0*Math.SQRT2,U0/2,U0];
          t='Điện áp xoay chiều có giá trị cực đại '+U0+' V. Vôn kế xoay chiều mắc vào mạch này chỉ bao nhiêu (bỏ qua sai số dụng cụ)?';
          o=[f0(U,1)+' V',f0(W2[0],1)+' V',f0(W2[1],1)+' V',f0(W2[2],1)+' V'];c=0;
          h='Vôn kế xoay chiều chỉ giá trị hiệu dụng; hiệu dụng bằng cực đại chia √2.';
          e='U = U_{0}/√2 = '+U0+'/1,414 ≈ '+f0(U,1)+' V.';
          meta={type:'U',U0:U0,U:U};
        }else{ // f = ω/2π
          var kk=pick([50,60,100,120,200,240,400]), fr=kk/2;
          var W3=[kk,kk*Math.PI,2/kk];
          t='Dòng điện xoay chiều có cường độ i = I_{0} cos('+kk+'πt) (i tính bằng A, t tính bằng s). Tần số của dòng điện là bao nhiêu?';
          o=[f0(fr,0)+' Hz',f0(W3[0],0)+' Hz',f0(W3[1],0)+' Hz',f0(W3[2],kk>=100?3:3)+' Hz'];c=0;
          h='So sánh với i = I_{0} cos(ωt) rồi dùng ω = 2πf.';
          e='ω = '+kk+'π rad/s = 2πf nên f = '+kk+'/2 = '+f0(fr,0)+' Hz.';
          meta={type:'w',k:kk,f:fr};
        }
        var ord=[0,1,2,3];for(var ii=3;ii>0;ii--){var jj=Math.floor(Math.random()*(ii+1)),tt=ord[ii];ord[ii]=ord[jj];ord[jj]=tt}
        res={t:t,o:ord.map(function(i){return o[i]}),c:ord.indexOf(c),h:h,e:e,meta:meta};
        var id=JSON.stringify(meta);
        if(new Set(o).size<4){res=null;continue}
        if(id===last&&++tries<20){res=null;continue}
        try{localStorage.setItem(key,id)}catch(e2){}
      }while(!res);
      return res;
    },

    TRAPS:[
      {t:'Bẫy 1: “Từ thông qua khung cực đại thì suất điện động cũng cực đại.”',
        w:'Thấy Φ lớn nên nghĩ “nhiều từ thông thì nhiều điện”.',
        f:'Suất điện động tỉ lệ với tốc độ biến thiên của từ thông, không phải với từ thông. Khi Φ cực đại thì Φ đang “đổi chiều biến thiên” nên e = 0; khi Φ = 0 thì e cực đại.'},
      {t:'Bẫy 2: “Vôn kế xoay chiều chỉ giá trị cực đại của điện áp.”',
        w:'Nhớ nhầm: tưởng 220 V ghi trên thiết bị là giá trị đỉnh.',
        f:'Vôn kế và ampe kế xoay chiều chỉ giá trị hiệu dụng. Điện áp dân dụng 220 V là hiệu dụng; giá trị cực đại U_{0} = 220√2 ≈ 311 V.'},
      {t:'Bẫy 3: “Giá trị hiệu dụng là trung bình cộng của các giá trị tức thời.”',
        w:'Quen với từ “trung bình”.',
        f:'Trung bình của dòng xoay chiều trong một chu kì bằng 0. Giá trị hiệu dụng được định nghĩa theo tác dụng nhiệt: I = I_{0}/√2 toả nhiệt như dòng không đổi I.'},
      {t:'Bẫy 4: “Tần số của máy phát luôn bằng số vòng quay của rôto trong một giây.”',
        w:'Chỉ nhớ mô hình một cặp cực.',
        f:'f = np: máy có p cặp cực thì một vòng quay của rôto tạo p chu kì. Đổi vòng/phút sang vòng/giây trước khi dùng công thức.'}
    ],

    MORE:[
      'Lưới điện Việt Nam dùng tần số 50 Hz; một số nước (như Hoa Kỳ) dùng 60 Hz. Điện áp 220 V ở ổ cắm gia đình là giá trị hiệu dụng, giá trị cực đại khoảng 311 V.',
      'Máy phát của nhà máy nhiệt điện thường có 1 cặp cực nên rôto quay 3000 vòng/phút để có 50 Hz; máy phát thuỷ điện có nhiều cặp cực nên quay chậm hơn nhiều (ví dụ 20 cặp cực thì 150 vòng/phút cho 50 Hz).',
      'Trong máy phát thực, thường cuộn dây (phần ứng) đứng yên và nam châm hay nam châm điện (phần cảm) quay; nguyên tắc vẫn là từ thông qua cuộn dây biến thiên.'],

    TF:[
      {t:'Câu 1. Khung dây dẫn quay đều trong từ trường đều quanh trục vuông góc với đường sức từ:',
        s:[{t:'Suất điện động cảm ứng trong khung biến thiên điều hoà theo thời gian.',v:true,
            e:'Đúng: e = E_{0} cos(ωt + φ), biến thiên điều hoà với tần số bằng số vòng quay mỗi giây (một cặp cực).'},
           {t:'Suất điện động đạt cực đại tại thời điểm từ thông qua khung đạt cực đại.',v:false,
            e:'Sai: khi Φ cực đại thì e = 0; e cực đại khi Φ = 0 (e chậm pha π/2 so với Φ).'},
           {t:'Giữ nguyên N, B, S và tăng gấp đôi tốc độ quay thì cả E_{0} lẫn tần số đều tăng gấp đôi.',v:true,
            e:'Đúng: E_{0} = NBSω tỉ lệ với ω; f = n cũng tỉ lệ với tốc độ quay.'},
           {t:'Điện áp hiệu dụng 220 V nghĩa là điện áp tức thời luôn bằng 220 V.',v:false,
            e:'Sai: điện áp tức thời biến thiên giữa −311 V và +311 V; 220 V là giá trị hiệu dụng (tương đương dòng không đổi về tác dụng nhiệt).'}]},
      {t:'Câu 2. Điện áp ở ổ cắm có biểu thức u = 220√2 cos(100πt) V (t tính bằng s):',
        s:[{t:'Tần số của điện áp là 50 Hz, nghĩa là mỗi giây điện áp lặp lại đầy đủ 50 chu kì.',v:true,
            e:'Đúng: ω = 100π rad/s = 2πf nên f = 50 Hz.'},
           {t:'Điện áp hiệu dụng của ổ cắm này bằng 311 V, còn giá trị cực đại thì lớn hơn thế.',v:false,
            e:'Sai: 311 V là giá trị cực đại U_{0}; hiệu dụng U = U_{0}/√2 = 220 V.'},
           {t:'Chu kì của điện áp là 0,02 s.',v:true,
            e:'Đúng: T = 1/f = 1/50 = 0,02 s.'},
           {t:'Tại thời điểm t = 0 thì điện áp tức thời ở ổ cắm bằng 0 vì khi đó mới bắt đầu tính giờ.',v:false,
            e:'Sai: u(0) = 220√2 cos 0 ≈ 311 V, đang ở giá trị cực đại.'}]}
    ]
  };
  window.LESSON.calc=calc;
})();
