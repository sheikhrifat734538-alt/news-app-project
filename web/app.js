document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle ------------------------------------------------------------
    const themeBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    
    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    
    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    
    themeBtn.addEventListener('click', () => {
        const newTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    // Smooth scrolling for nav links ----------------------------------------
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Carousel Logic --------------------------------------------------------
    const imgs = document.querySelectorAll('.carousel-img');
    let curIdx = 0;
    const nextBtn = document.querySelector('.carousel-control.next');
    const prevBtn = document.querySelector('.carousel-control.prev');
    
    function showImg(index) {
        imgs.forEach((img, i) => img.classList.toggle('active', i === index));
    }
    function nextImg() { curIdx = (curIdx + 1) % imgs.length; showImg(curIdx); }
    function prevImg() { curIdx = (curIdx - 1 + imgs.length) % imgs.length; showImg(curIdx); }
    
    if (nextBtn) nextBtn.addEventListener('click', nextImg);
    if (prevBtn) prevBtn.addEventListener('click', prevImg);
    // Auto‑play every 4 seconds
    setInterval(nextImg, 4000);
    
    // Channel Buttons --------------------------------------------------------
    const proBtn = document.getElementById('btn-prothomalo');
    const somoyBtn = document.getElementById('btn-somoytv');
    const jamunaBtn = document.getElementById('btn-jamunatv');
    if (proBtn) proBtn.addEventListener('click', () => window.open('https://www.prothomalo.com', '_blank'));
    if (somoyBtn) somoyBtn.addEventListener('click', () => window.open('https://www.somoynews.tv/', '_blank'));
    if (jamunaBtn) jamunaBtn.addEventListener('click', () => window.open('https://www.jagobd.com/jamunatv', '_blank'));
});
