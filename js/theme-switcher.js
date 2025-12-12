const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const isDark = localStorage.getItem('theme') === 'dark';

isDark && document.body.classList.add('dark-theme');
themeIcon.textContent = isDark ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const nowDark = document.body.classList.contains('dark-theme');
    themeIcon.textContent = nowDark ? '☀️' : '🌙';
    localStorage.setItem('theme', nowDark ? 'dark' : 'light');
});