document.addEventListener('DOMContentLoaded', () => {
    // 1. Đa ngôn ngữ
    const langSelect = document.getElementById('langSelect');
    const savedLang = localStorage.getItem('aveas_lang') || 'vi';
    if(langSelect) langSelect.value = savedLang;

    const applyLang = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if(translations[lang][key]) el.innerText = translations[lang][key];
        });
    };
    applyLang(savedLang);

    if(langSelect) {
        langSelect.addEventListener('change', (e) => {
            localStorage.setItem('aveas_lang', e.target.value);
            applyLang(e.target.value);
        });
    }

    // 2. Mobile Menu
    const toggle = document.getElementById('mobileMenu');
    const navUl = document.querySelector('nav ul');
    if(toggle) toggle.addEventListener('click', () => navUl.classList.toggle('active'));

    // 3. Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(en => { if(en.isIntersecting) en.target.classList.add('active'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

// 4. Chuyển trang Fade
document.body.classList.add('page-enter');
setTimeout(() => document.body.classList.remove('page-enter'), 50);

document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if(href.includes('.html') && !href.startsWith('#')) {
            e.preventDefault();
            document.body.classList.add('page-leave');
            setTimeout(() => location.href = href, 400);
        }
    });
});


// ================= SCROLL TO TOP =================
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(scrollTopBtn);

    // Hiện nút khi cuộn xuống 300px
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Bấm vào để cuộn lên đầu trang mượt mà
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });