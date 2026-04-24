document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Logic bộ lọc
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Đổi trạng thái active của nút
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 400);
                }
            });
        });
    });

    // Reveal animation khi cuộn
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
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