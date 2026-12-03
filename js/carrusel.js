// Carrusel de afiches de la página de inicio (necesita la librería Swiper)
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Swiper === 'undefined' || !document.querySelector('.swiper')) return;
    new Swiper('.swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 0,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        speed: 800
    });
});
