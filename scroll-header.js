document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.main-header');
    let lastScrollY = window.scrollY; // Son kaydırma pozisyonu

    window.addEventListener('scroll', function() {
        // Mevcut kaydırma pozisyonu
        const currentScrollY = window.scrollY;

        // Sayfa çok yukarıda ise (en üstte) her zaman göster
        if (currentScrollY <= 100) {
            header.classList.remove('hidden');
            lastScrollY = currentScrollY;
            return; 
        }

        // Kullanıcı aşağı kaydırıyorsa (Scroll Down)
        if (currentScrollY > lastScrollY) {
            // Header'ı gizle
            header.classList.add('hidden');
        } 
        // Kullanıcı yukarı kaydırıyorsa (Scroll Up)
        else {
            // Header'ı göster
            header.classList.remove('hidden');
        }

        // Son pozisyonu güncelle
        lastScrollY = currentScrollY;
    });
});