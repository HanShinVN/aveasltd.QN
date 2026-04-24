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

    // 2. Hiệu ứng xuất hiện (Reveal)
    const observerOptions = {
        threshold: 0.1,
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

    // 3. Xử lý Form Submit (Mô phỏng)
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.submit-btn');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ngăn chặn tải lại trang

        // Đổi trạng thái nút thành đang xử lý
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Đang xử lý...</span>';
        formStatus.innerHTML = '';
        formStatus.className = 'form-status';

        // Giả lập thời gian gửi dữ liệu (API call) khoảng 1.5 giây
        setTimeout(() => {
            // Xóa form sau khi gửi
            contactForm.reset();
            
            // Khôi phục nút và hiển thị thông báo thành công
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            
            formStatus.classList.add('status-success');
            formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Cảm ơn bạn! Yêu cầu đã được gửi thành công. Chúng tôi sẽ sớm liên hệ lại.';
            
            // Xóa thông báo sau 5 giây
            setTimeout(() => {
                formStatus.innerHTML = '';
                formStatus.classList.remove('status-success');
            }, 5000);

            /* Ghi chú cho Developer:
            Trong thực tế, bạn có thể thay thế đoạn setTimeout này bằng Fetch API 
            để gửi dữ liệu đến backend (Python/Django, Node.js, PHP, v.v.).
            Ví dụ:
            fetch('/api/contact', {
                method: 'POST',
                body: JSON.stringify(formData)
            }).then(...)
            */
            
        }, 1500);
    });
});