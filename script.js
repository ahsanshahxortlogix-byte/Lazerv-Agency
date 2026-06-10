const talkBtn = document.getElementById('talkBtn');
const contactForm = document.getElementById('contactForm');
const magneticBtn = document.querySelector('.magnetic-btn');

talkBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    contactForm.classList.add('active');
});

if (magneticBtn) {
    magneticBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        contactForm.classList.add('active');
    });
}

document.addEventListener('click', (e) => {
    const isOutside = !contactForm.contains(e.target)
        && e.target !== talkBtn
        && e.target !== magneticBtn
        && !magneticBtn?.contains(e.target);
    if (isOutside) {
        contactForm.classList.remove('active');
    }
});

// ── Mobile menu toggle ──────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && e.target !== mobileMenuBtn) {
            navMenu.classList.remove('open');
        }
    });
}

// ── Nav hover animation (desktop only) ─────────────────────
function navAnimation() {
    let nav = document.querySelector("nav");

    nav.addEventListener("mouseenter", function () {
        if (window.innerWidth <= 768) return;
        let tl = gsap.timeline();

        tl.to("#nav-bottom", {
            height: "21vh",
            duration: 0.2
        });

        tl.to(".nav-part2 h5", {
            display: "block",
            duration: 0.1
        });

        tl.to(".nav-part2 h5 span", {
            y: 0,
            stagger: {
                amount: 0.3
            }
        });
    });

    nav.addEventListener("mouseleave", function () {
        if (window.innerWidth <= 768) return;
        let tl = gsap.timeline();

        tl.to(".nav-part2 h5 span", {
            y: 25,
            stagger: {
                amount: 0.2
            }
        });

        tl.to(".nav-part2 h5", {
            display: "none",
            duration: 0.1
        });

        tl.to("#nav-bottom", {
            height: 0,
            duration: 0.2
        });
    });
}
navAnimation();

// ── Loading animation ───────────────────────────────────────
function loadingAnimation() {
    var tl = gsap.timeline();
    tl.from("#page1", {
        opacity: 0,
        duration: 0.3,
        delay: 0.2
    });

    tl.from("#page1", {
        transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius: "200px",
        duration: 2,
        ease: "expo.out"
    });

    tl.from("nav", {
        opacity: 0
    });

    tl.from("#page1 h1, #page1 p, #page1 div", {
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    });
}

loadingAnimation();

// ── Page 2 hover animation ──────────────────────────────────
function page2Animation() {
    let rightElems = document.querySelectorAll(".right-elem");

    rightElems.forEach(function (elem) {

        elem.addEventListener("mouseenter", function () {
            gsap.to(elem.childNodes[3], {
                opacity: 1,
                scale: 1
            });
        });

        elem.addEventListener("mouseleave", function () {
            gsap.to(elem.childNodes[3], {
                opacity: 0,
                scale: 0
            });
        });

        elem.addEventListener("mousemove", function (dets) {
            gsap.to(elem.childNodes[3], {
                x: dets.x - elem.getBoundingClientRect().x,
                y: dets.y - elem.getBoundingClientRect().y - 210
            });
        });
    });
}
page2Animation();

// ── Page 3 video animation ──────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
    function page3videoAnimation() {
        let page3Center = document.querySelector(".page3-center");
        let video = document.querySelector(".page3-center video");

        if (page3Center && video) {
            page3Center.addEventListener("click", function () {
                video.play();
                gsap.to(video, {
                    transform: "scaleX(1) scaleY(1)",
                    opacity: 1,
                    borderRadius: 0,
                    zIndex: 999,
                    duration: 0.5,
                    ease: "power2.out"
                });
            });

            video.addEventListener("click", function (e) {
                e.stopPropagation();
                video.pause();
                gsap.to(video, {
                    transform: "scale(0.7)",
                    opacity: 0,
                    borderRadius: "30px",
                    zIndex: -1,
                    duration: 0.5,
                    ease: "power2.out"
                });
            });
        }
    }
    page3videoAnimation();
});

// ── Page 5 video hover ──────────────────────────────────────
function videoplay() {
    let sections = document.querySelectorAll(".sec-right");

    sections.forEach(function (elem) {
        let video = elem.querySelector("video");

        elem.addEventListener("mouseenter", function () {
            video.style.opacity = 1;
            video.play();
        });

        elem.addEventListener("mouseleave", function () {
            video.style.opacity = 0;
            video.pause();
            video.currentTime = 0;
        });
    });
}

videoplay();