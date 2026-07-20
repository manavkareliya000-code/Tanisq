/*==========================================
            HERO SWIPER
==========================================*/

const heroSwiper = new Swiper(".heroSwiper", {

    // Infinite Loop
    loop: true,

    // Center Active Slide
    centeredSlides: true,

    // Number of visible slides
    slidesPerView: 1.25,

    // Space between slides
    spaceBetween: 25,

    // Smooth animation
    speed: 800,

    // Grab Cursor
    grabCursor: true,

    // Auto Play
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    // Pagination
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    // Navigation
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    // Keyboard Support
    keyboard: {
        enabled: true,
    },

    // Responsive
    breakpoints: {

        // Mobile
        0: {
            slidesPerView: 1,
            centeredSlides: false,
            spaceBetween: 10,
        },

        // Tablet
        768: {
            slidesPerView: 1,
            centeredSlides: true,
            spaceBetween: 20,
        },

        // Laptop
        992: {
            slidesPerView: 1.2,
            centeredSlides: true,
            spaceBetween: 20,
        },

        // Desktop
        1200: {
            slidesPerView: 1.25,
            centeredSlides: true,
            spaceBetween: 25,
        },

        // Large Desktop
        1400: {
            slidesPerView: 1.2,
            centeredSlides: true,
            spaceBetween: 30,
        }

    }

});


/*==========================================
        OPTIONAL PAUSE ON TAB HIDDEN
==========================================*/

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
        heroSwiper.autoplay.stop();
    } else {
        heroSwiper.autoplay.start();
    }

});

