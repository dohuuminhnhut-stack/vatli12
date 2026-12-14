/* PHẦN MÃ của bài 15 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-15.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 15 – Vật lí 12: Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
// Quy ước hình học (toạ độ vật lí): x sang phải, y lên trên, z hướng RA khỏi trang về phía người xem
//   (trên hình, trục z vẽ chéo xuống bên trái). ⊙ = ra khỏi trang (+z), ⊗ = vào trang (−z).
// Mô hình: từ trường đều B = (B, 0, 0) (từ cực N bên trái sang cực S bên phải). Đoạn dây nằm trong mặt phẳng trang,
//   chiều dòng điện hợp với trục x góc θ (ngược chiều kim đồng hồ): l = l(cosθ, sinθ, 0).
//   Lực từ F = I l × B ⇒ F_z = −B I l sinθ: θ ∈ (0°,180°) lực hướng vào trang, θ ∈ (180°,360°) lực hướng ra khỏi trang.
//   Độ lớn F = B I l sinα, α = góc giữa chiều dòng điện và B (α = θ nếu θ ≤ 180°, α = 360° − θ nếu θ > 180°).
(function(){
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function sig3(x){return String(Number(x.toPrecision(3))).replace('.',',')}
  var W=420,H=270,CX=210,CY=135;
  function force(s){            // vectơ lực (N) = I l × B, l tính bằng mét
    var th=s.th*Math.PI/180,lm=s.l/100;
    var l=[lm*Math.cos(th),lm*Math.sin(th),0],B=[s.B,0,0];
    var c=[l[1]*B[2]-l[2]*B[1],l[2]*B[0]-l[0]*B[2],l[0]*B[1]-l[1]*B[0]];
    return [s.I*c[0],s.I*c[1],s.I*c[2]];
  }
  function alpha(th){return th<=180?th:360-th}
  function fmag(s){var f=force(s);return Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2])}
  function f1(v){return v.toFixed(1)}
  function txt(x,y,t,anchor,size,extra){
    return '<text x="'+f1(x)+'" y="'+f1(y)+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||13)+'" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke">'+t+'</text>';
  }
  function head(x,y,ux,uy,len,cls,fill,extra){   // mũi tên tam giác, tip tại (x,y), hướng đơn vị màn hình (ux,uy)
    var qx=-uy,qy=ux,bx=x-ux*len,by=y-uy*len;
    return '<polygon class="'+(cls||'')+'" '+(extra||'')+' points="'+f1(x)+','+f1(y)+' '+f1(bx+qx*len*0.45)+','+f1(by+qy*len*0.45)+' '+f1(bx-qx*len*0.45)+','+f1(by-qy*len*0.45)+'" style="fill:'+fill+';stroke:var(--svg-stroke)" stroke-width="1"/>';
  }
  function svg(s,t){
    var th=s.th,tr=th*Math.PI/180,ux=Math.cos(tr),uy=-Math.sin(tr);   // hướng dòng điện trên màn hình
    var o='<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="8" style="fill:var(--paper);stroke:var(--svg-box)" stroke-width="2"/>';
    // nam châm
    o+='<rect x="14" y="36" width="52" height="170" rx="6" style="fill:var(--bad-bg);stroke:var(--svg-box)" stroke-width="2"/>'+txt(40,128,'N','middle',22,'font-weight="700"');
    o+='<rect x="354" y="36" width="52" height="170" rx="6" style="fill:var(--mem-bg);stroke:var(--svg-box)" stroke-width="2"/>'+txt(380,128,'S','middle',22,'font-weight="700"');
    // đường sức đều, hướng sang phải
    [58,96,174,212].forEach(function(y){
      o+='<line x1="68" y1="'+y+'" x2="340" y2="'+y+'" style="stroke:var(--svg-box)" stroke-width="1.6"/>'+head(352,y,1,0,9,'Bar','var(--svg-box)');
    });
    o+=txt(200,24,'B hướng sang phải (từ N sang S)','middle',13);
    // trục z (chéo): +z hướng ra phía người xem, vẽ xuống bên trái
    var zx=-0.7071,zy=0.7071;
    o+='<line x1="'+f1(CX)+'" y1="'+f1(CY)+'" x2="'+f1(CX+zx*95)+'" y2="'+f1(CY+zy*95)+'" style="stroke:var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>';
    o+='<line x1="'+f1(CX)+'" y1="'+f1(CY)+'" x2="'+f1(CX-zx*95)+'" y2="'+f1(CY-zy*95)+'" style="stroke:var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>';
    o+=txt(CX+zx*95+6,CY+zy*95+30,'+z: ra phía người xem','end',11);
    // dây dẫn
    var Lh=70;
    o+='<line class="wire" data-ux="'+Math.cos(tr).toFixed(4)+'" data-uy="'+Math.sin(tr).toFixed(4)+'" x1="'+f1(CX-ux*Lh)+'" y1="'+f1(CY-uy*Lh)+'" x2="'+f1(CX+ux*Lh)+'" y2="'+f1(CY+uy*Lh)+'" style="stroke:var(--accent)" stroke-width="7" stroke-linecap="round"/>';
    o+=head(CX+ux*(Lh+10),CY+uy*(Lh+10),ux,uy,12,'cur','var(--accent)','data-ux="'+Math.cos(tr).toFixed(4)+'" data-uy="'+Math.sin(tr).toFixed(4)+'"');
    o+=txt(CX+ux*(Lh+24)+(ux>=0?4:-4),CY+uy*(Lh+24)+4,'I',ux>=0?'start':'end',14,'font-weight="700"');
    // góc α giữa chiều dòng điện và B
    var al=alpha(th);
    if(al>0){
      var r=36,ex=CX+r*Math.cos(tr),ey=CY-r*Math.sin(tr),sw=th<=180?0:1;
      o+='<path d="M'+f1(CX+r)+' '+f1(CY)+' A'+r+' '+r+' 0 0 '+sw+' '+f1(ex)+' '+f1(ey)+'" fill="none" style="stroke:var(--svg-label)" stroke-width="1.5"/>';
      var mid=(th<=180?al/2:-al/2)*Math.PI/180;
      o+=txt(CX+(r+17)*Math.cos(mid),CY-(r+17)*Math.sin(mid)+5,'α','middle',14,'font-style="italic"');
    }
    // lực từ
    var f=force(s),F=fmag(s),fz=f[2];
    if(F>1e-9){
      var len=Math.max(14,120*F/1.25),sgn=fz>0?1:-1;   // fz>0: về phía người xem: vẽ chéo xuống trái
      var dx=zx*sgn,dy=zy*sgn,tx=CX+dx*len,ty=CY+dy*len;
      o+='<line x1="'+CX+'" y1="'+CY+'" x2="'+f1(tx-dx*8)+'" y2="'+f1(ty-dy*8)+'" style="stroke:var(--paper)" stroke-width="10" stroke-linecap="round"/>';
      o+='<line class="force" data-sx="'+(dx*len).toFixed(2)+'" data-sy="'+(dy*len).toFixed(2)+'" data-fz="'+fz.toFixed(6)+'" x1="'+CX+'" y1="'+CY+'" x2="'+f1(tx-dx*8)+'" y2="'+f1(ty-dy*8)+'" style="stroke:var(--bad)" stroke-width="6" stroke-linecap="round"/>';
      o+=head(tx,ty,dx,dy,15,'','var(--bad)');
      o+=txt(tx+(dx<0?-6:8),ty+(dy<0?-6:14),'F','middle',16,'font-weight="700"');
    }else{
      o+=txt(CX+8,CY+30,'F = 0','start',14,'font-weight="700"');
    }
    o+=txt(10,H-8,'Trục z chéo: xuống trái = ra khỏi trang (⊙); lên phải = vào trang (⊗)','start',11);
    return '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Đoạn dây dẫn mang dòng điện đặt trong từ trường đều giữa hai cực nam châm và lực từ tác dụng lên nó">'+o+'</svg>';
  }
  function out(s){
    var al=alpha(s.th),sn=Math.sin(al*Math.PI/180),F=fmag(s),f=force(s);
    var Fmax=s.B*s.I*s.l/100;
    var h='α = góc giữa chiều dòng điện và B = <b>'+al+'°</b>, sinα = '+dec(sn,3)+'.<br>';
    h+='B = '+dec(s.B,2)+' T, I = '+dec(s.I,1)+' A, l = '+s.l+' cm = '+dec(s.l/100,2)+' m.<br>';
    h+='F = B·I·l·sinα = <b>'+(F<1e-9?'0':sig3(F))+' N</b>';
    h+=' (cực đại có thể đạt ở B, I, l này: BIl = '+sig3(Fmax)+' N).<br>';
    if(F<1e-9)h+='Dây song song với đường sức từ: lực từ bằng không.';
    else h+='Lực từ vuông góc với mặt phẳng trang, hướng <b>'+(f[2]>0?'ra khỏi trang (⊙), về phía người xem':'vào trang (⊗), ra xa người xem')+'</b>.';
    return h;
  }
  window.LESSON={
    id:'VL12-B15', total:10, MINTH:9,
    title:'Bài 15: Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ',
    grade:'Chương 3. Từ trường',
    yccd:[
      "Định nghĩa được cảm ứng từ B, đơn vị cảm ứng từ.",
      "Nếu được đơn vị cơ bản, đơn vị dẫn xuất để đo các đại lượng từ.",
      "Thực hiện thí nghiệm để mô tả được hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường.",
      "Xác định được hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường.",
      "Vận dụng được biểu thức tính lực từ F = BILsin\uf061 và thực hành đo cảm ứng từ.",
      "Nêu được quy tắc bàn tay trái để xác định chiều phương và chiều của lực từ."],
    cond:'Từ trường đều B hướng sang phải (từ cực N bên trái sang cực S bên phải); đoạn dây nằm trong mặt phẳng trang. θ là góc đo ngược chiều kim đồng hồ từ hướng B tới chiều dòng điện; α là góc giữa chiều dòng điện và B (α = θ nếu θ ≤ 180°, α = 360° − θ nếu θ > 180°). Trục z hướng ra khỏi trang (⊙), vẽ chéo xuống bên trái. F = I l × B, F = BIl sinα, l đổi ra mét. Bỏ qua trọng lực.',
    closer:'Lực từ rất “khó tính”: chỉ chịu vuông góc với cả dòng điện lẫn từ trường, không bao giờ chịu đi cùng đường với ai.',
    lab:{
      sliders:[
        {k:'B',label:'Cảm ứng từ B (T)',min:0.05,max:0.5,step:0.05,val:0.3,fmt:function(v){return dec(v,2)+' T'}},
        {k:'I',label:'Cường độ dòng điện I (A)',min:0.5,max:5,step:0.5,val:3,fmt:function(v){return dec(v,1)+' A'}},
        {k:'l',label:'Chiều dài đoạn dây trong từ trường l (cm)',min:10,max:50,step:5,val:30,fmt:function(v){return v+' cm'}},
        {k:'th',label:'Góc θ từ hướng B tới chiều dòng điện (ngược chiều kim đồng hồ)',min:0,max:345,step:15,val:60,fmt:function(v){return v+'°'}}
      ],
      vb:'0 0 '+W+' '+H, anim:false, svg:svg, out:out
    },
    Q:[
      {t:'Dự đoán: đoạn dây thẳng mang dòng điện đặt trong từ trường đều. Giữ nguyên B, I và chiều dài l, chỉ quay đoạn dây (trong mặt phẳng chứa B) từ vị trí vuông góc với B sang vị trí song song với B. Độ lớn lực từ tác dụng lên dây sẽ thế nào?',
        o:['Tăng dần từ 0 tới giá trị cực đại, vì dây lại gần đường sức hơn',
           'Không đổi, vì B, I và l đều được giữ nguyên trong suốt quá trình',
           'Giảm dần xuống 0, vì dây song song với đường sức thì không chịu lực',
           'Đổi chiều liên tục nhưng giữ nguyên độ lớn như lúc đầu đã có'],c:2,
        h:'Thử kéo thanh góc θ ở nhiệm vụ 1: khi θ tiến về 0° thì F ra sao?',
        e:'F = BIl sinα với α là góc giữa dòng điện và B. Từ α = 90° về α = 0° thì sinα giảm từ 1 về 0, nên F giảm về 0.',
        r:{t:'Vì sao dây song song với đường sức từ thì không chịu lực từ?',
          o:['Vì khi đó dòng điện trong dây bị từ trường triệt tiêu hoàn toàn',
             'Vì lực từ chỉ phụ thuộc chiều dài dây trong từ trường, không phụ thuộc hướng',
             'Vì thành phần của B vuông góc với dây (B sinα) bằng 0 nên không có lực',
             'Vì thành phần của B dọc theo dây mới sinh lực và nó đang giảm về 0'],c:2}},
      {t:'Đoạn dây dài 20 cm mang dòng điện 5,0 A đặt vuông góc với các đường sức của từ trường đều, chịu lực từ có độ lớn 0,30 N. Cảm ứng từ của từ trường đó là:',
        o:['0,060 T','0,012 T','3,0×10^{-3} T','0,30 T'],c:3,
        h:'Với dây vuông góc đường sức: B = F/(Il). Nhớ đổi l ra mét.',
        e:'B = F/(Il) = 0,30/(5,0 × 0,20) = 0,30 T. Quên đổi cm ra m cho 3,0×10^{-3} T; quên nhân l cho 0,060 T; nhân với l rồi chia cho I (thay vì chia cho cả I và l) cho 0,012 T.'},
      {t:'Đơn vị cảm ứng từ tesla được định nghĩa qua 1 T = 1 N/(A·m). Biểu diễn qua các đơn vị cơ bản của SI (kg, m, s, A), 1 T bằng:',
        o:['1 kg·A·s^{-2}','1 kg·A^{-1}·s^{-2}','1 kg·m·A^{-1}·s^{-2}','1 kg·A^{-1}·s^{-1}'],c:1,
        h:'Viết 1 N = 1 kg·m/s² rồi chia cho A·m.',
        e:'1 T = 1 N/(A·m) = 1 (kg·m·s^{-2})/(A·m) = 1 kg·A^{-1}·s^{-2}. Tesla là đơn vị dẫn xuất, 1 N/(A·m) là một cách viết khác.'},
      {t:'Từ trường đều hướng sang phải trong mặt phẳng trang. Một đoạn dây nằm trong mặt phẳng trang có dòng điện chạy thẳng lên phía trên của trang. Lực từ tác dụng lên dây hướng:',
        o:['sang trái, ngược chiều với từ trường','lên trên, cùng chiều với dòng điện','vào trang, ra xa người xem (⊗)','ra khỏi trang, về phía người xem (⊙)'],c:2,
        h:'Tính F = I l × B: l hướng lên, B hướng sang phải. Hoặc dùng quy tắc bàn tay trái: B hướng vào lòng bàn tay, chiều từ cổ tay đến ngón tay là chiều dòng điện.',
        e:'Lấy x sang phải, y lên, z ra khỏi trang: l = ŷ, B = x̂ nên l × B = ŷ × x̂ = −ẑ, tức lực hướng vào trang. Lực luôn vuông góc với cả dòng điện lẫn từ trường.'}
    ],
    MS:[
      {t:'Nhiệm vụ 1: Từ trường hướng sang phải. Kéo thanh góc θ để lực từ có độ lớn lớn nhất có thể (với B, I, l đang đặt) và hướng RA XA người xem (vào trang).',
        start:{th:0},
        h:'Lực lớn nhất khi sinα = 1, tức dòng điện vuông góc với B. Có hai vị trí vuông góc (θ = 90° và 270°); chọn vị trí cho lực chéo lên bên phải.',
        ok:function(s){var f=force(s),F=fmag(s);return F>0&&Math.abs(Math.sin(s.th*Math.PI/180))>0.999&&f[2]<0},
        d:'Dòng điện hướng lên (θ = 90°): lực vuông góc với trang, hướng vào trang và có độ lớn cực đại BIl.',
        k:'Lực từ vuông góc với cả B lẫn dòng điện; chiều xác định bằng quy tắc bàn tay trái (hay F = I l × B). Độ lớn cực đại khi dây vuông góc với đường sức.'},
      {t:'Nhiệm vụ 2: Với dòng điện hợp với B góc α = 30° hoặc α = 150°, hãy chọn B, I, l (và θ) để lực từ có độ lớn khoảng 0,20 N (từ 0,19 N đến 0,21 N). Hãy tính trước F = BIl sinα rồi mới kéo.',
        start:{B:0.3,I:3,l:30,th:60},
        h:'sinα = 0,5 nên cần BIl = 0,40 N. Ví dụ B = 0,40 T, I = 2,0 A, l = 50 cm cho BIl = 0,40 N.',
        ok:function(s){var a=alpha(s.th),F=fmag(s);return (a===30||a===150)&&F>=0.19-1e-9&&F<=0.21+1e-9},
        d:'F = BIl sinα với sinα = 0,5.',
        k:'F = BIl sinα, l tính bằng mét. Cùng B, I, l mà đổi góc α thì F đổi theo sinα: α = 30° chỉ cho một nửa lực cực đại.'},
      {t:'Nhiệm vụ 3: Đặt dòng điện mạnh (từ 3 A trở lên), từ trường mạnh (từ 0,30 T trở lên), đoạn dây dài (từ 30 cm trở lên) nhưng lực từ vẫn bằng 0. Kéo thanh góc để làm được điều đó.',
        start:{B:0.4,I:4,l:40,th:90},
        h:'Lực từ chỉ bằng 0 khi sinα = 0: dây song song với đường sức từ.',
        ok:function(s){return s.B>=0.3-1e-9&&s.I>=3-1e-9&&s.l>=30&&fmag(s)<1e-9},
        d:'Dây song song với B (θ = 0° hoặc 180°): sinα = 0 nên F = 0 dù B, I, l đều lớn.',
        k:'Dòng điện và từ trường lớn chưa chắc có lực: nếu chiều dòng điện song song (hoặc ngược chiều) với B thì F = BIl sinα = 0.'}
    ],
    retest:function(){
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      var AL=[20,30,40,50,60,70],key='vl12:last:B15',last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      for(var tries=0;tries<200;tries++){
        var fam=Math.floor(Math.random()*3);
        var B=0.05*(2+Math.floor(Math.random()*15)), I=0.5*(2+Math.floor(Math.random()*19)), lcm=5*(2+Math.floor(Math.random()*11)), al=AL[Math.floor(Math.random()*AL.length)];
        var sn=Math.sin(al*Math.PI/180),cs=Math.cos(al*Math.PI/180),lm=lcm/100,F=null,ans,w,t,e,unit,name;
        if(fam===0){
          ans=B*I*lm*sn;w=[ans*100,B*I*lm*cs,B*I*lm];unit=' N';
          t='Đoạn dây dài '+lcm+' cm có dòng điện '+sig3(I)+' A chạy qua, đặt trong từ trường đều có cảm ứng từ '+sig3(B)+' T. Dòng điện hợp với đường sức từ góc '+al+'°. Độ lớn lực từ tác dụng lên đoạn dây là:';
          e='F = BIl sinα = '+sig3(B)+' × '+sig3(I)+' × '+sig3(lm)+' × sin'+al+'° = '+sig3(ans)+' N (l đổi ra mét, α là góc giữa dòng điện và B).';
        }else if(fam===1){
          F=Number((B*I*lm*sn).toPrecision(2));ans=F/(I*lm*sn);w=[ans/100,F/(I*lm*cs),F/(I*lm)];unit=' T';
          t='Đoạn dây dài '+lcm+' cm có dòng điện '+sig3(I)+' A, đặt trong từ trường đều, dòng điện hợp với đường sức góc '+al+'°. Lực từ tác dụng lên dây có độ lớn '+sig3(F)+' N. Cảm ứng từ của từ trường là:';
          e='B = F/(Il sinα) = '+sig3(F)+'/('+sig3(I)+' × '+sig3(lm)+' × sin'+al+'°) = '+sig3(ans)+' T.';
        }else{
          F=Number((B*I*lm*sn).toPrecision(2));ans=F/(B*lm*sn);w=[ans/100,F/(B*lm*cs),F/(B*lm)];unit=' A';
          t='Đoạn dây dài '+lcm+' cm đặt trong từ trường đều B = '+sig3(B)+' T, dòng điện trong dây hợp với đường sức góc '+al+'°. Lực từ tác dụng lên dây có độ lớn '+sig3(F)+' N. Cường độ dòng điện chạy trong dây là:';
          e='I = F/(Bl sinα) = '+sig3(F)+'/('+sig3(B)+' × '+sig3(lm)+' × sin'+al+'°) = '+sig3(ans)+' A.';
        }
        var all=[ans].concat(w),txts=all.map(function(v){return sig3(v)});
        var distinct=true;
        for(var i=0;i<4;i++)for(var j=i+1;j<4;j++)if(txts[i]===txts[j]||Math.abs(all[i]-all[j])/Math.max(all[i],all[j])<0.02)distinct=false;
        var id=fam+':'+B+':'+I+':'+lcm+':'+al;
        if(!distinct||id===last)continue;
        try{localStorage.setItem(key,id)}catch(e2){}
        var opts=shuffle(txts.map(function(s,k){return {s:s+unit,ok:k===0}}));
        return {t:t,o:opts.map(function(x){return x.s}),c:opts.map(function(x){return x.ok}).indexOf(true),
          meta:{fam:fam,B:B,I:I,lcm:lcm,al:al,F:F,ans:ans,wrong:w},
          h:'Dùng F = BIl sinα với α là góc giữa dòng điện và B, và đổi chiều dài ra mét.',e:e};
      }
    },
    TRAPS:[
      {t:'Bẫy 1: “Lực từ tác dụng lên dây cùng phương với đường sức từ.”',
        w:'Nhầm với lực điện, vốn cùng phương với điện trường.',
        f:'Lực từ vuông góc với cả đường sức từ lẫn chiều dòng điện, tức là vuông góc với mặt phẳng chứa chúng.'},
      {t:'Bẫy 2: “Dây song song với đường sức thì lực từ lớn nhất.”',
        w:'Nghĩ dây “nằm dọc theo” từ trường thì chịu tác dụng nhiều nhất.',
        f:'F = BIl sinα: song song (α = 0° hoặc 180°) thì F = 0; lực lớn nhất khi dây vuông góc đường sức (α = 90°).'},
      {t:'Bẫy 3: “Có thể thay l = 20 cm thẳng vào công thức, kết quả vẫn ra niutơn.”',
        w:'Quên rằng 1 T = 1 N/(A·m) dùng mét.',
        f:'Phải đổi l ra mét (20 cm = 0,20 m) thì F mới tính bằng N; để nguyên cm sẽ sai 100 lần.'},
      {t:'Bẫy 4: “Góc α trong F = BIl sinα là góc giữa lực từ và từ trường.”',
        w:'Thấy ba vectơ cùng xuất hiện nên chọn nhầm cặp.',
        f:'α là góc giữa chiều dòng điện (chiều đoạn dây) và vectơ cảm ứng từ B. Lực từ luôn vuông góc với cả hai.'}
    ],
    MORE:[
      'Cảm ứng từ cỡ 5×10^{-5} T ở mặt đất (từ trường Trái Đất); nam châm tủ lạnh cỡ vài mT; nam châm thường dùng trong phòng thí nghiệm cỡ 0,01 T đến 1 T; máy chụp cộng hưởng từ (MRI) cỡ 1,5 T đến 3 T.',
      'Một đơn vị cũ còn gặp là gauss: 1 G = 10^{-4} T. Từ trường Trái Đất khoảng 0,5 G.',
      'Động cơ điện hoạt động nhờ lực từ tác dụng lên các khung dây có dòng điện đặt trong từ trường của nam châm.'],
    TF:[
      {t:'Câu 1. Về cảm ứng từ và lực từ:',
        s:[{t:'Cảm ứng từ B là đại lượng vectơ đặc trưng cho từ trường về phương diện tác dụng lực; đơn vị của B là tesla (T).',v:true,
            e:'Ý này đúng: B có hướng và độ lớn, đo bằng tesla; 1 T = 1 N/(A·m).'},
           {t:'Lực từ tác dụng lên đoạn dây có dòng điện luôn cùng phương với đường sức từ.',v:false,
            e:'Sai: lực từ vuông góc với đường sức từ và vuông góc với dây.'},
           {t:'Lực từ có độ lớn cực đại khi dây vuông góc với đường sức từ và bằng không khi dây song song với đường sức từ.',v:true,
            e:'Ý này đúng: F = BIl sinα, sinα = 1 khi α = 90° và sinα = 0 khi α = 0° hoặc 180°.'},
           {t:'Đảo chiều dòng điện (giữ nguyên B) thì độ lớn lực từ đổi còn chiều lực vẫn như cũ.',v:false,
            e:'Sai: đảo chiều dòng điện thì lực từ đổi chiều, độ lớn không đổi (vì sinα không đổi).'}]},
      {t:'Câu 2. Đoạn dây dài 20 cm có dòng điện 5,0 A, đặt trong từ trường đều B = 0,40 T:',
        s:[{t:'Khi dây vuông góc với đường sức từ, lực từ có độ lớn 0,40 N.',v:true,
            e:'Ý này đúng: F = 0,40 × 5,0 × 0,20 × sin90° = 0,40 N.'},
           {t:'Khi dây hợp với đường sức từ góc 30°, lực từ có độ lớn khoảng 0,35 N.',v:false,
            e:'Sai: F = BIl sin30° = 0,20 N. Giá trị 0,35 N có được do nhầm dùng cos30°.'},
           {t:'Khi dây hợp với đường sức từ góc 30°, nếu tăng gấp đôi cường độ dòng điện thì lực từ tăng gấp đôi.',v:true,
            e:'Ý này đúng: F tỉ lệ thuận với I (B, l, α giữ nguyên).'},
           {t:'Khi dây song song với đường sức từ, lực từ vẫn có độ lớn 0,40 N vì B, I, l không đổi.',v:false,
            e:'Sai: sinα = 0 nên F = 0.'}]}
    ]
  };
  window.LESSON.model={force:force,alpha:alpha,fmag:fmag};
})();
