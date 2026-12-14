/* Engine dùng chung cho bộ bài học tương tác. Đọc window.LESSON. */
(function(){
'use strict';
(function(){var m=/[?&]theme=(\w+)/.exec(location.search);document.documentElement.setAttribute('data-theme','v1');if(m)document.documentElement.setAttribute('data-theme',m[1])})();
/* Xem thử giao diện từ trang giao-dien/tao-giao-dien.html: ?giaodien=xemthu */
(function(){try{if(/[?&]giaodien=xemthu/.test(location.search)){var css=localStorage.getItem('vl12:giaodien:xemthu');if(css){var st=document.createElement('style');st.id='giaodien-xemthu';st.textContent=css;document.head.appendChild(st)}}}catch(e){}})();
/* Ghép bài = phần mã (he-thong/thi-nghiem/bai-XX.js → window.LESSON) + phần chữ (noi-dung/bai-XX.js → window.NOI_DUNG).
   Chữ trong noi-dung/ ghi đè lên chữ dự phòng trong file mã. ?xemthu=1: dùng bản nháp từ trang soạn nội dung (chỉ máy này thấy). */
(function(){
  var C=window.LESSON||{},ND=window.NOI_DUNG,pv=0;
  try{if(ND&&/[?&]xemthu=1/.test(location.search)){var x=localStorage.getItem('vl12:xemthu:'+ND.id);if(x){ND=JSON.parse(x);pv=1}}}catch(e){}
  function mg(a,b){Object.keys(b).forEach(function(k){var x=b[k],y=a[k];
    if(x&&typeof x==='object'&&y&&typeof y==='object'&&Array.isArray(x)===Array.isArray(y)){
      if(Array.isArray(x)){y.length=x.length;x.forEach(function(v,i){if(v&&typeof v==='object'&&y[i]&&typeof y[i]==='object'&&!Array.isArray(v))mg(y[i],v);else y[i]=v})}
      else mg(y,x)}
    else a[k]=x});return a}
  if(ND){var id=C.id;mg(C,ND);if(id)C.id=id}
  window.LESSON=C;
  if(pv){var b=document.createElement('div');b.textContent='BẢN XEM THỬ từ trang soạn nội dung · chỉ máy này thấy · học sinh vẫn thấy bản cũ';
    b.style.cssText='position:sticky;top:0;z-index:70;background:#FEC345;color:#1f1300;font-weight:700;text-align:center;padding:8px 12px;font-size:.9rem';
    document.body.insertBefore(b,document.body.firstChild)}
})();
var L=window.LESSON, MINTH=(L.MINTH||9)*1000, PREF='vl12:';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function fmt(s){return String(s).replace(/\uF061/g,'\u03B1').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function E(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function now(){return Date.now()}
function sec(ms){return Math.round(ms/100)/10}
function shuffleQ(q){ // xáo đáp án, giữ chỉ số đúng
  var idx=q.o.map(function(_,i){return i});
  for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=idx[i];idx[i]=idx[j];idx[j]=t}
  var n=Object.assign({},q);n.o=idx.map(function(i){return q.o[i]});n.c=idx.indexOf(q.c);
  if(q.r)n.r=shuffleQ(q.r);return n;
}
var STAR_DEFS='<svg width="0" height="0" style="position:absolute"><defs>'+
 '<linearGradient id="gOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc83d"/><stop offset="1" stop-color="#e08a00"/></linearGradient>'+
 '<linearGradient id="gOff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--star-off1)"/><stop offset="1" style="stop-color:var(--star-off2)"/></linearGradient></defs></svg>';
function starSVG(on){
  var pts='20,3 25.5,14.5 38,16.2 29,25 31.2,37.5 20,31.6 8.8,37.5 11,25 2,16.2 14.5,14.5';
  return '<svg class="star" viewBox="0 0 40 42"><polygon points="'+pts+'" transform="translate(0,3)" fill="'+(on?'#a35f00':'var(--star-edge)')+'"/>'+
    '<polygon points="'+pts+'" fill="url(#'+(on?'gOn':'gOff')+')" stroke="'+(on?'#fff0a0':'var(--star-off1)')+'" stroke-width="1" stroke-linejoin="round"/></svg>';
}
function toast(m){var t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display='none'},3500)}

/* ---------- Trạng thái ---------- */
var profile={name:'',cls:'',school:''};
try{var pp=JSON.parse(ls(PREF+'profile')||'null');if(pp)profile=pp}catch(e){}
var items=[], cur=-1, done=0, T0=now();
var CONF=[{k:'high',e:'😎',t:'Khỏi phải bàn'},{k:'mid',e:'😅',t:'Hơi rén nhẹ'},{k:'low',e:'🥲',t:'Bị yếu nghề'}];

/* ---------- Khung trang ---------- */
var root=$('#app');
root.innerHTML=STAR_DEFS;
var main=E('main');root.appendChild(main);
var head=E('div','card hero');
head.innerHTML='<div class="top"><div><span class="tag">'+esc(L.grade)+'</span><h1>'+esc(L.title)+'</h1></div>'+
  '<div class="scorebox"><span id="hstar">'+starSVG(true).replace('class="star"','class="star" style="width:30px;height:32px"')+'</span><span id="hscore">0/'+L.total+'</span></div></div>'+
  '<p style="margin:.2em 0;color:var(--muted)">Em sẽ làm được:</p><ul class="yccd">'+L.yccd.map(function(y){return '<li>'+fmt(esc(y))+'</li>'}).join('')+'</ul>';
main.appendChild(head);
if(!$('#toast')){var tt=E('div');tt.id='toast';document.body.appendChild(tt)}

/* Bước 0: hồ sơ */
var s0=E('section','card');
s0.innerHTML='<h2>Bắt đầu: em là ai?</h2>'+
 '<label for="pn">Họ và tên</label><input type="text" id="pn" autocomplete="name">'+
 '<label for="pc">Lớp</label><input type="text" id="pc">'+
 '<label for="ps">Trường</label><input type="text" id="ps">'+
 '<button class="primary next" id="go">Bắt đầu bài học</button>';
main.appendChild(s0);
$('#pn').value=profile.name||'';$('#pc').value=profile.cls||'';$('#ps').value=profile.school||'';
if(profile.name){s0.querySelector('h2').textContent='Chào '+profile.name+', em kiểm tra lại thông tin nhé'}

/* Danh sách mục */
var Q=L.Q.map(shuffleQ), RT=shuffleQ(L.retest());
var defs=[{kind:'mc',q:Q[0],title:'Câu đoán'}];
L.MS.forEach(function(m,i){defs.push({kind:'ms',m:m,title:'Nhiệm vụ '+(i+1)})});
for(var qi=1;qi<Q.length;qi++)defs.push({kind:'mc',q:Q[qi],title:'Câu thử sức '+qi});
defs.push({kind:'mc',q:RT,title:'Kiểm tra lại (đổi số)',retest:true});
L.TF.forEach(function(t,i){defs.push({kind:'tf',tf:t,title:'Đúng/sai '+(i+1)})});

var labNode=null, labState={}, labT0=now(), activeMS=null, labRAF=0;
function buildLab(){
  var lab=L.lab; labNode=E('div','lab');
  labNode.innerHTML='<div class="figwrap" id="fig"></div><div><div id="sls"></div><div class="out" id="labout"></div>'+(L.cond?'<div class="out" style="margin-top:6px;font-size:.85rem;color:var(--muted)">'+fmt(esc(L.cond))+'</div>':'')+'</div>';
  lab.sliders.forEach(function(s){
    labState[s.k]=s.val;
    var w=E('div','sl','<label for="sl_'+s.k+'">'+esc(s.label)+': <span class="v" id="v_'+s.k+'"></span></label><input type="range" id="sl_'+s.k+'" min="'+s.min+'" max="'+s.max+'" step="'+s.step+'" value="'+s.val+'">');
    $('#sls',labNode).appendChild(w);
  });
}
function setSlider(k,v){var inp=$('#sl_'+k,labNode);inp.value=v;labState[k]=+v;paintLab()}
function paintLab(t){
  var lab=L.lab;
  $('#fig',labNode).innerHTML=lab.svg(labState,t==null?(RM?0:(now()-labT0)/1000):t);
  $('#labout',labNode).innerHTML=fmt(lab.out(labState));
  lab.sliders.forEach(function(s){$('#v_'+s.k,labNode).textContent=s.fmt?s.fmt(labState[s.k]):labState[s.k]});
}
function loop(){ if(labNode&&labNode.isConnected&&!RM&&L.lab.anim){paintLab()} labRAF=requestAnimationFrame(loop) }

/* ---------- Khung một mục ---------- */
items=defs.map(function(d,i){
  var it={i:i,d:d,sec:E('section','card glock'),star:false,wrong:0,flags:[],conf:null,tStart:0,tThink:null,tTotal:null,done:false,
    changes:0,hint:false,firstWrong:null,detail:null};
  it.sec.innerHTML='<div class="qt"><div class="stw" data-s>'+starSVG(false)+'</div><div class="txt"></div></div><div class="body"></div><div class="foot"></div>';
  main.appendChild(it.sec);
  return it;
});
function setStar(it,on){it.star=on;$('[data-s]',it.sec).innerHTML=starSVG(on);updateScore()}
function updateScore(){var n=items.filter(function(x){return x.star}).length;$('#hscore').textContent=n+'/'+L.total}
function complete(it){
  if(it.done)return;it.done=true;done++;it.tTotal=now()-it.tStart;
  if(it.tThink==null)it.tThink=it.tTotal;
  progSave();
  var nx=items[it.i+1], b=E('button','primary next', nx?('Tiếp: '+esc(nx.d.title)):'Xem bẫy tư duy');
  b.onclick=function(){b.remove();nx?reveal(it.i+1):showTraps()};
  $('.foot',it.sec).appendChild(b);
}
function reveal(i){
  var it=items[i];cur=i;it.sec.classList.remove('glock');it.tStart=now();
  var lost=G0&&G0.lost[i];
  if(lost&&it.d.kind==='mc'&&G0.lq[i])it.d.q=G0.lq[i];
  if(it.d.kind==='mc')renderMC(it);else if(it.d.kind==='ms')renderMS(it);else renderTF(it);
  if(lost){ // lần trước đã mất sao ở mục này rồi tải lại trang: làm lại để hiểu, không có sao
    if(lost==='wrong')it.wrong=1;else if(lost==='rwrong')it.rwrong=1;else if(lost==='hint')it.hint=true;else if(lost==='moves')it.changes=21;
    it.lostPrev=true;flag(it,'tải lại trang sau khi sai');
    $('.body',it.sec).insertAdjacentHTML('afterbegin','<div class="hint">Lần trước em đã '+(lost==='hint'?'dùng gợi ý':lost==='moves'?'kéo thanh trượt quá 20 lần':'chọn sai')+' ở mục này nên mục này không còn sao. Em vẫn làm lại để hiểu bài.</div>')}
  setTimeout(function(){it.sec.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})},60);
}

