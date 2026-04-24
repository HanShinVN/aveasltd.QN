/**
 * AVEAS - Global Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Shrink Effect
    // Thay đổi kích thước Navbar khi cuộn chuột xuống
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '1.5rem 5%';
            navbar.style.boxShadow = 'none';
        }
    });

    // 2. Scroll Reveal Animation
    // Sử dụng Intersection Observer để phát hiện khi phần tử hiện ra trên màn hình
    const revealElements = document.querySelectorAll(".reveal");

    const revealOptions = {
        threshold: 0.15, // Kích hoạt khi 15% phần tử xuất hiện
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Sau khi đã hiện ra rồi thì không cần quan sát nữa (chỉ chạy 1 lần)
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 3. Smooth Scrolling for Navigation Links
    // Tối ưu việc cuộn trang cho các trình duyệt cũ hơn
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Trừ đi chiều cao của Navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});