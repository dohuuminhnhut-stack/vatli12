/* PHẦN MÃ của bài 16 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-16.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 16 – Vật lí 12: Từ thông. Hiện tượng cảm ứng điện từ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
// Quy ước hình học (toạ độ vật lí): x sang phải, y lên trên, z hướng RA khỏi trang về phía người xem.
//   ⊙ = ra khỏi trang (+z), ⊗ = vào trang (−z). Từ trường đều B = (0, 0, B): hướng về phía người xem.
// Khung phẳng, tâm ở gốc, quay quanh trục x. Vectơ pháp tuyến n = (0, sinα, cosα): α là góc giữa n và B (0° đến 90°).
//   Khung là đường tròn p(u) = R (cos u · x̂ + sin u · (n × x̂)), (n × x̂) = (0, cosα, −sinα): chiều tăng của u là chiều DƯƠNG của dòng điện
//   (quy tắc nắm tay phải ứng với n). Với α < 90° nhìn từ phía +z (người xem), chiều dương là NGƯỢC chiều kim đồng hồ.
//   Φ = B S cosα; e_c = −ΔΦ/Δt; e_c > 0 ⇔ dòng cảm ứng theo chiều dương (ngược chiều kim đồng hồ khi nhìn từ phía B tới).
(function(){
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function sig3(x){
    if(Math.abs(x)<1e-12)return '0';
    if(Math.abs(x)<1e-4){            // tránh viết kiểu máy tính "9,51e-7": dùng a,bc×10^{-n}
      var ex=Math.floor(Math.log10(Math.abs(x))),m=Number((x/Math.pow(10,ex)).toPrecision(3));
      if(Math.abs(m)>=10){m=Number((m/10).toPrecision(3));ex++}
      return String(m).replace('.',',')+'×10^{'+ex+'}';
    }
    return String(Number(x.toPrecision(3))).replace('.',',')}
  var W=420,H=270,RAD=Math.PI/180;
  function phi(B,S,a){return B*S*1e-4*Math.cos(a*RAD)}        // S tính bằng cm², đổi ra m²
  function emf(s){return -(phi(s.B,s.S,s.a2)-phi(s.B,s.S,s.a1))/s.dt}
  function f1(v){return v.toFixed(1)}
  function txt(x,y,t,anchor,size,extra){
    return '<text x="'+f1(x)+'" y="'+f1(y)+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||13)+'" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke">'+t+'</text>';
  }
  function sub(base,s){return base+'<tspan baseline-shift="sub" font-size="9">'+s+'</tspan>'}
  function head(x,y,ux,uy,len,cls,fill,extra){
    var qx=-uy,qy=ux,bx=x-ux*len,by=y-uy*len;
    return '<polygon class="'+(cls||'')+'" '+(extra||'')+' points="'+f1(x)+','+f1(y)+' '+f1(bx+qx*len*0.45)+','+f1(by+qy*len*0.45)+' '+f1(bx-qx*len*0.45)+','+f1(by-qy*len*0.45)+'" style="fill:'+fill+';stroke:var(--svg-stroke)" stroke-width="1"/>';
  }
  function svg(s,t){
    var CXf=150,CYf=140,R=75*Math.sqrt(s.S/300),c1=Math.cos(s.a1*RAD),c2=Math.cos(s.a2*RAD);
    var o='<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="8" style="fill:var(--paper);stroke:var(--svg-box)" stroke-width="2"/>';
    // đường sức: mỗi chấm ⊙ là một đường sức đi ra khỏi trang; mật độ chấm tỉ lệ với B
    var d=44*Math.sqrt(0.5/s.B),ry2=R*c2,nIn=0;
    for(var j=-6;j<=6;j++)for(var i=-4;i<=4;i++){
      var x=CXf+i*d,y=CYf+j*d;if(x<14||x>286||y<30||y>252)continue;
      var inn=ry2>0.5&&Math.pow((x-CXf)/R,2)+Math.pow((y-CYf)/ry2,2)<=1;
      if(inn)nIn++;
      o+='<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+(inn?5.5:4)+'" style="fill:'+(inn?'var(--accent)':'none')+';stroke:var(--svg-box)" stroke-width="1.4"/><circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="1.5" style="fill:var(--svg-box)"/>';
    }
    // khung trước (nét đứt) và sau (nét liền)
    o+='<ellipse cx="'+CXf+'" cy="'+CYf+'" rx="'+f1(R)+'" ry="'+f1(Math.max(R*c1,1))+'" fill="none" style="stroke:var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>';
    o+='<ellipse cx="'+CXf+'" cy="'+CYf+'" rx="'+f1(R)+'" ry="'+f1(Math.max(ry2,1))+'" style="fill:var(--accent);fill-opacity:.12;stroke:var(--svg-label)" stroke-width="3"/>';
    // dòng điện cảm ứng
    var e=emf(s);
    if(Math.abs(e)>1e-12){
      var sg=e>0?1:-1;
      [45,225].forEach(function(ud){
        var u=ud*RAD,px=CXf+R*Math.cos(u),py=CYf-ry2*Math.sin(u);
        var tx=-R*Math.sin(u)*sg,ty=-ry2*Math.cos(u)*sg,m=Math.hypot(tx,ty);tx/=m;ty/=m;
        o+=head(px+tx*7,py+ty*7,tx,ty,15,'ind','var(--bad)','data-u="'+ud+'" data-sx="'+tx.toFixed(4)+'" data-sy="'+ty.toFixed(4)+'" data-e="'+sg+'"');
      });
    }
    o+=txt(10,22,'Nhìn từ phía mũi tên B tới (B ra khỏi trang ⊙)','start',12);
    o+=txt(10,H-8,'Chấm vàng: đường sức xuyên qua khung (sau khi quay)','start',11);
    // hình nhìn nghiêng (nhìn dọc trục quay): B hướng lên, n vuông góc với khung
    var bx0=300,by0=14,bw=112,bh=140,cx=356,cy=96;
    o+='<rect x="'+bx0+'" y="'+by0+'" width="'+bw+'" height="'+bh+'" rx="6" style="fill:var(--card);stroke:var(--svg-box)" stroke-width="1.2"/>';
    o+=txt(cx,by0+13,'Nhìn nghiêng','middle',11);
    o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+cx+'" y2="'+(cy-62)+'" style="stroke:var(--svg-box)" stroke-width="2.5"/>'+head(cx,cy-66,0,-1,9,'','var(--svg-box)');
    o+=txt(cx-8,cy-52,'B','end',13,'font-weight="700"');
    [[s.a1,true],[s.a2,false]].forEach(function(p){
      var a=p[0]*RAD,ghost=p[1],ca=Math.cos(a),sa=Math.sin(a);
      o+='<line x1="'+f1(cx-38*ca)+'" y1="'+f1(cy-38*sa)+'" x2="'+f1(cx+38*ca)+'" y2="'+f1(cy+38*sa)+'" style="stroke:'+(ghost?'var(--muted)':'var(--svg-label)')+'" stroke-width="'+(ghost?2:4)+'" '+(ghost?'stroke-dasharray="4 3"':'')+' stroke-linecap="round"/>';
      if(!ghost){
        var nx=cx+48*sa,ny=cy-48*ca;
        o+='<line class="nvec" data-ny="'+sa.toFixed(4)+'" data-nz="'+ca.toFixed(4)+'" x1="'+cx+'" y1="'+cy+'" x2="'+f1(cx+42*sa)+'" y2="'+f1(cy-42*ca)+'" style="stroke:var(--ok)" stroke-width="2.5"/>'+head(nx,ny,sa,-ca,8,'','var(--ok)');
        o+=txt(cx+Math.min(56*sa+4,44),cy-56*ca+4-(sa>0.7?10:0),'n','start',13,'font-weight="700"');
        if(p[0]>0)o+='<path d="M'+cx+' '+(cy-26)+' A26 26 0 0 1 '+f1(cx+26*sa)+' '+f1(cy-26*ca)+'" fill="none" style="stroke:var(--svg-label)" stroke-width="1.5"/>'+txt(cx+14,cy-32,'α','start',12,'font-style="italic"');
      }
    });
    o+=txt(cx,by0+bh-20,'nét đứt: lúc đầu','middle',11)+txt(cx,by0+bh-6,'nét liền: lúc sau','middle',11);
    return '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khung dây quay trong từ trường đều vuông góc với trang và dòng điện cảm ứng">'+o.replace(/font-size="(9|10)"/g,'font-size="11"')+'</svg>';
  }
  function out(s){
    var p1=phi(s.B,s.S,s.a1),p2=phi(s.B,s.S,s.a2),dp=p2-p1,e=emf(s);
    var h='α_{1} = '+s.a1+'°, α_{2} = '+s.a2+'° (α là góc giữa vectơ pháp tuyến n và B); S = '+s.S+' cm² = '+sig3(s.S*1e-4)+' m².<br>';
    h+='Φ_{1} = BS cosα_{1} = <b>'+sig3(p1)+' Wb</b>; Φ_{2} = BS cosα_{2} = <b>'+sig3(p2)+' Wb</b>; ΔΦ = '+sig3(dp).replace('-','−')+' Wb.<br>';
    h+='e_{c} = −ΔΦ/Δt = −('+sig3(dp).replace('-','−')+')/'+dec(s.dt,2)+' = <b>'+sig3(e)+' V</b>.<br>';
    if(Math.abs(dp)<1e-12)h+='Từ thông không đổi: không có suất điện động cảm ứng, không có dòng điện cảm ứng.';
    else if(dp>0)h+='Từ thông qua khung <b>tăng</b>: từ trường cảm ứng ngược chiều B (vào trang); dòng cảm ứng chạy <b>cùng chiều kim đồng hồ</b> khi nhìn từ phía mũi tên B tới.';
    else h+='Từ thông qua khung <b>giảm</b>: từ trường cảm ứng cùng chiều B (ra khỏi trang); dòng cảm ứng chạy <b>ngược chiều kim đồng hồ</b> khi nhìn từ phía mũi tên B tới.';
    return h;
  }
  window.LESSON={
    id:'VL12-B16', total:10, MINTH:9,
    title:'Bài 16: Từ thông. Hiện tượng cảm ứng điện từ',
    grade:'Chương 3. Từ trường',
    yccd:[
      "Định nghĩa được từ thông và đơn vị weber.",
      "Tiến hành các thí nghiệm đơn giản minh hoạ được hiện tượng cảm ứng điện từ.",
      "Phát biểu được nội dung định luật Lenz về chiều của dòng điện cảm ứng.",
      "Viết được công thức tính suất điện động cảm ứng xuất hiện trong mạch kín.",
      "Vận dụng được định luật Faraday và định luật Lenz về cảm ứng điện từ."],
    cond:'Từ trường đều B hướng ra khỏi trang (⊙, về phía người xem). Khung dây phẳng, diện tích S, quay quanh đường kính nằm ngang từ góc α_{1} đến α_{2} trong thời gian Δt; α là góc giữa vectơ pháp tuyến n của khung và B (từ 0° đến 90°). Φ = BS cosα (S đổi ra m²), ΔΦ = Φ_{2} − Φ_{1}, e_{c} = −ΔΦ/Δt. Chiều dương chọn theo quy tắc nắm tay phải ứng với n: nhìn từ phía mũi tên B tới, chiều dương là ngược chiều kim đồng hồ; e_{c} > 0 nghĩa là dòng cảm ứng theo chiều dương.',
    closer:'Từ thông bị “gạt” đi đâu thì dòng điện cảm ứng cũng chống lại đó: tự nhiên ghét thay đổi đột ngột như giáo viên ghét học sinh đến lớp trễ.',
    lab:{
      sliders:[
        {k:'B',label:'Cảm ứng từ B (T)',min:0.05,max:0.5,step:0.05,val:0.4,fmt:function(v){return dec(v,2)+' T'}},
        {k:'S',label:'Diện tích khung S (cm²)',min:50,max:300,step:50,val:200,fmt:function(v){return v+' cm²'}},
        {k:'a1',label:'Góc α lúc đầu (n hợp với B)',min:0,max:90,step:5,val:30,fmt:function(v){return v+'°'}},
        {k:'a2',label:'Góc α lúc sau (n hợp với B)',min:0,max:90,step:5,val:30,fmt:function(v){return v+'°'}},
        {k:'dt',label:'Thời gian quay Δt (s)',min:0.05,max:0.5,step:0.05,val:0.3,fmt:function(v){return dec(v,2)+' s'}}
      ],
      vb:'0 0 '+W+' '+H, anim:false, svg:svg, out:out
    },
    Q:[
      {t:'Dự đoán: khung dây phẳng đặt trong từ trường đều, ban đầu mặt phẳng khung vuông góc với đường sức từ. Quay khung quanh một đường kính cho tới khi mặt phẳng khung song song với đường sức từ. Từ thông qua khung thay đổi thế nào?',
        o:['Tăng từ 0 tới giá trị cực đại, vì khung ngày càng “cắt” nhiều đường sức',
           'Không đổi, vì cảm ứng từ B và diện tích khung S đều không đổi',
           'Giảm dần từ giá trị cực đại xuống 0, vì ít đường sức xuyên qua khung dần',
           'Đổi dấu liên tục rồi trở về đúng giá trị cực đại như lúc đầu có'],c:2,
        h:'Kéo thanh α lúc sau ở nhiệm vụ 1: khi α tăng tới 90° thì Φ thế nào?',
        e:'Φ = BS cosα, với α là góc giữa vectơ pháp tuyến n của khung và B. Khung vuông góc đường sức thì n song song B (α = 0°, Φ cực đại); khung song song đường sức thì n vuông góc B (α = 90°, Φ = 0).',
        r:{t:'Vì sao từ thông giảm về 0?',
          o:['Vì cảm ứng từ B giảm dần khi khung quay tới vị trí song song',
             'Vì diện tích khung nhỏ dần về 0 khi khung quay đi',
             'Vì không còn đường sức nào đi qua mặt phẳng khung nữa, mà cosα vẫn bằng 1',
             'Vì pháp tuyến n hợp với B góc α tăng từ 0° đến 90° nên cosα giảm từ 1 về 0'],c:3}},
      {t:'Đưa cực Bắc của một thanh nam châm lại gần một vòng dây kín, cực Bắc hướng vào vòng dây. Dòng điện cảm ứng sinh ra từ trường cảm ứng làm mặt vòng dây phía gần nam châm trở thành cực nào, và tác dụng lên nam châm ra sao?',
        o:['Cực Nam, hút nam châm lại gần để từ thông qua vòng dây tăng nhanh hơn',
           'Cực Nam, đẩy nam châm ra xa để chống lại sự tiến lại gần của nó',
           'Cực Bắc, đẩy nam châm ra xa để chống lại sự tiến lại gần của nó',
           'Không thành cực nào, vì dòng cảm ứng không sinh ra từ trường'],c:2,
        h:'Định luật Len-xơ: dòng cảm ứng có chiều sao cho từ trường cảm ứng chống lại nguyên nhân sinh ra nó.',
        e:'Nam châm tiến lại gần làm từ thông (hướng ra khỏi cực Bắc) qua vòng dây tăng. Từ trường cảm ứng phải chống lại sự tăng đó nên ngược chiều từ trường nam châm: mặt gần là cực Bắc, hai cực cùng tên đẩy nhau.'},
      {t:'Khung dây phẳng có diện tích 200 cm² đặt trong từ trường đều B = 0,25 T. Vectơ pháp tuyến của khung hợp với B góc 60°. Từ thông qua khung là:',
        o:['4,3×10^{-3} Wb','5,0×10^{-3} Wb','2,5×10^{-3} Wb','25 Wb'],c:2,
        h:'Φ = BS cosα, nhớ đổi S ra m² (1 cm² = 10^{-4} m²).',
        e:'Φ = 0,25 × 0,0200 × cos60° = 2,5×10^{-3} Wb. Dùng sin60° cho 4,3×10^{-3} Wb; quên cosα cho 5,0×10^{-3} Wb; quên đổi cm² ra m² cho 25 Wb.'},
      {t:'Từ thông qua một mạch kín giảm đều từ 6,0×10^{-3} Wb xuống 2,0×10^{-3} Wb trong 0,020 s. Độ lớn suất điện động cảm ứng trong mạch là:',
        o:['0,40 V','0,10 V','0,20 V','0,30 V'],c:2,
        h:'|e_{c}| = |ΔΦ|/Δt, với ΔΦ là độ biến thiên (hiệu hai giá trị).',
        e:'|e_{c}| = |2,0×10^{-3} − 6,0×10^{-3}|/0,020 = 0,20 V. Lấy Φ_{1}/Δt cho 0,30 V; lấy Φ_{2}/Δt cho 0,10 V; cộng hai từ thông thay vì trừ cho 0,40 V.'}
    ],
    MS:[
      {t:'Nhiệm vụ 1: Đặt khung sao cho từ thông qua khung lúc đầu bằng 0 dù từ trường mạnh (B từ 0,30 T trở lên) và khung rộng (S từ 200 cm² trở lên).',
        start:{a1:30},
        h:'Từ thông bằng 0 khi cosα = 0, tức là vectơ pháp tuyến vuông góc với B (mặt phẳng khung song song với đường sức). Xem hình nhìn nghiêng ở góc trên bên phải.',
        ok:function(s){return s.B>=0.3-1e-9&&s.S>=200&&Math.abs(phi(s.B,s.S,s.a1))<1e-12},
        d:'α lúc đầu bằng 90°: mặt phẳng khung song song với đường sức, không có đường sức xuyên qua, Φ = 0 dù B và S lớn.',
        k:'Φ = BS cosα, α là góc giữa vectơ pháp tuyến và B. Φ = 0 khi mặt phẳng khung song song với đường sức từ (α = 90°) và Φ cực đại khi mặt phẳng khung vuông góc với đường sức (α = 0°).'},
      {t:'Nhiệm vụ 2: Làm cho dòng điện cảm ứng trong khung chạy NGƯỢC chiều kim đồng hồ (nhìn từ phía mũi tên B tới) với suất điện động cảm ứng có độ lớn từ 0,05 V trở lên.',
        start:{a1:30,a2:30},
        h:'Dòng cảm ứng ngược chiều kim đồng hồ sinh từ trường cảm ứng cùng chiều B, tức là phải chống lại sự giảm của từ thông.',
        ok:function(s){return emf(s)>=0.05-1e-9},
        d:'Từ thông qua khung giảm (α tăng): từ trường cảm ứng cùng chiều B nên dòng cảm ứng ngược chiều kim đồng hồ.',
        k:'Định luật Len-xơ: dòng cảm ứng có chiều sao cho từ trường cảm ứng chống lại sự biến thiên của từ thông. Từ thông giảm thì từ trường cảm ứng cùng chiều B; từ thông tăng thì ngược chiều B.'},
      {t:'Nhiệm vụ 3: Chọn các thông số để độ lớn suất điện động cảm ứng bằng khoảng 0,10 V (từ 0,09 V đến 0,11 V). Hãy tính trước |e_{c}| = |ΔΦ|/Δt rồi mới kéo.',
        start:{a1:30,a2:60,dt:0.5},
        h:'Giảm Δt thì cùng một độ biến thiên từ thông cho e_{c} lớn hơn. Ví dụ: B = 0,45 T, S = 300 cm², α từ 50° về 0° trong Δt = 0,05 s cho |e_{c}| ≈ 0,096 V.',
        ok:function(s){var e=Math.abs(emf(s));return e>=0.09-1e-9&&e<=0.11+1e-9},
        d:'|e_{c}| = |ΔΦ|/Δt: phụ thuộc tốc độ biến thiên của từ thông.',
        k:'Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông: e_{c} = −ΔΦ/Δt. Quay nhanh hơn (Δt nhỏ hơn) với cùng ΔΦ thì |e_{c}| lớn hơn.'}
    ],
    retest:function(){
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      var key='vl12:last:B16',last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      for(var tries=0;tries<300;tries++){
        var fam=Math.floor(Math.random()*4),meta,t,e,opts,ans,wr,unit,h;
        if(fam===3){
          // chiều dòng cảm ứng: B vuông góc mặt phẳng khung, ra/vào trang, tăng/giảm. Φ qua khung theo n = +z (ra khỏi trang) có dấu.
          var Bz=Math.random()<0.5?1:-1, inc=Math.random()<0.5;      // Bz>0: B ra khỏi trang; inc: độ lớn B tăng
          var dPhi=inc?Bz:-Bz;                                       // dấu của ΔΦ (theo n = +z)
          var bcz=-dPhi;                                             // từ trường cảm ứng ngược chiều biến thiên của Φ (định luật Len-xơ), theo z
          var ccw=bcz>0;                                             // B_c ra khỏi trang ⇒ dòng ngược chiều kim đồng hồ (nhìn từ phía người xem)
          var sameB=(bcz*Bz>0);
          var dirTxt=function(c){return c?'ngược chiều kim đồng hồ':'cùng chiều kim đồng hồ'},bTxt=function(sm){return sm?'từ trường cảm ứng cùng chiều với B':'từ trường cảm ứng ngược chiều với B'};
          ans=dirTxt(ccw)+'; '+bTxt(sameB);
          wr=[dirTxt(!ccw)+'; '+bTxt(!sameB),         // sai Len-xơ nhưng dùng tay đúng: B_c theo hướng ngược, dòng nhất quán với B_c sai
              dirTxt(!ccw)+'; '+bTxt(sameB),          // B_c đúng nhưng chiều dòng sai (nhầm quy tắc nắm tay phải)
              dirTxt(ccw)+'; '+bTxt(!sameB)];         // chiều dòng đúng nhưng nói B_c sai
          var B0=0.1*(1+Math.floor(Math.random()*8)), S0=50*(1+Math.floor(Math.random()*8)), dtm=10*(1+Math.floor(Math.random()*9));
          t='Khung dây phẳng, diện tích '+S0+' cm², nằm trong mặt phẳng trang, đặt trong từ trường đều vuông góc với trang, hướng '+(Bz>0?'ra khỏi trang (⊙)':'vào trang (⊗)')+'. Trong '+dtm+' ms, độ lớn cảm ứng từ '+(inc?'tăng':'giảm')+' đều từ '+sig3(B0)+' T '+(inc?'lên':'xuống')+' '+sig3(inc?B0+0.1:Math.max(B0-0.1,0.0))+' T. Nhìn từ phía người xem trang, dòng điện cảm ứng chạy theo chiều nào và từ trường cảm ứng như thế nào?';
          if(!inc&&B0<0.15){continue}
          unit='';
          e='Φ qua khung '+(inc?'tăng':'giảm')+' về độ lớn nên theo định luật Len-xơ từ trường cảm ứng '+(sameB?'cùng':'ngược')+' chiều với B, tức là '+(bcz>0?'ra khỏi trang':'vào trang')+'. Nắm bàn tay phải: ngón cái chỉ '+(bcz>0?'ra khỏi trang':'vào trang')+' thì các ngón khum chỉ chiều '+dirTxt(ccw)+'.';
          meta={fam:3,Bz:Bz,inc:inc,B0:B0,S:S0,dtm:dtm,ccw:ccw,sameB:sameB};
          opts=shuffle([ans].concat(wr));
          var idd='3:'+Bz+':'+inc+':'+B0+':'+S0+':'+dtm;if(idd===last)continue;try{localStorage.setItem(key,idd)}catch(e2){}
          return {t:t,o:opts,c:opts.indexOf(ans),meta:meta,h:'Định luật Len-xơ: từ trường cảm ứng chống lại sự biến thiên của từ thông. Sau đó nắm bàn tay phải để tìm chiều dòng điện.',e:e};
        }
        var AL=[20,30,40,50,60,70];
        var B=0.05*(2+Math.floor(Math.random()*15)), S=50*(1+Math.floor(Math.random()*10)), al=AL[Math.floor(Math.random()*6)], al2=AL[Math.floor(Math.random()*6)];
        if(fam===0){
          ans=B*S*1e-4*Math.cos(al*RAD);wr=[ans*1e4,B*S*1e-4*Math.sin(al*RAD),B*S*1e-4];unit=' Wb';
          t='Khung dây phẳng diện tích '+S+' cm² đặt trong từ trường đều có cảm ứng từ '+sig3(B)+' T. Vectơ pháp tuyến của khung hợp với đường sức từ góc '+al+'°. Từ thông qua khung là:';
          e='Φ = BS cosα = '+sig3(B)+' × '+sig3(S*1e-4)+' × cos'+al+'° = '+sig3(ans)+' Wb (S đổi ra m², α là góc giữa pháp tuyến và B).';
          meta={fam:0,B:B,S:S,al:al};
        }else if(fam===1){
          var P1=Number((B*S*1e-4*Math.cos(al*RAD)*1000).toPrecision(2)),dm=10*(1+Math.floor(Math.random()*19)),P2=Number((P1*(0.1+0.1*Math.floor(Math.random()*9))).toPrecision(2));
          if(P1===P2||P2===0)continue;
          // Φ tính bằng mWb, Δt bằng ms ⇒ e (V) = (Φ1−Φ2) [mWb]/Δt [ms]
          ans=Math.abs(P2-P1)/dm;wr=[Math.abs(P2-P1)/dm*1000,Math.abs(P2)/dm,(P1+P2)/dm];unit=' V';
          t='Từ thông qua một mạch kín biến thiên đều từ '+sig3(P1)+' mWb đến '+sig3(P2)+' mWb trong khoảng thời gian '+dm+' ms (1 mWb = 10^{-3} Wb). Độ lớn suất điện động cảm ứng trong mạch là:';
          e='|e_{c}| = |ΔΦ|/Δt = |'+sig3(P2)+' − '+sig3(P1)+'|×10^{-3}/('+dm+'×10^{-3}) = '+sig3(ans)+' V (Δt đổi ra giây, ΔΦ là hiệu hai từ thông).';
          meta={fam:1,P1:P1,P2:P2,dm:dm};
        }else{
          var dm2=10*(1+Math.floor(Math.random()*19));
          if(al===al2)continue;
          var dphi=B*S*1e-4*(Math.cos(al*RAD)-Math.cos(al2*RAD));
          ans=Math.abs(dphi)/(dm2/1000);
          wr=[Math.abs(B*S*1e-4*(Math.sin(al*RAD)-Math.sin(al2*RAD)))/(dm2/1000),Math.abs(dphi)/dm2,B*S*1e-4*Math.abs(Math.cos((al-al2)*RAD))/(dm2/1000)];unit=' V';
          t='Khung dây phẳng diện tích '+S+' cm² đặt trong từ trường đều B = '+sig3(B)+' T. Trong '+dm2+' ms khung quay đều sao cho góc giữa vectơ pháp tuyến và B đổi từ '+al+'° sang '+al2+'°. Độ lớn suất điện động cảm ứng trung bình trong khung là:';
          e='|e_{c}| = |ΔΦ|/Δt với ΔΦ = BS(cos'+al2+'° − cos'+al+'°) = '+sig3(dphi)+' Wb và Δt = '+(dm2/1000)+' s, nên |e_{c}| = '+sig3(ans)+' V.';
          meta={fam:2,B:B,S:S,al:al,al2:al2,dm:dm2};
        }
        var all=[ans].concat(wr),txts=all.map(function(v){return sig3(v)}),okd=true;
        for(var i=0;i<4;i++)for(var j=i+1;j<4;j++)if(txts[i]===txts[j]||Math.abs(all[i]-all[j])/Math.max(all[i],all[j])<0.02)okd=false;
        if(!okd)continue;
        var id=JSON.stringify(meta);if(id===last)continue;try{localStorage.setItem(key,id)}catch(e3){}
        opts=shuffle(txts.map(function(s,k){return {s:s+unit,ok:k===0}}));
        return {t:t,o:opts.map(function(x){return x.s}),c:opts.map(function(x){return x.ok}).indexOf(true),meta:meta,
          h:fam===0?'Φ = BS cosα: α là góc giữa pháp tuyến và B; đổi S ra m².':'Dùng |e_{c}| = |ΔΦ|/Δt: Δt đổi ra giây, ΔΦ là hiệu hai từ thông.',e:e};
      }
    },
    TRAPS:[
      {t:'Bẫy 1: “Từ trường càng mạnh thì từ thông qua khung càng lớn, dù khung đặt thế nào.”',
        w:'Quên rằng từ thông còn phụ thuộc diện tích và cách đặt khung.',
        f:'Φ = BS cosα: cùng B mà khung đặt song song với đường sức (α = 90°) thì Φ = 0.'},
      {t:'Bẫy 2: “α là góc giữa mặt phẳng khung và đường sức từ.”',
        w:'Thấy khung nằm “nghiêng” so với đường sức nên lấy luôn góc nhìn thấy.',
        f:'α là góc giữa vectơ pháp tuyến của khung và vectơ cảm ứng từ B. Mặt phẳng khung song song B thì α = 90° và Φ = 0; nếu dùng góc giữa mặt phẳng và B phải đổi sang sin.'},
      {t:'Bẫy 3: “Từ trường cảm ứng luôn ngược chiều với từ trường ngoài.”',
        w:'Hiểu dấu trừ trong e_{c} = −ΔΦ/Δt thành “luôn ngược”.',
        f:'Từ trường cảm ứng chống lại sự BIẾN THIÊN của từ thông: Φ tăng thì ngược chiều B, Φ giảm thì cùng chiều B.'},
      {t:'Bẫy 4: “Từ thông qua mạch càng lớn thì suất điện động cảm ứng càng lớn.”',
        w:'Lẫn lộn giá trị của từ thông với độ biến thiên của nó.',
        f:'|e_{c}| = |ΔΦ|/Δt phụ thuộc tốc độ biến thiên của từ thông. Từ thông rất lớn nhưng không đổi thì không có suất điện động cảm ứng.'}
    ],
    MORE:[
      'Đơn vị của từ thông là weber (Wb): 1 Wb = 1 T·m². Cũng có 1 Wb = 1 V·s, phù hợp với e_{c} = −ΔΦ/Δt (suất điện động tính bằng vôn).',
      'Hiện tượng cảm ứng điện từ do nhà vật lí người Anh Pha-ra-đây (M. Faraday) phát hiện năm 1831. Dấu trừ trong e_{c} = −ΔΦ/Δt thể hiện định luật Len-xơ, phù hợp với sự bảo toàn năng lượng.',
      'Cảm ứng điện từ được dùng trong máy phát điện, máy biến áp, bếp từ và đầu đọc thẻ từ.'],
    TF:[
      {t:'Câu 1. Về từ thông:',
        s:[{t:'Từ thông qua diện tích S đặt trong từ trường đều là Φ = BS cosα, với α là góc giữa vectơ pháp tuyến của S và vectơ cảm ứng từ B.',v:true,
            e:'Ý này đúng: đây là định nghĩa từ thông; α được đo từ vectơ pháp tuyến tới B.'},
           {t:'Đơn vị của từ thông là tesla (T).',v:false,
            e:'Sai: đơn vị của từ thông là weber (Wb), 1 Wb = 1 T·m²; tesla là đơn vị của cảm ứng từ.'},
           {t:'Khi mặt phẳng khung song song với đường sức từ, từ thông qua khung có giá trị cực đại.',v:false,
            e:'Sai: khi đó pháp tuyến vuông góc với B (α = 90°) nên Φ = 0.'},
           {t:'Chỉ quay khung, giữ nguyên B và S, vẫn có thể làm từ thông qua khung thay đổi.',v:true,
            e:'Ý này đúng: quay khung làm góc α thay đổi nên cosα thay đổi.'}]},
      {t:'Câu 2. Hiện tượng cảm ứng điện từ:',
        s:[{t:'Khi từ thông qua một mạch kín biến thiên thì trong mạch xuất hiện dòng điện cảm ứng.',v:true,
            e:'Ý này đúng: đó là hiện tượng cảm ứng điện từ.'},
           {t:'Theo định luật Len-xơ, từ trường cảm ứng luôn ngược chiều với từ trường ngoài.',v:false,
            e:'Sai: từ trường cảm ứng chống lại sự biến thiên của từ thông; khi từ thông giảm thì nó cùng chiều với từ trường ngoài.'},
           {t:'Độ lớn của suất điện động cảm ứng trong mạch kín bằng độ lớn tốc độ biến thiên của từ thông: |e_{c}| = |ΔΦ|/Δt.',v:true,
            e:'Ý này đúng: đây là nội dung định luật Faraday.'},
           {t:'Mạch kín đặt trong từ trường rất mạnh thì luôn có dòng điện cảm ứng, kể cả khi từ thông không đổi.',v:false,
            e:'Sai: từ thông không đổi (ΔΦ = 0) thì không có suất điện động cảm ứng, dù từ trường mạnh.'}]}
    ]
  };
  window.LESSON.model={phi:phi,emf:emf};
})();
