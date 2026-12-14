/* PHẦN MÃ của bài 14 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-14.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 14 – Vật lí 12: Từ trường
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>)
// Quy ước hình học (toạ độ vật lí): x sang phải, y lên trên, z hướng RA khỏi trang về phía người xem.
//   ⊙ = hướng ra khỏi trang (+z), ⊗ = hướng vào trang (−z).
// Mô hình từ trường (định tính, đơn vị tuỳ ý):
//   * Dây thẳng rất dài dọc trục z, dòng I > 0 hướng +z: B tỉ lệ (−y, x)/(x²+y²) (quy tắc nắm tay phải).
//   * Ống dây 12 vòng, trục dọc theo x, bán kính 1,25 đơn vị: cộng từ trường 12 vòng dây tròn (tích phân số theo dl × r).
//     I > 0: dòng ở dây phía trên ống (y > 0) hướng +z (⊙), dây phía dưới hướng −z (⊗); khi đó B trong lòng ống hướng +x.
(function(){
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  var W=420,H=270,CX=210,CY=135,U=28;
  var SR=1.25, SX=[], NSEG=48, SLEN=3;
  for(var i=0;i<12;i++)SX.push(-2.75+0.5*i);

  // ---------- Từ trường (I = +1) ----------
  function bSol(x,y){
    var bx=0,by=0,dth=2*Math.PI/NSEG;
    for(var j=0;j<SX.length;j++){
      var dx=x-SX[j];
      for(var k=0;k<NSEG;k++){
        var th=(k+0.5)*dth,c=Math.cos(th),s=Math.sin(th);
        var ry=y-SR*c, rz=-SR*s, rho2=dx*dx+ry*ry+rz*rz, r3=rho2*Math.sqrt(rho2);
        bx+=(SR-y*c)/r3*SR*dth;
        by+=c*dx/r3*SR*dth;
      }
    }
    return [bx,by];
  }
  function bWire(x,y){var r2=x*x+y*y;return [-y/r2,x/r2]}
  function field(src,x,y){return src===1?bWire(x,y):bSol(x,y)}
  // vectơ B (toạ độ vật lí) cho dòng I (có dấu); null nếu không có từ trường hoặc đúng tại dây
  function Bvec(src,I,x,y){
    if(I===0)return null;
    if(src===1&&x===0&&y===0)return null;
    var b=field(src,x,y);return [b[0]*I,b[1]*I];
  }
  var REF1=1*5, REF2=null;
  function ref2(){if(REF2===null){var b=bSol(0,0);REF2=Math.sqrt(b[0]*b[0]+b[1]*b[1])*5}return REF2}
  // độ mạnh tương đối: dây thẳng so với điểm cách dây 1 đơn vị khi I = 5 A; ống dây so với tâm ống khi I = 5 A
  function rel(src,I,x,y){
    var b=Bvec(src,I,x,y);if(!b)return null;
    return Math.sqrt(b[0]*b[0]+b[1]*b[1])/(src===1?REF1:ref2());
  }
  function dirOf(src,I,x,y){
    var b=Bvec(src,I,x,y);if(!b)return null;
    var m=Math.sqrt(b[0]*b[0]+b[1]*b[1]);return [b[0]/m,b[1]/m];
  }
  function dirName(d){
    var a=Math.atan2(d[1],d[0])*180/Math.PI;if(a<0)a+=360;
    var names=['sang phải','chếch lên bên phải','lên trên','chếch lên bên trái','sang trái','chếch xuống bên trái','xuống dưới','chếch xuống bên phải'];
    return names[Math.round(a/45)%8];
  }

  // ---------- Đường sức của ống dây (tính một lần, I > 0) ----------
  var SOLLINES=null;
  function nearWire(x,y){
    for(var j=0;j<SX.length;j++){
      var dx=x-SX[j];
      if(dx*dx+(y-SR)*(y-SR)<0.01||dx*dx+(y+SR)*(y+SR)<0.01)return true;
    }
    return false;
  }
  function trace(x0,y0,dir){
    var pts=[[x0,y0]],x=x0,y=y0,h=0.07,n=0;
    function f(a,b){var v=bSol(a,b),m=Math.sqrt(v[0]*v[0]+v[1]*v[1]);return [dir*v[0]/m,dir*v[1]/m]}
    while(n++<900){
      var k1=f(x,y),k2=f(x+h/2*k1[0],y+h/2*k1[1]),k3=f(x+h/2*k2[0],y+h/2*k2[1]),k4=f(x+h*k3[0],y+h*k3[1]);
      x+=h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);y+=h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);
      if(Math.abs(x)>7||Math.abs(y)>3.45)break;
      if(nearWire(x,y))break;
      pts.push([x,y]);
      if(n>60){var ex=x-x0,ey=y-y0;if(ex*ex+ey*ey<0.012)break}
    }
    return pts;
  }
  function solLines(){
    if(SOLLINES)return SOLLINES;
    var seeds=[[0,0],[0,0.4],[0,-0.4],[0,0.75],[0,-0.75],[0,3.1],[0,-3.1]];
    SOLLINES=seeds.map(function(sd){
      var back=trace(sd[0],sd[1],-1).reverse(), fwd=trace(sd[0],sd[1],1);
      var pts=back.concat(fwd.slice(1)), i0=back.length-1;
      var marks=[i0];
      var iw=i0+Math.floor((pts.length-1-i0)*0.55);if(iw>i0+6)marks.push(iw);
      return {pts:pts,marks:marks};
    });
    return SOLLINES;
  }
  function P(x,y){return [CX+U*x,CY-U*y]}
  function f1(v){return v.toFixed(1)}
  // mũi tên trên đường sức: (x,y) vị trí vật lí, (ux,uy) hướng đơn vị vật lí
  function arrow(x,y,ux,uy,cls){
    var p=P(x,y),dx=ux,dy=-uy,qx=-dy,qy=dx;
    var tip=[p[0]+dx*7,p[1]+dy*7],b1=[p[0]-dx*5+qx*4.5,p[1]-dy*5+qy*4.5],b2=[p[0]-dx*5-qx*4.5,p[1]-dy*5-qy*4.5];
    return '<polygon class="'+cls+'" points="'+f1(tip[0])+','+f1(tip[1])+' '+f1(b1[0])+','+f1(b1[1])+' '+f1(b2[0])+','+f1(b2[1])+
      '" data-x="'+x.toFixed(3)+'" data-y="'+y.toFixed(3)+'" data-ux="'+ux.toFixed(4)+'" data-uy="'+uy.toFixed(4)+'" style="fill:var(--svg-box);stroke:var(--svg-stroke)" stroke-width="1"/>';
  }
  // dấu ⊙ (ra) hoặc ⊗ (vào) tại vị trí vật lí (x,y)
  function sym(x,y,out,r,cls){
    var p=P(x,y),g='<g class="'+cls+'" data-out="'+(out?1:0)+'" data-x="'+x+'" data-y="'+y+'">';
    g+='<circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="'+r+'" style="fill:var(--card);stroke:var(--svg-label)" stroke-width="1.6"/>';
    if(out)g+='<circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="'+(r*0.35).toFixed(1)+'" style="fill:var(--svg-label)"/>';
    else{var d=r*0.62;g+='<path d="M'+f1(p[0]-d)+' '+f1(p[1]-d)+'L'+f1(p[0]+d)+' '+f1(p[1]+d)+'M'+f1(p[0]-d)+' '+f1(p[1]+d)+'L'+f1(p[0]+d)+' '+f1(p[1]-d)+'" style="stroke:var(--svg-label)" stroke-width="1.8"/>'}
    return g+'</g>';
  }
  function needle(x,y,d){
    var p=P(x,y),dx=d[0],dy=-d[1],qx=-dy,qy=dx,L=14,Wd=5;
    var g='<g class="needle" data-px="'+x+'" data-py="'+y+'" data-dx="'+dx.toFixed(4)+'" data-dy="'+dy.toFixed(4)+'">';
    g+='<circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="18" style="fill:var(--card);stroke:var(--svg-box)" stroke-width="1" opacity=".85"/>';
    g+='<polygon points="'+f1(p[0]+dx*L)+','+f1(p[1]+dy*L)+' '+f1(p[0]+qx*Wd)+','+f1(p[1]+qy*Wd)+' '+f1(p[0]-qx*Wd)+','+f1(p[1]-qy*Wd)+'" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="1"/>';
    g+='<polygon points="'+f1(p[0]-dx*L)+','+f1(p[1]-dy*L)+' '+f1(p[0]+qx*Wd)+','+f1(p[1]+qy*Wd)+' '+f1(p[0]-qx*Wd)+','+f1(p[1]-qy*Wd)+'" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="1"/>';
    g+='<circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="2" style="fill:var(--svg-stroke)"/>';
    return g+'</g>';
  }
  function label(x,y,txt,anchor,size,extra){
    return '<text x="'+f1(x)+'" y="'+f1(y)+'" text-anchor="'+(anchor||'start')+'" font-size="'+(size||12)+'" '+(extra||'')+' style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3.5" paint-order="stroke">'+txt+'</text>';
  }
  var RADII=[0.8,1.16,1.68,2.4,3.5,5.1];   // bán kính tăng theo cấp số nhân: đường sức thưa dần khi ra xa dây

  function svg(s,t){
    var o='<defs><clipPath id="cl"><rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="8"/></clipPath></defs>';
    o+='<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" rx="8" style="fill:var(--paper);stroke:var(--svg-box)" stroke-width="2"/>';
    o+='<g clip-path="url(#cl)">';
    var I=s.I, sg=I>0?1:-1;
    if(s.src===1){
      var c0=P(0,0);
      if(I!==0){
        RADII.forEach(function(r,k){
          o+='<circle cx="'+c0[0]+'" cy="'+c0[1]+'" r="'+(r*U).toFixed(1)+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.6" opacity=".9"/>';
          var angs=r>3.4?[0,180]:[45,225];
          angs.forEach(function(a){
            var ar=a*Math.PI/180,x=r*Math.cos(ar),y=r*Math.sin(ar),d=dirOf(1,I,x,y);
            o+=arrow(x,y,d[0],d[1],'ar');
          });
        });
      }
      o+=sym(0,0,I>=0,11,'wire');
      if(I===0)o+=label(c0[0],c0[1]-20,'I = 0',  'middle',13);
    }else{
      var L=solLines();
      o+='<rect x="'+f1(P(-SLEN,SR)[0])+'" y="'+f1(P(0,SR)[1])+'" width="'+(2*SLEN*U)+'" height="'+(2*SR*U).toFixed(1)+'" rx="4" style="fill:none;stroke:var(--svg-box)" stroke-width="1" stroke-dasharray="4 3" opacity=".7"/>';
      if(I!==0){
        L.forEach(function(ln){
          o+='<polyline points="'+ln.pts.map(function(q){var p=P(q[0],q[1]);return f1(p[0])+','+f1(p[1])}).join(' ')+'" fill="none" style="stroke:var(--svg-box)" stroke-width="1.5" opacity=".9"/>';
          ln.marks.forEach(function(i){
            var a=ln.pts[Math.max(0,i-1)],b=ln.pts[Math.min(ln.pts.length-1,i+1)],ux=b[0]-a[0],uy=b[1]-a[1],m=Math.sqrt(ux*ux+uy*uy);
            o+=arrow(ln.pts[i][0],ln.pts[i][1],sg*ux/m,sg*uy/m,'ar');
          });
        });
      }
      SX.forEach(function(x){o+=sym(x,SR,I>=0,7,'turn')+sym(x,-SR,I<0,7,'turn')});
      if(I!==0){
        var nx=sg>0?SLEN+0.55:-SLEN-0.55;
        o+=label(P(nx,0)[0],P(nx,0)[1]-8,'N','middle',14,'font-weight="700"');
        o+=label(P(-nx,0)[0],P(-nx,0)[1]-8,'S','middle',14,'font-weight="700"');
      }
    }
    // kim nam châm thử
    var d=dirOf(s.src,I,s.px,s.py), pp=P(s.px,s.py);
    if(d)o+=needle(s.px,s.py,d);
    else{o+='<circle cx="'+f1(pp[0])+'" cy="'+f1(pp[1])+'" r="14" style="fill:none;stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="3 3"/>'}
    o+='</g>';
    o+=label(10,H-9,'Đầu đỏ của kim = cực Bắc, chỉ chiều đường sức · ⊙ ra khỏi trang · ⊗ vào trang','start',11);
    return '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Đường sức từ và kim nam châm thử quanh dây thẳng hoặc ống dây">'+o+'</svg>';
  }

  function out(s){
    var I=s.I,b=Bvec(s.src,I,s.px,s.py);
    var nm=s.src===1?'dây thẳng dài, vuông góc với trang':'ống dây 12 vòng, trục nằm ngang';
    var sd=I>0?(s.src===1?'⊙ (ra khỏi trang)':'⊙ ở dây phía trên, ⊗ ở dây phía dưới'):I<0?(s.src===1?'⊗ (vào trang)':'⊗ ở dây phía trên, ⊙ ở dây phía dưới'):'không có dòng điện';
    var h='<b>'+nm+'</b>, I = '+Math.abs(I)+' A, '+sd+'.<br>';
    if(I===0)return h+'Không có dòng điện nên không có từ trường: kim không bị quay theo hướng nào do dòng điện.';
    if(!b)return h+'Kim đặt đúng tại dây: tại điểm này không xác định chiều đường sức; hãy dời kim ra khỏi dây.';
    var d=dirOf(s.src,I,s.px,s.py),r=rel(s.src,I,s.px,s.py);
    h+='Kim tại (x = '+s.px+'; y = '+dec(s.py,1)+'): cực Bắc của kim chỉ <b>'+dirName(d)+'</b>.<br>';
    h+='Độ mạnh tương đối của từ trường tại kim: <b>'+Math.round(r*100)+'%</b> ('+(s.src===1?'mốc 100% là điểm cách dây 1 đơn vị khi I = 5 A':'mốc 100% là tâm ống dây khi I = 5 A')+').';
    if(s.src===2)h+='<br>Đầu bên '+(I>0?'phải':'trái')+' của ống dây là cực Bắc.';
    return h;
  }

  window.LESSON={
    id:'VL12-B14', total:10, MINTH:9,
    title:'Bài 14: Từ trường',
    grade:'Chương 3. Từ trường',
    yccd:[
      "Nêu được khái niệm từ trường, tính chất của từ trường, tương tác từ.",
      "Mô tả được từ phổ, đường sức từ trong một số trường hợp đơn giản.",
      "Vận dụng được quy tắc bàn tay phải xác định được chiều đường từ trong một số trường hợp đơn giản.",
      "Thực hiện thí nghiệm tạo ra được các đường sức từ bằng các dụng cụ đơn giản.",
      "Thiết kế và thực hiện được mô hình chuông điện đơn giản."],
    cond:'Mô hình định tính: kim nam châm thử rất nhỏ, bỏ qua từ trường Trái Đất. Trục z hướng ra khỏi trang; ⊙ là ra khỏi trang, ⊗ là vào trang. Dòng I > 0: ở dây thẳng là ⊙; ở ống dây là ⊙ ở dây phía trên ống và ⊗ ở dây phía dưới. Độ mạnh chỉ là tương đối, tính bằng mô hình số.',
    closer:'Kim nam châm không bao giờ chỉ thẳng vào dây: nó chỉ chịu đi vòng quanh, giống như cả lớp đi chơi vòng quanh sân trường.',
    lab:{
      sliders:[
        {k:'src',label:'Nguồn từ trường',min:1,max:2,step:1,val:1,fmt:function(v){return v===1?'dây thẳng dài':'ống dây'}},
        {k:'I',label:'Dòng điện I (dấu + là ⊙ ở dây thẳng, hoặc ⊙ ở dây phía trên ống)',min:-5,max:5,step:1,val:3,
          fmt:function(v){return (v>0?'+':v<0?'−':'')+Math.abs(v)+' A'}},
        {k:'px',label:'Vị trí kim: x (sang phải là dương)',min:-6,max:6,step:1,val:2,fmt:function(v){return String(v)}},
        {k:'py',label:'Vị trí kim: y (lên trên là dương)',min:-3,max:3,step:0.5,val:1,fmt:function(v){return dec(v,1)}}
      ],
      vb:'0 0 '+W+' '+H, anim:false,
      svg:svg, out:out
    },
    Q:[
      {t:'Dự đoán: dây dẫn thẳng đứng, rất dài, xuyên qua mặt bàn ngang. Các kim nam châm nhỏ đặt trên bàn, cách đều dây, ban đầu chỉ hướng Bắc–Nam. Cho dòng điện đủ mạnh chạy qua dây (khi đó bỏ qua từ trường Trái Đất). Các kim sẽ nằm theo hướng nào?',
        o:['Vẫn chỉ hướng Bắc–Nam, vì dòng điện không tác dụng lực lên kim nam châm',
           'Quay thẳng về phía dây, theo phương bán kính, như bị dây hút lại gần',
           'Nằm theo phương tiếp tuyến với đường tròn tâm trên dây, cùng chiều quay',
           'Nằm song song với dây, tức là hướng thẳng đứng lên hoặc xuống dưới'],c:2,
        h:'Nhìn kim ở nhiệm vụ 1: kim có chỉ thẳng vào dây hay chỉ vuông góc với đường nối kim và dây?',
        e:'Dòng điện sinh ra từ trường quanh dây; đường sức là những đường tròn có tâm trên dây, nằm trong mặt phẳng vuông góc với dây. Kim nằm theo tiếp tuyến của đường sức tại chỗ đặt.',
        r:{t:'Vì sao các kim bị quay khỏi hướng Bắc–Nam?',
          o:['Dây nóng lên khi có dòng điện nên không khí đối lưu làm kim quay',
             'Dòng điện sinh ra từ trường quanh dây; kim nằm dọc theo đường sức tại đó',
             'Dây trở thành thanh nam châm thẳng đứng và hút kim về phía nó',
             'Dòng điện làm kim nhiễm điện nên chịu lực tĩnh điện của dây'],c:1}},
      {t:'Phát biểu nào sau đây đúng về đường sức từ của một nam châm thẳng?',
        o:['Là đường cong khép kín; bên ngoài nam châm đi ra từ cực Bắc, vào cực Nam',
           'Là đường hở: xuất phát từ cực Bắc rồi kết thúc ngay tại cực Nam của nam châm',
           'Bên ngoài nam châm đi ra từ cực Nam, đi vào cực Bắc rồi khép kín qua nam châm',
           'Có thể cắt nhau tại hai cực, nơi từ trường của nam châm mạnh nhất'],c:0,
        h:'Nhớ lại từ phổ của nam châm thẳng: các đường mạt sắt có bị đứt giữa nam châm không?',
        e:'Đường sức từ là những đường khép kín, không cắt nhau. Bên ngoài nam châm chúng đi ra từ cực Bắc vào cực Nam; bên trong nam châm chúng đi từ cực Nam sang cực Bắc.'},
      {t:'Ống dây có trục nằm ngang. Nhìn từ phía trước, dòng điện ở phần dây quấn phía trước (gần người nhìn) chạy từ trên xuống dưới. Đầu nào của ống dây là cực Bắc?',
        o:['Cả hai đầu đều là cực Bắc, vì dòng điện đi qua cả hai đầu ống dây',
           'Đầu bên trái, vì đường sức trong lòng ống hướng sang bên trái',
           'Không đầu nào, vì ống dây không phải là nam châm vĩnh cửu',
           'Đầu bên phải, vì đường sức trong lòng ống hướng sang bên phải'],c:3,
        h:'Khum bàn tay phải sao cho các ngón tay theo chiều dòng điện; ngón cái choãi ra chỉ chiều nào?',
        e:'Quy tắc nắm tay phải cho ống dây: các ngón tay khum theo chiều dòng điện thì ngón cái chỉ chiều đường sức trong lòng ống. Dòng phía trước đi xuống nên ngón cái chỉ sang phải: đường sức đi ra ở đầu bên phải, đó là cực Bắc.'},
      {t:'Dây dẫn thẳng đứng có dòng điện hướng từ dưới lên trên. Nhìn từ trên xuống, các đường sức từ quanh dây có dạng nào?',
        o:['Những tia thẳng, hướng ra xa dây theo mọi phương',
           'Những đường tròn có tâm trên dây, ngược chiều kim đồng hồ',
           'Những đường tròn có tâm trên dây, cùng chiều kim đồng hồ',
           'Những đường thẳng song song với dây, hướng thẳng đứng lên trên'],c:1,
        h:'Nắm bàn tay phải: ngón cái theo chiều dòng điện (lên trên), bốn ngón còn lại khum theo chiều nào khi nhìn từ trên xuống?',
        e:'Ngón cái chỉ lên (chiều dòng điện) thì các ngón khum chỉ chiều đường sức: nhìn từ trên xuống, đó là chiều ngược chiều kim đồng hồ.'}
    ],
    MS:[
      {t:'Nhiệm vụ 1: Chọn dây thẳng, đặt kim ngay phía trên dây (x = 0, y > 0). Kéo thanh dòng điện để cực Bắc của kim chỉ sang PHẢI, với dòng đủ mạnh (từ 3 A trở lên).',
        start:{src:1,I:3,px:0,py:2},
        h:'Kim ở phía trên dây: tìm chiều dòng điện (⊙ hay ⊗) sao cho đường sức tại đó hướng sang phải. Nắm bàn tay phải: ngón cái theo chiều dòng điện.',
        ok:function(s){var d=dirOf(s.src,s.I,s.px,s.py);return s.src===1&&s.px===0&&s.py>0&&Math.abs(s.I)>=3&&!!d&&d[0]>0.99},
        d:'Dòng điện vào trang (⊗): đường sức quay cùng chiều kim đồng hồ, nên ở phía trên dây kim chỉ sang phải.',
        k:'Quy tắc nắm tay phải cho dây thẳng: ngón cái chỉ chiều dòng điện, các ngón khum chỉ chiều đường sức. Đường sức là những đường tròn tâm trên dây; kim nằm theo tiếp tuyến của đường tròn đó.'},
      {t:'Nhiệm vụ 2: Chọn ống dây và đặt kim trong lòng ống (x từ −2 đến 2, y từ −0,5 đến 0,5). Kéo dòng điện sao cho kim chỉ sang PHẢI (dòng từ 3 A trở lên) và để ý đầu nào của ống thành cực Bắc.',
        start:{src:2,I:-3,px:0,py:0},
        h:'Dòng ở dây phía trên ống là ⊙ (ra khỏi trang), ở dây phía dưới là ⊗. Khum bàn tay phải theo chiều dòng điện trong các vòng dây rồi xem ngón cái chỉ đâu.',
        ok:function(s){var d=dirOf(s.src,s.I,s.px,s.py);return s.src===2&&Math.abs(s.px)<=2&&Math.abs(s.py)<=0.5&&Math.abs(s.I)>=3&&!!d&&d[0]>0.99},
        d:'Trong lòng ống kim chỉ sang phải; đường sức đi ra ở đầu bên phải nên đầu đó là cực Bắc.',
        k:'Ống dây có dòng điện hoạt động như nam châm thẳng. Quy tắc nắm tay phải: các ngón khum theo chiều dòng điện thì ngón cái chỉ chiều đường sức trong lòng ống, tức là chỉ về cực Bắc của ống.'},
      {t:'Nhiệm vụ 3: Giữ dòng điện lớn nhất (5 A, chiều tuỳ ý). Dời kim ra xa nguồn tới nơi từ trường chỉ còn dưới 23% mốc ghi ở phần số liệu, nơi các đường sức vẽ thưa.',
        start:{src:1,I:5,px:1,py:0},
        h:'Ở dây thẳng, các đường tròn càng ra xa càng thưa. Thử đưa kim ra xa nguồn theo trục x hoặc y.',
        ok:function(s){var r=rel(s.src,s.I,s.px,s.py);return Math.abs(s.I)===5&&r!==null&&r<0.23},
        d:'Xa nguồn, đường sức thưa và từ trường yếu.',
        k:'Nơi các đường sức vẽ mau (dày) thì từ trường mạnh, nơi thưa thì từ trường yếu. Càng xa dòng điện, từ trường càng yếu.'}
    ],
    retest:function(){
      function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
      var key='vl12:last:B14',last='';
      try{last=localStorage.getItem(key)||''}catch(e){}
      var fam,sign,pi,fr,dn,id,tries=0;
      do{
        fam=Math.random()<0.65?1:2;
        sign=Math.random()<0.5?1:-1;pi=Math.floor(Math.random()*4);
        fr=Math.random()<0.5?'trước':'sau';dn=Math.random()<0.5?'xuống':'lên';
        id=fam===1?('1:'+sign+':'+pi):('2:'+fr+':'+dn);
      }while(id===last&&++tries<20);
      try{localStorage.setItem(key,id)}catch(e){}
      var I=1+Math.floor(Math.random()*9), dcm=2+Math.floor(Math.random()*9);
      if(fam===1){
        var POS=[[1,0],[0,1],[-1,0],[0,-1]];
        var B=[sign*(-POS[pi][1]),sign*POS[pi][0]];   // B ∝ I ẑ × r̂ = I(−y, x)
        var asPage=Math.random()<0.5, t,names,e;
        if(asPage){
          var pn=['bên phải','phía trên','bên trái','phía dưới'];
          t='Dây thẳng rất dài vuông góc với mặt phẳng trang, có dòng điện '+I+' A chạy '+(sign>0?'ra khỏi trang (⊙)':'vào trang (⊗)')+'. Kim nam châm nhỏ đặt trong mặt phẳng trang, '+pn[pi]+' dây và cách dây '+dcm+' cm. Cực Bắc của kim chỉ về hướng nào trên trang?';
          names=['sang phải','lên trên','sang trái','xuống dưới'];
          e='Nắm bàn tay phải: ngón cái theo chiều dòng điện ('+(sign>0?'ra khỏi trang':'vào trang')+') thì đường sức quay '+(sign>0?'ngược':'cùng')+' chiều kim đồng hồ. Kim '+pn[pi]+' dây nằm theo tiếp tuyến, cực Bắc chỉ '+dirNm(B,names)+'. Cường độ dòng điện và khoảng cách chỉ ảnh hưởng độ mạnh, không đổi chiều.';
        }else{
          var pn2=['phía Đông','phía Bắc','phía Tây','phía Nam'];
          t='Dây thẳng đứng, rất dài, xuyên qua mặt bàn ngang, có dòng điện '+I+' A chạy từ '+(sign>0?'dưới lên trên':'trên xuống dưới')+'. Kim nam châm nhỏ đặt trên bàn, '+pn2[pi]+' dây và cách dây '+dcm+' cm. Nhìn từ trên xuống (phía trên trang là hướng Bắc, bên phải là hướng Đông), cực Bắc của kim chỉ về hướng nào?';
          names=['hướng Đông','hướng Bắc','hướng Tây','hướng Nam'];
          e='Nhìn từ trên xuống, dòng điện chạy '+(sign>0?'lên (về phía người nhìn)':'xuống (ra xa người nhìn)')+' nên đường sức quay '+(sign>0?'ngược':'cùng')+' chiều kim đồng hồ. Kim '+pn2[pi]+' dây nằm theo tiếp tuyến, cực Bắc chỉ '+dirNm(B,names)+'.';
        }
        var ans=dirNm(B,names), wrong=[], opp=dirNm([-B[0],-B[1]],names);
        // ba đáp án nhiễu: ngược chiều (dùng nhầm tay trái), hai hướng bán kính (nhầm tiếp tuyến với bán kính)
        names.forEach(function(n){if(n!==ans)wrong.push(n)});
        var opts=shuffle([ans].concat(wrong));
        return {t:t,o:opts,c:opts.indexOf(ans),meta:{fam:1,sign:sign,pos:pi,page:asPage,I:I,d:dcm,B:B,ans:ans,opp:opp},
          h:'Nắm bàn tay phải: ngón cái chỉ chiều dòng điện, các ngón khum chỉ chiều đường sức. Kim nằm theo tiếp tuyến của đường tròn quanh dây, không chỉ vào dây.',e:e};
      }
      // họ 2: ống dây, trục nằm ngang
      // dòng ở dây phía trước chạy xuống ⇒ B trong lòng ống hướng sang phải (+x); phía sau thì ngược lại
      var frontDown=(fr==='trước')?(dn==='xuống'):(dn==='lên');
      var bx=frontDown?1:-1;
      var side=function(x){return x>0?'phải':'trái'};
      var good='cực Bắc ở đầu bên '+side(bx)+'; trong lòng ống đường sức hướng sang '+side(bx);
      var o2=[good,
        'cực Bắc ở đầu bên '+side(-bx)+'; trong lòng ống đường sức hướng sang '+side(-bx),
        'cực Bắc ở đầu bên '+side(bx)+'; trong lòng ống đường sức hướng sang '+side(-bx),
        'cực Bắc ở đầu bên '+side(-bx)+'; trong lòng ống đường sức hướng sang '+side(bx)];
      var opts2=shuffle(o2.slice());
      var turns=200*(1+Math.floor(Math.random()*5));
      var t2='Ống dây '+turns+' vòng có trục nằm ngang, dòng điện '+(1+Math.floor(Math.random()*5))+' A chạy trong các vòng dây. Nhìn từ phía trước, phần dây quấn phía '+fr+' (phía '+(fr==='trước'?'gần':'xa')+' người nhìn) có dòng điện chạy từ '+(dn==='xuống'?'trên xuống dưới':'dưới lên trên')+'. Kết luận nào đúng?';
      var e2='Phần dây phía '+fr+' đi '+dn+' nên phần dây phía '+(fr==='trước'?'sau':'trước')+' đi '+(dn==='xuống'?'lên':'xuống')+'; ở phía trước dòng điện '+(frontDown?'đi xuống':'đi lên')+'. Khum bàn tay phải theo chiều dòng điện: ngón cái chỉ sang '+side(bx)+', đó là chiều đường sức trong lòng ống và là đầu cực Bắc (nơi đường sức đi ra).';
      return {t:t2,o:opts2,c:opts2.indexOf(good),meta:{fam:2,front:fr,dn:dn,frontDown:frontDown,bx:bx,good:good},
        h:'Xác định chiều dòng điện ở phía trước, khum bàn tay phải theo chiều đó; ngón cái chỉ chiều đường sức trong lòng ống, cũng là phía cực Bắc.',e:e2};
      function dirNm(B,names){
        if(B[0]>0)return names[0];if(B[1]>0)return names[1];if(B[0]<0)return names[2];return names[3];
      }
    },
    TRAPS:[
      {t:'Bẫy 1: “Đường sức từ xuất phát từ cực Bắc rồi kết thúc ở cực Nam, giống đường sức điện.”',
        w:'Nhớ đường sức điện đi ra từ điện tích dương và kết thúc ở điện tích âm, nên áp dụng sang từ trường.',
        f:'Đường sức từ là những đường khép kín: bên ngoài nam châm đi từ cực Bắc đến cực Nam, bên trong nam châm đi tiếp từ cực Nam sang cực Bắc.'},
      {t:'Bẫy 2: “Kim nam châm đặt gần dây có dòng điện sẽ chỉ thẳng về phía dây (hoặc ra xa dây).”',
        w:'Quen với lực hút, đẩy giữa hai vật tích điện, nên tưởng dây hút hoặc đẩy kim theo đường nối.',
        f:'Đường sức quanh dây thẳng là những đường tròn có tâm trên dây; kim nằm theo tiếp tuyến, tức là vuông góc với đường nối kim và dây.'},
      {t:'Bẫy 3: “Từ phổ cho biết cả hình dạng lẫn chiều của đường sức từ.”',
        w:'Thấy các đường mạt sắt rõ ràng nên nghĩ chúng cũng cho biết chiều.',
        f:'Từ phổ (hình ảnh mạt sắt) chỉ cho thấy dạng của đường sức. Chiều đường sức phải xác định bằng kim nam châm thử hoặc quy tắc nắm tay phải.'},
      {t:'Bẫy 4: “Ở chỗ từ trường rất mạnh, các đường sức từ có thể cắt nhau.”',
        w:'Tưởng nơi từ trường mạnh thì có nhiều đường sức nên chúng chồng lên nhau.',
        f:'Tại mỗi điểm trong từ trường chỉ có một hướng của từ trường nên chỉ có một đường sức đi qua; các đường sức không bao giờ cắt nhau. Từ trường mạnh được vẽ bằng các đường mau (sát nhau).'}
    ],
    MORE:[
      'Kim la bàn chỉ hướng Bắc–Nam vì Trái Đất có từ trường. Từ trường Trái Đất ở mặt đất cỡ vài chục micrô tesla (khoảng 5×10^{-5} T), yếu hơn nhiều so với từ trường của nam châm thường dùng (cỡ 0,01 T đến 1 T). Gần cực Bắc địa lí là một cực từ Nam của Trái Đất, nên cực Bắc của kim bị hút về phía đó.',
      'Năm 1820, nhà vật lí Đan Mạch Ơ-xtét (H. C. Oersted) thấy kim nam châm bị lệch khi đặt gần dây có dòng điện chạy qua. Đó là thí nghiệm đầu tiên cho thấy dòng điện sinh ra từ trường.',
      'Cuộn dây có lõi sắt non gọi là nam châm điện: từ trường mạnh hơn nhiều so với cuộn dây không lõi và gần như biến mất khi ngắt dòng điện. Chuông điện dùng nam châm điện: dòng điện bị ngắt và đóng liên tục nên búa gõ vào chuông hết lần này đến lần khác.'],
    TF:[
      {t:'Câu 1. Về từ trường và đường sức từ:',
        s:[{t:'Xung quanh nam châm và xung quanh dây dẫn có dòng điện đều tồn tại từ trường; từ trường tác dụng lực từ lên kim nam châm đặt trong nó.',v:true,
            e:'Ý này đúng: từ trường tồn tại quanh nam châm và quanh dòng điện, và tác dụng lực từ lên nam châm khác hoặc dòng điện khác đặt trong nó.'},
           {t:'Đường sức từ của nam châm thẳng bắt đầu ở cực Bắc và kết thúc ở cực Nam, nên trong lòng nam châm không có đường sức.',v:false,
            e:'Sai: đường sức từ khép kín; trong lòng nam châm chúng đi từ cực Nam sang cực Bắc.'},
           {t:'Từ phổ của nam châm cho biết cả dạng lẫn chiều của các đường sức từ.',v:false,
            e:'Sai: từ phổ chỉ cho thấy dạng của đường sức; chiều phải xác định bằng kim nam châm thử.'},
           {t:'Nơi các đường sức từ vẽ mau (sát nhau) hơn thì từ trường ở đó mạnh hơn.',v:true,
            e:'Ý này đúng: người ta quy ước vẽ đường sức mau ở nơi từ trường mạnh và thưa ở nơi từ trường yếu.'}]},
      {t:'Câu 2. Từ trường của dòng điện:',
        s:[{t:'Quanh dây thẳng dài có dòng điện, các đường sức từ là những đường tròn nằm trong mặt phẳng vuông góc với dây, có tâm trên dây.',v:true,
            e:'Ý này đúng, chiều của chúng xác định bằng quy tắc nắm tay phải.'},
           {t:'Đảo chiều dòng điện trong dây thẳng thì chiều đường sức từ quanh dây không đổi, chỉ có độ mạnh thay đổi.',v:false,
            e:'Sai: đảo chiều dòng điện thì chiều đường sức cũng đảo ngược.'},
           {t:'Trong lòng ống dây dài có dòng điện, các đường sức từ gần như song song với trục ống, cùng chiều và cách đều nhau.',v:true,
            e:'Ý này đúng: từ trường trong lòng ống dây dài gần như là từ trường đều.'},
           {t:'Khi chuông điện đang kêu, dòng điện trong cuộn dây của nam châm điện chạy liên tục, không bị ngắt.',v:false,
            e:'Sai: dòng điện được đóng và ngắt liên tục nhờ tiếp điểm; nam châm điện hút rồi nhả, búa nhờ đó gõ vào chuông liên tiếp.'}]}
    ]
  };
  window.LESSON.model={Bvec:Bvec,rel:rel,dir:dirOf,bSol:bSol,bWire:bWire,SX:SX,SR:SR,P:P};
})();
