/* ================= contact.js ================= */
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const btnText = document.getElementById('btn-text');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Lấy ngôn ngữ hiện tại để hiển thị thông báo
            const currentLang = localStorage.getItem('aveas_lang') || 'vi';

            // Hiệu ứng đang gửi
            btnText.innerText = translations[currentLang].form_sending;
            contactForm.style.opacity = '0.7';
            contactForm.style.pointerEvents = 'none';

            // Giả lập gửi API (2 giây)
            setTimeout(() => {
                // Hiển thị thông báo thành công
                formStatus.innerText = translations[currentLang].form_success;
                formStatus.className = 'form-status success';
                
                // Reset form
                contactForm.reset();
                contactForm.style.opacity = '1';
                contactForm.style.pointerEvents = 'auto';
                btnText.innerText = translations[currentLang].form_send;

                // Xóa thông báo sau 5 giây
                setTimeout(() => {
                    formStatus.innerText = '';
                }, 5000);
            }, 2000);
        });
    }
});