/* PHẦN MÃ của bài 24 (Vật lí 12): phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm nhiệm vụ.
   Sửa file này cần biết lập trình.
   LƯU Ý: chữ (câu hỏi, phương án, giải thích, nhiệm vụ, đúng/sai, bẫy, biết thêm…) trong file này chỉ là
   bản dự phòng. Khi chạy, chữ trong noi-dung/bai-24.js được dùng đè lên. Muốn sửa chữ: sửa ở noi-dung/. */
// Bài 24 – Vật lí 12: Công nghiệp hạt nhân
// Quy ước chữ: X_{sub} = chỉ số dưới, X^{sup} = số mũ (engine tự đổi sang <sub>/<sup>).
// Nuclit viết ^{A}_{Z}X; n = ^{1}_{0}n. Mọi phương trình phản ứng được audit kiểm cân bằng A và Z.
(function(){
  // ---------- Mô hình ĐƠN GIẢN HOÁ của lò phản ứng nước nhẹ (chỉ định tính) ----------
  //  k = K0 · fm(m) · fr(r)
  //  r: mức cắm thanh điều khiển (%), m: mức chất làm chậm trong lõi (%)
  //  Thanh điều khiển (bo, cađimi) hấp thụ nơtron: r tăng thì k giảm.
  //  Chất làm chậm làm nơtron nhanh chậm lại, nơtron chậm dễ gây phân hạch U-235: m giảm thì k giảm.
  //  Các hệ số K0 = 1,30; 0,50; 0,50 là GIẢ ĐỊNH để minh hoạ, không phải số liệu của một lò thật.
  var K0=1.30, FM0=0.50, FR0=0.50;
  function kOf(r,m){return K0*(FM0+(1-FM0)*m/100)*(1-FR0*r/100)}
  function kd(k){return Math.round(k*100+1e-9)/100}   // k làm tròn 2 chữ số, dùng để hiển thị VÀ để phân loại (tránh hiện 0,98 mà gọi là dưới tới hạn)
  function phase(k){k=kd(k);
    if(k<0.98-1e-9)return {id:'sub',name:'dưới tới hạn',txt:'Số nơtron giảm dần qua các thế hệ: phản ứng dây chuyền tắt dần.'};
    if(k<=1.02+1e-9)return {id:'crit',name:'tới hạn',txt:'Số nơtron mỗi thế hệ gần như không đổi: phản ứng dây chuyền tự duy trì, công suất ổn định.'};
    return {id:'sup',name:'trên tới hạn',txt:'Số nơtron tăng theo cấp số nhân: phản ứng dây chuyền phát triển, công suất tăng nhanh.'};
  }
  function dec(x,n){return x.toFixed(n).replace('.',',')}
  function sig(x,n){return String(Number(x.toPrecision(n))).replace('.',',')}
  function sci(x,n){ // dạng a,b×10^{c}, n chữ số có nghĩa
    var e=Math.floor(Math.log10(Math.abs(x))), m=x/Math.pow(10,e), s=m.toFixed(n-1);
    if(parseFloat(s)>=10){e++;s=(x/Math.pow(10,e)).toFixed(n-1)}
    return s.replace('.',',')+'×10^{'+e+'}';
  }
  var NG=10; // số thế hệ vẽ: 0..9
  function hash(j,s){var x=Math.sin(j*127.1+s*311.7)*43758.5453;return x-Math.floor(x)}

  // ---------- Hằng số dùng cho câu đổi số ----------
  var MEV=1.6e-13, NA=6.02e23, MU=235, E_F=200;

  window.LESSON = {
    id:'VL12-B24', total:10, MINTH:9,
    title:'Bài 24: Công nghiệp hạt nhân',
    grade:'Vật lí 12 · Chương 4. Vật lí hạt nhân',
    yccd:[
      "Đánh giá được vai trò của một số ngành công nghiệp hạt nhân trong đời sống."],
    cond:'MÔ HÌNH ĐƠN GIẢN HOÁ, chỉ định tính, cho lò nước nhẹ: k = 1,30 × (0,50 + 0,50·m/100) × (1 − 0,50·r/100), với r là mức cắm thanh điều khiển, m là mức chất làm chậm. Các hệ số chỉ là giả định để minh hoạ, không phải số liệu của lò thật. Nơtron của thế hệ 0 lấy là N_{0}; coi k ≈ 1 khi |k − 1| ≤ 0,02.',
    closer:'Lò hạt nhân sống bằng nghệ thuật giữ thăng bằng: k cứ nhích quanh 1 là êm ru.',

    // ---------- Phòng thí nghiệm ----------
    lab:{
      sliders:[
        {k:'r',label:'Thanh điều khiển cắm vào lõi',min:0,max:100,step:1,val:0,fmt:function(v){return v+' %'}},
        {k:'m',label:'Chất làm chậm (nước) trong lõi',min:0,max:100,step:1,val:100,fmt:function(v){return v+' %'}}],
      vb:'0 0 450 272',
      anim:true,
      svg:function(s,t){
        var k=kd(kOf(s.r,s.m)), ph=phase(k), o='';
        var CY=1.6, g=Math.floor(t/CY)%NG, tau=(t/CY)%1;
        var lab='font-size="12" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="3" paint-order="stroke"';
        o+='<text x="4" y="17" font-size="15" font-weight="700" style="fill:var(--svg-label);stroke:var(--svg-stroke)" stroke-width="4" paint-order="stroke">k = '+dec(kd(k),2)+' · '+ph.name+'</text>';
        // thùng lò + chất làm chậm
        o+='<rect x="6" y="48" width="214" height="200" rx="8" style="fill:var(--particle);fill-opacity:'+(0.04+0.40*s.m/100).toFixed(3)+';stroke:var(--svg-box)" stroke-width="2.5"/>';
        // thanh nhiên liệu
        for(var i=0;i<5;i++)o+='<rect x="'+(26+i*40)+'" y="60" width="14" height="176" rx="3" style="fill:var(--accent);stroke:var(--svg-stroke)" stroke-width="1.5"/>';
        // thanh điều khiển (xen giữa các thanh nhiên liệu), trượt từ trên xuống
        var hh=14+1.76*s.r;
        for(var j=0;j<4;j++)o+='<rect x="'+(49+j*40)+'" y="30" width="8" height="'+hh.toFixed(1)+'" rx="2" style="fill:var(--svg-label);stroke:var(--svg-box)" stroke-width="1.5"/>';
        // nơtron: số chấm tỉ lệ với số nơtron N_g = k^g (N_0 ứng với 6 chấm), chuyển động tính từ t
        var Ng=Math.pow(k,g), cnt=Math.max(0,Math.min(36,Math.round(6*Ng)));
        var sp=6+26*(1-s.m/100), tail=3+15*(1-s.m/100), fade=Math.sin(Math.PI*tau);
        for(var q=0;q<cnt;q++){
          var bx=22+hash(q,g+1)*176, by=64+hash(q,g+7)*168, an=hash(q,g+13)*6.283;
          var dx=Math.cos(an), dy=Math.sin(an), x=bx+dx*sp*tau, y=by+dy*sp*tau;
          o+='<line x1="'+(x-dx*tail).toFixed(1)+'" y1="'+(y-dy*tail).toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" style="stroke:var(--hint)" stroke-width="2.2" stroke-opacity="'+(0.2+0.8*fade).toFixed(2)+'"/>'+
            '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.8" style="fill:var(--hint);stroke:var(--svg-stroke)" stroke-width="1.2" fill-opacity="'+(0.35+0.65*fade).toFixed(2)+'"/>';
        }
        // chú thích dưới lò
        o+='<rect x="4" y="254" width="10" height="10" style="fill:var(--accent);stroke:var(--svg-stroke)"/><text x="18" y="263" '+lab+'>nhiên liệu</text>';
        o+='<rect x="82" y="254" width="8" height="10" style="fill:var(--svg-label);stroke:var(--svg-box)"/><text x="94" y="263" '+lab+'>thanh điều khiển</text>';
        o+='<circle cx="208" cy="259" r="3.8" style="fill:var(--hint);stroke:var(--svg-stroke)"/><text x="215" y="263" '+lab+'>nơtron</text>';
        // biểu đồ cột: N_n / N_0 = k^n theo thế hệ n
        var X0=252, BASE=214, UNIT=36, CAP=4, BW=14, ST=19.5;
        o+='<line x1="'+X0+'" y1="'+(BASE-CAP*UNIT-8)+'" x2="'+X0+'" y2="'+BASE+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        o+='<line x1="'+X0+'" y1="'+BASE+'" x2="'+(X0+NG*ST+4)+'" y2="'+BASE+'" style="stroke:var(--svg-box)" stroke-width="1.5"/>';
        for(var v=1;v<=CAP;v++){
          o+='<line x1="'+(X0-3)+'" y1="'+(BASE-v*UNIT)+'" x2="'+(X0+NG*ST+4)+'" y2="'+(BASE-v*UNIT)+'" style="stroke:var(--svg-box)" stroke-width="'+(v===1?1.2:0.5)+'" stroke-dasharray="'+(v===1?'5 3':'2 4')+'" stroke-opacity="'+(v===1?1:0.5)+'"/>';
          o+='<text x="'+(X0-6)+'" y="'+(BASE-v*UNIT+4)+'" font-size="12" text-anchor="end" style="fill:var(--svg-label)">'+v+'</text>';
        }
        o+='<text x="'+(X0-6)+'" y="'+(BASE+4)+'" font-size="12" text-anchor="end" style="fill:var(--svg-label)">0</text>';
        for(var n=0;n<NG;n++){
          var N=Math.pow(k,n), hb=Math.min(N,CAP)*UNIT, bxx=X0+6+n*ST, cur=(n===g);
          o+='<rect x="'+bxx.toFixed(1)+'" y="'+(BASE-hb).toFixed(1)+'" width="'+BW+'" height="'+Math.max(hb,0.5).toFixed(1)+'" style="fill:var(--'+(cur?'accent':'main')+');stroke:var(--svg-stroke)" stroke-width="1"/>';
          if(N>CAP)o+='<polygon points="'+(bxx+BW/2)+','+(BASE-CAP*UNIT-9)+' '+(bxx+1)+','+(BASE-CAP*UNIT-1)+' '+(bxx+BW-1)+','+(BASE-CAP*UNIT-1)+'" style="fill:var(--bad);stroke:var(--svg-stroke)" stroke-width="1"/>';
          o+='<text x="'+(bxx+BW/2).toFixed(1)+'" y="'+(BASE+14)+'" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">'+n+'</text>';
        }
        o+='<text x="'+(X0+6)+'" y="'+(BASE-CAP*UNIT-16)+'" font-size="13" font-weight="700" style="fill:var(--svg-label)">N<tspan baseline-shift="sub" font-size="10">n</tspan> / N<tspan baseline-shift="sub" font-size="10">0</tspan> = k<tspan baseline-shift="super" font-size="10">n</tspan></text>';
        o+='<text x="'+(X0+NG*ST/2+4)+'" y="'+(BASE+32)+'" font-size="13" font-weight="700" text-anchor="middle" style="fill:var(--svg-label)">thế hệ n (cột vàng: đang xem)</text>';
        o+='<text x="'+(X0+NG*ST/2+4)+'" y="'+(BASE+50)+'" font-size="12" text-anchor="middle" style="fill:var(--svg-label)">tam giác đỏ: cột vượt quá 4</text>';
        return '<svg viewBox="0 0 450 272" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mặt cắt lõi lò phản ứng với thanh điều khiển và biểu đồ số nơtron theo thế hệ">'+o+'</svg>';
      },
      out:function(s){
        var k=kd(kOf(s.r,s.m)), ph=phase(k), n10=Math.round(1000*Math.pow(k,10));
        return 'Hệ số nhân nơtron <b>k = '+dec(k,2)+'</b> · <b>'+ph.name+'</b><br>'+ph.txt+
          '<br>Từ 1000 nơtron ở thế hệ 0, sau 10 thế hệ: N_{10} = 1000·k^{10} ≈ <b>'+n10+'</b> nơtron'+
          '<br><small style="color:var(--muted)">Mô hình đơn giản hoá: chỉ minh hoạ định tính tác dụng của thanh điều khiển và chất làm chậm, không phải số liệu của lò thật. Số chấm nơtron trong lõi tỉ lệ với N_{n} (tối đa 36 chấm); vạch dài là nơtron nhanh, vạch ngắn là nơtron chậm.</small>';
      }
    },
    model:{kOf:kOf,phase:phase},

    // ---------- Câu đoán + 3 câu thử sức ----------
    Q:[
      {t:'Dự đoán: một lò phản ứng đang chạy ổn định (k = 1). Người vận hành cắm sâu thêm các thanh điều khiển vào lõi lò. Số nơtron qua từng thế hệ sẽ thế nào?',
        o:['Giảm dần, phản ứng dây chuyền yếu đi','Giữ nguyên vì thanh chỉ làm lò mát hơn','Tăng dần vì lõi lò có thêm vật liệu mới','Tăng lên rồi giảm vì nơtron bị chậm lại'],c:0,
        h:'Thanh điều khiển làm bằng bo hoặc cađimi: các nguyên tố này “nuốt” nơtron rất mạnh.',
        e:'Thanh điều khiển hấp thụ nơtron nên mỗi nơtron sinh ra có ít cơ hội gây phân hạch tiếp: k nhỏ hơn 1 và số nơtron giảm dần.',
        r:{t:'Vì sao thanh điều khiển làm hệ số nhân nơtron k giảm?',
          o:['Vì thanh chứa bo hoặc cađimi hấp thụ nơtron nên còn ít nơtron để gây phân hạch',
             'Vì thanh làm nơtron chuyển động nhanh hơn nên không còn gây phân hạch được',
             'Vì thanh chặn dòng nước làm mát nên nhiên liệu urani không còn nóng lên',
             'Vì thanh biến hạt nhân urani thành chất không có khả năng phân hạch nữa'],c:0}},
      {t:'Một phân hạch của urani 235 xảy ra theo phương trình ^{1}_{0}n + ^{235}_{92}U → ^{144}_{56}Ba + ^{89}_{36}Kr + x^{1}_{0}n. Giá trị của x là bao nhiêu và x cho biết điều gì?',
        o:['x = 3: ba nơtron mới có thể gây thêm phân hạch','x = 2: hai nơtron mới có thể gây thêm phân hạch','x = 4: bốn nơtron mới có thể gây thêm phân hạch','x = 1: một nơtron mới có thể gây thêm phân hạch'],c:0,
        h:'Số khối hai vế bằng nhau; nhớ tính cả nơtron bắn vào hạt nhân urani.',
        e:'Số khối: 1 + 235 = 236 = 144 + 89 + x nên x = 3. Điện tích: 92 = 56 + 36 nên cân bằng. Các nơtron mới tiếp tục gây phân hạch, tạo nên phản ứng dây chuyền.'},
      {t:'Muốn xảy ra phản ứng nhiệt hạch giữa hai hạt nhân đơteri và triti, người ta phải đưa hỗn hợp lên nhiệt độ rất cao. Lí do chính là gì?',
        o:['Để hạt nhân có động năng đủ lớn thắng lực đẩy tĩnh điện và lại gần nhau','Để nơtron chậm lại và dễ bị hạt nhân nhẹ hấp thụ hơn',
           'Để hạt nhân bị tách trước thành các prôtôn và nơtron riêng lẻ','Để khối lượng các hạt nhân giảm xuống làm năng lượng liên kết tăng'],c:0,
        h:'Hai hạt nhân đều mang điện dương: giữa chúng có lực gì khi chúng ở gần nhau?',
        e:'Hai hạt nhân cùng mang điện dương nên đẩy nhau. Chỉ khi chuyển động nhiệt đủ mạnh (hàng chục triệu độ trở lên) chúng mới tiến lại gần để lực hạt nhân phát huy tác dụng; vì vậy gọi là phản ứng nhiệt hạch.'},
      {t:'Một kĩ thuật viên phải làm việc gần một nguồn phóng xạ phát tia γ. Cách nào phù hợp để giảm liều bức xạ nhận phải?',
        o:['Rút ngắn thời gian làm việc, đứng xa nguồn và dùng lớp chì hoặc bê tông che chắn','Mặc áo vải dày và đeo khẩu trang y tế là đủ để chặn gần hết tia γ',
           'Che nguồn bằng một tấm nhựa mỏng rồi làm việc thật lâu ở sát nguồn','Đứng càng gần nguồn càng tốt vì khi đó tia γ yếu đi nhanh hơn'],c:0,
        h:'Ba nguyên tắc của an toàn bức xạ: thời gian, khoảng cách, che chắn.',
        e:'Liều nhận phải tăng khi ở lâu, ở gần nguồn và không có che chắn. Tia γ xuyên sâu nên cần che bằng chì hoặc bê tông dày; áo vải, khẩu trang hay tấm nhựa mỏng không chặn được.'}
    ],

    // ---------- 3 nhiệm vụ kéo ----------
    MS:[
      {t:'Nhiệm vụ 1: Lò đang có k = 1,30 (thanh điều khiển rút hết, nước đầy lõi), số nơtron tăng nhanh qua các thế hệ. Hãy kéo để lò chạy ổn định: số nơtron mỗi thế hệ giữ nguyên (k nằm trong khoảng 0,98 đến 1,02).',
        start:{r:0,m:100},h:'Cần cắm thanh điều khiển vào khoảng nửa lõi khi nước còn đầy.',
        ok:function(s){return Math.abs(kd(kOf(s.r,s.m))-1)<=0.02+1e-9},
        d:'Khi k ≈ 1, các cột trên biểu đồ gần như bằng nhau: lò ổn định.',
        k:'Phản ứng dây chuyền: k là tỉ số số nơtron của hai thế hệ liên tiếp. k = 1 thì phản ứng tự duy trì ổn định; lò phản ứng được điều khiển (bằng thanh điều khiển) để giữ k ≈ 1.'},
      {t:'Nhiệm vụ 2: Giữ thanh điều khiển gần như rút hết (cắm không quá 10%). Chỉ bằng cách giảm chất làm chậm, hãy làm phản ứng tắt dần (k nhỏ hơn 0,95).',
        start:{r:0,m:100},h:'Nước vừa là chất làm chậm; ít nước thì nơtron vẫn nhanh và ít gây phân hạch U-235. Cần giảm tới khoảng một nửa lượng nước hoặc hơn.',
        ok:function(s){return s.r<=10&&kd(kOf(s.r,s.m))<0.95-1e-9},
        d:'Dù thanh điều khiển rút ra, thiếu chất làm chậm thì k vẫn giảm xuống dưới 1.',
        k:'Chất làm chậm (nước, nước nặng, graphit) làm nơtron nhanh sinh ra từ phân hạch chậm lại; nơtron chậm gây phân hạch U-235 dễ hơn nhiều. Thiếu chất làm chậm thì k giảm.'},
      {t:'Nhiệm vụ 3: Xuất phát từ lò đang tắt dần (thanh điều khiển cắm hết). Hãy kéo để phản ứng dây chuyền phát triển nhanh: mỗi thế hệ số nơtron tăng ít nhất 15% (k lớn hơn hoặc bằng 1,15). Nhìn các cột trên biểu đồ.',
        start:{r:100,m:100},h:'Cần rút thanh điều khiển ra gần hết và để nhiều nước trong lõi.',
        ok:function(s){return kd(kOf(s.r,s.m))>=1.15-1e-9},
        d:'Các cột tăng nhanh theo cấp số nhân, vượt cả giới hạn của biểu đồ.',
        k:'Khi k > 1, số nơtron tăng theo cấp số nhân (N_{n} = N_{0}k^{n}); nếu không có thanh điều khiển can thiệp thì phản ứng dây chuyền thành không kiểm soát được, như trong bom hạt nhân. Lò thật chỉ để k lớn hơn 1 chút trong thời gian ngắn khi tăng công suất, rồi cắm thanh điều khiển đưa k về 1.'}
    ],

    // ---------- Kiểm tra lại: đổi số mỗi lần mở trang ----------
    retest:function(){
      var pick=Math.random(), v, t, e, h, ans, bad, f, unit='', meta;
      function ri(a){return a[Math.floor(Math.random()*a.length)]}
      function pick3(arr){var a=arr.slice(),r=[];while(r.length<3){r.push(a.splice(Math.floor(Math.random()*a.length),1)[0])}return r}
      var tries=0, res;
      do{
        tries++;
        if(pick<0.4){
          // A: khối lượng U-235 phân hạch
          var P=ri([600,700,800,900,1000,1100,1200,1300]), H=ri([30,32,33,34,35,36]), D=ri([1,2,5,10,30]);
          var Pth=P/(H/100)*1e6, En=Pth*D*86400, Nf=En/(E_F*MEV), m=Nf/NA*MU/1000;
          var wr=[m*H/100,m*H*H/1e4,m*(1-H/100),m/60];
          var nm=['Quên hiệu suất: lấy công suất điện làm công suất nhiệt','Nhân với hiệu suất thay vì chia','Tính theo phần nhiệt thải ra môi trường','Đổi 1 ngày = 24×60 s thay vì 24×3600 s'];
          var ix=pick3([0,1,2,3]);
          f=function(x){return sig(x,3)+' kg'};
          t='Một nhà máy điện hạt nhân có công suất điện '+P+' MW và hiệu suất '+H+'%. Mỗi phân hạch của U-235 toả 200 MeV; coi toàn bộ năng lượng đó biến thành nhiệt trong lò. Lấy 1 MeV = 1,6×10^{-13} J, N_{A} = 6,02×10^{23} mol^{-1}, khối lượng mol U-235 là 235 g/mol. Khối lượng U-235 đã phân hạch sau '+D+' ngày vận hành liên tục là bao nhiêu?';
          e='Công suất nhiệt của lò = '+P+'/'+H/100+' = '+sig(Pth/1e6,4)+' MW. Nhiệt lượng trong '+D+' ngày: '+sci(En,3)+' J. Số phân hạch: '+sci(Nf,3)+' (mỗi phân hạch 3,2×10^{-11} J). Khối lượng U-235 = số phân hạch/N_{A} × 235 g ≈ '+f(m)+'.';
          h='Phải chia cho hiệu suất để ra công suất nhiệt, đổi ngày ra giây, đổi MeV ra J rồi mới tính số phân hạch.';
          ans=f(m); bad=ix.map(function(i){return f(wr[i])});
          meta={v:'A',P:P,H:H,days:D,unit:'kg'};
          res={t:t,o:[ans].concat(bad),c:0,h:h,e:e,meta:meta};
        }else if(pick<0.6){
          // B: so sánh năng lượng trên cùng khối lượng nhiên liệu
          var R=ri([{eq:'^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n',Q:17.6,A:5},{eq:'^{2}_{1}H + ^{2}_{1}H → ^{3}_{2}He + ^{1}_{0}n',Q:3.27,A:4},{eq:'^{2}_{1}H + ^{3}_{2}He → ^{4}_{2}He + ^{1}_{1}H',Q:18.3,A:5}]);
          var ratio=(R.Q/R.A)/(E_F/MU), qr=R.Q/E_F;
          var wr2=[qr,1/ratio,qr*R.A/MU];
          f=function(x){return sig(x,2)};
          t='Một phân hạch U-235 toả khoảng 200 MeV (hạt nhân có số khối 235). Phản ứng nhiệt hạch '+R.eq+' toả '+String(R.Q).replace('.',',')+' MeV, tiêu thụ hai hạt nhân có tổng số khối '+R.A+'. Coi khối lượng mỗi hạt nhân tỉ lệ với số khối. Trên cùng một khối lượng nhiên liệu, tỉ số (năng lượng nhiệt hạch)/(năng lượng phân hạch) bằng bao nhiêu?';
          e='Năng lượng trên mỗi đơn vị số khối: nhiệt hạch '+String(R.Q).replace('.',',')+'/'+R.A+' = '+sig(R.Q/R.A,3)+' MeV; phân hạch 200/235 = '+sig(E_F/MU,3)+' MeV. Tỉ số = '+f(ratio)+'.';
          h='So sánh năng lượng toả ra trên mỗi đơn vị khối lượng (chia cho số khối), không so sánh năng lượng của mỗi phản ứng.';
          ans=f(ratio); bad=wr2.map(f);
          meta={v:'B',Q:R.Q,A:R.A,eq:R.eq};
          res={t:t,o:[ans].concat(bad),c:0,h:h,e:e,meta:meta};
        }else if(pick<0.8){
          // C: số nơtron theo thế hệ
          var k=ri([0.8,0.9,0.95,1.05,1.1,1.2,1.25]), N0=ri([500,1000,2000]), n=ri([4,5,6,8,10]);
          var Nn=N0*Math.pow(k,n);
          var wr3=[N0*Math.pow(k,n+1),N0*Math.pow(k,n-1),N0*k*n,N0*(1+(k-1)*n)];
          var ix3=pick3([0,1,2,3]);
          f=function(x){return String(Math.round(x))};
          t='Trong một lò phản ứng, hệ số nhân nơtron là k = '+String(k).replace('.',',')+'. Thế hệ nơtron đầu tiên (thế hệ 0) có '+N0+' nơtron. Số nơtron ở thế hệ thứ '+n+' (sau '+n+' lần phân hạch liên tiếp) gần nhất với giá trị nào?';
          e='Mỗi thế hệ gấp k lần thế hệ trước: N_{'+n+'} = N_{0}·k^{'+n+'} = '+N0+'×'+String(k).replace('.',',')+'^{'+n+'} ≈ '+f(Nn)+' nơtron.';
          h='Mỗi thế hệ nhân với k, nên sau n thế hệ phải nhân n lần (luỹ thừa), không cộng hay nhân với n.';
          ans=f(Nn); bad=ix3.map(function(i){return f(wr3[i])});
          meta={v:'C',k:k,N0:N0,n:n};
          res={t:t,o:[ans].concat(bad),c:0,h:h,e:e,meta:meta};
        }else{
          // D: công suất điện từ lượng U-235 tiêu thụ mỗi ngày
          var mk=ri([1.5,2,2.5,3,3.5,4,4.5]), Hd=ri([30,32,33,34,35,36]);
          var Pthd=mk*1000/MU*NA*E_F*MEV/86400/1e6, Ped=Pthd*Hd/100;
          var wr4=[Pthd,Pthd/(Hd/100),Pthd*(1-Hd/100),Ped*60];
          var ix4=pick3([0,1,2,3]);
          f=function(x){return sig(x,3)+' MW'};
          t='Một nhà máy điện hạt nhân có hiệu suất '+Hd+'%. Mỗi ngày lò phân hạch hết '+String(mk).replace('.',',')+' kg U-235. Mỗi phân hạch toả 200 MeV và toàn bộ năng lượng đó biến thành nhiệt trong lò. Lấy 1 MeV = 1,6×10^{-13} J, N_{A} = 6,02×10^{23} mol^{-1}, khối lượng mol U-235 là 235 g/mol. Công suất điện của nhà máy gần nhất với giá trị nào?';
          e='Số phân hạch mỗi ngày = '+sci(mk*1000/MU*NA,3)+'. Nhiệt lượng mỗi ngày = '+sci(mk*1000/MU*NA*E_F*MEV,3)+' J, ứng với công suất nhiệt '+sig(Pthd,3)+' MW (chia cho 86400 s). Công suất điện = '+sig(Pthd,3)+' × '+Hd/100+' ≈ '+f(Ped)+'.';
          h='Tính công suất nhiệt từ năng lượng trong một ngày (đổi ra giây), rồi nhân với hiệu suất để được công suất điện.';
          ans=f(Ped); bad=ix4.map(function(i){return f(wr4[i])});
          meta={v:'D',m:mk,H:Hd};
          res={t:t,o:[ans].concat(bad),c:0,h:h,e:e,meta:meta};
        }
        var u={};res.o.forEach(function(x){u[x]=1});
        if(Object.keys(u).length===4)break;
      }while(tries<30);
      return res;
    },

    // ---------- Bẫy tư duy ----------
    TRAPS:[
      {t:'Bẫy 1: “Nhà máy điện hạt nhân có thể nổ như bom hạt nhân.”',
        w:'Nghe cùng chữ “hạt nhân” nên dễ đánh đồng hai thứ.',
        f:'Nhiên liệu lò điện chỉ chứa khoảng 3–5% U-235, thanh điều khiển luôn giữ k ≈ 1, nên không thể nổ kiểu bom. Điều cần đề phòng là sự cố nhiệt (mất làm mát làm nóng chảy lõi) và rò rỉ phóng xạ, nên lò có nhiều lớp bảo vệ.'},
      {t:'Bẫy 2: “Thanh điều khiển làm nơtron chậm lại.”',
        w:'Nhầm thanh điều khiển với chất làm chậm vì cả hai đều đặt trong lõi lò.',
        f:'Thanh điều khiển (bo, cađimi) hấp thụ nơtron để giảm k. Chất làm chậm (nước, graphit) làm nơtron nhanh chậm lại bằng va chạm để dễ gây phân hạch U-235, tức là giúp duy trì phản ứng.'},
      {t:'Bẫy 3: “Cắm hết thanh điều khiển thì lò nguội ngay, không cần làm mát nữa.”',
        w:'Tưởng phản ứng dừng thì nhiệt cũng hết.',
        f:'Cắm thanh làm k nhỏ hơn 1, phản ứng dây chuyền dừng. Nhưng các sản phẩm phân hạch vẫn phóng xạ và toả nhiệt (nhiệt dư, ban đầu cỡ vài phần trăm công suất cũ), nên lò vẫn phải được làm mát trong nhiều ngày.'},
      {t:'Bẫy 4: “Thực phẩm chiếu xạ bằng tia γ sẽ trở nên có tính phóng xạ.”',
        w:'Nghĩ rằng bị phóng xạ “chiếu vào” là nhiễm phóng xạ.',
        f:'Tia γ của nguồn như Co-60 chỉ truyền năng lượng để diệt vi khuẩn, côn trùng, không biến các hạt nhân trong thực phẩm thành hạt nhân phóng xạ. Thực phẩm chiếu xạ đúng quy định không phát ra phóng xạ.'}
    ],

    MORE:[
      'Urani tự nhiên chỉ chứa khoảng 0,72% U-235 (phần còn lại hầu hết là U-238). Nhiên liệu cho lò nước nhẹ thường được làm giàu đến khoảng 3–5% U-235.',
      'Mỗi phân hạch U-235 toả khoảng 200 MeV, nên 1 kg U-235 phân hạch hết toả khoảng 8,2×10^{13} J. Với nhiệt lượng cháy của than đá cỡ 2,9×10^{7} J/kg, lượng năng lượng ấy tương đương đốt khoảng 2800 tấn than. Nhà máy điện công suất 1000 MW (hiệu suất khoảng 33%) tiêu thụ cỡ 3 kg U-235 mỗi ngày.',
      'Việt Nam có lò phản ứng hạt nhân nghiên cứu ở Đà Lạt (công suất 500 kW), hoạt động trở lại từ năm 1984, dùng để sản xuất đồng vị phóng xạ, phân tích kích hoạt nơtron và nghiên cứu.',
      'Trong lò thật, một phần nhỏ nơtron phân hạch (cỡ 0,65% với U-235) là nơtron trễ, xuất hiện chậm hơn vài giây. Nhờ đó việc điều khiển k quanh giá trị 1 đủ chậm để thanh điều khiển kịp tác dụng.',
      'Năng lượng nhiệt hạch là nguồn năng lượng của Mặt Trời. Trên Trái Đất, người ta đang nghiên cứu thiết bị giam giữ plasma để thu năng lượng nhiệt hạch có điều khiển; hiện chưa có nhà máy điện nhiệt hạch thương mại.'],

    // ---------- Đúng/sai: 2 câu × 4 ý ----------
    TF:[
      {t:'Câu 1. Xét phản ứng dây chuyền phân hạch trong lò phản ứng hạt nhân với hệ số nhân nơtron k:',
        s:[{t:'Nếu k nhỏ hơn 1 thì số nơtron giảm dần qua các thế hệ và phản ứng dây chuyền tắt dần.',v:true,
            e:'Đúng: mỗi thế hệ có k lần số nơtron của thế hệ trước, nhỏ hơn 1 lần nên giảm dần rồi tắt.'},
           {t:'Khi k = 1, phản ứng dây chuyền dừng hẳn vì mỗi thế hệ không có thêm nơtron nào.',v:false,
            e:'Sai: k = 1 nghĩa là số nơtron mỗi thế hệ không đổi (mỗi nơtron sinh ra đúng một nơtron kế tiếp), phản ứng tự duy trì ổn định. Đây là chế độ làm việc bình thường của lò.'},
           {t:'Rút các thanh điều khiển ra khỏi lõi thì k tăng, vì có ít nơtron bị hấp thụ hơn.',v:true,
            e:'Đúng: thanh điều khiển (bo, cađimi) hấp thụ nơtron; rút ra thì nhiều nơtron hơn còn lại để gây phân hạch.'},
           {t:'Chất làm chậm trong lò (nước, graphit) có tác dụng chính là hấp thụ nơtron để giảm công suất lò.',v:false,
            e:'Sai: chất làm chậm làm nơtron nhanh mất động năng sau các va chạm thành nơtron chậm, dễ gây phân hạch U-235. Việc hấp thụ nơtron để giảm công suất là của thanh điều khiển.'}]},
      {t:'Câu 2. Về phản ứng nhiệt hạch, nhà máy điện hạt nhân và an toàn phóng xạ:',
        s:[{t:'Phản ứng tổng hợp hạt nhân xảy ra dễ ở nhiệt độ phòng vì hạt nhân nhẹ có điện tích nhỏ.',v:false,
            e:'Sai: hạt nhân nhẹ vẫn mang điện dương và đẩy nhau. Phải có nhiệt độ cỡ hàng chục triệu độ trở lên để chúng đủ động năng lại gần nhau.'},
           {t:'Phản ứng ^{2}_{1}H + ^{3}_{1}H → ^{4}_{2}He + ^{1}_{0}n toả khoảng 17,6 MeV; trên cùng khối lượng nhiên liệu, năng lượng này lớn hơn của phân hạch U-235.',v:true,
            e:'Đúng: 17,6/5 ≈ 3,5 MeV cho mỗi đơn vị số khối, còn phân hạch 200/235 ≈ 0,85 MeV, nên nhiệt hạch gấp khoảng 4 lần.'},
           {t:'Đồng vị phóng xạ được dùng trong y học: I-131 để điều trị bệnh tuyến giáp, tia γ của Co-60 để xạ trị ung thư.',v:true,
            e:'Đúng: iốt tập trung ở tuyến giáp nên I-131 chiếu xạ tại chỗ; chùm tia γ của Co-60 được tập trung vào khối u.'},
           {t:'Chỉ cần che nguồn tia γ bằng một tấm nhựa mỏng là người đứng gần đã an toàn.',v:false,
            e:'Sai: tia γ xuyên rất sâu, cần lớp chì hoặc bê tông dày; ngoài ra còn phải rút ngắn thời gian và tăng khoảng cách.'}]}
    ]
  };
})();
