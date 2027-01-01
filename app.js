// Theme toggle
const savedTheme = localStorage.getItem('erudites-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');

const nav = document.querySelector('.site-nav');
if (nav) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-btn';
  btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  btn.onclick = () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('erudites-theme', isDark ? 'dark' : 'light');
    btn.textContent = isDark ? '☀️' : '🌙';
  };
  nav.append(btn);
}

// PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
