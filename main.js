/* =========================================================
   DESIGN SYSTEM — edit these tokens to re-skin the whole site
   ========================================================= */
:root{
  --bg: #FBFBFD;
  --bg-dark: #0A0A0C;
  --ink: #1D1D1F;
  --ink-soft: #6E6E73;
  --line: rgba(0,0,0,0.08);
  --line-dark: rgba(255,255,255,0.12);
  --accent: #0071E3;
  --accent-2: #7B61FF;
  --white: #ffffff;
  --radius-lg: 28px;
  --radius-md: 18px;
  --radius-sm: 10px;
  --ease: cubic-bezier(.22,1,.36,1);
  --ease-spring: cubic-bezier(.16,1.36,.44,1);
  --maxw: 1180px;
  --font-display: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif;
}

*,*::before,*::after{ box-sizing:border-box; }
html{ scroll-behavior:smooth; }
body{
  margin:0;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--font-body);
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
  overflow-x:hidden;
}
img{ max-width:100%; display:block; }
a{ color:inherit; text-decoration:none; }
ul{ list-style:none; margin:0; padding:0; }
button{ font-family:inherit; }

/* page fade-in transition */
body{ opacity:0; animation:pageIn .6s var(--ease) forwards; }
@keyframes pageIn{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:translateY(0); } }

.wrap{ max-width:var(--maxw); margin:0 auto; padding:0 24px; }

h1,h2,h3,h4{
  font-family:var(--font-display);
  font-weight:700;
  letter-spacing:-0.03em;
  line-height:1.05;
  margin:0;
}
.eyebrow{
  display:inline-block;
  font-size:13px;
  font-weight:600;
  letter-spacing:0.08em;
  text-transform:uppercase;
  color:var(--accent);
  margin-bottom:14px;
}
p{ color:var(--ink-soft); line-height:1.6; margin:0; }
.lead{ font-size:20px; line-height:1.5; }

/* =========================== NAV =========================== */
.nav{
  position:fixed; top:0; left:0; right:0; z-index:1000;
  padding:18px 0;
  transition:background .4s var(--ease), backdrop-filter .4s var(--ease), border-color .4s var(--ease), padding .4s var(--ease);
  border-bottom:1px solid transparent;
}
.nav.scrolled{
  background:rgba(251,251,253,0.75);
  backdrop-filter:saturate(180%) blur(20px);
  -webkit-backdrop-filter:saturate(180%) blur(20px);
  border-bottom:1px solid var(--line);
  padding:12px 0;
}
.nav .wrap{ display:flex; align-items:center; justify-content:space-between; }
.brand{ font-family:var(--font-display); font-weight:700; font-size:19px; letter-spacing:-0.02em; }
.nav-links{ display:flex; gap:34px; align-items:center; }
.nav-links a{
  position:relative; font-size:14px; font-weight:500; color:var(--ink);
  padding:6px 0;
}
.nav-links a::after{
  content:''; position:absolute; left:0; right:0; bottom:0; height:1.5px;
  background:var(--ink); transform:scaleX(0); transform-origin:right;
  transition:transform .35s var(--ease);
}
.nav-links a:hover::after, .nav-links a.active::after{ transform:scaleX(1); transform-origin:left; }
.nav-links a.active{ color:var(--accent); }
.nav-cta{
  background:var(--ink); color:var(--white) !important; padding:9px 18px; border-radius:100px;
  font-size:13px; font-weight:600;
}
.nav-cta::after{ display:none; }
.nav-cta:hover{ background:var(--accent); }
.burger{ display:none; width:22px; height:16px; position:relative; cursor:pointer; background:none; border:0; }
.burger span{ position:absolute; left:0; right:0; height:1.5px; background:var(--ink); transition:transform .3s var(--ease), opacity .3s var(--ease); }
.burger span:nth-child(1){ top:0; } .burger span:nth-child(2){ top:7px; } .burger span:nth-child(3){ top:14px; }
.mobile-panel{
  display:none; position:fixed; inset:0; z-index:999; background:rgba(251,251,253,0.98);
  backdrop-filter:blur(20px); padding:110px 28px 40px; opacity:0; pointer-events:none;
  transition:opacity .35s var(--ease);
}
.mobile-panel.open{ opacity:1; pointer-events:auto; }
.mobile-panel a{ display:block; font-size:28px; font-weight:600; padding:14px 0; border-bottom:1px solid var(--line); letter-spacing:-0.02em; }

