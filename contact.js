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
// ================= HIỆU ỨNG CHUYỂN TRANG 3D =================
    
    // 1. Hiệu ứng khi trang vừa tải xong (Bay vào)
    // Thêm class page-enter ngay lập tức, sau đó gỡ ra để tạo chuyển động
    document.body.classList.add('page-enter');
    setTimeout(() => {
        document.body.classList.remove('page-enter');
    }, 50);

    // 2. Hiệu ứng khi click thẻ Menu/Link (Bay ra)
    // Lọc ra các link chuyển trang nội bộ (bỏ qua các thẻ href="#", mailto, hoặc target="_blank")
    const pageLinks = document.querySelectorAll('a[href]:not([target="_blank"]):not([href^="#"]):not([href^="mailto:"])');

    pageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetUrl = this.getAttribute('href');
            const currentUrl = window.location.pathname.split('/').pop() || 'index.html';
            
            // Nếu link đang trỏ đến chính trang hiện tại thì không làm gì cả
            if (targetUrl === currentUrl || targetUrl === '') return;

            e.preventDefault(); // Chặn trình duyệt chuyển trang ngay lập tức
            
            // Thêm class kích hoạt hiệu ứng lật 3D bay ra
            document.body.classList.add('page-leave'); 
            
            // Đợi 500ms (tương ứng với thời gian CSS transition) rồi mới điều hướng
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 500);
        });
    });

    // 3. Fix lỗi Back/Forward Cache của Safari/Chrome
    // (Xóa class page-leave nếu người dùng ấn nút Back trên trình duyệt)
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            document.body.classList.remove('page-leave');
        }
    });