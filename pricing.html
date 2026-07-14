function qs(param){
  return new URLSearchParams(window.location.search).get(param);
}

function thumbHtml(project, extraClass=''){
  return `
    <div class="thumb ${extraClass}" style="background:${project.cover}">
      <span class="thumb-label">${project.client}</span>
    </div>
  `;
}

function projectCardHtml(p){
  return `
    <a href="project.html?slug=${p.slug}" class="project-card reveal">
      ${thumbHtml(p)}
      <div class="meta">
        <h3>${p.title}</h3>
        <span class="tag">${p.year}</span>
      </div>
      <p>${p.summary}</p>
      <div class="tag-row">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </a>
  `;
}

/* ---------------- HOME ---------------- */
function renderHomeFeatured(){
  const root = document.getElementById('featured-grid');
  if(!root) return;
  const featured = PROJECTS.slice(0, 6);
  root.innerHTML = featured.map(projectCardHtml).join('');
  initReveal();
}

function renderHomeStats(){
  const root = document.getElementById('home-stats');
  if(!root) return;
  const stats = [
    { num: `${PROJECTS.length}+`, label: 'Projects shipped' },
    { num: '9', label: 'Years in practice' },
    { num: '30+', label: 'Happy clients' },
    { num: '12', label: 'Design awards' }
  ];
  root.innerHTML = stats.map(s => `<div class="stat reveal"><div class="num">${s.num}</div><div class="label">${s.label}</div></div>`).join('');
  initReveal();
}

/* ---------------- SERVICES ---------------- */
function renderServices(){
  const root = document.getElementById('services-grid');
  if(!root) return;
  root.innerHTML = SERVICES.map(s => `
    <div class="card reveal">
      <span class="eyebrow">${s.tag}</span>
      <h3 style="font-size:22px;margin-bottom:10px;">${s.title}</h3>
      <p>${s.text}</p>
    </div>
  `).join('');
  initReveal();
}

/* ---------------- PORTFOLIO (grid + filters) ---------------- */
function renderPortfolio(){
  const grid = document.getElementById('portfolio-grid');
  const filterRoot = document.getElementById('portfolio-filters');
  if(!grid) return;

  const categories = ['All', ...new Set(PROJECTS.map(p => p.category))];
  filterRoot.innerHTML = categories.map((c,i) => `<button class="filter-pill ${i===0?'active':''}" data-filter="${c}">${c}</button>`).join('');

  function draw(filter){
    const list = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    grid.innerHTML = list.map(projectCardHtml).join('');
    initReveal();
  }
  draw('All');

  filterRoot.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      filterRoot.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.filter);
    });
  });
}