/* =========================== HERO / 3D BACKDROP =========================== */
.hero{
  position:relative; padding:180px 0 120px; overflow:hidden; isolation:isolate;
}
.hero-canvas-wrap{
  position:absolute; inset:0; z-index:-2;
}
#hero-canvas{ width:100%; height:100%; display:block; }
.hero-fallback-orb{
  position:absolute; inset:0; z-index:-3;
  background:
    radial-gradient(600px 400px at 78% 18%, rgba(123,97,255,0.20), transparent 60%),
    radial-gradient(700px 500px at 15% 75%, rgba(0,113,227,0.16), transparent 60%);
}
.hero-content{ position:relative; z-index:2; max-width:760px; }
.hero h1{ font-size:clamp(40px,7vw,84px); }
.hero .lead{ margin-top:22px; max-width:560px; }
.hero-actions{ display:flex; gap:14px; margin-top:36px; flex-wrap:wrap; }

.page-header{
  position:relative; padding:150px 0 70px; overflow:hidden; isolation:isolate;
}
.page-header .blob{
  position:absolute; z-index:-1; border-radius:50%; filter:blur(60px); opacity:.55;
  animation:float 14s ease-in-out infinite;
}
.page-header .blob.b1{ width:420px; height:420px; background:radial-gradient(circle,var(--accent-2),transparent 70%); top:-160px; right:-120px; }
.page-header .blob.b2{ width:360px; height:360px; background:radial-gradient(circle,var(--accent),transparent 70%); bottom:-180px; left:-100px; animation-delay:-6s; }
@keyframes float{
  0%,100%{ transform:translate3d(0,0,0) rotate(0deg); }
  50%{ transform:translate3d(30px,-24px,0) rotate(8deg); }
}
.page-header h1{ font-size:clamp(34px,5.5vw,58px); }
.page-header p{ margin-top:16px; max-width:560px; font-size:18px; }

/* =========================== BUTTONS (Apple press feel) =========================== */
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  padding:13px 26px; border-radius:100px; font-size:15px; font-weight:600;
  border:1px solid transparent; cursor:pointer; user-select:none;
  transition:transform .18s var(--ease-spring), box-shadow .3s var(--ease), background .25s var(--ease), color .25s var(--ease), border-color .25s var(--ease);
  will-change:transform;
}
.btn:active{ transform:scale(0.94); }
.btn-primary{ background:var(--ink); color:var(--white); }
.btn-primary:hover{ background:var(--accent); box-shadow:0 10px 30px -8px rgba(0,113,227,0.55); transform:translateY(-2px); }
.btn-primary:active{ transform:scale(0.94); }
.btn-ghost{ background:transparent; color:var(--ink); border-color:var(--line); }
.btn-ghost:hover{ border-color:var(--ink); transform:translateY(-2px); }
.btn-light{ background:var(--white); color:var(--ink); }
.btn-light:hover{ transform:translateY(-2px); box-shadow:0 10px 30px -8px rgba(0,0,0,0.25); }
.btn-arrow{ transition:transform .3s var(--ease-spring); display:inline-block; }
.btn:hover .btn-arrow{ transform:translateX(4px); }

/* =========================== SECTIONS =========================== */
section{ padding:110px 0; }
.section-dark{ background:var(--bg-dark); color:var(--white); }
.section-dark p{ color:rgba(255,255,255,0.6); }
.section-dark h1,.section-dark h2,.section-dark h3{ color:var(--white); }
.section-head{ max-width:640px; margin:0 auto 60px; text-align:center; }
.section-head.left{ margin:0 0 56px; text-align:left; }
.section-head h2{ font-size:clamp(30px,4.2vw,48px); }
.section-head p{ margin-top:14px; font-size:18px; }

