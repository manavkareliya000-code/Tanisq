document.addEventListener("DOMContentLoaded", () => {

    let experienceSwiper;

    function initExperienceSlider() {

        // Mobile only
        if (window.innerWidth <= 767) {

            if (!experienceSwiper) {

                experienceSwiper = new Swiper(".experienceSwiper", {

                    slidesPerView: 1,

                    spaceBetween: 20,

                    speed: 600,

                    loop: false,

                    grabCursor: true,

                    observer: true,
                    observeParents: true,

                    pagination: {
                        el: ".experienceSwiper .swiper-pagination",
                        clickable: true,
                    },

                });

            }

        }

        // Desktop
        else {

            if (experienceSwiper) {

                experienceSwiper.destroy(true, true);

                experienceSwiper = undefined;

            }

        }

    }

    initExperienceSlider();

    window.addEventListener("resize", initExperienceSlider);


});