/* ---------------- PROJECT DETAIL (template for all 20 projects) ---------------- */
function renderProjectDetail(){
  const root = document.getElementById('project-root');
  if(!root) return;
  const slug = qs('slug');
  const project = PROJECTS.find(p => p.slug === slug) || PROJECTS[0];
  const idx = PROJECTS.findIndex(p => p.slug === project.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  document.title = `${project.title} — ${SITE.name}`;

  root.innerHTML = `
    <div class="page-header" style="padding-bottom:0;">
      <div class="blob b1"></div><div class="blob b2"></div>
      <div class="wrap">
        <a href="portfolio.html" class="back-link">&larr; Back to work</a>
        <div class="mt-24">
          <span class="eyebrow">${project.category} · ${project.year}</span>
          <h1>${project.title}</h1>
          <p class="lead mt-16">${project.summary}</p>
        </div>
        <div class="tag-row mt-24">${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>
    <section>
      <div class="wrap">
        <div class="thumb reveal" style="aspect-ratio:16/8;background:${project.cover};align-items:center;justify-content:center;">
          <span class="thumb-label" style="font-size:20px;">${project.client}</span>
        </div>
      </div>
    </section>
    <section style="padding-top:0;">
      <div class="wrap two-col">
        <div class="reveal">
          <span class="eyebrow">The Challenge</span>
          <p class="lead" style="color:var(--ink);">${project.challenge || 'Full case study details go here — replace this paragraph with your own project write-up.'}</p>
        </div>
        <div class="reveal">
          <span class="eyebrow">The Solution</span>
          <p class="lead" style="color:var(--ink);">${project.solution || 'Describe your design approach and process here.'}</p>
        </div>
      </div>
    </section>
    ${project.results ? `
    <section class="section-dark">
      <div class="wrap">
        <div class="section-head left reveal">
          <span class="eyebrow">Results</span>
          <h2>What changed after launch</h2>
        </div>
        <div class="grid grid-3">
          ${project.results.map(r => `<div class="card reveal"><p style="color:rgba(255,255,255,0.85);font-size:16px;">${r}</p></div>`).join('')}
        </div>
      </div>
    </section>` : ''}
    <section>
      <div class="wrap center">
        <span class="eyebrow">Next Project</span>
        <a href="project.html?slug=${next.slug}" class="reveal" style="display:block;margin-top:14px;">
          <h2 style="font-size:clamp(28px,5vw,46px);">${next.title} &rarr;</h2>
        </a>
      </div>
    </section>
  `;
  initReveal();
}

/* ---------------- TESTIMONIALS ---------------- */
function renderTestimonials(){
  const root = document.getElementById('testimonials-grid');
  if(!root) return;
  root.innerHTML = TESTIMONIALS.map(t => `
    <div class="card reveal">
      <p style="color:var(--ink);font-size:17px;line-height:1.55;">"${t.quote}"</p>
      <div style="display:flex;align-items:center;gap:14px;margin-top:24px;">
        <div class="avatar" style="background:${t.color}">${t.initials}</div>
        <div>
          <div style="font-weight:600;font-size:14px;">${t.name}</div>
          <div style="font-size:13px;color:var(--ink-soft);">${t.title}</div>
        </div>
      </div>
    </div>
  `).join('');
  initReveal();
}

/* ---------------- PRICING ---------------- */
function renderPricing(){
  const root = document.getElementById('pricing-grid');
  if(!root) return;
  root.innerHTML = PRICING.map(p => `
    <div class="card price-card reveal ${p.featured ? 'featured' : ''}">
      ${p.featured ? '<span class="badge-pop">Most popular</span>' : ''}
      <span class="eyebrow">${p.name}</span>
      <div class="price">${p.price}</div>
      <p>${p.period}</p>
      <p class="mt-16">${p.desc}</p>
      <ul>${p.features.map(f => `<li>✓ ${f}</li>`).join('')}</ul>
      <a href="contact.html" class="btn ${p.featured ? 'btn-primary' : 'btn-ghost'} mt-24" style="width:100%;">Get started</a>
    </div>
  `).join('');
  initReveal();
}

/* ---------------- BLOG INDEX ---------------- */
function renderBlogIndex(){
  const root = document.getElementById('blog-grid');
  if(!root) return;
  root.innerHTML = POSTS.map(post => `
    <a href="blog-post.html?slug=${post.slug}" class="project-card reveal">
      <div class="thumb" style="background:${post.cover}"><span class="thumb-label">${post.category}</span></div>
      <div class="meta"><h3>${post.title}</h3></div>
      <p>${post.date}</p>
      <p class="mt-8">${post.excerpt}</p>
    </a>
  `).join('');
  initReveal();
}

/* ---------------- BLOG POST DETAIL ---------------- */
function renderBlogPost(){
  const root = document.getElementById('blogpost-root');
  if(!root) return;
  const slug = qs('slug');
  const post = POSTS.find(p => p.slug === slug) || POSTS[0];
  document.title = `${post.title} — ${SITE.name}`;

  root.innerHTML = `
    <div class="page-header" style="padding-bottom:40px;">
      <div class="blob b1"></div><div class="blob b2"></div>
      <div class="wrap" style="max-width:760px;">
        <a href="blog.html" class="back-link">&larr; Back to blog</a>
        <div class="mt-24">
          <span class="eyebrow">${post.category} · ${post.date}</span>
          <h1 style="font-size:clamp(30px,5vw,52px);">${post.title}</h1>
        </div>
      </div>
    </div>
    <section style="padding-top:0;">
      <div class="wrap" style="max-width:760px;">
        <div class="thumb reveal" style="aspect-ratio:16/7;background:${post.cover};margin-bottom:50px;"></div>
        ${post.body.map(para => `<p class="lead reveal" style="color:var(--ink);margin-bottom:24px;">${para}</p>`).join('')}
      </div>
    </section>
  `;
  initReveal();
}

document.addEventListener('DOMContentLoaded', () => {
  renderHomeFeatured();
  renderHomeStats();
  renderServices();
  renderPortfolio();
  renderProjectDetail();
  renderTestimonials();
  renderPricing();
  renderBlogIndex();
  renderBlogPost();
});
