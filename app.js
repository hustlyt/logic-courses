const stages = [...window.courseA, ...window.courseB];
const additional = [...window.chineseResources, ...window.globalResources];
const library = window.readings.map((entries, i) => [
  { ...chenBoBook, guide: chenBoAssignments[i] },
  ...entries,
  ...additional.filter(resource => resource.stage === i + 1)
]);
const main = document.querySelector('#main');
const theme = document.querySelector('#theme');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stageLink = i => '#stage-' + (i + 1);
function setTheme(value) {
  theme.value = value;
  document.documentElement.dataset.theme = value;
}
try { setTheme(localStorage.getItem('logic-theme') || 'system'); } catch { setTheme('system'); }
theme.onchange = () => {
  setTheme(theme.value);
  try { localStorage.setItem('logic-theme', theme.value); } catch {}
};
function home() {
  return `<section class="hero"><div><div class="eyebrow">中文自学课程 · 零基础起步</div>
  <h1>逻辑学与<br>批判性思维</h1><p class="lead">一句话凭什么成立？从辨认前提开始，练习寻找反例、衡量证据，最后写出一篇经得起追问的论证。</p>
  <div class="actions"><a class="button" href="#stage-1">从第一阶段开始 →</a><a class="secondary" href="#resources">选视频课与教材</a></div></div>
  <aside class="proof" aria-label="有效推理示例"><div class="proofhead">推理示例　/　肯定前件</div><div class="proofline">如果闭馆，阅览室就熄灯。<span>P → Q</span></div><div class="proofline">今天闭馆。<span>P</span></div><div class="proofline therefore">∴　阅览室今天熄灯。<span>Q</span></div><small>若只知道灯熄了，能推回今天闭馆吗？ <a href="#lab">检验推理 →</a></small></aside></section>
  <p class="bookline"><b>跟着主教材学</b>　陈波《逻辑学十五讲》（第二版）　<a href="#stage-1/reading">从第二讲开始 →</a></p>
  <div class="sectionhead"><h2>学习路线</h2><span>6 个阶段 · 12 节课</span></div><div class="grid">${stages.map((s,i)=>`<a class="stage" href="${stageLink(i)}"><div class="meta"><span>阶段 0${i+1}</span><span aria-hidden="true">↗</span></div><h3>${esc(s.title)}</h3><p>${esc(s.subtitle)}</p></a>`).join('')}</div>`;
}
function reading(r,i,linkStage=false) {
  return `<div class="reading"><small class="tag">${esc(r.format)} · ${esc(r.kind)}</small><strong><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a></strong><small class="muted">${esc(r.source)}</small><p>${esc(r.guide)}</p>${linkStage?`<a class="secondary" href="${stageLink(i)}">阶段 0${i+1} · ${esc(stages[i].title)}</a>`:''}</div>`;
}
function phase(i) {
  const s=stages[i];
  return `<article class="article"><div class="breadcrumb"><a href="#home">学习路线</a>　/　阶段 0${i+1}</div><h1>${esc(s.title)}</h1><p class="lead">${esc(s.subtitle)}</p><nav class="contents" aria-label="本阶段目录"><a href="${stageLink(i)}/lesson-1">第一课</a><a href="${stageLink(i)}/lesson-2">第二课</a><a href="${stageLink(i)}/reading">阶段资料</a><a href="${stageLink(i)}/task">阶段作业</a></nav>
  ${s.lessons.map((l,n)=>`<section id="lesson-${n+1}"><h2>${n+1}. ${esc(l.title)}</h2>${l.body.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="example"><b>推演示例</b><p>${esc(l.example)}</p></div><div class="exercise"><b>动手练习</b><p>${esc(l.question)}</p><details><summary>查看参考答案与理由</summary><p>${esc(l.answer)}</p>${l.scoring ? `<p class="muted">${esc(l.scoring)}</p>` : ''}</details></div></section>`).join('')}
  ${i===1?'<p><a href="#lab">进入真值表实验，亲手检验四种推理 →</a></p>':''}
  <h2 id="reading">阶段资料</h2>${library[i].map(r=>reading(r,i)).join('')}<h2 id="task">阶段作业</h2><p style="white-space:pre-line">${esc(s.task)}</p><h3>自评标准</h3><ul>${s.rubric.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  <nav class="pager"><a href="${i?stageLink(i-1):'#home'}">← ${i?'上一阶段':'学习路线'}</a><a href="${i<5?stageLink(i+1):'#home'}">${i<5?'下一阶段':'返回学习路线'} →</a></nav></article>`;
}
function resources() {
  return `<div class="breadcrumb"><a href="#home">学习路线</a>　/　资料库</div><h1 class="pageTitle">课程与资料库</h1><p class="lead">按学习阶段选择视频课程、书籍或文章。每项推荐都配有具体讲次、章节或阅读任务。</p>
  <aside class="bookpath"><h2>从哪一部开始？</h2><p><a href="${chenBoBook.url}" target="_blank" rel="noopener noreferrer">陈波《逻辑学十五讲》（第二版）</a>用日常语言把形式推理与论证分析串起来。第一次读可直接从第二讲开始，学到相应阶段再回来读下一段。</p><nav aria-label="主教材分阶段导读">${['起步 · 第二讲','命题 · 第四讲','量词 · 第六讲','归纳 · 第七讲','谬误 · 第十三讲','写作 · 第十二讲'].map((t,i)=>`<a href="${stageLink(i)}/reading">${t}</a>`).join('')}</nav><p><b>想先听课</b>　跟<a href="https://ocw.aca.ntu.edu.tw/courses/100S105">傅皓政的台大《逻辑》</a>学习如何从一句话写出真值表。更关心怎样读懂一篇评论，可以从<a href="https://www.icourse163.org/course/ZJU-1206354803">浙大《批判性思维》</a>的批判性阅读单元开始。</p></aside>
  <div class="filters"><input type="search" id="search" aria-label="搜索资料" placeholder="搜索课程、作者或主题"><select id="phaseFilter" aria-label="筛选阶段"><option value="">全部阶段</option>${stages.map((s,i)=>`<option value="${i}">${i+1}. ${esc(s.title)}</option>`).join('')}</select><select id="format" aria-label="筛选资料形式"><option value="">全部形式</option><option>视频课程</option><option>书籍</option><option>文章</option></select><select id="kind" aria-label="筛选阅读要求"><option value="">全部要求</option><option>主教材</option><option>必读</option><option>选读</option></select></div><p id="count" aria-live="polite" class="meta"></p><div id="results"></div>
  <details class="extra"><summary>范畴论拓展书单</summary><p>灰狐整理的五本教材从箭头与复合讲到数学和工程应用。对形式化表达感兴趣的读者，可在学完量词后阅读书单。阅读时先选两个可复合的映射，写清各自的定义域和陪域，再验证复合的方向。</p><ol><li><a href="https://www.logicmatters.net/categories/">Peter Smith · Introducing Category Theory</a></li><li><a href="https://arxiv.org/abs/1612.09375">Tom Leinster · Basic Category Theory</a></li><li><a href="https://emilyriehl.github.io/files/context.pdf">Emily Riehl · Category Theory in Context</a></li><li><a href="https://arxiv.org/abs/1803.05316">Fong 与 Spivak · Seven Sketches in Compositionality</a></li><li><a href="https://ocw.mit.edu/courses/18-s996-category-theory-for-scientists-spring-2013/pages/open-textbook/">David Spivak · Category Theory for the Sciences</a></li></ol><a href="https://x.com/huihoo/status/2126902556135989281">阅读灰狐的原帖</a></details>`;
}
function filterLibrary() {
  const q=document.querySelector('#search').value.toLowerCase().trim();
  const phase=document.querySelector('#phaseFilter').value;
  const kind=document.querySelector('#kind').value;
  const format=document.querySelector('#format').value;
  const rows=library.flatMap((list,i)=>list.filter(r=>(phase===''||Number(phase)===i)&&(!kind||r.kind===kind)&&(!format||r.format===format)&&[r.title,r.source,r.format,r.guide,stages[i].title].join(' ').toLowerCase().includes(q)).map(r=>reading(r,i,true)));
  document.querySelector('#count').textContent=`共 ${rows.length} 项学习任务`;
  document.querySelector('#results').innerHTML=rows.join('')||'<p class="empty">没有匹配的资料。可以清空关键词或放宽筛选条件。</p>';
}
const forms=[
  ['肯定后件','P → Q，Q','P',(p,q)=>(!p||q)&&q,p=>p],
  ['肯定前件','P → Q，P','Q',(p,q)=>(!p||q)&&p,(p,q)=>q],
  ['否定前件','P → Q，¬P','¬Q',(p,q)=>(!p||q)&&!p,(p,q)=>!q],
  ['否定后件','P → Q，¬Q','¬P',(p,q)=>(!p||q)&&!q,p=>!p]
];
const assignments=[[true,true],[true,false],[false,true],[false,false]];
function lab(){
  return `<article class="article"><div class="breadcrumb"><a href="#stage-2">命题推理课程</a>　/　推理实验</div><h1>用真值表寻找反例</h1><p>设 P 表示“今天闭馆”，Q 表示“阅览室今天熄灯”。选一种推理，勾出所有前提同时为真、结论却为假的行。若没有这样的行，直接核对。</p><label>推理形式　<select id="form">${forms.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join('')}</select></label><div id="trial"></div></article>`;
}
function trial(){
  const f=forms[Number(document.querySelector('#form').value)];
  const word=b=>b?'真':'假';
  document.querySelector('#trial').innerHTML=`<div class="example">前提　${f[1]}　　结论　${f[2]}</div><table class="labtable"><thead><tr><th>P</th><th>Q</th><th>P → Q</th><th>反例</th></tr></thead><tbody>${assignments.map(([p,q],i)=>`<tr><td>${word(p)}</td><td>${word(q)}</td><td>${word(!p||q)}</td><td><input aria-label="第 ${i+1} 行是反例" type="checkbox"></td></tr>`).join('')}</tbody></table><div class="actions"><button class="primary" id="check">核对判断</button></div><p class="feedback" aria-live="polite"></p>`;
  const inputs=[...document.querySelectorAll('.labtable input')];
  const feedback=document.querySelector('.feedback');
  inputs.forEach(input=>input.onchange=()=>feedback.textContent='');
  document.querySelector('#check').onclick=()=>{
    const counter=assignments.map(([p,q])=>f[3](p,q)&&!f[4](p,q));
    const correct=inputs.every((input,i)=>input.checked===counter[i]);
    const evidence=counter.some(Boolean)?`第 ${counter.findIndex(Boolean)+1} 行的前提全真、结论为假，该推理无效。`:'四行中，每当前提全真，结论也为真，该推理有效。';
    feedback.textContent=(correct?'判断正确。':'请再核对。')+evidence;
  };
}
function render(){
  const hash=location.hash.slice(1);
  const stage=/^stage-([1-6])(?:\/(lesson-[12]|reading|task))?$/.exec(hash);
  const route=stage?'stage':['resources','lab'].includes(hash)?hash:'home';
  main.innerHTML=stage?phase(Number(stage[1])-1):route==='resources'?resources():route==='lab'?lab():home();
  for(const a of document.querySelectorAll('header nav a')) {
    if(a.hash==='#'+(stage?'home':route)) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  }
  if(route==='resources'){
    document.querySelector('.filters').oninput=filterLibrary;
    filterLibrary();
  }
  if(route==='lab'){document.querySelector('#form').onchange=trial;trial();}
  document.title=main.querySelector('h1').textContent+' · 思辨研习室';
  if (stage?.[2]) document.getElementById(stage[2]).scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
