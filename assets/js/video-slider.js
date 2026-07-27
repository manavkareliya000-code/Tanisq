/* ==========================================
            STORY CAROUSEL
========================================== */

const cards = document.querySelectorAll(".story-card");
const videos = document.querySelectorAll(".story-video");

const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const data = document.querySelectorAll(".story-top");
const data1 = document.querySelectorAll(".product-info");
const data2 = document.querySelectorAll(".product-arrow");

let currentIndex = 0;
let isSliding = false;


/* ==========================================
            INITIALIZE
========================================== */

window.addEventListener("load", () => {

    updateCards();

});


/* ==========================================
        UPDATE CARD POSITION
========================================== */

function updateCards() {

    cards.forEach(card => {

        card.classList.remove(
            "active",
            "prev",
            "next",
            "hide",
            "playing"
        );

    });

    let prev =
        (currentIndex - 1 + cards.length) %
        cards.length;

    let next =
        (currentIndex + 1) %
        cards.length;


    cards[currentIndex].classList.add("active");

    cards[prev].classList.add("prev");

    cards[next].classList.add("next");


    cards.forEach((card, index) => {

        if (
            index != currentIndex &&
            index != prev &&
            index != next
        ) {

            card.classList.add("hide");

        }

    });

    stopAllVideos();

    playActiveVideo();

}


/* ==========================================
        ACTIVE CARD
========================================== */

function activeCard() {

    return cards[currentIndex];

}


/* ==========================================
        ACTIVE VIDEO
========================================== */

function activeVideo() {

    return activeCard().querySelector(".story-video");

}


/* ==========================================
        STOP ALL VIDEOS
========================================== */

function stopAllVideos() {

    videos.forEach(video => {

        video.pause();

        video.currentTime = 0;

    });

}


/* ==========================================
        PLAY ACTIVE VIDEO
========================================== */

function playActiveVideo() {

    let video = activeVideo();

    video.play().catch(() => {});

    activeCard().classList.add("playing");

    video.onended = function () {

        nextStory();

    };

}


/* ==========================================
        NEXT STORY
========================================== */

function nextStory() {

    if (isSliding) return;

    isSliding = true;

    currentIndex++;

    if (currentIndex >= cards.length) {

        currentIndex = 0;

    }

    updateCards();

    setTimeout(() => {

        isSliding = false;

    }, 450);

}


/* ==========================================
        PREVIOUS STORY
========================================== */

function prevStory() {

    if (isSliding) return;

    isSliding = true;

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = cards.length - 1;

    }

    updateCards();

    setTimeout(() => {

        isSliding = false;

    }, 450);

}


/* ==========================================
        BUTTON EVENTS
========================================== */

nextBtn.addEventListener("click", nextStory);

prevBtn.addEventListener("click", prevStory);

/* ==========================================
        PLAY / PAUSE
========================================== */

const playButtons = document.querySelectorAll(".center-play");

playButtons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation();

        if (index !== currentIndex) return;

        const video = activeVideo();

        const icon = btn.querySelector("i");

        if (video.paused) {

            video.play();

            activeCard().classList.add("playing");

            icon.className = "bi bi-pause-fill";

        } else {

            video.pause();

            activeCard().classList.remove("playing");

            icon.className = "bi bi-play-fill";

        }

    });

});


/* ==========================================
        MUTE / UNMUTE
========================================== */

const muteButtons = document.querySelectorAll(".mute-btn");

muteButtons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation();

        if (index !== currentIndex) return;

        const video = activeVideo();

        video.muted = !video.muted;

        const icon = btn.querySelector("i");

        if (video.muted) {

            icon.className = "bi bi-volume-mute-fill";

        } else {

            icon.className = "bi bi-volume-up-fill";

        }

    });

});


/* ==========================================
        CLICK VIDEO
========================================== */

videos.forEach((video, index) => {

    video.addEventListener("click", function () {

        if (index !== currentIndex) return;

        const btn = playButtons[currentIndex];

        const icon = btn.querySelector("i");

        if (video.paused) {

            video.play();

            activeCard().classList.add("playing");

            icon.className = "bi bi-pause-fill";

        } else {

            video.pause();

            activeCard().classList.remove("playing");

            icon.className = "bi bi-play-fill";

        }

    });

});


/* ==========================================
        FULLSCREEN
========================================== */

const fullscreenButtons = document.querySelectorAll(".fullscreen-btn");

fullscreenButtons.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation();

        if (index !== currentIndex) return;

        const card = activeCard();

        if (!document.fullscreenElement) {

            card.requestFullscreen();

        } else {

            document.exitFullscreen();

        }

    });

});


/* ==========================================
        SHARE
========================================== */

const shareButtons = document.querySelectorAll(".share-btn");