/* ---------- Trắc nghiệm ---------- */
function renderMC(it){
  var q=it.d.q, body=$('.body',it.sec);
  $('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(it.d.title)+'</small><br>'+fmt(esc(q.t));
  var cf=E('div','conf'), op=E('div','opts off'), msg=E('div');
  cf.innerHTML='<div style="width:100%;color:var(--muted);font-size:.9rem">Trước khi chọn: em tự tin cỡ nào?</div>';
  CONF.forEach(function(c){var b=E('button',null,c.e+' '+c.t);b.onclick=function(){
    it.conf=c.k;[].forEach.call(cf.querySelectorAll('button'),function(x){x.classList.remove('sel')});b.classList.add('sel');
    op.classList.remove('off');it.tConf=now()};cf.appendChild(b)});
  q.o.forEach(function(txt,idx){var b=E('button',null,fmt(esc(txt)));b.onclick=function(){pickMC(it,q,idx,b,op,msg,false)};op.appendChild(b)});
  body.appendChild(cf);body.appendChild(op);body.appendChild(msg);
}
function lock4(op,msg){
  op.classList.add('olock');var n=4;msg.querySelector('.cd')&&(msg.querySelector('.cd').textContent=' ('+n+'s)');
  var iv=setInterval(function(){n--;var c=msg.querySelector('.cd');if(c)c.textContent=n>0?' ('+n+'s)':'';
    if(n<=0){clearInterval(iv);op.classList.remove('olock')}},1000);
}
function pickMC(it,q,idx,btn,op,msg,isReason){
  if(it.done&&!isReason)return;
  if(it.tThink==null){it.tThink=now()-it.tStart;if(it.tThink<MINTH)flag(it,'nhanh')}
  if(idx===q.c){
    btn.classList.add('right');op.classList.add('off');
    if(!isReason){
      var ex=E('div','expl','<b>Đúng rồi.</b> '+fmt(esc(q.e||'')));msg.innerHTML='';msg.appendChild(ex);
      if(it.conf==='high'&&it.wrong>0)flag(it,'tự tin nhưng sai');
      if(q.r){var rq=q.r, rop=E('div','opts'), rm=E('div');
        var rt=E('div','qt','<div class="txt" style="margin-top:8px">'+fmt(esc(rq.t))+'</div>');
        rq.o.forEach(function(txt,j){var b=E('button',null,fmt(esc(txt)));b.onclick=function(){pickMC(it,rq,j,b,rop,rm,true)};rop.appendChild(b)});
        msg.appendChild(rt);msg.appendChild(rop);msg.appendChild(rm);it.reasonPending=true;return;}
      finishMC(it);
    }else{
      msg.innerHTML='<div class="expl"><b>Đúng.</b> Lí do này giải thích được hiện tượng.</div>';it.reasonPending=false;finishMC(it);
    }
  }else{
    btn.classList.add('wrong');btn.disabled=true;
    if(isReason){it.rwrong=(it.rwrong||0)+1;flag(it,'sai lí do')}else{it.wrong++;if(it.firstWrong==null)it.firstWrong=q.o[idx]}
    markLost(it,isReason?'rwrong':'wrong');
    if(it.wrong+(it.rwrong||0)>=2)flag(it,'thử từng đáp án');
    if(it.d.retest)flag(it,'sai khi đổi số');
    msg.innerHTML='<div class="hint">Gợi ý: '+fmt(esc(it.d.q.h||'Đọc lại đề.'))+'<span class="cd"></span></div>';
    lock4(op,msg);
  }
}
function flag(it,f){if(it.flags.indexOf(f)<0)it.flags.push(f)}
function finishMC(it){
  setStar(it,it.wrong===0&&!(it.rwrong));
  complete(it);
}

/* ---------- Nhiệm vụ kéo ---------- */
function renderMS(it){
  var m=it.d.m, body=$('.body',it.sec);
  $('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(it.d.title)+'</small><br>'+fmt(esc(m.t.replace(/^Nhiệm vụ \d+:\s*/,'')));
  if(!labNode){buildLab();
    $('#sls',labNode).addEventListener('input',function(e){
      var inp=e.target;if(inp.type!=='range')return;
      labState[inp.id.slice(3)]=+inp.value;paintLab();
      if(activeMS&&!activeMS.done&&activeMS.d.m.ok(labState))finishMS(activeMS);
    });
    $('#sls',labNode).addEventListener('change',function(){ if(activeMS&&!activeMS.done){activeMS.changes++;
      if(activeMS.changes>20){flag(activeMS,'chỉnh mò');if(activeMS.star)setStar(activeMS,false);markLost(activeMS,'moves')}} });
    loop();
  }
  body.appendChild(labNode);
  // Trạng thái xuất phát: m.start là số (áp cho thanh trượt đầu) hoặc đối tượng {k:giá trị}; thanh trượt không nêu thì về giá trị mặc định
  (function(){var st=m.start,sl=L.lab.sliders;
    sl.forEach(function(s,i){var v=s.val;
      if(typeof st==='number'){if(i===0)v=st}else if(st&&st[s.k]!=null)v=st[s.k];
      var inp=$('#sl_'+s.k,labNode);inp.value=v;labState[s.k]=+inp.value});
    paintLab()})();
  activeMS=it;
  var hb=E('button',null,'💡 Gợi ý (dùng gợi ý thì mất sao)'), hm=E('div');
  hb.onclick=function(){it.hint=true;flag(it,'dùng gợi ý');setStar(it,false);markLost(it,'hint');hm.innerHTML='<div class="hint">'+fmt(esc(m.h))+'</div>'};
  body.appendChild(hb);body.appendChild(hm);it.hb=hb;
  setStar(it,false);it.msStar=true;
  if(m.ok(labState)){}  // phòng trường hợp trạng thái đầu đã đạt
}
function finishMS(it){
  var m=it.d.m;
  if(it.tThink==null){it.tThink=now()-it.tStart}
  setStar(it,!it.hint&&it.changes<=20);
  it.hb.disabled=true;
  $('.foot',it.sec).appendChild(E('div','mem','<b>Ghi nhớ:</b> '+fmt(esc(m.k))));
  complete(it);
  activeMS=null;
}

/* ---------- Đúng/sai ---------- */
function renderTF(it){
  var tf=it.d.tf, body=$('.body',it.sec);
  $('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(it.d.title)+' · cần đúng ít nhất 3/4 ý</small><br>'+fmt(esc(tf.t));
  var box=E('div','tfs'), ans=[], rows=[];
  tf.s.forEach(function(s,j){
    var r=E('div','tfrow','<div>'+String.fromCharCode(97+j)+') '+fmt(esc(s.t))+'</div><div class="b"><button>Đúng</button><button>Sai</button></div><div class="ex"></div>');
    var bs=r.querySelectorAll('button');
    [true,false].forEach(function(v,bi){bs[bi].onclick=function(){
      if(it.tThink==null)it.tThink=now()-it.tStart;
      if(ans[j]!=null)return;ans[j]=v;bs[0].disabled=bs[1].disabled=true;bs[bi].classList.add('sel');
      if(ans.filter(function(x){return x!=null}).length===tf.s.length)evalTF(it,tf,ans,rows)}});
    rows.push(r);box.appendChild(r);
  });
  body.appendChild(box);
}
function evalTF(it,tf,ans,rows){
  var good=0;
  tf.s.forEach(function(s,j){var ok=ans[j]===s.v;if(ok)good++;rows[j].classList.add(ok?'ok':'no');
    rows[j].querySelector('.ex').innerHTML='<b>'+(ok?'✓ Em chọn đúng. ':'✗ Em chọn chưa đúng. ')+'</b>'+fmt(esc(s.e))});
  it.wrong=tf.s.length-good;it.tfAns=ans.slice();
  it.detail=tf.s.map(function(s,j){return {t:s.t,v:s.v,a:ans[j],e:s.e}});
  var total=now()-it.tStart;
  if(total<2*MINTH)flag(it,'nhanh');
  if(ans.every(function(a){return a===ans[0]}))flag(it,'chọn cùng một đáp án');
  setStar(it,good>=3);complete(it);
}

/* ---------- Bẫy tư duy ---------- */
var trapSec=E('section','card glock');main.appendChild(trapSec);
var sumSec=E('section','card glock');main.appendChild(sumSec);
var trapsRead=0;
function showTraps(){
  trapSec.classList.remove('glock');
  trapSec.innerHTML='<h2>Bẫy tư duy</h2><p style="color:var(--muted)">Mở từng bẫy, đọc ít nhất 5 giây mới sang bẫy kế. Đọc hết bẫy mới mở nhận xét.</p>';
  buildSummaryTop();
  var tw=E('div');trapSec.appendChild(tw);
  var traps=L.TRAPS;
  function openTrap(i){
    var t=traps[i], c=E('div','trap t'+(i%2));
    c.innerHTML='<h3>'+fmt(esc(t.t))+'</h3><div><b>Vì sao dễ sa bẫy:</b> '+fmt(esc(t.w))+'</div><div><b>Hiểu đúng:</b> '+fmt(esc(t.f))+'</div>';
    var b=E('button','primary',''), n=5;b.disabled=true;b.textContent='Đọc kĩ ('+n+'s)';
    var iv=setInterval(function(){n--;if(n<=0){clearInterval(iv);b.disabled=false;b.textContent=i<traps.length-1?'Đã đọc, mở bẫy tiếp theo':'Đã đọc, xem nhận xét'}else b.textContent='Đọc kĩ ('+n+'s)'},1000);
    b.onclick=function(){b.remove();trapsRead++;i<traps.length-1?openTrap(i+1):openSummary()};
    c.appendChild(b);tw.appendChild(c);c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});
  }
  var o=E('button','primary next','Mở bẫy 1');o.onclick=function(){o.remove();openTrap(0)};trapSec.appendChild(o);
  celebrate();
}

/* ---------- Tổng kết ---------- */
function stars(){return items.filter(function(x){return x.star}).length}
var FLAGTXT={'nhanh':'Có câu em trả lời rất nhanh (dưới '+(L.MINTH||9)+' giây): hãy đọc kĩ đề rồi mới chọn.',
 'thử từng đáp án':'Có câu em thử nhiều đáp án liên tiếp: thử từng cái chưa chắc là hiểu.',
 'sai lí do':'Em chọn đúng kết quả nhưng giải thích lí do chưa đúng: cần nắm “vì sao”.',
 'tự tin nhưng sai':'Có câu em rất tự tin nhưng sai: đây là chỗ cần cẩn thận nhất.',
 'sai khi đổi số':'Khi đổi số em chưa làm đúng: chưa chắc hiểu, có thể mới nhớ đáp án.',
 'chỉnh mò':'Có nhiệm vụ em kéo thanh trượt quá nhiều lần để mò đáp án.',
 'dùng gợi ý':'Em đã dùng gợi ý ở một số nhiệm vụ.',
 'chọn cùng một đáp án':'Có câu đúng/sai em chọn cùng một đáp án cho cả 4 ý.'};
function buildSummaryTop(){
  var n=stars();
  sumSec.classList.remove('glock');
  sumSec.innerHTML='<h2>Tổng kết</h2><div><b>'+esc(profile.name)+'</b> · lớp '+esc(profile.cls)+' · '+esc(profile.school)+'</div>'+
   '<div class="scorebox" style="font-size:1.4rem;margin:6px 0">'+starSVG(true).replace('class="star"','class="star" style="width:34px;height:36px"')+' '+n+'/'+L.total+' sao</div>'+
   '<div class="lockbox" id="lockc">🔒 Nhận xét sẽ mở sau khi em đọc hết các bẫy tư duy.</div><div id="sumbody"></div>';
}
function openSummary(){
  var n=stars(), sb=$('#sumbody');$('#lockc').remove();
  var firm=items.filter(function(x){return x.star}), weak=items.filter(function(x){return !x.star});
  var fl=[];items.forEach(function(x){x.flags.forEach(function(f){if(fl.indexOf(f)<0)fl.push(f)})});
  var cm=n===L.total?'Chắc tay! Em nắm bài này rất vững.':n>=7?'Khá tốt, còn vài chỗ cần ôn lại.':'Em đã hoàn thành bài, nhưng còn khá nhiều chỗ cần ôn: xem danh sách bên dưới.';
  var h='<p><b>'+cm+'</b> '+fmt(esc(L.closer))+'</p>';
  h+='<div class="tiles"><div class="tile"><b>'+firm.length+'</b>mục làm chắc</div><div class="tile"><b>'+weak.length+'</b>mục cần ôn</div><div class="tile"><b>'+fl.length+'</b>thói quen cần chú ý</div></div>';
  h+='<h2 style="margin-top:12px">Em làm chắc</h2><ul>'+(firm.length?firm.map(function(x){return '<li>'+esc(x.d.title)+'</li>'}).join(''):'<li>Chưa có mục nào được sao ngay lần đầu.</li>')+'</ul>';
  h+='<h2>Chỗ cần ôn</h2>';
  if(!weak.length)h+='<p>Không có.</p>';
  weak.forEach(function(x){
    var d=x.d;h+='<div class="rev"><b>'+esc(d.title)+'</b><br>';
    if(d.kind==='mc'){h+=(x.firstWrong?'Em chọn: '+fmt(esc(x.firstWrong))+'<br>':'')+'Đáp án đúng: '+fmt(esc(d.q.o[d.q.c]))+'<br>Vì sao: '+fmt(esc(d.q.e))}
    else if(d.kind==='ms'){h+=(x.hint?'Em đã dùng gợi ý. ':'')+(x.changes>20?'Em kéo nhiều lần. ':'')+'Ghi nhớ: '+fmt(esc(d.m.k))}
    else if(x.detail){x.detail.forEach(function(s,j){if(s.a!==s.v)h+='Ý '+String.fromCharCode(97+j)+' em chọn '+(s.a?'Đúng':'Sai')+', đáp án '+(s.v?'Đúng':'Sai')+': '+fmt(esc(s.e))+'<br>'})}
    h+='</div>';
  });
  h+='<h2>Thói quen</h2><ul>'+(fl.length?fl.map(function(f){return '<li>'+esc(FLAGTXT[f]||f)+'</li>'}).join(''):'<li>Chưa thấy thói quen đáng lo.</li>')+'</ul>';
  h+='<details><summary><b>Biết thêm</b></summary><ul>'+L.MORE.map(function(m){return '<li>'+fmt(esc(m))+'</li>'}).join('')+'</ul></details>';
  h+='<h2>Sổ ghi chép</h2><textarea id="note" rows="3" placeholder="Em ghi lại điều muốn nhớ…"></textarea>';
  var code=makeCode(), sid=L.id+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  h+='<h2>Nộp bài cho thầy/cô</h2><p>Bấm <b>Nộp bài</b> để gửi kết quả cho thầy/cô. Chờ đến khi hiện dòng chữ xanh “Đã nộp thành công”.</p>'+
    '<div class="row"><button class="primary" id="bsend">📤 Nộp bài</button><button id="bre">Làm lại</button></div><div class="sendst" id="sendst" aria-live="polite"></div>'+
    '<details id="fallback"><summary>Không nộp được? Dùng mã nộp bài</summary><p>Sao chép mã này và gửi cho thầy/cô qua Zalo.</p><div class="code" id="codebox">'+esc(code)+'</div>'+
    '<div class="row"><button id="bcopy">📋 Sao chép mã</button><button id="bshare">Chia sẻ</button><button id="bdl">Tải file</button></div></details>'+
    '<details><summary>Bảng số liệu chi tiết (cho giáo viên)</summary><table><tr><th>Mục</th><th>Nghĩ trước khi chọn (s)</th><th>Tổng (s)</th><th>Sai</th><th>Sao</th><th>Cờ</th></tr>'+
    items.map(function(x){return '<tr><td>'+esc(x.d.title)+'</td><td>'+sec(x.tThink||0)+'</td><td>'+sec(x.tTotal||0)+'</td><td>'+x.wrong+'</td><td>'+(x.star?1:0)+'</td><td>'+esc(x.flags.join(', '))+'</td></tr>'}).join('')+'</table></details>';
  sb.innerHTML=h;
  var nt=$('#note');nt.value=ls(PREF+'note:'+L.id)||'';nt.oninput=function(){ls(PREF+'note:'+L.id,nt.value)};
  $('#bcopy').onclick=function(){
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(function(){toast('Đã sao chép mã')},fb);else fb();
    function fb(){var r=document.createRange();r.selectNodeContents($('#codebox'));var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');toast('Đã sao chép mã')}catch(e){toast('Hãy giữ và chọn Sao chép')}}};
  $('#bshare').onclick=function(){if(navigator.share)navigator.share({title:L.title,text:code}).catch(function(){});else toast('Máy này chưa hỗ trợ chia sẻ: hãy dùng Sao chép mã')};
  $('#bdl').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download=L.id+'-'+(profile.name||'hocsinh').replace(/[^\p{L}\p{N}]+/gu,'_')+'.txt';a.click()};
  $('#bre').textContent='Làm lại từ đầu';
  $('#bre').onclick=function(){if(!confirm('Làm lại từ đầu? Kết quả đang lưu của bài này sẽ bị xoá (điểm cao nhất vẫn giữ).'))return;progClear();location.reload()};
  var bs=$('#bsend'),st=$('#sendst');
  function setSt(c,m){st.className='sendst '+c;st.innerHTML=m}
  if(!window.SUBMIT_URL){bs.disabled=true;setSt('bad','Thầy/cô chưa cài địa chỉ nhận bài. Em mở mục “Không nộp được?” bên dưới để lấy mã nộp.')}
  bs.onclick=function(){
    bs.disabled=true;bs.textContent='Đang gửi…';setSt('wait','Đang gửi bài, em đừng đóng trang…');
    queueAdd({sid:sid,code:code});
    sendCode(sid,code,function(ok){
      if(ok){queueDel(sid);bs.textContent='✅ Đã nộp';setSt('good','Đã nộp thành công lúc '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'. Thầy/cô đã nhận được bài của em.')}
      else{bs.disabled=false;bs.textContent='📤 Gửi lại';setSt('bad','Chưa gửi được (mạng yếu hoặc mất mạng). Em bấm “Gửi lại”. Bài đã được lưu trên máy, lần sau mở trang có mạng sẽ tự gửi. Nếu vẫn lỗi, dùng mã nộp bên dưới.');$('#fallback').open=true}
    })};
  sumSec.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
}
/* ---------- Gửi bài về Google Sheet (JSONP để biết chắc đã nhận; chạy được trên Safari iPhone/iPad) ---------- */
var QKEY=PREF+'pending';
function queueGet(){try{return JSON.parse(ls(QKEY)||'[]')}catch(e){return []}}
function queueAdd(it){var q=queueGet().filter(function(x){return x.sid!==it.sid});q.push(it);ls(QKEY,JSON.stringify(q.slice(-20)))}
function queueDel(sid){ls(QKEY,JSON.stringify(queueGet().filter(function(x){return x.sid!==sid})))}
function sendCode(sid,code,cb){
  var fin1=false,cbn='__vlcb'+Math.random().toString(36).slice(2),s=document.createElement('script');
  function fin(ok){if(fin1)return;fin1=true;clearTimeout(tm);try{delete window[cbn]}catch(e){window[cbn]=undefined}if(s.parentNode)s.parentNode.removeChild(s);
    if(!ok){try{fetch(window.SUBMIT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({sid:sid,code:code})}).catch(function(){})}catch(e){}}
    cb(ok)}
  window[cbn]=function(r){fin(!!(r&&r.ok))};
  s.src=window.SUBMIT_URL+(window.SUBMIT_URL.indexOf('?')<0?'?':'&')+'lid='+encodeURIComponent(sid)+'&code='+encodeURIComponent(code)+'&callback='+cbn;
  s.async=true;s.onerror=function(){fin(false)};
  var tm=setTimeout(function(){fin(false)},20000);
  document.head.appendChild(s)}
function flushQueue(){
  if(!window.SUBMIT_URL||navigator.onLine===false)return;
  queueGet().forEach(function(it){sendCode(it.sid,it.code,function(ok){if(ok){queueDel(it.sid);toast('Bài nộp trước đó (chưa gửi được) nay đã gửi xong.')}})})}
setTimeout(flushQueue,1500);
function makeCode(){
  var o={v:2,lesson:L.id,title:L.title,name:profile.name,cls:profile.cls,school:profile.school,stars:stars(),total:L.total,ts:now(),at:new Date().toISOString(),mins:Math.round((now()-T0)/600)/100,
    items:items.map(function(x){return {id:x.d.title,think:sec(x.tThink||0),total:sec(x.tTotal||0),wrong:x.wrong,star:x.star?1:0,flags:x.flags,conf:x.conf}})};
  return 'VL12.'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
}

/* ---------- Chúc mừng ---------- */
function celebrate(){
  var n=stars();
  if(n<L.total||RM){toast('Hoàn thành: '+n+'/'+L.total+' sao');return}
  var cv=E('canvas');cv.id='fx';document.body.appendChild(cv);var cx=cv.getContext('2d');
  function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();
  var ps=[],t0=now(),lk=E('div');lk.id='like';document.body.appendChild(lk);
  function burst(){var x=Math.random()*cv.width*.8+cv.width*.1,y=Math.random()*cv.height*.4+cv.height*.1,h=Math.random()*360;
    for(var i=0;i<50;i++){var a=Math.random()*6.283,s=1+Math.random()*4;ps.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:h})}}
  var last=0;
  (function f(){var tt=now()-t0;
    if(tt-last>350&&tt<4000){burst();last=tt}
    cx.fillStyle='rgba(18,9,31,.25)';cx.globalCompositeOperation='destination-out';cx.fillRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';
    ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.l-=.012;cx.fillStyle='hsla('+p.h+',100%,60%,'+Math.max(0,p.l)+')';cx.fillRect(p.x,p.y,2.5,2.5)});
    ps=ps.filter(function(p){return p.l>0});
    lk.textContent='👍 '+Math.min(1000000,Math.floor(1000000*Math.min(1,tt/3000))).toLocaleString('vi-VN');
    if(tt<6000)requestAnimationFrame(f);else{cv.remove();lk.remove()}})();
}

