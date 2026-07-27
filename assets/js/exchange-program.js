/*=========================================
        EXCHANGE PROGRAM VIDEO
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const video = document.getElementById("exchangeVideo");
    const playBtn = document.getElementById("videoToggle");
    const icon = playBtn.querySelector("i");

    if (!video || !playBtn) return;

    // Initially paused
    video.pause();
    icon.className = "bi bi-play-fill";

    // Toggle Play / Pause
    playBtn.addEventListener("click", () => {

        if (video.paused) {

            video.play();
            icon.className = "bi bi-pause-fill";

        } else {

            video.pause();
            icon.className = "bi bi-play-fill";

        }

    });

    // Video End
    video.addEventListener("ended", () => {

        icon.className = "bi bi-play-fill";

    });

    // Auto pause when section leaves viewport
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {

                video.pause();
                icon.className = "bi bi-play-fill";

            }

        });

    }, {
        threshold: 0.35
    });

    observer.observe(video);

});