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