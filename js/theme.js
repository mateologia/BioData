const STORAGE_KEY = 'bioquest-theme';

export function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeBtn.textContent = '☀️';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        themeBtn.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    });
}