/* ---------- Lưu tiến độ trên máy: tải lại trang không mất sao ---------- */
var GKEY=PREF+'prog:'+L.id, SKEY=PREF+'scores', G0=null, started=false;
var KEEP=['star','wrong','rwrong','flags','conf','tThink','tTotal','changes','hint','firstWrong','detail','tfAns'];
function progLoad(){
  var g=null;try{g=JSON.parse(ls(GKEY)||'null')}catch(e){}
  if(!g||g.v!==1||g.n!==items.length||!g.R)return null;
  g.lost=g.lost||{};g.lq=g.lq||{};return g}
function progClear(){try{localStorage.removeItem(GKEY)}catch(e){}}
function progSave(){
  if(!started)return;
  var R={};items.forEach(function(x){if(!x.done)return;var r={};KEEP.forEach(function(k){r[k]=x[k]});if(x.d.kind==='mc')r.q=x.d.q;R[x.i]=r});
  var g={v:1,n:items.length,name:profile.name,T0:T0,R:R,lost:(G0&&G0.lost)||{},lq:(G0&&G0.lq)||{},at:now()};
  G0=g;ls(GKEY,JSON.stringify(g));
  // điểm tóm tắt cho trang mục lục
  var sc={};try{sc=JSON.parse(ls(SKEY)||'{}')||{}}catch(e){}
  var nd=Object.keys(R).length,st=Object.keys(R).filter(function(k){return R[k].star}).length;var PG=(location.pathname.split('/').pop()||'').replace(/\.html$/,'')||L.id,old=sc[PG]||{};
  var seq=items.map(function(x){var r=R[x.i];return r?(r.star?'1':'0'):'-'}).join('');
  sc[PG]={seq:seq,stars:st,done:nd,n:items.length,total:L.total,best:Math.max(old.best||0,nd===items.length?st:0),at:now()};
  ls(SKEY,JSON.stringify(sc))}
