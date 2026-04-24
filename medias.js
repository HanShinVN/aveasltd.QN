document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hiệu ứng Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
        } else {
            navbar.style.padding = '1.5rem 5%';
        }
    });

    // 2. Intersection Observer cho hiệu ứng trượt lên (Reveal)
    const observerOptions = {
        threshold: 0.1, // Kích hoạt khi 10% phần tử xuất hiện
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 3. Xử lý Form Newsletter (Mô phỏng hành động submit)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            if(emailInput.value) {
                // Đổi nút thành trạng thái đang xử lý
                const btn = newsletterForm.querySelector('.btn');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...';
                
                // Giả lập thời gian gửi API
                setTimeout(() => {
                    btn.innerHTML = 'Đã đăng ký <i class="fa-solid fa-check"></i>';
                    btn.style.background = '#48bb78'; // Đổi màu xanh lá
                    emailInput.value = ''; // Xóa input
                    
                    // Trả lại trạng thái ban đầu sau 3 giây
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                    }, 3000);
                }, 1500);
            }
        });
    }
});