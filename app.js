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
  <h1>逻辑学与<br>批判性思维</h1><p class="lead">从室友的一句话开始，学会找理由、举反例、看懂数据，最后用几份校园调查材料，为自己的建议写一份论证。</p>
  <div class="actions"><a class="button" href="#stage-1/lesson-1">开始第一课 →</a><a class="secondary" href="#route">查看学习路线</a></div></div>
  <aside class="proof"><div class="proofhead">第一课 · 听室友说一句话</div><blockquote>“我们换到 B201 自习吧。<br>A101 正在考试。”</blockquote><p>如果你答应了室友，你会做什么？</p><details><summary>想好了，看看理由</summary><p>你会收拾东西去 B201。这是室友想让你接受的建议。“A101 正在考试”解释了他为什么提出这个建议。</p><a href="#stage-1/lesson-1">如果 B201 也在考试呢？ →</a></details></aside></section>
  <div class="sectionhead" id="route"><h2>学习路线</h2><span>${stages.length} 个阶段 · ${stages.reduce((total, stage) => total + stage.lessons.length, 0)} 节课</span></div><div class="grid">${stages.map((s,i)=>`<a class="stage" href="${stageLink(i)}"><div class="meta"><span>阶段 0${i+1}</span><span aria-hidden="true">↗</span></div><h3>${esc(s.title)}</h3><p>${esc(s.subtitle)}</p></a>`).join('')}</div>
  <p class="bookline">配套阅读有陈波《逻辑学十五讲》及分阶段的文章、公开课。每个阶段的作业后都列有阅读指引。　<a href="#resources">浏览资料库 →</a></p>`;
}
function reading(r,i,linkStage=false) {
  return `<div class="reading"><small class="tag">${esc(r.format)} · ${esc(r.kind)}</small><strong><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a></strong><small class="muted">${esc(r.source)}</small><p>${esc(r.guide)}</p>${linkStage?`<a class="secondary" href="${stageLink(i)}">阶段 0${i+1} · ${esc(stages[i].title)}</a>`:''}</div>`;
}
function lessonTable(table) {
  const body = table.rows.map(([label, ...cells], rowIndex) => {
    const columns = cells.map((cell, index) => {
      const answer = table.answers?.[rowIndex][index + 1];
      if (answer == null) return `<td>${esc(cell)}</td>`;
      const labelText = `${label} · ${table.headers[index+1]}`;
      return `<td><input type="text" inputmode="numeric" autocomplete="off" aria-label="${esc(labelText)}" data-count="${esc(answer)}"></td>`;
    });
    return `<tr><th scope="row">${esc(label)}</th>${columns.join('')}</tr>`;
  }).join('');
  const grid = `<div class="table-wrap"><table class="lesson-table"><caption>${esc(table.caption)}</caption>
    <thead><tr>${table.headers.map(header => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead>
    <tbody>${body}</tbody></table></div>`;
  if (!table.answers) return grid;
  return `<form class="count-practice">${grid}<button type="submit" class="primary">核对人数</button><p class="count-feedback" aria-live="polite"></p></form>`;
}
main.addEventListener('submit', event => {
  if (!event.target.matches('.count-practice')) return;
  event.preventDefault();
  const form = event.target;
  const fields = [...form.querySelectorAll('input')];
  const wrong = fields.filter(field => {
    const value = field.value.trim();
    return !/^\d+$/.test(value) || Number(value) !== Number(field.dataset.count);
  });
  fields.forEach(field => field.setAttribute('aria-invalid', String(wrong.includes(field))));
  const first = wrong[0];
  const message = first
    ? `已填对 ${fields.length - wrong.length} / ${fields.length} 格。再看“${first.getAttribute('aria-label')}”：题目给出了每组的总人数和进步人数。同一行做减法可以求未进步人数，同一列相加得到合计。`
    : '人数全部正确。现在换一个方向读表：如果只看有进步的同学，分母应该取哪一组？';
  form.querySelector('.count-feedback').textContent = message;
});
main.addEventListener('input', event => {
  const form = event.target.closest('.count-practice');
  if (form) {
    event.target.removeAttribute('aria-invalid');
    form.querySelector('.count-feedback').textContent = '';
  }
});
function lesson(l, n) {
  return `<section id="lesson-${n + 1}"><h2>${n + 1}. ${esc(l.title)}</h2>
    ${l.body.map(p => `<p>${esc(p)}</p>`).join('')}
    <div class="example"><h3>一起看例子</h3><p>${esc(l.example)}</p>${l.table ? lessonTable(l.table) : ''}</div>
    <div class="guided"><h3>分步练习</h3><ol>${l.guided.map(step => `<li><p>${esc(step.ask)}</p>
      <details><summary>给我一个提示</summary><p>${esc(step.hint)}</p></details>
      <details><summary>核对这一步</summary><p>${esc(step.answer)}</p></details></li>`).join('')}</ol></div>
    <div class="exercise"><h3>换个情境，独立试试</h3><p>${esc(l.question)}</p>
      <details><summary>查看参考答案与理由</summary><p>${esc(l.answer)}</p>${l.scoring ? `<p class="muted">${esc(l.scoring)}</p>` : ''}</details></div>
  </section>`;
}
function phase(i) {
  const s = stages[i];
  return `<article class="article" data-stage="${i+1}"><div class="breadcrumb"><a href="#home">学习路线</a>　/　阶段 0${i+1}</div><h1>${esc(s.title)}</h1><p class="lead">${esc(s.subtitle)}</p>
    <nav class="contents" aria-label="本阶段目录">${s.lessons.map((l,n) => `<a href="${stageLink(i)}/lesson-${n+1}">${n+1}. ${esc(l.title)}</a>`).join('')}<a href="${stageLink(i)}/task">阶段作业</a><a href="${stageLink(i)}/reading">阶段资料</a></nav>
    ${s.lessons.map(lesson).join('')}
    ${i===1 ? '<p><a class="button" href="#lab">用真值表检验四种推理 →</a></p>' : ''}
    <h2 id="task">阶段作业</h2><p class="task-text">${esc(s.task)}</p><details><summary>完成后，按标准自评</summary><ul>${s.rubric.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <nav class="pager"><a href="${i ? stageLink(i-1) : '#home'}">← ${i ? '上一阶段' : '学习路线'}</a><a href="${i<stages.length-1 ? stageLink(i+1) : '#home'}">${i<stages.length-1 ? '下一阶段' : '返回学习路线'} →</a></nav>
    <h2 id="reading">阶段资料</h2><p class="reading-help">${esc(s.readingHelp)}</p>${library[i].map(r => reading(r,i)).join('')}</article>`;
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
const forms = [
  { name: '肯定后件', given: 'Q', claim: 'P' },
  { name: '肯定前件', given: 'P', claim: 'Q' },
  { name: '否定前件', given: '¬P', claim: '¬Q' },
  { name: '否定后件', given: '¬Q', claim: '¬P' }
];
const sentences = { P: '今天闭馆', Q: '阅览室熄灯', '¬P': '今天没有闭馆', '¬Q': '阅览室没有熄灯' };
const assignments = [[true,true], [true,false], [false,true], [false,false]];
function lab() {
  return `<article class="article"><div class="breadcrumb"><a href="#stage-2/lesson-2">命题推理课程</a>　/　推理实验</div>
    <h1>用真值表寻找反例</h1><p>假设图书馆有一条规则：“如果今天闭馆，阅览室就熄灯。”用 P 代表“今天闭馆”，Q 代表“阅览室熄灯”。表中每一行都是一种可能的情况。</p>
    <label>选择要检验的推理　<select id="form">${forms.map((f,i) => `<option value="${i}">${f.name}</option>`).join('')}</select></label><div id="trial"></div>
  </article>`;
}
function trial() {
  const form = forms[Number(document.querySelector('#form').value)];
  const rows = assignments.map(([p,q]) => {
    const values = { P: p, Q: q, '¬P': !p, '¬Q': !q };
    const rule = !p || q;
    const given = values[form.given];
    const claim = values[form.claim];
    return { p, q, rule, given, claim, counter: rule && given && !claim };
  });
  const word = value => value ? '真' : '假';
  const trialBox = document.querySelector('#trial');
  trialBox.innerHTML = `<div class="example"><p>前提一　如果今天闭馆，阅览室就熄灯（P → Q）。<br>前提二　${sentences[form.given]}（${form.given}）。<br>结论　　${sentences[form.claim]}（${form.claim}）。</p></div>
    <p>先排除有假前提的行，再检查剩下的行。勾出所有前提全真、结论为假的行。如果没有，留空核对。</p>
    <table class="labtable"><thead><tr><th>行</th><th>P</th><th>Q</th><th>规则 P → Q</th><th>反例</th></tr></thead><tbody>
    ${rows.map((row,i) => `<tr><th scope="row">${i+1}</th><td>${word(row.p)}</td><td>${word(row.q)}</td><td>${word(row.rule)}</td><td><input aria-label="第 ${i+1} 行是反例" type="checkbox"></td></tr>`).join('')}</tbody></table>
    <div class="actions"><button class="primary" id="check">核对判断</button></div><div class="feedback" aria-live="polite"></div>`;
  const inputs = [...trialBox.querySelectorAll('input')];
  const feedback = trialBox.querySelector('.feedback');
  trialBox.onchange = () => feedback.replaceChildren();
  trialBox.querySelector('#check').onclick = () => {
    const correct = rows.every((row,i) => inputs[i].checked === row.counter);
    const valid = rows.every(row => !row.counter);
    const result = valid ? '该推理有效。每一行只要前提全真，结论也为真。' : '该推理无效。一个前提全真、结论为假的情形就足以推翻它。';
    const explanations = [];
    rows.forEach((row,i) => {
      const supportsConclusion = correct && valid && row.rule && row.given;
      if (!(inputs[i].checked || row.counter || supportsConclusion)) return;
      const scene = sentences[row.p ? 'P' : '¬P'] + '，' + sentences[row.q ? 'Q' : '¬Q'];
      let reason;
      if (!row.rule) reason = '闭馆却没有熄灯，违反了第一条前提。反例必须符合这条规则。';
      else if (!row.given) reason = `规则成立，但第二条前提“${sentences[form.given]}”为假。这行可以排除。`;
      else if (row.claim) reason = `两个前提都成立，结论“${sentences[form.claim]}”也成立。这行不能推翻结论。`;
      else reason = `没有闭馆时，规则允许阅览室熄灯。两条前提都成立，结论“${sentences[form.claim]}”却是假的。这就是反例。`;
      explanations.push(`<li>第 ${i+1} 行：${scene}。${reason}</li>`);
    });
    feedback.innerHTML = `<p>${correct ? '判断正确。' : '再看看所选的行和可能遗漏的行。'}${result}</p><ul>${explanations.join('')}</ul>`;
  };
}
function render(){
  const hash=location.hash.slice(1);
  const stage=/^stage-([1-6])(?:\/(lesson-[12]|reading|task))?$/.exec(hash);
  const route=stage?'stage':['resources','lab'].includes(hash)?hash:'home';
  if (!stage || main.firstElementChild?.dataset.stage !== stage[1]) {
    main.innerHTML=stage?phase(Number(stage[1])-1):route==='resources'?resources():route==='lab'?lab():home();
  }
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
  else if (hash === 'route') document.getElementById('route').scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