/* reveal-on-scroll (progressive enhancement, IntersectionObserver in main.js) */
.reveal{ opacity:0; transform:translateY(28px); transition:opacity .8s var(--ease), transform .8s var(--ease); }
.reveal.in{ opacity:1; transform:translateY(0); }
.reveal-scale{ opacity:0; transform:scale(.94); transition:opacity .8s var(--ease), transform .8s var(--ease); }
.reveal-scale.in{ opacity:1; transform:scale(1); }
.stagger .reveal:nth-child(1){ transition-delay:.05s; }
.stagger .reveal:nth-child(2){ transition-delay:.15s; }
.stagger .reveal:nth-child(3){ transition-delay:.25s; }
.stagger .reveal:nth-child(4){ transition-delay:.35s; }
.stagger .reveal:nth-child(5){ transition-delay:.45s; }
.stagger .reveal:nth-child(6){ transition-delay:.55s; }

/* =========================== CARDS / GRID =========================== */
.grid{ display:grid; gap:28px; }
.grid-2{ grid-template-columns:repeat(2,1fr); }
.grid-3{ grid-template-columns:repeat(3,1fr); }
.grid-4{ grid-template-columns:repeat(4,1fr); }

.card{
  background:var(--white); border:1px solid var(--line); border-radius:var(--radius-lg);
  padding:34px; transition:transform .45s var(--ease-spring), box-shadow .45s var(--ease), border-color .3s var(--ease);
}
.card:hover{ transform:translateY(-6px); box-shadow:0 30px 60px -24px rgba(0,0,0,0.18); border-color:transparent; }

