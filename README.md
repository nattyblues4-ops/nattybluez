/* Injects the nav bar and footer into every page from one place.
   Each HTML page just needs: <div id="nav-root"></div> and <div id="footer-root"></div> */

function renderNav(){
  const root = document.getElementById('nav-root');
  if(!root) return;
  const current = document.body.dataset.page || '';
  const links = [
    ['index.html','Home'],
    ['about.html','About'],
    ['services.html','Services'],
    ['portfolio.html','Work'],
    ['pricing.html','Pricing'],
    ['blog.html','Blog'],
  ];
  const linkHtml = links.map(([href,label]) => {
    const isActive = current === href.replace('.html','');
    return `<a href="${href}" class="${isActive ? 'active' : ''}">${label}</a>`;
  }).join('');

  root.innerHTML = `
    <nav class="nav" id="siteNav">
      <div class="wrap">
        <a href="index.html" class="brand">${SITE.name}</a>
        <div class="nav-links">
          ${linkHtml}
          <a href="contact.html" class="nav-cta">Contact</a>
        </div>
        <button class="burger" id="burgerBtn" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </nav>
    <div class="mobile-panel" id="mobilePanel">
      ${links.map(([href,label]) => `<a href="${href}">${label}</a>`).join('')}
      <a href="contact.html">Contact</a>
    </div>
  `;

  const nav = document.getElementById('siteNav');
  const onScroll = () => { nav.classList.toggle('scrolled', window.scrollY > 30); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });

  const burger = document.getElementById('burgerBtn');
  const panel = document.getElementById('mobilePanel');
  burger.addEventListener('click', () => panel.classList.toggle('open'));
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => panel.classList.remove('open')));
}

function renderFooter(){
  const root = document.getElementById('footer-root');
  if(!root) return;
  const year = new Date().getFullYear();
  root.innerHTML = `
    <footer>
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <h4 style="font-family:var(--font-display);font-size:19px;">${SITE.name}</h4>
            <p style="margin-top:10px;max-width:260px;">${SITE.role}. ${SITE.location}.</p>
            <div class="social-row mt-24">
              ${SITE.social.map(s => `<a href="${s.href}">${s.label}</a>`).join('')}
            </div>
          </div>
          <div>
            <h4>Site</h4>
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="services.html">Services</a>
            <a href="portfolio.html">Work</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="pricing.html">Pricing</a>
            <a href="testimonials.html">Testimonials</a>
            <a href="blog.html">Blog</a>
            <a href="contact.html">Contact</a>
          </div>
          <div>
            <h4>Selected Work</h4>
            <a href="project.html?slug=${PROJECTS[0].slug}">${PROJECTS[0].title}</a>
            <a href="project.html?slug=${PROJECTS[1].slug}">${PROJECTS[1].title}</a>
            <a href="project.html?slug=${PROJECTS[2].slug}">${PROJECTS[2].title}</a>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="mailto:${SITE.email}">${SITE.email}</a>
            <a href="tel:${SITE.phone}">${SITE.phone}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} ${SITE.name}. All rights reserved.</span>
          <span>Built with an Apple-inspired design system — fully reusable.</span>
        </div>
      </div>
    </footer>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
});
