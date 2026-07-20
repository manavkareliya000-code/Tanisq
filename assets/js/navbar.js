// ===============================
// Navbar JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // Elements
    // ===========================

    const header = document.querySelector(".header-area");
    const searchInput = document.querySelector(".search-wrapper input");
    const searchWrapper = document.querySelector(".search-wrapper");
    const searchBox = document.querySelector(".search-box");
    const menuLinks = document.querySelectorAll(".menu-bar ul li a");
    const mobileTabletMedia = window.matchMedia("(max-width: 991px)");
    let lastScrollY = window.scrollY;

    // ===========================
    // Sticky Shadow on Scroll
    // ===========================

    const handleHeaderScroll = () => {

        if (window.scrollY > 10) {

            header.style.boxShadow = "0 10px 25px rgba(0,0,0,0.08)";
            header.style.transition = ".3s";

        } else {

            header.style.boxShadow = "none";

        }

        if (mobileTabletMedia.matches && searchBox) {

            if (window.scrollY > 20 && window.scrollY > lastScrollY) {

                searchBox.classList.add("is-hidden");
                searchBox.classList.remove("is-visible");

            } else if (window.scrollY <= 5) {

                searchBox.classList.remove("is-hidden");
                searchBox.classList.add("is-visible");
            }

        } else if (searchBox) {

            searchBox.classList.remove("is-hidden");
            searchBox.classList.add("is-visible");

        }

        lastScrollY = window.scrollY;

    };

    window.addEventListener("scroll", handleHeaderScroll);
    window.addEventListener("resize", handleHeaderScroll);

    // ===========================
    // Search Box Focus
    // ===========================

    searchInput.addEventListener("focus", () => {

        searchWrapper.style.borderColor = "#7a2020";
        searchWrapper.style.boxShadow = "0 10px 30px rgba(122,32,32,.15)";

    });

    searchInput.addEventListener("blur", () => {

        searchWrapper.style.borderColor = "#d8d8d8";
        searchWrapper.style.boxShadow = "none";

    });

    // ===========================
    // Active Menu
    // ===========================

    menuLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            menuLinks.forEach(item => {

                item.classList.remove("active");

            });

            this.classList.add("active");

        });

    });

    // ===========================
    // Icon Hover Animation
    // ===========================

    const icons = document.querySelectorAll(".header-icons a");

    icons.forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform = "translateY(-4px) scale(1.1)";
            icon.style.transition = ".3s";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform = "translateY(0) scale(1)";

        });

    });

    // ===========================
    // Search Enter
    // ===========================

    searchInput.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            const value = this.value.trim();

            if (value !== "") {

                alert("Searching for : " + value);

            }

        }

    });

});



const menuBtn=document.getElementById("mobileMenuBtn");

const sidebar=document.getElementById("mobileSidebar");

const overlay=document.getElementById("sidebarOverlay");

const closeBtn=document.getElementById("closeSidebar");

menuBtn.addEventListener("click",()=>{

sidebar.classList.add("active");

overlay.classList.add("active");

});

closeBtn.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("active");

});

overlay.addEventListener("click",()=>{

sidebar.classList.remove("active");

overlay.classList.remove("active");

});






