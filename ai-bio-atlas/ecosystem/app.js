'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
const peopleRoot = lang === 'zh' ? '/zh/people/' : '/people/';
const PAGE = 36;
const I18N = {
  en: {
    all: 'All', orgs: 'Organizations', people: 'People', ties: 'Ties', needs: 'Needs', reading: 'Reading', sources: 'Sources', sectors: 'Sectors',
    search: 'Search organizations, people, investors or topics', region: 'Region', lab: 'Lab type', cluster: 'Sector',
    reset: 'Reset', empty: 'No matching records.', funding: 'Funding', investors: 'Investors', team: 'Team',
    source: 'Source', website: 'Website', onPeople: 'People I follow', live: 'Live map', snapshot: 'Snapshot',
    rna: 'RNA', synbio: 'Synthetic biology', immuno: 'Tumor immunology', ai4bio: 'AI4Bio',
    wet: 'Wet lab', comp: 'Compute', both: 'Wet lab and compute', count: n => n + ' records',
    page: (a, b) => a + ' / ' + b, open: 'Open', meet: 'Recent post', place: 'Place', why: 'Note'
  },
  zh: {
    all: '全部', orgs: '机构', people: '人物', ties: '关联', needs: '需求', reading: '阅读', sources: '来源', sectors: '领域',
    search: '搜索机构、人物、投资方或主题', region: '地区', lab: '实验室类型', cluster: '领域',
    reset: '重置', empty: '没有符合条件的记录。', funding: '融资', investors: '投资方', team: '团队',
    source: '来源', website: '网站', onPeople: '关注人物', live: '原始地图', snapshot: '快照',
    rna: 'RNA', synbio: '合成生物学', immuno: '肿瘤免疫', ai4bio: 'AI4Bio',
    wet: '湿实验', comp: '计算', both: '湿实验与计算', count: n => n + ' 条记录',
    page: (a, b) => a + ' / ' + b, open: '打开', meet: '近期帖子', place: '所在地', why: '备注'
  }
};
const t = I18N[lang];
const state = { data: null, view: 'orgs', q: '', cluster: '', region: '', lab: '', focus: '', page: 1 };

function label(map, key) {
  if (!key) return '';
  const row = map[key];
  return row ? row[lang] : key;
}
function orgById(id) { return state.data.organisations.find(o => o.id === id); }
function personById(id) { return state.data.people.find(p => p.id === id); }
function hay(parts) { return parts.filter(Boolean).join(' ').toLowerCase(); }
function matchesQuery(text) { return !state.q || text.includes(state.q); }

function filteredOrgs() {
  return state.data.organisations.filter(o => {
    if (state.cluster && o.cluster !== state.cluster) return false;
    if (state.region && o.region !== state.region) return false;
    if (state.lab && o.lab !== state.lab) return false;
    if (state.focus && !o.focus.includes(state.focus)) return false;
    return matchesQuery(hay([o.name, o.summary, o.funding, o.hq, o.region, ...(o.investors || []), ...(o.people || []).map(p => p.name), label(state.data.clusters, o.cluster)]));
  });
}
function filteredPeople() {
  return state.data.people.filter(p => {
    if (state.cluster && p.cluster !== state.cluster && !p.orgs.some(id => orgById(id)?.cluster === state.cluster)) return false;
    if (state.focus && !p.focus.includes(state.focus)) return false;
    const orgNames = p.orgs.map(id => orgById(id)?.name);
    return matchesQuery(hay([p.name, p.why, p.place, p.x, ...orgNames, label(state.data.clusters, p.cluster)]));
  });
}

function updateLocation(hash, search = location.search) {
  const other = $('.lang-switch');
  const url = new URL(location.href);
  url.hash = hash;
  url.search = search;
  if (url.href !== location.href) history.replaceState(null, '', url);
  other.search = url.search;
  other.hash = url.hash;
}

function syncFilters() {
  const params = new URLSearchParams();
  if (state.view !== 'orgs') params.set('view', state.view);
  if (state.q) params.set('q', state.q);
  if (state.cluster) params.set('cluster', state.cluster);
  if (state.region) params.set('region', state.region);
  if (state.lab) params.set('lab', state.lab);
  if (state.focus) params.set('focus', state.focus);
  if (state.page > 1) params.set('page', state.page);
  updateLocation(location.hash, params.toString());
}
function readState() {
  const params = new URLSearchParams(location.search);
  const view = params.get('view');
  state.view = ['people','needs','ties','reading','sources'].includes(view) ? view : 'orgs';
  const page = Number(params.get('page'));
  state.page = Number.isSafeInteger(page) && page > 0 ? page : 1;
  state.q = (params.get('q') || '').toLowerCase();
  state.cluster = Object.hasOwn(state.data.clusters, params.get('cluster')) ? params.get('cluster') : '';
  state.region = Object.hasOwn(state.data.regions, params.get('region')) ? params.get('region') : '';
  state.lab = Object.hasOwn(state.data.labs, params.get('lab')) ? params.get('lab') : '';
  state.focus = ['rna','synbio','immuno','ai4bio'].includes(params.get('focus')) ? params.get('focus') : '';
}