shareButtons.forEach((btn, index) => {

    btn.addEventListener("click", async function (e) {

        e.stopPropagation();

        if (index !== currentIndex) return;

        const title = activeCard()
            .querySelector(".product-info h3")
            .innerText;

        if (navigator.share) {

            try {

                await navigator.share({

                    title: title,

                    text: title,

                    url: window.location.href

                });

            } catch (err) {}

        } else {

            navigator.clipboard.writeText(window.location.href);

            alert("Link copied");

        }

    });

});


/* ==========================================
        RESET BUTTONS
========================================== */

function resetButtons() {

    playButtons.forEach(btn => {

        btn.querySelector("i").className = "bi bi-play-fill";

    });

    muteButtons.forEach(btn => {

        btn.querySelector("i").className =
            "bi bi-volume-mute-fill";

    });

}


/* ==========================================
        UPDATE PLAY ICON
========================================== */

videos.forEach(video => {

    video.addEventListener("play", () => {

        playButtons[currentIndex]
            .querySelector("i")
            .className = "bi bi-pause-fill";

    });

    video.addEventListener("pause", () => {

        playButtons[currentIndex]
            .querySelector("i")
            .className = "bi bi-play-fill";

    });

});

/* ==========================================
        RESET UI
========================================== */

function resetUI() {

    resetButtons();

    cards.forEach(card => {

        card.classList.remove("playing");

    });

}


/* ==========================================
        UPDATE CAROUSEL
========================================== */

const oldUpdateCards = updateCards;

updateCards = function () {

    resetUI();

    oldUpdateCards();

};


/* ==========================================
        PROGRESS BAR
========================================== */

cards.forEach(card => {

    const progress = document.createElement("div");

    progress.className = "story-progress";

    progress.innerHTML = "<span></span>";

    card.querySelector(".story-video-box").appendChild(progress);

});


let progressAnimation;


function animateProgress() {

    cancelAnimationFrame(progressAnimation);

    const video = activeVideo();

    const bar = activeCard()
        .querySelector(".story-progress span");

    function update() {

        if (!video.duration) {

            progressAnimation = requestAnimationFrame(update);

            return;

        }

        let percent =

            (video.currentTime / video.duration) * 100;

        bar.style.width = percent + "%";

        if (!video.paused && !video.ended) {

            progressAnimation = requestAnimationFrame(update);

        }

    }

    update();

}


videos.forEach(video => {

    video.addEventListener("play", () => {

        animateProgress();

    });

});


/* ==========================================
        KEYBOARD
========================================== */

document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") {

        nextStory();

    }

    if (e.key === "ArrowLeft") {

        prevStory();

    }

    if (e.code === "Space") {

        e.preventDefault();

        const video = activeVideo();

        if (video.paused) {

            video.play();

        } else {

            video.pause();

        }

    }

});


/* ==========================================
        TAB VISIBILITY
========================================== */

document.addEventListener("visibilitychange", () => {

    const video = activeVideo();

    if (document.hidden) {

        video.pause();

    } else {

        video.play().catch(() => {});

    }

});


/* ==========================================
        PRELOAD VIDEOS
========================================== */

videos.forEach(video => {

    video.preload = "auto";

    video.setAttribute("playsinline", "");

});


/* ==========================================
        VIDEO READY
========================================== */

videos.forEach(video => {

    video.addEventListener("loadeddata", () => {

        video.classList.add("loaded");

    });

});


/* ==========================================
        VIDEO BUFFER
========================================== */

videos.forEach(video => {

    video.addEventListener("waiting", () => {

        activeCard().style.opacity = ".8";

    });

    video.addEventListener("playing", () => {

        activeCard().style.opacity = "1";

    });

});

/* ==========================================
        MOBILE SWIPE
========================================== */

let touchStartX = 0;
let touchEndX = 0;

const carousel = document.querySelector(".story-carousel");

carousel.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].clientX;

});

carousel.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].clientX;

    let distance = touchStartX - touchEndX;

    if (Math.abs(distance) < 80) return;

    if (distance > 0) {

        nextStory();

    } else {

        prevStory();

    }

});


/* ==========================================
        DESKTOP DRAG
========================================== */

let mouseDown = false;
let dragStart = 0;

carousel.addEventListener("mousedown", (e) => {

    mouseDown = true;

    dragStart = e.clientX;

});

window.addEventListener("mouseup", (e) => {

    if (!mouseDown) return;

    mouseDown = false;

    let dragEnd = e.clientX;

    let distance = dragStart - dragEnd;

    if (Math.abs(distance) < 80) return;

    if (distance > 0) {

        nextStory();

    } else {

        prevStory();

    }

});


/* ==========================================
        CLICK SIDE CARD
========================================== */

