/* ===================== SCROLL REVEAL ===================== */
function initReveal(){
  const els = document.querySelectorAll('.reveal, .reveal-scale');
  if(!('IntersectionObserver' in window)){
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => io.observe(el));
}

/* ===================== SMOOTH INTERNAL PAGE TRANSITIONS ===================== */
function initPageTransitions(){
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href');
    if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if(a.target === '_blank') return;
    const url = new URL(href, window.location.href);
    if(url.origin !== window.location.origin) return;
    e.preventDefault();
    document.body.style.transition = 'opacity .35s ease, transform .35s ease';
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(-6px)';
    setTimeout(() => { window.location.href = href; }, 300);
  });
}

/* ===================== 3D HERO BACKGROUND ===================== */
/* Loads three.js from a CDN for an ambient, slowly-rotating geometric
   field with cursor parallax. If three.js fails to load (e.g. offline),
   the CSS gradient .hero-fallback-orb underneath is used instead —
   the hero degrades gracefully either way. */
function initHero3D(){
  const wrap = document.getElementById('hero-canvas-wrap');
  if(!wrap) return;

  const script = document.createElement('script');
  script.src = 'https://unpkg.com/three@0.160.0/build/three.min.js';
  script.onload = () => { try { buildHeroScene(wrap); } catch(e) { /* fallback stays visible */ } };
  script.onerror = () => {}; // CSS fallback orb remains
  document.head.appendChild(script);
}

function buildHeroScene(wrap){
  const THREE = window.THREE;
  const canvas = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 9);

  function resize(){
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const group = new THREE.Group();
  scene.add(group);

  const palette = [0x0071E3, 0x7B61FF, 0x1D1D1F];
  const shapes = [
    new THREE.IcosahedronGeometry(1.5, 0),
    new THREE.OctahedronGeometry(1.1, 0),
    new THREE.TorusGeometry(1, 0.32, 16, 60),
    new THREE.IcosahedronGeometry(0.8, 0)
  ];

  const meshes = [];
  shapes.forEach((geo, i) => {
    const mat = new THREE.MeshStandardMaterial({
      color: palette[i % palette.length],
      metalness: 0.35,
      roughness: 0.25,
      transparent: true,
      opacity: 0.85
    });
    const mesh = new THREE.Mesh(geo, mat);
    const angle = (i / shapes.length) * Math.PI * 2;
    mesh.position.set(Math.cos(angle) * 3.4, Math.sin(angle) * 2.2, (i % 2 === 0 ? 1 : -1) * 1.5);
    mesh.userData.speed = 0.15 + i * 0.05;
    group.add(mesh);
    meshes.push(mesh);
  });

  const light1 = new THREE.DirectionalLight(0xffffff, 1.4);
  light1.position.set(4, 4, 6);
  scene.add(light1);
  const light2 = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(light2);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  function animate(){
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    meshes.forEach((m, i) => {
      m.rotation.x = t * 0.15 * m.userData.speed + i;
      m.rotation.y = t * 0.2 * m.userData.speed;
    });
    if(!reduceMotion){
      group.rotation.y += (mouseX * 0.3 - group.rotation.y) * 0.02;
      group.rotation.x += (mouseY * -0.2 - group.rotation.x) * 0.02;
    }
    renderer.render(scene, camera);
  }
  animate();
}

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initPageTransitions();
  initHero3D();
});
