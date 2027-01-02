const toggle = document.getElementById('theme');
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#191918' : '#faf8f3';
}
function flipTheme() {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('portfolio-theme',root.dataset.theme); } catch {}
}
toggle.addEventListener('click', () => {
  if (reduced.matches || !document.startViewTransition) return flipTheme();
  const {x,y,width,height} = toggle.getBoundingClientRect();
  const cx = x+width/2, cy = y+height/2;
  const radius = Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy));
  const swap = document.startViewTransition(flipTheme);
  swap.ready.then(()=>{
    root.animate({clipPath:[0,radius].map(r=>'circle('+r+'px at '+cx+'px '+cy+'px)')},
      {duration:570,easing:'cubic-bezier(.42,0,.16,1)',pseudoElement:'::view-transition-new(root)'});
  }).catch(()=>{ /* Rapid clicks can skip a transition. The new theme still applies. */ });
});
syncTheme();
toggle.hidden=false;

const header = document.querySelector('.site-head');
const navLinks = [...document.querySelectorAll('nav a')];
const sections = navLinks.map(a=>document.querySelector(a.hash));
let queued=false;
function position() {
  const length = root.scrollHeight - innerHeight;
  // A wrapped menu can be taller than the usual reading threshold in landscape.
  const marker = Math.max(header.offsetHeight + 2, innerHeight * .32);
  let current = -1;
  sections.forEach((section,i)=>{
    if (section.getBoundingClientRect().top <= marker) current = i;
  });
  if (scrollY >= length - 2) current = sections.length - 1;
  navLinks.forEach((link,i)=>{
    if(i===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('.progress').style.setProperty('--read',length>0?Math.min(1,Math.max(0,scrollY/length)):0);
  queued=false;
}
function schedule(){
  if(!queued){queued=true;requestAnimationFrame(position)}
}
addEventListener('scroll',schedule,{passive:true});
function measureHeader() {
  root.style.setProperty('--header-height', header.offsetHeight + 'px');
  schedule();
}
addEventListener('resize',measureHeader);
if ('ResizeObserver' in window) {
  new ResizeObserver(measureHeader).observe(header);
  new ResizeObserver(schedule).observe(document.body);
}
measureHeader();

function entrance(node,delay=0) {
  if(reduced.matches || !node.animate) return;
  node.animate([{opacity:0,transform:'translateY(23px)'},{opacity:1,transform:'translateY(0)'}],
    {duration:630,delay,easing:'cubic-bezier(.22,.7,.22,1)',fill:'backwards'});
}
if ('IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(items=>{
    let delay=0;
    for(const entry of items) {
      if(!entry.isIntersecting) continue;
      watcher.unobserve(entry.target);
      if(entry.boundingClientRect.top>0 && !entry.target.matches(':focus-within')) {
        entrance(entry.target,delay);delay+=75;
      }
    }
  },{threshold:.04});
  document.querySelectorAll('[data-reveal]').forEach(el=>watcher.observe(el));
}
document.querySelectorAll('details').forEach(details=>details.addEventListener('toggle',()=>{
  if(details.open) entrance(details.querySelector('.case'));
  schedule();
}));

document.querySelectorAll('.preview').forEach(gallery=>{
  const frames=[...gallery.querySelectorAll('.slides img')];
  const bar=gallery.querySelector('.gallery-foot');
  const expand=bar.querySelector('.enlarge');
  const viewer=expand && document.getElementById(expand.getAttribute('aria-controls'));
  const number=value=>String(value).padStart(2,'0');
  let current=0;

  function caption() {
    return number(current+1)+' / '+number(frames.length)+'   '+frames[current].dataset.title;
  }
  function updateViewer() {
    const picture=frames[current];
    const image=viewer.querySelector('img');
    image.alt=picture.alt;
    image.src=picture.getAttribute('src');
    viewer.querySelector('.viewer-foot strong').textContent=caption();
    viewer.querySelector('.viewer-foot p').textContent=picture.dataset.note;
  }
  function step(direction) {
    const next=(current+direction+frames.length)%frames.length;
    const picture=frames[next];
    frames.forEach(f=>f.getAnimations?.().forEach(animation=>animation.cancel()));
    frames[current].hidden=true;
    picture.hidden=false;
    current=next;
    bar.querySelector('span').textContent=caption();
    if(viewer?.open) updateViewer();
    else if(!reduced.matches && picture.animate) {
      picture.animate([{clipPath:direction<0?'inset(0 100% 0 0)':'inset(0 0 0 100%)', transform:'scale(1.08)'},
        {clipPath:'inset(0)',transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'});
    }
  }
  function arrows(event) {
    if(event.altKey || event.metaKey || event.ctrlKey) return;
    if(event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      step(event.key==='ArrowLeft'?-1:1);
    }
  }
  bar.querySelector('span').textContent=caption();
  bar.hidden=false;
  bar.querySelectorAll(':scope > div > button').forEach((button,i)=>{
    button.addEventListener('click',()=>step(i===0?-1:1));
  });
  gallery.addEventListener('keydown',arrows);
  if(viewer?.showModal) {
    expand.hidden=false;
    expand.addEventListener('click',()=>{
      updateViewer();
      viewer.showModal();
    });
    viewer.querySelector('.viewer-close').addEventListener('click',()=>viewer.close());
    viewer.querySelectorAll('[data-step]').forEach(button=>{
      button.addEventListener('click',()=>step(Number(button.dataset.step)));
    });
    viewer.addEventListener('keydown',arrows);
  }
});

const copy = document.getElementById('copy-email');
const statusText = document.getElementById('confirmation');
let timer;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const address = copy.previousElementSibling.textContent.trim();
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address);
      copy.querySelector('use').setAttribute('href','#check');
      statusText.textContent='Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(copy.previousElementSibling);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent='Email selected. Copy to save it.';
    }
    timer = setTimeout(() => {
      copy.querySelector('use').setAttribute('href','#copy');
      statusText.textContent='';
    },2400);
  });
}
