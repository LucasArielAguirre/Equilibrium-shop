document.addEventListener('DOMContentLoaded', function() {
    feather.replace();
    
    var swiper = new Swiper(".mySwiper", {
        loop: true,
        autoplay: { 
            delay: 4000,
            disableOnInteraction: false
        },
        pagination: { 
            el: ".swiper-pagination", 
            clickable: true 
        },
        navigation: { 
            nextEl: ".swiper-button-next", 
            prevEl: ".swiper-button-prev" 
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        }
    });
});