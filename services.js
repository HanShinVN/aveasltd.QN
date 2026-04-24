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