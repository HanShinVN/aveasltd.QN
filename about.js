document.addEventListener('DOMContentLoaded', () => {
    
    // Hiệu ứng cuộn để hiển thị (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');

    const scrollReveal = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
            }
        });
    };

    // Chạy khi tải trang và khi cuộn
    window.addEventListener('scroll', scrollReveal);
    scrollReveal(); // Kiểm tra ngay lập tức các phần tử ở đầu trang

    // Hiệu ứng di chuột cho các mục Timeline (tùy chọn thêm)
    const timelineItems = document.querySelectorAll('.timeline-content');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.backgroundColor = '#f0f7ff';
        });
        item.addEventListener('mouseleave', () => {
            item.style.backgroundColor = '#ffffff';
        });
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