function renderStats() {
  const c = state.data.counts;
  $('#stats').innerHTML = [
    [c.organisations, t.orgs], [c.people, t.people], [c.clusters, t.sectors], [c.ties, t.ties]
  ].map(([n, s]) => `<div><strong>${n}</strong><span>${esc(s)}</span></div>`).join('');
}
function renderClusters() {
  const sector = $('#sector');
  if (!sector.options.length) {
    sector.add(new Option(t.all, ''));
    for (const [key, names] of Object.entries(state.data.clusters)) {
      sector.add(new Option(names[lang] + ' (' + (state.data.clusterCounts[key] || 0) + ')', key));
    }
  }
  sector.value = state.cluster;
  $('#clusters').innerHTML = Object.entries(state.data.clusters).map(([key, names]) => {
    const n = state.data.clusterCounts[key] || 0;
    return `<button type="button" class="cluster-card" data-cluster="${key}" aria-pressed="${state.cluster === key}"><b>${n}</b><span>${esc(names[lang])}</span></button>`;
  }).join('');
}
function renderFocus() {
  const keys = [['', t.all], ['rna', t.rna], ['synbio', t.synbio], ['immuno', t.immuno], ['ai4bio', t.ai4bio]];
  $('#focus').innerHTML = keys.map(([key, name]) => `<button type="button" class="chip" data-focus="${key}" aria-pressed="${state.focus === key}">${esc(name)}</button>`).join('');
}
function renderTabs() {
  const tabs = [['orgs', t.orgs], ['people', t.people], ['ties', t.ties], ['needs', t.needs], ['reading', t.reading], ['sources', t.sources]];
  $('#views').innerHTML = tabs.map(([key, name]) => `<button type="button" data-view="${key}" aria-pressed="${state.view === key}">${esc(name)}</button>`).join('');
}
function fillSelects() {
  const region = $('#region');
  region.innerHTML = `<option value="">${esc(t.all)}</option>` + Object.entries(state.data.regions).map(([k, v]) => `<option value="${k}">${esc(v[lang])}</option>`).join('');
  region.value = state.region;
  const lab = $('#lab');
  lab.innerHTML = `<option value="">${esc(t.all)}</option>` + Object.entries(state.data.labs).map(([k, v]) => `<option value="${k}">${esc(v[lang])}</option>`).join('');
  lab.value = state.lab;
  if (document.activeElement !== $('#search')) $('#search').value = state.q;
}

function paginate(rows) {
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * PAGE;
  return { slice: rows.slice(start, start + PAGE), pages, total: rows.length };
}
function renderPager(pages) {
  if (pages <= 1) { $('#pagination').innerHTML = ''; return; }
  $('#pagination').innerHTML = Array.from({ length: pages }, (_, i) => `<button type="button" data-page="${i + 1}" class="${state.page === i + 1 ? 'active' : ''}">${i + 1}</button>`).join('');
}

