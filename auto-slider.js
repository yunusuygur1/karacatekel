document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const sliderContainer = document.querySelector('.hero-slider');
    let currentIndex = 0;
    const slideDuration = 5000; // 5 saniyede bir slayt değiştir
    let slideInterval;

    function showSlide(index) {
        // Tüm slaytları pasif yap
        slides.forEach(slide => slide.classList.remove('active'));

        // Belirtilen indeksi aktif yap
        slides[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        // Bir sonraki slayta geç (sondan sonra başa döner)
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function startSlider() {
        // Otomatik kaymayı başlat
        if (!slideInterval) {
            slideInterval = setInterval(nextSlide, slideDuration);
        }
    }

    function stopSlider() {
        // Otomatik kaymayı durdur
        clearInterval(slideInterval);
        slideInterval = null;
    }

    // Başlangıç: Slider'ı başlat
    showSlide(0);
    startSlider(); 

    // Olay Dinleyicileri (Mouse Hover/Leave)
    
    // Mouse slider'ın üzerindeyken durdur
    sliderContainer.addEventListener('mouseenter', stopSlider);

    // Mouse slider'dan ayrıldığında tekrar başlat
    sliderContainer.addEventListener('mouseleave', startSlider);
});