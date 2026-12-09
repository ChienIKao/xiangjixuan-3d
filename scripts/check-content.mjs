import assert from 'node:assert/strict';
import { META,PARAGRAPHS,BEATS,NOTES,SUPPLEMENTS,PLACES,ERAS,DEFAULT_STATE,COVER } from '../src/content/script.js';
import { stateAt,explorationState } from '../src/story/state.js';
const poses=new Set(['stand','sit','bow','walk','point','knock','proud','plant']);
const errors=[];
const check=(value,message)=>{if(!value)errors.push(message);};
const vector=(a,n=3)=>Array.isArray(a)&&a.length===n&&a.every(Number.isFinite);
const ids=new Set(),paras=new Map(PARAGRAPHS.map(p=>[p.id,p]));
for(const p of PARAGRAPHS)check(BEATS.filter(b=>b.para===p.id).map(b=>b.text).join('')===p.text,`${p.id} 分句串接與原文不符`);
function camera(c,label){check(!!c&&vector(c.pos)&&vector(c.target),`${label} 鏡頭座標無效`);if(c?.dur!==undefined)check(Number.isFinite(c.dur)&&c.dur>=0,`${label} 鏡頭時間無效`);}
function state(s,label){for(const [key,value] of Object.entries(s||{}))check(key in DEFAULT_STATE,`${label} 未定義狀態 ${key}`);
  for(const [id,p] of Object.entries(s?.people||{})){check(vector(p.pos),`${label} ${id} 人物座標無效`);check(poses.has(p.pose),`${label} ${id} 姿勢無效`);if(p.path)check(Array.isArray(p.path)&&p.path.length>1&&p.path.every(a=>vector(a)),`${label} ${id} 路徑無效`);if(p.lookAt)check(vector(p.lookAt,2),`${label} ${id} 注視座標無效`);if(p.face!==undefined)check(Number.isFinite(p.face),`${label} ${id} 朝向無效`);}
}
for(const b of BEATS){check(!ids.has(b.id),`分句 id 重複：${b.id}`);ids.add(b.id);check(paras.has(b.para),`${b.id} 段落不存在`);camera(b.camera,b.id);state(b.state,b.id);if(b.then){check(Number.isFinite(b.then.at)&&b.then.at>=0,`${b.id} then.at 無效`);state(b.then.state,`${b.id} then`);if(b.then.camera)camera(b.then.camera,`${b.id} then`);}}
function located(item,label){
  const para=paras.get(item.p);check(!!para,`${label} 段落不存在：${item.p}`);if(!para)return null;
  const context=item.at===undefined?para.text:item.at;
  const base=item.at===undefined?0:para.text.indexOf(item.at),offset=context.indexOf(item.key);
  check(typeof item.key==='string'&&item.key.length>0&&base>=0&&offset>=0,`${label} 無法定位：${item.p} ${item.key}`);
  if(base<0||offset<0||!item.key)return null;
  const start=base+offset,end=start+item.key.length;let beatStart=0,contained=false;
  for(const beat of BEATS.filter(b=>b.para===item.p)){const beatEnd=beatStart+beat.text.length;if(start>=beatStart&&end<=beatEnd)contained=true;beatStart=beatEnd;}
  check(contained,`${label} 跨越分句：${item.p} ${item.key}`);return {p:item.p,start,end};
}
for(const [i,n] of NOTES.entries()){check(n.n===i+1,`注釋編號應為 ${i+1}，實際為 ${n.n}`);located(n,`注釋 ${n.n}`);}
const supplementRanges=[];
for(const [i,s] of SUPPLEMENTS.entries()){
  check(!!(s.gloss||s.detail),`藍字 ${i+1} 需要 gloss 或 detail`);
  const range=located(s,`藍字 ${i+1}`);if(!range)continue;
  check(!supplementRanges.some(r=>r.p===range.p&&range.start<r.end&&r.start<range.end),`藍字定位重疊：${s.p} ${s.key}`);supplementRanges.push(range);
}
for(const p of PLACES){check(ids.has(p.beat),`地點 ${p.id} 引用不存在的句子`);check(vector(p.pos),`地點 ${p.id} 座標無效`);}
for(const e of ERAS)check(ids.has(e.beat),`時期 ${e.id} 引用不存在的句子`);
state(COVER.state,'封面');camera(COVER.camera,'封面');state(DEFAULT_STATE,'預設');
// Independent reference fold checks all target states, including nonsequential jumps.
for(const b of [...BEATS].reverse()){
  const i=BEATS.indexOf(b),expected=JSON.parse(JSON.stringify(DEFAULT_STATE));
  for(let j=0;j<=i;j++){for(const k of ['focus','compass','measure','sun','desk','well','timeLapse','plantNames'])expected[k]=DEFAULT_STATE[k];Object.assign(expected,BEATS[j].state||{});Object.assign(expected,BEATS[j].then?.state||{});}
  try{assert.deepEqual(stateAt(b.id),expected);}catch{errors.push(`${b.id} 累積狀態不符`);}
  const e=explorationState(i);check(Object.keys(e.people).length===0&&!e.cutaway&&!e.fade&&!e.vast,`${b.id} 探索模式未清空狀態`);
}
const last=BEATS.at(-1).id,copy=stateAt(last);copy.people.test={};check(!stateAt(last).people.test,'狀態副本污染');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`內容檢查通過：${META.title}，${PARAGRAPHS.length} 段、${BEATS.length} 句、${NOTES.length} 則注釋；累積狀態與探索狀態通過。`);