function markLost(it,why){
  if(!started)return;G0=G0||{v:1,n:items.length,R:{},lost:{},lq:{}};
  if(G0.lost[it.i])return;G0.lost[it.i]=why;if(it.d.kind==='mc')G0.lq[it.i]=it.d.q;progSave()}
function showDone(it){
  var d=it.d,body=$('.body',it.sec),h='<p style="color:var(--muted);margin:.2em 0">Em đã làm mục này '+(it.star?'và được sao.':'nhưng không có sao.')+'</p>';
  it.sec.classList.remove('glock');$('[data-s]',it.sec).innerHTML=starSVG(it.star);
  if(d.kind==='mc'){$('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(d.title)+'</small><br>'+fmt(esc(d.q.t));
    h+='<div class="expl"><b>Đáp án:</b> '+fmt(esc(d.q.o[d.q.c]))+(d.q.r?'. <b>Vì:</b> '+fmt(esc(d.q.r.o[d.q.r.c])):'')+'<br>'+fmt(esc(d.q.e||''))+'</div>'}
  else if(d.kind==='ms'){$('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(d.title)+'</small><br>'+fmt(esc(d.m.t.replace(/^Nhiệm vụ \d+:\s*/,'')));
    h+='<div class="mem"><b>Ghi nhớ:</b> '+fmt(esc(d.m.k))+'</div>'}
  else{$('.txt',it.sec).innerHTML='<small style="color:var(--muted)">'+esc(d.title)+'</small><br>'+fmt(esc(d.tf.t));
    h+=d.tf.s.map(function(s,j){var ok=it.tfAns&&it.tfAns[j]===s.v;return '<div class="tfrow '+(ok?'ok':'no')+'"><div>'+String.fromCharCode(97+j)+') '+fmt(esc(s.t))+' → <b>'+(s.v?'Đúng':'Sai')+'</b></div></div>'}).join('')}
  body.innerHTML=h}
function resume(g){
  T0=g.T0||now();var next=-1;
  items.forEach(function(it){var r=g.R[it.i];
    if(r){KEEP.forEach(function(k){if(r[k]!==undefined)it[k]=r[k]});if(r.q)it.d.q=r.q;it.done=true;done++;showDone(it)}
    else if(next<0)next=it.i});
  updateScore();
  if(next>=0)reveal(next);else showTraps()}

/* ---------- Sự kiện khởi động ---------- */
G0=progLoad();
var nd0=G0?Object.keys(G0.R).length:0, has0=G0&&(nd0>0||Object.keys(G0.lost).length>0);
if(has0){
  var st0=Object.keys(G0.R).filter(function(k){return G0.R[k].star}).length;
  var rb=E('div','resume','<div class="hint"><b>'+(nd0>=items.length?'Em đã làm xong bài này':'Em đang làm dở bài này')+'</b> ('+esc(G0.name||'')+'): xong '+nd0+'/'+items.length+' mục, được '+st0+' sao.</div>');
  var bnew=E('button',null,'Làm lại từ đầu');
  bnew.onclick=function(){if(!confirm('Làm lại từ đầu? Kết quả đang lưu của bài này sẽ bị xoá.'))return;progClear();location.reload()};
  $('#go').textContent=nd0>=items.length?'Xem lại kết quả':'Làm tiếp';
  $('#go').before(rb);$('#go').after(bnew);
}
$('#go').onclick=function(){
  var n=$('#pn').value.trim(),c=$('#pc').value.trim(),s=$('#ps').value.trim();
  if(!n||!c||!s){toast('Em điền đủ họ tên, lớp, trường nhé');return}
  profile={name:n,cls:c,school:s};ls(PREF+'profile',JSON.stringify(profile));
  s0.classList.add('glock');started=true;
  if(has0&&G0.name===n){resume(G0);return}
  if(has0){progClear();G0=null;toast('Tên khác với bài đang lưu nên em bắt đầu bài mới.')}
  T0=now();progSave();reveal(0);
};
window.__ENGINE={items:items,state:labState,stars:stars,Q:Q,RT:RT,shuffleQ:shuffleQ,cur:function(){return cur}};
})();