cards.forEach((card, index) => {

    card.addEventListener("click", function () {

        if (index === currentIndex) return;

        currentIndex = index;

        updateCards();

    });

});


/* ==========================================
        HOVER PAUSE
========================================== */

// cards.forEach(card => {

//     card.addEventListener("mouseenter", () => {

//         if (!card.classList.contains("active")) return;

//         activeVideo().pause();

//     });

//     card.addEventListener("mouseleave", () => {

//         if (!card.classList.contains("active")) return;

//         activeVideo().play().catch(() => {});

//     });

// });


/* ==========================================
        ESC EXIT FULLSCREEN
========================================== */

document.addEventListener("fullscreenchange", () => {

    const icon =
        fullscreenButtons[currentIndex]
            .querySelector("i");

    if (document.fullscreenElement) {

        icon.className = "bi bi-fullscreen-exit";

    } else {

        icon.className = "bi bi-fullscreen";

    }

});


/* ==========================================
        VIDEO ERROR
========================================== */

videos.forEach(video => {

    video.addEventListener("error", () => {

        console.log("Video failed to load.");

    });

});


/* ==========================================
        RESIZE
========================================== */

window.addEventListener("resize", () => {

    updateCards();

});


/* ==========================================
        PREVENT DOUBLE CLICK
========================================== */

let clickLock = false;

function lockClick() {

    clickLock = true;

    setTimeout(() => {

        clickLock = false;

    }, 350);

}

nextBtn.addEventListener("click", () => {

    if (clickLock) return;

    lockClick();

});

prevBtn.addEventListener("click", () => {

    if (clickLock) return;

    lockClick();

});


/* ==========================================
        AUTO PLAY WHEN READY
========================================== */

videos.forEach(video => {

    video.addEventListener("canplay", () => {

        if (video === activeVideo()) {

            video.play().catch(() => {});

        }

    });

});


/* ==========================================
        BUFFER ICON
========================================== */

videos.forEach(video => {

    video.addEventListener("waiting", () => {

        activeCard().style.filter = "brightness(.85)";

    });

    video.addEventListener("playing", () => {

        activeCard().style.filter = "brightness(1)";

    });

});

/* ==========================================
        RESET PROGRESS
========================================== */

function resetProgressBars() {

    document
        .querySelectorAll(".story-progress span")
        .forEach(bar => {

            bar.style.width = "0%";

        });

}


/* ==========================================
        VIDEO ENDED
========================================== */

videos.forEach((video, index) => {

    video.addEventListener("ended", () => {

        if (index !== currentIndex) return;

        resetProgressBars();

        nextStory();

    });

});


/* ==========================================
        RESET PLAY ICON
========================================== */

function resetPlayIcons() {

    playButtons.forEach(btn => {

        btn.innerHTML =
        '<i class="bi bi-play-fill"></i>';

    });

}


/* ==========================================
        RESET MUTE ICON
========================================== */

function resetMuteIcons() {

    muteButtons.forEach(btn => {

        btn.innerHTML =
        '<i class="bi bi-volume-mute-fill"></i>';

    });

}


/* ==========================================
        UPDATE ACTIVE BUTTONS
========================================== */

function updateButtonState() {

    resetPlayIcons();

    resetMuteIcons();

    const video = activeVideo();

    const playIcon =
        playButtons[currentIndex];

    const muteIcon =
        muteButtons[currentIndex];

    playIcon.innerHTML = video.paused

        ? '<i class="bi bi-play-fill"></i>'

        : '<i class="bi bi-pause-fill"></i>';

    muteIcon.innerHTML = video.muted

        ? '<i class="bi bi-volume-mute-fill"></i>'

        : '<i class="bi bi-volume-up-fill"></i>';

}


/* ==========================================
        UPDATE CARD OVERRIDE
========================================== */

const oldUpdate = updateCards;

updateCards = function () {

    oldUpdate();

    resetProgressBars();

    updateButtonState();

};


/* ==========================================
        ESC KEY
========================================== */

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        if (document.fullscreenElement) {

            document.exitFullscreen();

        }

    }

});


/* ==========================================
        DISABLE RIGHT CLICK
========================================== */

videos.forEach(video => {

    video.addEventListener("contextmenu", e => {

        e.preventDefault();

    });

});


/* ==========================================
        INITIAL VIDEO SETTINGS
========================================== */

videos.forEach(video => {

    video.controls = false;

    video.loop = false;

    video.preload = "metadata";

    video.playsInline = true;

});


/* ==========================================
        START FIRST VIDEO
========================================== */

window.addEventListener("load", () => {

    updateCards();

});


/* ==========================================
        DEBUG
========================================== */

console.log("Story Carousel Ready");