document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hiệu ứng làm gọn thanh Nav khi cuộn trang
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
        } else {
            navbar.style.padding = '1.5rem 5%';
        }
    });

    // 2. Intersection Observer cho hiệu ứng Reveal (Trượt lên)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Chỉ chạy 1 lần để tối ưu hiệu suất
            }
        });
    }, observerOptions);

    // Kích hoạt theo dõi cho tất cả phần tử có class 'reveal'
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

});