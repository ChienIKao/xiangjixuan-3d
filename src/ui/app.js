import * as T from 'three';
import qrcode from 'qrcode-generator';
import { stageRect } from '../core/stage.js';
import { META,PARAGRAPHS,BEATS,NOTES,SUPPLEMENTS,PLACES,ERAS } from '../content/script.js';
export function loadPreferences(){try{return {...{vertical:true,stepReveal:false,gloss:false,sound:false,quality:'auto',collapsed:false,textScale:2,subtitles:true},...JSON.parse(localStorage.getItem('xjx-preferences')||'{}')};}catch{return {vertical:true,stepReveal:false,gloss:false,sound:false,quality:'auto',collapsed:false,textScale:2,subtitles:true};}}
const SITE_URL='https://xiangjixuan-3d.pages.dev/';
function siteUrl(){return /^https?:$/.test(location.protocol)&&!/^(localhost|127\.|\[::1\])/.test(location.hostname)?location.origin+location.pathname:SITE_URL;}
function qrSvg(text){const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),m=2;let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+m} ${r+m}h1v1h-1z`;return `<svg viewBox="0 0 ${n+2*m} ${n+2*m}" shape-rendering="crispEdges" aria-hidden="true"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#22302a"/></svg>`;}
export function createUI(app,prefs){
  const mobile=matchMedia('(max-width:759px)');if(mobile.matches)prefs.collapsed=true;
  mobile.addEventListener('change',e=>{if(e.matches){prefs.collapsed=true;applyPreferences();}});
  app.innerHTML=`<main id="stage" aria-label="項脊軒三維場景"></main><div class="paper-vignette"></div><div id="fade-layer"></div>
  <header class="masthead"><a class="brand" href="#" aria-label="回到封面"><span class="seal"></span><span>項脊軒志<small>一室之間・三世之情</small></span></a><span id="chapter-chip">文本裡的江南書齋</span></header>
  <button id="menu-toggle" aria-label="展開工具列" aria-expanded="false">☰</button><nav id="toolbar" aria-label="教學工具列">
  <button data-action="mode" title="導覽／探索（E）" aria-label="切換導覽與自由探索">⌖<span>探索</span></button>
  <button data-action="gloss" title="語譯（G）" aria-label="顯示語譯">譯<span>語譯</span></button>
  <button data-action="notes" title="注釋" aria-label="顯示注釋">注<span>注釋</span></button>
  <button data-action="reveal" title="藍字逐步顯示（B）" aria-label="藍字逐步顯示">藍<span>藍字</span></button>
  <button data-action="subtitles" title="字幕（S）" aria-label="顯示或隱藏字幕">字<span>字幕</span></button>
  <button data-action="fullscreen" title="全螢幕（F）" aria-label="切換全螢幕">⛶<span>全螢幕</span></button>
  <button data-action="settings" title="設定" aria-label="設定" aria-expanded="false" aria-controls="settings">⚙<span>設定</span></button>
  <div id="settings" hidden role="group" aria-label="設定">
  <div class="setting-row"><span>字級</span><div class="stepper"><button data-action="smaller" title="字小一點（-）" aria-label="字小一點">A−</button><output id="text-scale"></output><button data-action="bigger" title="字大一點（+）" aria-label="字大一點">A+</button></div></div>
  <div class="setting-row"><span>排版</span><button data-action="vertical" class="pill" aria-label="切換直書與橫書"><span>直書</span></button></div>
  <div class="setting-row"><span>聲音（M）</span><button data-action="sound" class="pill" aria-label="開關聲音"><span>關</span></button></div>
  <label class="setting-row"><span>畫質</span><select id="quality" aria-label="畫質"><option value="auto">自動</option><option value="high">高</option><option value="medium">中</option><option value="low">低</option></select></label>
  <button data-action="help" class="setting-help">操作說明（?）</button></div></nav>
  <section id="cover" class="cover"><div class="eyebrow">明・歸有光</div><h1></h1><p class="cover-line">一間書齋，盛著三代人的身影。</p><div class="cover-rule"></div><div class="cover-actions"><button id="start" class="primary" disabled>正在構築庭院……</button><button id="explore-start" disabled>自由探索 ↗</button></div><p class="disclaimer"></p></section>
  <button id="cover-qr" title="點一下放大" aria-label="手機掃描開啟網頁，點一下放大">${qrSvg(siteUrl())}<span>手機掃描開啟</span></button>
  <div id="webgl-message" hidden role="status"></div>
  <section id="explore-bar" hidden aria-label="探索時期"><span>時期</span><select id="era" aria-label="選擇時期"></select><label><input id="cutaway" type="checkbox"> 掀開屋頂</label><span class="explore-hint">拖曳環視・滾輪縮放</span></section>
  <aside id="text-panel" aria-label="原文面板"><button id="panel-toggle" aria-label="收合原文面板" title="收合原文（H）">›</button><div class="panel-heading"><div class="para-nav"><button id="para-prev" aria-label="上一段第一句" title="上一段">‹</button><h2 id="para-num"></h2><button id="para-next" aria-label="下一段第一句" title="下一段">›</button></div><div class="para-buttons"><button id="paragraph-theme" hidden>段旨</button><button id="paragraph-extra" hidden>補充</button></div></div><div id="passage" tabindex="0" aria-label="段落原文"></div><div class="panel-footer">點選句子跳轉・點底線讀注釋</div></aside>
  <div id="world-labels"></div><div id="labels" aria-label="場景地點"></div><div id="bubbles"></div><article id="card" hidden><button id="card-close" aria-label="關閉說明卡">×</button><div class="eyebrow">閱讀線索</div><h2></h2><p></p><button id="card-jump" hidden>跳到這句 →</button></article>
  <div id="effect-caption" aria-live="polite"></div><section id="reading" hidden aria-label="目前句子"><div class="reading-top"><span id="beat-context"></span><span class="read-hint">← 上一句 <b>／</b> 下一句 →</span></div><div id="subtitle"></div><div id="gloss" hidden></div><div class="navigation"><div class="nav-pair left"><button class="nav-prev" aria-label="上一句">←</button><button class="nav-next" aria-label="下一句">→</button></div><div id="timeline" aria-label="段落時間軸"></div><span id="counter"></span><div class="nav-pair"><button class="nav-prev" aria-label="上一句">←</button><button class="nav-next" aria-label="下一句">→</button></div></div></section>
  <div id="reading-mini" aria-label="字幕已隱藏"><button class="nav-prev" aria-label="上一句">←</button><button id="show-reading" data-action="subtitles">顯示字幕</button><button class="nav-next" aria-label="下一句">→</button></div><dialog id="dialog"><button id="dialog-close" aria-label="關閉視窗">×</button><h2></h2><div class="dialog-body"></div></dialog><div id="toast" role="status"></div><div id="debug" hidden></div>`;
  const $=id=>document.getElementById(id);const actions={};let mode='cover',currentBeat=BEATS[0],notes=true,labels=[],bubbles=[],toastTimer;
  $('cover').querySelector('h1').textContent=META.title;document.querySelector('.seal').textContent=META.seal;document.querySelector('.disclaimer').textContent=META.disclaimer;
  const TEXT_SCALES=[1,1.5,2,2.5,3];const save=()=>{try{localStorage.setItem('xjx-preferences',JSON.stringify(prefs));}catch{}};
  function preference(key,value){prefs[key]=value;save();applyPreferences();}
  function applyPreferences(){document.documentElement.style.setProperty('--ts',String(prefs.textScale));positionGlosses();document.body.classList.toggle('horizontal',!prefs.vertical);document.body.classList.toggle('panel-collapsed',prefs.collapsed);document.body.classList.toggle('reading-hidden',!prefs.subtitles);$('gloss').hidden=!prefs.gloss;
    for(const [key,pressed] of [['vertical',prefs.vertical],['gloss',prefs.gloss],['sound',prefs.sound],['notes',notes],['reveal',prefs.stepReveal],['subtitles',prefs.subtitles]])document.querySelector(`#toolbar [data-action="${key}"]`).setAttribute('aria-pressed',String(pressed));
    $('quality').value=prefs.quality;$('text-scale').textContent=`${prefs.textScale}×`;document.querySelector('[data-action="vertical"] span').textContent=prefs.vertical?'直書':'橫書';document.querySelector('[data-action="sound"] span').textContent=prefs.sound?'開':'關';$('panel-toggle').textContent=prefs.collapsed?'‹':'›';$('panel-toggle').setAttribute('aria-label',prefs.collapsed?'展開原文面板':'收合原文面板');}
  for(const p of PARAGRAPHS){const group=document.createElement('div');group.className='timeline-group';const name=document.createElement('span');name.textContent=p.num;group.append(name);for(const b of BEATS.filter(b=>b.para===p.id)){const btn=document.createElement('button');btn.title=b.text;btn.setAttribute('aria-label',`第${p.num}段：${b.text}`);btn.dataset.beat=b.id;btn.onclick=()=>actions.goTo?.(b.id);group.append(btn);}$('timeline').append(group);}
  for(const era of ERAS){const option=document.createElement('option');option.value=era.beat;option.textContent=era.name;$('era').append(option);}$('era').value=BEATS.at(-1).id;
  const beatRanges=new Map();
  for(const para of PARAGRAPHS){let start=0;for(const beat of BEATS.filter(b=>b.para===para.id)){beatRanges.set(beat.id,{start,end:start+beat.text.length});start+=beat.text.length;}}
  function locate(item){const text=PARAGRAPHS.find(p=>p.id===item.p).text;const start=item.at===undefined?text.indexOf(item.key):text.indexOf(item.at)+item.at.indexOf(item.key);return {...item,start,end:start+item.key.length};}
  const noteRanges=NOTES.map(locate),supplementRanges=SUPPLEMENTS.map((item,id)=>({...locate(item),id}));
  let revealed=new Set(),backTo=null;
  const supplementsFor=beat=>{const range=beatRanges.get(beat.id);return supplementRanges.filter(s=>s.p===beat.para&&s.start>=range.start&&s.end<=range.end).sort((a,b)=>a.start-b.start);};
  function textBody(parts){const body=document.createElement('div');for(const [text,blue] of parts){if(!text)continue;const p=document.createElement('p');p.textContent=text;if(blue)p.className='blue-extra';body.append(p);}return body;}
  function noteModal(note){const body=textBody([[note.note,false],[note.extra,true]]);const label=document.createElement('div');label.className='note-label';label.textContent=`注釋 ${note.n}`;body.prepend(label);modal(note.key,body,'note-modal');}
  function supplementModal(item){modal(item.title||item.key,textBody([[item.gloss,true],[item.detail,true]]));}
  function activate(el,open){el.tabIndex=0;el.role='button';el.onclick=e=>{e.stopPropagation();open();};el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();open();}};}
  function syncReveal(){
    $('subtitle').querySelectorAll('.supplement-term').forEach(el=>{const box=el.querySelector('.supplement-gloss');if(box){box.hidden=!revealed.has(Number(el.dataset.supplement));el.setAttribute('aria-expanded',String(!box.hidden));}});
    $('subtitle').classList.toggle('gloss-open',!!$('subtitle').querySelector('.supplement-gloss:not([hidden])'));positionGlosses();
    const index=BEATS.indexOf(currentBeat),items=supplementsFor(currentBeat).filter(s=>s.gloss);
    const atStart=index===0&&!(prefs.stepReveal&&items.some(s=>revealed.has(s.id))),atEnd=index===BEATS.length-1&&!actions.staged?.()&&!(prefs.stepReveal&&items.some(s=>!revealed.has(s.id)));
    document.querySelectorAll('.nav-prev').forEach(b=>b.disabled=atStart);document.querySelectorAll('.nav-next').forEach(b=>b.disabled=atEnd);
    const para=PARAGRAPHS.findIndex(p=>p.id===currentBeat.para);$('para-prev').disabled=para===0;$('para-next').disabled=para===PARAGRAPHS.length-1;
  }
  function positionGlosses(){
    const bounds=$('subtitle').getBoundingClientRect();
    $('subtitle').querySelectorAll('.supplement-gloss:not([hidden])').forEach(box=>{box.style.transform='';const rect=box.getBoundingClientRect();const shift=Math.max(bounds.left-rect.left,Math.min(0,bounds.right-rect.right));box.style.transform=`translateX(${shift}px)`;});
  }
  addEventListener('resize',positionGlosses);
  function toggleSupplement(item){revealed.has(item.id)?revealed.delete(item.id):revealed.add(item.id);syncReveal();}
  function navigate(direction){
    if(mode==='guide'){
      const items=supplementsFor(currentBeat).filter(s=>s.gloss);
      if(prefs.stepReveal){const item=direction>0?items.find(s=>!revealed.has(s.id)):[...items].reverse().find(s=>revealed.has(s.id));if(item){toggleSupplement(item);return;}}
      const index=BEATS.indexOf(currentBeat);if(index+direction<0||index+direction>=BEATS.length){if(direction>0&&actions.staged?.())actions.next?.();return;}
      backTo=direction<0&&prefs.stepReveal?BEATS[index-1].id:null;
    }
    direction>0?actions.next?.():actions.prev?.();
  }
  function annotatedText(beat,subtitle=false){
    const fragment=document.createDocumentFragment(),range=beatRanges.get(beat.id);
    const matching=notes?noteRanges.filter(n=>n.p===beat.para&&n.start>=range.start&&n.end<=range.end):[];
    const supplements=supplementsFor(beat);let parent=fragment;
    for(let i=0;i<beat.text.length;){
      const position=range.start+i,item=supplements.find(s=>s.start<=position&&position<s.end);
      if(item&&position===item.start){
        const term=document.createElement('span');term.className='supplement-term';term.dataset.supplement=item.id;term.setAttribute('aria-label',`${item.key}：看解釋`);
        activate(term,()=>subtitle&&item.gloss?toggleSupplement(item):supplementModal(item));fragment.append(term);parent=term;
      }
      const char=String.fromCodePoint(beat.text.codePointAt(i)),note=matching.find(n=>n.start<=position&&position<n.end);
      if(note){const term=document.createElement('span');term.className='note-term';term.textContent=char;if(!item){term.setAttribute('aria-label',`${note.key}：讀注釋`);activate(term,()=>noteModal(note));}parent.append(term);}else parent.append(char);
      const end=position+char.length;
      for(const n of matching.filter(n=>n.end===end)){
        const marker=document.createElement('button');marker.className='note-number';marker.textContent=n.n<=20?String.fromCodePoint(0x2460+n.n-1):n.n<=35?String.fromCodePoint(0x3251+n.n-21):n.n<=50?String.fromCodePoint(0x32b1+n.n-36):String(n.n);if(n.n>50)marker.classList.add('number-circle');marker.setAttribute('aria-label',`注釋${n.n}：${n.key}`);activate(marker,()=>noteModal(n));parent.append(marker);
      }
      if(item&&end===item.end){
        if(!item.gloss){const marker=document.createElement('button');marker.className='supplement-detail';marker.textContent='補';marker.setAttribute('aria-label',`${item.title||item.key}：補充`);activate(marker,()=>supplementModal(item));parent.append(marker);}
        if(subtitle&&item.gloss){
          const box=document.createElement('span');box.className='supplement-gloss';box.hidden=!revealed.has(item.id);box.textContent=item.gloss;box.onclick=e=>e.stopPropagation();
          if(item.detail){const more=document.createElement('button');more.textContent='補充 ›';activate(more,()=>modal(item.title||item.key,textBody([[item.detail,true]])));box.append(more);}
          parent.append(box);parent.setAttribute('aria-expanded',String(!box.hidden));
        }
        parent=fragment;
      }
      i+=char.length;
    }
    return fragment;
  }
  function passage(beat){const para=PARAGRAPHS.find(p=>p.id===beat.para);$('para-num').textContent=`第${para.num}段`;$('chapter-chip').textContent=`第${para.num}段`;$('paragraph-extra').hidden=!para.extra;$('paragraph-theme').hidden=!para.theme;$('paragraph-theme').onclick=()=>modal(`第${PARAGRAPHS.filter(p=>p.theme===para.theme).map(p=>p.num).join('、')}段・段旨`,textBody([[para.theme,true]]));$('paragraph-extra').onclick=()=>modal(`第${para.num}段・補充`,textBody([[para.extra,true]]));$('passage').replaceChildren();
    for(const b of BEATS.filter(b=>b.para===beat.para)){const el=document.createElement('span');el.className='sentence'+(b.id===beat.id?' current':'');el.dataset.beat=b.id;el.tabIndex=0;el.role='button';el.setAttribute('aria-label',`跳到${b.id}：${b.text}`);if(b.id===beat.id)el.setAttribute('aria-current','step');el.append(annotatedText(b));el.onclick=()=>actions.goTo?.(b.id);el.onkeydown=e=>{if(e.target===el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();actions.goTo?.(b.id);}};$('passage').append(el);}
    requestAnimationFrame(()=>{$('passage').querySelector('.current')?.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});});
  }
  function modal(title,body,kind=''){$('dialog').className=kind;$('dialog').querySelector('h2').textContent=title;const target=$('dialog').querySelector('.dialog-body');target.replaceChildren();if(typeof body==='string'){const p=document.createElement('p');p.textContent=body;target.append(p);}else target.append(body);if(!$('dialog').open)$('dialog').showModal();}
  function help(){const div=document.createElement('div');const p=document.createElement('p');p.textContent='用鍵盤或簡報筆逐句閱讀。可拖曳場景環視，探索模式可選擇時期與地點。手機左右滑動可換句。藍字點一下看解釋，換句時不會自動跳出；按 B 開啟逐步顯示後，按下一句會先依序跳出藍字解釋。';div.append(p);const table=document.createElement('table');for(const [key,desc] of [['→ ↓ PageDown 空白鍵 Enter','下一句'],['← ↑ PageUp Backspace','上一句'],['Home / End','第一句／最後一句'],['1～6','各段第一句'],['S','字幕 顯示／隱藏'],['＋ / －','字大／字小'],['B','藍字逐步顯示 開／關'],['H / G / M','原文面板／語譯／聲音'],['E / F / ?','探索／全螢幕／說明']]){const tr=document.createElement('tr');for(const text of [key,desc]){const td=document.createElement('td');td.textContent=text;tr.append(td);}table.append(tr);}div.append(table);const disclaimer=document.createElement('p');disclaimer.textContent=META.disclaimer;div.append(disclaimer);modal('操作說明',div);}
  function toast(text){$('toast').textContent=text;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2600);}
  function card(data,jump){$('card').hidden=false;$('card').querySelector('h2').textContent=data.title;$('card').querySelector('p').textContent=data.body;$('card-jump').hidden=!jump;$('card-jump').onclick=()=>actions.goTo?.(jump);}
  function setMode(value){mode=value;document.body.dataset.mode=value;$('cover').hidden=value!=='cover';$('cover-qr').hidden=value!=='cover';if(value!=='cover')document.body.classList.remove('qr-zoomed');$('reading').hidden=value!=='guide';$('text-panel').hidden=value!=='guide';$('explore-bar').hidden=value!=='explore';$('labels').hidden=value!=='explore';document.querySelector('[data-action="mode"] span').textContent=value==='explore'?'導覽':'探索';document.querySelector('[data-action="mode"]').setAttribute('aria-pressed',String(value==='explore'));if(value!=='guide')$('bubbles').replaceChildren();}
  function clearLabels(){labels=[];$('labels').replaceChildren();}
  function exploreLabels(state){clearLabels();for(const p of PLACES){if(p.requires&&!state[p.requires])continue;const el=document.createElement('button');el.className='place-label';el.textContent=p.name;el.setAttribute('aria-label',`探索${p.name}`);el.onclick=()=>{actions.focus?.(p);card({title:p.name,body:p.desc},p.beat);};$('labels').append(el);labels.push({el,pos:new T.Vector3(...p.pos)});}}
  function setEra(value){$('era').querySelector('[data-current]')?.remove();if(!ERAS.some(e=>e.beat===value)){const option=document.createElement('option');option.value=value;option.textContent='目前句子';option.dataset.current='';$('era').append(option);}$('era').value=value;$('cutaway').checked=false;}
  function showGuide(beat,index){currentBeat=beat;revealed=new Set(backTo===beat.id?supplementsFor(beat).filter(s=>s.gloss).map(s=>s.id):[]);backTo=null;setMode('guide');$('subtitle').replaceChildren(annotatedText(beat,true));$('gloss').textContent=beat.gloss;$('counter').textContent=`${index+1} / ${BEATS.length}`;$('beat-context').textContent=`第${PARAGRAPHS.find(p=>p.id===beat.para).num}段 · ${String(index+1).padStart(2,'0')}`;
    syncReveal();passage(beat);document.querySelectorAll('[data-beat]').forEach(el=>{if(el.closest('#timeline')){el.classList.toggle('active',el.dataset.beat===beat.id);if(el.dataset.beat===beat.id)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');}});
    $('card').hidden=true;$('bubbles').replaceChildren();bubbles=[];
    for(const b of beat.bubbles||[]){const el=document.createElement('div');el.className='bubble';if(b.label){const label=document.createElement('small');label.textContent=b.label;el.append(label);}const text=document.createElement('span');text.textContent=b.text;el.append(text);$('bubbles').append(el);bubbles.push({el,who:b.who});}
    applyPreferences();
  }
  const temp=new T.Vector3(),head=new T.Vector3();
  function positionLabels(camera,people,t,effects){const w=$('stage').clientWidth,h=$('stage').clientHeight,r=stageRect($('stage'));
    camera.updateMatrixWorld();
    function place(el,pos,capsule=false){temp.copy(pos).applyMatrix4(camera.matrixWorldInverse);if(temp.z>=0){el.hidden=true;return;}temp.copy(pos).project(camera);const visible=temp.z<1&&temp.z> -1;el.hidden=!visible;if(!visible)return;
      const ax=(temp.x*.5+.5)*w,ay=(-temp.y*.5+.5)*h,ew=el.offsetWidth,eh=el.offsetHeight;
      const x=Math.max(r.left+ew/2,Math.min(r.right-ew/2,ax)),y=Math.max(r.top+eh,Math.min(r.bottom,ay-(capsule?36:10)));
      el.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;
      if(capsule){const dx=ax-x,dy=ay-y;el.style.setProperty('--leader-length',`${Math.hypot(dx,dy)}px`);el.style.setProperty('--leader-angle',`${-Math.atan2(dx,dy)}rad`);el.style.setProperty('--anchor-x',`${dx}px`);el.style.setProperty('--anchor-y',`${dy}px`);}
    }
    if(mode==='explore')for(const l of labels)place(l.el,l.pos,true);
    for(const anchor of effects?.labels()||[]){let el=anchor.userData.element;if(!el){el=document.createElement('div');el.className='world-label';el.textContent=anchor.userData.label;anchor.userData.element=el;$('world-labels').append(el);}let visible=mode!=='cover';for(let o=anchor;o;o=o.parent)visible&&=o.visible;el.hidden=!visible;if(visible){anchor.getWorldPosition(head);place(el,head,true);}}
    if(mode==='guide')for(const b of bubbles){const p=people?.pool.get(b.who);if(p?.root.visible){head.copy(p.root.position);head.y+=1.9;place(b.el,head);b.el.style.opacity=String(p.alpha);}else b.el.hidden=true;}
    const bark=$('bark');if(bark){if(t>bark.until)bark.hidden=true;else place(bark,bark.pos);}
  }
  function bark(pos,t){let el=$('bark');if(!el){el=document.createElement('div');el.id='bark';el.className='bark';$('bubbles').append(el);}el.textContent='汪！';el.pos=new T.Vector3(pos.x,pos.y+1,pos.z);el.until=t+.6;}
  function setSettings(open){$('settings').hidden=!open;document.querySelector('[data-action="settings"]').setAttribute('aria-expanded',String(open));}
  document.addEventListener('pointerdown',e=>{if(!$('settings').hidden&&!e.target.closest('#settings,[data-action="settings"]'))setSettings(false);});
  $('cover-qr').onclick=()=>document.body.classList.toggle('qr-zoomed');document.addEventListener('pointerdown',e=>{if(document.body.classList.contains('qr-zoomed')&&!e.target.closest('#cover-qr'))document.body.classList.remove('qr-zoomed');});
  function doAction(action){if(action==='vertical'){preference('vertical',!prefs.vertical);passage(currentBeat);}if(action==='gloss')preference('gloss',!prefs.gloss);if(action==='sound'){preference('sound',!prefs.sound);actions.sound?.(prefs.sound);}if(action==='notes'){notes=!notes;applyPreferences();passage(currentBeat);$('subtitle').replaceChildren(annotatedText(currentBeat,true));positionGlosses();}if(action==='reveal'){preference('stepReveal',!prefs.stepReveal);revealed.clear();syncReveal();}if(action==='subtitles')preference('subtitles',!prefs.subtitles);if(action==='smaller'||action==='bigger'){const i=TEXT_SCALES.indexOf(prefs.textScale),next=TEXT_SCALES[Math.max(0,Math.min(TEXT_SCALES.length-1,(i<0?2:i)+(action==='bigger'?1:-1)))];preference('textScale',next);toast(`字級 ${next}×`);}if(action==='settings')setSettings($('settings').hidden);if(action==='help'){setSettings(false);help();}if(action==='fullscreen')actions.fullscreen?.();if(action==='mode')actions.mode?.();}
  document.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>doAction(el.dataset.action));$('quality').onchange=e=>{preference('quality',e.target.value);actions.quality?.(prefs.quality);};
  $('start').onclick=()=>actions.goTo?.(0);$('explore-start').onclick=()=>actions.explore?.();document.querySelectorAll('.nav-prev').forEach(b=>b.onclick=()=>navigate(-1));document.querySelectorAll('.nav-next').forEach(b=>b.onclick=()=>navigate(1));const jumpParagraph=step=>{const i=PARAGRAPHS.findIndex(p=>p.id===currentBeat.para)+step;if(PARAGRAPHS[i])actions.goTo?.(BEATS.findIndex(b=>b.para===PARAGRAPHS[i].id));};$('para-prev').onclick=()=>jumpParagraph(-1);$('para-next').onclick=()=>jumpParagraph(1);$('era').onchange=e=>{$('cutaway').checked=false;actions.era?.(e.target.value);};$('cutaway').onchange=e=>actions.cutaway?.(e.target.checked);
  $('panel-toggle').onclick=()=>preference('collapsed',!prefs.collapsed);$('card-close').onclick=()=>$('card').hidden=true;$('dialog-close').onclick=()=>$('dialog').close();$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close();};$('menu-toggle').onclick=()=>{const open=document.body.classList.toggle('menu-open');$('menu-toggle').setAttribute('aria-expanded',String(open));};document.querySelector('.brand').onclick=e=>{e.preventDefault();actions.cover?.();};
  document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,select,textarea,[contenteditable="true"]')||$('dialog').open)return;if(e.target.closest('button,[role="button"]')&&(e.key==='Enter'||e.key===' '))return;
    const k=e.key.toLowerCase();let handled=true;
    if(['arrowright','arrowdown','pagedown',' ','enter'].includes(k)&&mode==='guide')navigate(1);else if(['arrowleft','arrowup','pageup','backspace'].includes(k)&&mode==='guide')navigate(-1);else if(k==='home')actions.goTo?.(0);else if(k==='end')actions.goTo?.(BEATS.length-1);else if(/^[1-6]$/.test(k))actions.goTo?.(BEATS.findIndex(b=>b.para===`p${k}`));else if(k==='h')preference('collapsed',!prefs.collapsed);else if(k==='g')doAction('gloss');else if(k==='b')doAction('reveal');else if(k==='m')doAction('sound');else if(k==='s')doAction('subtitles');else if(k==='-')doAction('smaller');else if(k==='='||k==='+')doAction('bigger');else if(k==='e')doAction('mode');else if(k==='f')doAction('fullscreen');else if(k==='?')help();else if(k==='escape'&&!$('settings').hidden)setSettings(false);else if(k==='escape'&&document.body.classList.contains('qr-zoomed'))document.body.classList.remove('qr-zoomed');else handled=false;if(handled)e.preventDefault();
  });
  let touch=null;$('reading').addEventListener('touchstart',e=>touch=[e.touches[0].clientX,e.touches[0].clientY],{passive:true});$('reading').addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){navigate(dx<0?1:-1);}touch=null;},{passive:true});
  applyPreferences();return {$,prefs,actions,toast,showGuide,syncNavigation:syncReveal,setMode,setEra,card,clearCard:()=>$('card').hidden=true,exploreLabels,positionLabels,bark,help,setFade(v){$('fade-layer').style.opacity=String(v*.45);},ready(){ $('start').disabled=false;$('start').textContent='開始導覽 →';$('explore-start').disabled=false;},effectCaption(state,age){let text='';if(state.timeLapse==='grow'&&age<7.5)text='歲月流轉……';if(state.fire)text=age<9.6?['第一次……','第二次……','第三次……','第四次……'][Math.min(3,Math.floor(age/2.4))]:'四遭火，軒仍安然';if($('effect-caption').textContent!==text)$('effect-caption').textContent=text;},fallback(message){$('webgl-message').hidden=false;$('webgl-message').textContent=message;document.body.classList.add('no-webgl');}};
}
