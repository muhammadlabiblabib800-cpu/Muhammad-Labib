// FINAL Portfolio Script - Clean Version

document.addEventListener('DOMContentLoaded', () => {
    console.log("Website loaded");

    setupNavigation();
    initTypewriter();
    animateSkillBars();
    setupContactForm();

    // GSAP
    if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        initGSAP();
    } else {
        console.log("GSAP not loaded");
        initFallbackAnimations();
    }

    // Tilt
    setTimeout(initTiltEffect, 500);
});

// ================= NAVIGATION =================
function setupNavigation() {

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu || navLinks.length === 0) {
        console.error("Navbar element missing!");
        return;
    }

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();

            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;

            const navHeight = document.querySelector('.navbar').offsetHeight;

            window.scrollTo({
                top: target.offsetTop - navHeight,
                behavior: 'smooth'
            });

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', updateActiveLink);
}

function updateActiveLink() {

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    let current = "";

    sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (scrollY >= top) current = sec.id;
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
}

// ================= TYPEWRITER =================
function initTypewriter() {

    const el = document.getElementById("typewriter");
    const tagline = document.querySelector(".typewriter-tagline");

    if (!el) return;

    el.innerHTML = "";

    const name = "MUHAMMAD LABIB";
    let i = 0;

    function type() {
        if (i < name.length) {
            el.innerHTML += name[i++];
            setTimeout(type, 100);
        } else startTagline();
    }

    function startTagline() {
        const texts = ["Engineering", "Frontend Dev", "UI/UX Designer"];
        let t = 0, c = 0, del = false;

        function loop() {
            tagline.textContent = texts[t].substring(0, c);

            if (!del) c++;
            else c--;

            if (c === texts[t].length + 1) del = true;
            if (c === 0 && del) {
                del = false;
                t = (t + 1) % texts.length;
            }

            setTimeout(loop, del ? 50 : 100);
        }
        loop();
    }

    type();
}

// ================= SKILL BAR =================
function animateSkillBars() {

    const bars = document.querySelectorAll(".skill-progress");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const w = entry.target.dataset.width;
                entry.target.style.width = w + "%";
            }
        });
    }, { threshold: 0.5 });

    bars.forEach(bar => observer.observe(bar));
}

// ================= GSAP =================
function initGSAP() {

    gsap.to(".floating-element", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true
    });

    document.querySelectorAll(".reveal").forEach(el => {
        gsap.from(el, {
            scrollTrigger: el,
            y: 50,
            opacity: 0,
            duration: 1
        });
    });
}

// ================= FALLBACK =================
function initFallbackAnimations() {
    document.querySelectorAll(".reveal").forEach(el => {
        el.classList.add("active");
    });
}

// ================= TILT =================
function initTiltEffect() {

    if (typeof VanillaTilt === "undefined") {
        console.log("VanillaTilt not loaded");
        return;
    }

    VanillaTilt.init(document.querySelectorAll(".project-card"), {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    });
}

// ================= CONTACT =================
function setupContactForm() {

    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();
        alert("Pesan terkirim!");
        form.reset();
    });
}

function revealOnScroll() {
  let reveals = document.querySelectorAll(".reveal");

  reveals.forEach(el => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;
    let visible = 100;

    if (elementTop < windowHeight - visible) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();