function renderOrgs() {
  const { slice, pages, total } = paginate(filteredOrgs());
  $('#count').textContent = t.count(total);
  $('#results').innerHTML = slice.length ? slice.map(o => `<button type="button" class="record" data-org="${esc(o.id)}"><div><h3>${esc(o.name)}</h3><small>${esc([label(state.data.clusters, o.cluster), label(state.data.regions, o.region) || o.hq].filter(Boolean).join(' · '))}</small>${(o.focus || []).map(f => `<i class="tag">${esc(t[f] || f)}</i>`).join('')}</div><p>${esc(o.summary)}</p><span class="meta">${esc(o.funding || '')}</span></button>`).join('') : `<div class="empty">${esc(t.empty)}</div>`;
  renderPager(pages);
}
function renderPeople() {
  const { slice, pages, total } = paginate(filteredPeople());
  $('#count').textContent = t.count(total);
  $('#results').innerHTML = slice.length ? slice.map(p => `<button type="button" class="record" data-person="${esc(p.id)}"><div><h3>${esc(p.name)}</h3><small>${esc([label(state.data.clusters, p.cluster), p.orgs.map(id => orgById(id)?.name).filter(Boolean).join(' · ')].filter(Boolean).join(' · '))}</small>${p.sitePerson ? `<i class="tag">${esc(t.onPeople)}</i>` : ''}</div><p>${esc(p.why || Object.values(p.roles)[0] || '')}</p><span class="meta">${esc(p.x ? '@' + p.x : p.place || '')}</span></button>`).join('') : `<div class="empty">${esc(t.empty)}</div>`;
  renderPager(pages);
}
function renderTies() {
  $('#count').textContent = t.count(state.data.ties.length);
  $('#results').innerHTML = `<div class="tie-list">${state.data.ties.map(tie => `<article><h3><button type="button" class="person-link" data-org="${esc(tie.from)}">${esc(tie.fromName)}</button> · <button type="button" class="person-link" data-org="${esc(tie.to)}">${esc(tie.toName)}</button></h3><p>${esc(tie.why)}</p></article>`).join('')}</div>`;
  $('#pagination').innerHTML = '';
}
function renderNeeds() {
  $('#count').textContent = t.count(state.data.needs.length);
  $('#results').innerHTML = `<div class="need-grid">${state.data.needs.map(row => `<article><small>${esc(row.group)}</small><h3>${esc(row.need)}</h3><p>${row.orgs.map(id => { const o = orgById(id); return o ? `<button type="button" class="person-link" data-org="${esc(o.id)}">${esc(o.name)}</button>` : ''; }).join(' · ')}</p></article>`).join('')}</div>`;
  $('#pagination').innerHTML = '';
}
function renderReading() {
  $('#count').textContent = t.count(state.data.shows.length);
  $('#results').innerHTML = `<div class="show-list">${state.data.shows.map(s => `<article><h3><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a></h3><p>${esc(s.summary)}</p></article>`).join('')}</div>`;
  $('#pagination').innerHTML = '';
}
function renderSources() {
  $('#count').textContent = t.count(state.data.sources.length);
  $('#results').innerHTML = `<div class="source-list">${state.data.sources.map(s => `<article><h3><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></h3></article>`).join('')}</div>`;
  $('#pagination').innerHTML = '';
}

function render() {
  const current = document.activeElement;
  renderClusters();
  renderFocus();
  renderTabs();
  fillSelects();
  const listViews = state.view === 'orgs' || state.view === 'people';
  $('#filters').hidden = $('#clusters').hidden = $('#focus').hidden = !listViews;
  $('#region').closest('label').hidden = $('#lab').closest('label').hidden = state.view !== 'orgs';
  if (!listViews) state.page = 1;
  if (state.view === 'orgs') renderOrgs();
  else if (state.view === 'people') renderPeople();
  else if (state.view === 'ties') renderTies();
  else if (state.view === 'needs') renderNeeds();
  else if (state.view === 'reading') renderReading();
  else renderSources();
  syncFilters();
  if (current && !current.isConnected) {
    for (const key of ['cluster', 'focus', 'view', 'page']) {
      if (key in current.dataset) {
        const button = [...document.querySelectorAll('[data-' + key + ']')].find(b => b.dataset[key] === current.dataset[key]);
        button?.focus({preventScroll: true});
      }
    }
  }
}

