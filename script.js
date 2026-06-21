// --- 1. MOBILE MENU TOGGLE ---
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('nav a');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


// --- 2. SMOOTH SCROLL SCROLL-ANIMATION ---
const animatedElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
    root: null, // screen view browser frame
    rootMargin: '0px', 
    threshold: 0.15 // 15% item view par custom class trigger hogi
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('element-visible');
        }
    });
}, observerOptions);

// Assign observer to all targets
animatedElements.forEach(element => {
    scrollObserver.observe(element);
});