/* project thumbnail placeholder — swap for <img> when you add real work */
.thumb{
  position:relative; border-radius:var(--radius-md); overflow:hidden; aspect-ratio:4/3;
  display:flex; align-items:flex-end; padding:20px;
  transition:transform .5s var(--ease-spring);
}
.thumb-label{
  position:relative; z-index:2; color:#fff; font-weight:600; font-size:14px; letter-spacing:.01em;
}
.thumb::after{
  content:'REPLACE IMAGE'; position:absolute; top:14px; right:14px; z-index:2;
  font-size:9px; letter-spacing:.1em; color:rgba(255,255,255,0.75); font-weight:700;
  border:1px solid rgba(255,255,255,0.4); padding:4px 8px; border-radius:6px;
}
.project-card:hover .thumb{ transform:scale(1.035); }
.project-card .meta{ display:flex; justify-content:space-between; align-items:baseline; margin-top:16px; }
.project-card h3{ font-size:20px; margin-bottom:4px; }
.tag-row{ display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
.tag{ font-size:11px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; color:var(--ink-soft); background:rgba(0,0,0,0.045); padding:5px 10px; border-radius:100px; }

/* filter pills (portfolio page) */
.filters{ display:flex; gap:10px; flex-wrap:wrap; margin-bottom:44px; }
.filter-pill{
  padding:9px 18px; border-radius:100px; font-size:13px; font-weight:600; border:1px solid var(--line);
  background:var(--white); cursor:pointer; transition:all .3s var(--ease-spring);
}
.filter-pill:hover{ transform:translateY(-2px); }
.filter-pill.active{ background:var(--ink); color:var(--white); border-color:var(--ink); }

/* stat / number blocks */
.stat{ text-align:center; }
.stat .num{ font-family:var(--font-display); font-size:clamp(36px,4.5vw,56px); font-weight:700; letter-spacing:-0.03em; }
.stat .label{ margin-top:8px; font-size:14px; color:var(--ink-soft); }

/* avatar circle for testimonials/team (CSS-generated, no image needed) */
.avatar{
  width:52px; height:52px; border-radius:50%; display:flex; align-items:center; justify-content:center;
  font-weight:700; color:#fff; font-size:16px; flex-shrink:0;
}

/* pricing */
.price-card{ position:relative; }
.price-card.featured{ border:2px solid var(--ink); }
.price-card .price{ font-family:var(--font-display); font-size:44px; font-weight:700; letter-spacing:-0.03em; margin:18px 0 6px; }
.price-card ul{ margin-top:22px; display:flex; flex-direction:column; gap:12px; }
.price-card li{ font-size:14px; color:var(--ink-soft); display:flex; gap:10px; align-items:flex-start; }
.badge-pop{ position:absolute; top:-14px; left:50%; transform:translateX(-50%); background:var(--accent); color:#fff; font-size:11px; font-weight:700; padding:5px 14px; border-radius:100px; letter-spacing:.04em; text-transform:uppercase; }

/* forms */
.field{ margin-bottom:20px; }
.field label{ display:block; font-size:13px; font-weight:600; margin-bottom:8px; }
.field input, .field textarea, .field select{
  width:100%; padding:14px 16px; border-radius:var(--radius-sm); border:1px solid var(--line);
  background:var(--white); font-size:15px; font-family:inherit; color:var(--ink);
  transition:border-color .25s var(--ease), box-shadow .25s var(--ease);
}
.field input:focus, .field textarea:focus, .field select:focus{
  outline:none; border-color:var(--accent); box-shadow:0 0 0 4px rgba(0,113,227,0.12);
}
.field textarea{ resize:vertical; min-height:130px; }

/* breadcrumb / back link */
.back-link{ display:inline-flex; align-items:center; gap:8px; font-size:14px; font-weight:600; color:var(--ink-soft); transition:gap .3s var(--ease), color .3s var(--ease); }
.back-link:hover{ gap:12px; color:var(--ink); }

/* footer */
footer{ background:var(--bg-dark); color:rgba(255,255,255,0.55); padding:70px 0 30px; }
.footer-grid{ display:grid; grid-template-columns:1.4fr repeat(4,1fr); gap:32px; padding-bottom:50px; border-bottom:1px solid var(--line-dark); }
footer h4{ color:#fff; font-size:14px; margin-bottom:16px; }
footer a{ display:block; font-size:14px; padding:6px 0; transition:color .25s var(--ease), transform .25s var(--ease); }
footer a:hover{ color:#fff; transform:translateX(3px); }
.footer-bottom{ display:flex; justify-content:space-between; align-items:center; padding-top:24px; font-size:13px; flex-wrap:wrap; gap:12px; }
.social-row{ display:flex; gap:16px; }
.social-row a{ padding:0; }

/* misc */
.divider{ height:1px; background:var(--line); margin:70px 0; }
.center{ text-align:center; }
.mt-8{ margin-top:8px;} .mt-16{ margin-top:16px;} .mt-24{ margin-top:24px;} .mt-32{ margin-top:32px;} .mt-48{ margin-top:48px;}
.two-col{ display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
.pill-list{ display:flex; flex-wrap:wrap; gap:10px; }
.pill{ padding:8px 16px; border-radius:100px; background:rgba(0,0,0,0.045); font-size:13px; font-weight:600; }
.section-dark .pill{ background:rgba(255,255,255,0.08); color:#fff; }
.section-dark .card{ background:rgba(255,255,255,0.04); border-color:rgba(255,255,255,0.08); }
.section-dark .filter-pill{ background:transparent; border-color:rgba(255,255,255,0.16); color:#fff; }
.section-dark .filter-pill.active{ background:#fff; color:#000; }

.process-item{ display:flex; gap:24px; padding:32px 0; border-top:1px solid var(--line); }
.process-item:last-child{ border-bottom:1px solid var(--line); }
.process-num{ font-family:var(--font-display); font-size:14px; font-weight:700; color:var(--accent); min-width:44px; }

.not-found{ min-height:100vh; display:flex; align-items:center; justify-content:center; text-align:center; flex-direction:column; padding:40px; }
.not-found .code{ font-family:var(--font-display); font-size:clamp(80px,18vw,180px); font-weight:700; letter-spacing:-0.04em; background:linear-gradient(135deg,var(--ink),var(--ink-soft)); -webkit-background-clip:text; background-clip:text; color:transparent; }

/* =========================== RESPONSIVE =========================== */
@media (max-width: 860px){
  .nav-links{ display:none; }
  .burger{ display:block; }
  .mobile-panel{ display:block; }
  .grid-4{ grid-template-columns:repeat(2,1fr); }
  .grid-3{ grid-template-columns:repeat(2,1fr); }
  .grid-2{ grid-template-columns:1fr; }
  .two-col{ grid-template-columns:1fr; gap:32px; }
  .footer-grid{ grid-template-columns:repeat(2,1fr); }
  section{ padding:76px 0; }
  .hero{ padding:150px 0 80px; }
}
@media (max-width:520px){
  .grid-4,.grid-3{ grid-template-columns:1fr; }
  .footer-grid{ grid-template-columns:1fr 1fr; }
}

/* reduced motion */
@media (prefers-reduced-motion: reduce){
  *{ animation-duration:0.001ms !important; animation-iteration-count:1 !important; transition-duration:0.001ms !important; scroll-behavior:auto !important; }
}
