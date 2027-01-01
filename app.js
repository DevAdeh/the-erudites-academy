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

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    const supabase = createClient(
      'https://snkewbxzbnbnwxhjmdeo.supabase.co',
      'sb_publishable_WKiGTPpviBouO3K6C70uVQ_hMjg2v9z'
    );
    await supabase.auth.signOut();
    window.location.replace('login.html');
  });
}