function openOrg(id) {
  const o = orgById(id);
  if (!o) return;
  const ties = state.data.ties.filter(tie => tie.from === id || tie.to === id);
  $('#detail').innerHTML = `<div class="dialog-header"><button class="dialog-close" type="button" aria-label="${lang === 'zh' ? '关闭' : 'Close'}">×</button><h2 id="detail-title">${esc(o.name)}</h2><p class="meta">${esc([label(state.data.clusters, o.cluster), label(state.data.regions, o.region), o.hq, o.lab ? t[o.lab] : ''].filter(Boolean).join(' · '))}</p></div><div class="dialog-body"><p>${esc(o.summary)}</p>${o.funding ? `<p><strong>${esc(t.funding)}</strong> ${esc(o.funding)}</p>` : ''}${o.investors.length ? `<p><strong>${esc(t.investors)}</strong> ${esc(o.investors.join(', '))}</p>` : ''}${o.people.length ? `<p><strong>${esc(t.team)}</strong></p><ul>${o.people.map(p => `<li>${esc(p.name)}${p.role ? ' · ' + esc(p.role) : ''}</li>`).join('')}</ul>` : ''}${ties.length ? `<p>${ties.map(tie => esc(tie.fromName + ' — ' + tie.toName + ': ' + tie.why)).join('<br>')}</p>` : ''}<div class="dialog-links">${o.website ? `<a href="${esc(o.website)}" target="_blank" rel="noopener noreferrer">${esc(t.website)}</a>` : ''}${o.x ? `<a href="https://x.com/${esc(o.x)}" target="_blank" rel="noopener noreferrer">@${esc(o.x)}</a>` : ''}${o.sourceUrl ? `<a href="${esc(o.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(o.sourceLabel || t.source)}</a>` : ''}</div></div>`;
  $('#dialog').showModal();
  updateLocation('#org=' + id);
}
function openPerson(id) {
  const p = personById(id);
  if (!p) return;
  const orgs = p.orgs.map(oid => orgById(oid)).filter(Boolean);
  $('#detail').innerHTML = `<div class="dialog-header"><button class="dialog-close" type="button" aria-label="${lang === 'zh' ? '关闭' : 'Close'}">×</button><h2 id="detail-title">${esc(p.name)}</h2><p class="meta">${esc([label(state.data.clusters, p.cluster), p.place, p.group].filter(Boolean).join(' · '))}</p></div><div class="dialog-body">${p.why ? `<p>${esc(p.why)}</p>` : ''}${orgs.length ? `<p>${orgs.map(o => `<button type="button" class="person-link" data-org="${esc(o.id)}">${esc(o.name)}</button>${p.roles[o.id] ? ' · ' + esc(p.roles[o.id]) : ''}`).join('<br>')}</p>` : ''}<div class="dialog-links">${p.x ? `<a href="https://x.com/${esc(p.x)}" target="_blank" rel="noopener noreferrer">@${esc(p.x)}</a>` : ''}${p.linkedin ? `<a href="https://www.linkedin.com/in/${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : ''}${p.meet ? `<a href="${esc(p.meet)}" target="_blank" rel="noopener noreferrer">${esc(t.meet)}</a>` : ''}${p.sitePerson ? `<a href="${peopleRoot}#${esc(p.sitePerson.id)}">${esc(t.onPeople)}</a>` : ''}</div></div>`;
  $('#dialog').showModal();
  updateLocation('#person=' + id);
}

function bind() {
  $('#dialog').addEventListener('close', () => updateLocation(''));
  document.addEventListener('click', e => {
    const cluster = e.target.closest('[data-cluster]');
    if (cluster) { state.cluster = state.cluster === cluster.dataset.cluster ? '' : cluster.dataset.cluster; state.page = 1; render(); return; }
    const focus = e.target.closest('[data-focus]');
    if (focus) { state.focus = focus.dataset.focus; state.page = 1; render(); return; }
    const view = e.target.closest('[data-view]');
    if (view) { state.view = view.dataset.view; state.page = 1; render(); return; }
    const page = e.target.closest('[data-page]');
    if (page) { state.page = Number(page.dataset.page); render(); return; }
    const org = e.target.closest('[data-org]');
    if (org) { openOrg(org.dataset.org); return; }
    const person = e.target.closest('[data-person]');
    if (person) { openPerson(person.dataset.person); return; }
    if (e.target.closest('.dialog-close') || e.target === $('#dialog')) $('#dialog').close();
  });
  $('#search').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); state.page = 1; render(); });
  $('#sector').addEventListener('change', e => { state.cluster = e.target.value; state.page = 1; render(); });
  $('#region').addEventListener('change', e => { state.region = e.target.value; state.page = 1; render(); });
  $('#lab').addEventListener('change', e => { state.lab = e.target.value; state.page = 1; render(); });
  $('#reset').addEventListener('click', () => { state.q = state.cluster = state.region = state.lab = state.focus = ''; state.page = 1; render(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !$('#filters').hidden && !$('#dialog').open && document.activeElement !== $('#search')) { e.preventDefault(); $('#search').focus(); }
    if (e.key === 'Escape' && $('#dialog').open) $('#dialog').close();
  });
}

async function start() {
  const dataUrl = document.body.dataset.data;
  const res = await fetch(dataUrl);
  if (!res.ok) throw new Error('data');
  state.data = await res.json();
  readState();
  renderStats();
  bind();
  render();
  if (location.hash.startsWith('#org=')) openOrg(location.hash.slice(5));
  if (location.hash.startsWith('#person=')) openPerson(location.hash.slice(8));
  if (!$('#dialog').open && /^#(org|person)=/.test(location.hash)) updateLocation('');
}
start().catch(() => { $('#results').innerHTML = `<div class="empty">${esc(t.empty)}</div>`; });
