const byId = id => document.getElementById(id);
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(text, href, className) {
  const a = el('a', text, className);
  a.href = href;
  return a;
}
const projectUrl = p => 'project.html?id=' + encodeURIComponent(p.id);
// Technology marks from Simple Icons. Methods use illustrative symbols.
const skillIcons = {
  Airflow: 'apacheairflow', PySpark: 'apachespark', dbt: 'dbt', MLflow: 'mlflow',
  FastAPI: 'fastapi', Python: 'python', OpenCV: 'opencv', PyTorch: 'pytorch',
  ONNX: 'onnx', OCR: 'ocr', 'Gradient boosting': 'gradient-boosting',
  'Spatial validation': 'spatial-validation'
};
const skillId = skill => 'skill-' + skill.toLowerCase().replace(/\s+/g, '-');
function artwork(p) {
  const panel = el('div', '', 'art');
  const canvas = el('canvas');
  canvas.dataset.art = p.art;
  canvas.setAttribute('aria-hidden', 'true');
  panel.append(canvas);
  if (p.featured) panel.append(el('span', 'Featured project', 'art-label'));
  return panel;
}
function skillLinks(p, prefix = '') {
  const tags = el('div', '', 'tags');
  p.skills.forEach(s => tags.append(link(s, prefix + '#' + encodeURIComponent(skillId(s)))));
  return tags;
}
function card(p) {
  const article = el('article', '', 'card'), body = el('div', '', 'card-body');
  const meta = el('div', '', 'meta');
  meta.append(el('span',p.category), el('span',p.status,p.status === 'Completed' ? 'done' : 'progress'));
  const title = el('h3');
  title.append(link(p.title, projectUrl(p)));
  body.append(meta,title,el('p',p.description),skillLinks(p),link('Read case study →',projectUrl(p),'read'));
  if (p.featured) article.append(artwork(p));
  else article.classList.add('compact');
  article.append(body);
  return article;
}
function showCategory(category) {
  const matches = portfolio.projects.filter(p => category === 'All' || p.category === category);
  document.querySelectorAll('#project-grid canvas').forEach(c => artObserver.unobserve(c));
  byId('project-grid').replaceChildren(...matches.map(card));
  if (!matches.length) byId('project-grid').append(el('p', 'No projects in this category yet.'));
  byId('count').textContent = matches.length + (matches.length === 1 ? ' project' : ' projects');
  for (const button of byId('filters').children) button.setAttribute('aria-pressed',String(button.dataset.category === category));
  observeArt();
}
function home() {
  byId('summary').textContent = portfolio.summary;
  byId('bio').textContent = portfolio.bio;
  for (const cat of new Set(['All',...portfolio.categories,...portfolio.projects.map(p=>p.category)])) {
    const b = el('button',cat); b.type='button'; b.dataset.category=cat;
    b.onclick=()=>showCategory(cat); byId('filters').append(b);
  }
  showCategory('All');
  const skills = new Set([...portfolio.projects,...portfolio.certifications].flatMap(x=>x.skills));
  for (const s of skills) {
    const row=el('div','','skill-row'); row.id=skillId(s);
    const label = el('strong', '', 'skill-name');
    if (skillIcons[s]) {
      const icon = el('img');
      icon.src = 'assets/skills/' + skillIcons[s] + '.svg';
      icon.alt = '';
      icon.width = 20;
      icon.height = 20;
      label.append(icon);
    }
    label.append(s);
    row.append(label);
    const refs=el('div','','refs');
    portfolio.projects.filter(p=>p.skills.includes(s)).forEach(p=>refs.append(link(p.title+' ↗',projectUrl(p))));
    portfolio.certifications.filter(c=>c.skills.includes(s)).forEach(c=>refs.append(link(c.title,'#cert-'+c.id)));
    row.append(refs); byId('skill-list').append(row);
  }
  for(const c of portfolio.certifications) {
    const item=el('p'); item.id='cert-'+c.id;
    item.append(c.url ? link(c.title,c.url) : el('strong',c.title), ' · '+c.issuer);
    byId('certs').append(item);
  }
  if(!portfolio.certifications.length) byId('certs').textContent='No certifications listed yet.';
  for(const v of portfolio.volunteering) byId('volunteering').append(el('h4',v.title+' · '+v.organization),el('p',v.description));
  if(!portfolio.volunteering.length) byId('volunteering').textContent='No activities listed yet.';
  for(const c of portfolio.contacts) byId('contacts').append(newTab(link(c.label,c.url,'contact-link')));
  if(!portfolio.contacts.length) byId('contacts').textContent='Public contact details will appear here.';
  if(portfolio.resume) {
    newTab(byId('resume-link')).href=portfolio.resume;
    byId('resume-detail').append(newTab(link('Open résumé ↗',portfolio.resume)));
  } else byId('resume-detail').textContent='Résumé will be available here.';
}
function newTab(anchor) {
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}
function caseStudy() {
  const p=portfolio.projects.find(item=>item.id===new URLSearchParams(location.search).get('id'));
  const main=byId('case');
  if(!p) {main.append(el('h1','Project unavailable'),link('Browse projects','index.html#projects'));return;}
  main.append(link('← All projects','index.html#projects','read'),el('p',p.category+'  /  '+p.status,'eyebrow'),el('h1',p.title),el('p',p.description,'lede'),artwork(p),skillLinks(p,'index.html'));
  for(const [heading,body] of p.sections) main.append(el('h2',heading),el('p',body));
  if(p.code) {const pre=el('pre'); pre.tabIndex=0; pre.append(el('code',p.code)); main.append(pre);}
  const next=portfolio.projects.find(item=>item.id!==p.id);
  if(next) main.append(link('Read next · '+next.title+' →',projectUrl(next),'read'));
  observeArt();
}
byId('brand-name').textContent=portfolio.name;
if(byId('project-grid')) home(); else caseStudy();

