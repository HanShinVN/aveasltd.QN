/**
 * AVEAS - Trang chủ Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hiệu ứng thu gọn thanh Menu (Navbar) khi cuộn chuột
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        } else {
            navbar.style.padding = '1.5rem 5%';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // 2. Hiệu ứng trượt lên (Scroll Reveal Animation)
    const revealElements = document.querySelectorAll(".reveal");

    const revealOptions = {
        threshold: 0.15, // Kích hoạt khi 15% phần tử hiện ra
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Chỉ chạy một lần
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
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

/* ================= script.js (Dành riêng cho Trang chủ) ================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // ================= HIỆU ỨNG NHẢY SỐ (COUNTER ANIMATION) =================
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.getElementById('stats-section');
    let animated = false; // Biến cờ để đảm bảo hiệu ứng chỉ chạy 1 lần duy nhất

    if (statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];
            
            // Kích hoạt khi phần tử xuất hiện trên màn hình và chưa chạy hiệu ứng
            if (entry.isIntersecting && !animated) {
                animated = true; // Khóa lại không cho chạy lại khi cuộn lên cuộn xuống
                
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // Thời gian chạy hiệu ứng (2000ms = 2 giây)
                    const startTime = performance.now();

                    const updateCounter = (currentTime) => {
                        const elapsedTime = currentTime - startTime;
                        const progress = Math.min(elapsedTime / duration, 1);
                        
                        // Hiệu ứng ease-out (chạy số nhanh lúc đầu và chậm dần về cuối)
                        const easeOutProgress = progress * (2 - progress);
                        
                        // Cập nhật con số hiển thị
                        counter.innerText = Math.floor(easeOutProgress * target);

                        // Nếu chưa hết thời gian thì tiếp tục gọi lại vòng lặp
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target; // Đảm bảo kết thúc đúng số đích
                        }
                    };
                    
                    // Bắt đầu vòng lặp animation
                    requestAnimationFrame(updateCounter);
                });
            }
        }, { threshold: 0.5 }); // Kích hoạt khi người dùng cuộn đến 50% khu vực chứa các con số

        observer.observe(statsSection);
    }

});