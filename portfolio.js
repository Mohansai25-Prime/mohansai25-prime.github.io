const toggle = document.getElementById('theme');
const root = document.documentElement;
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101218' : '#fafaf9';
}
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('msk-portfolio-theme',root.dataset.theme); } catch {}
});
syncTheme();
toggle.hidden = false;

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
