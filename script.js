/* ==========================================================================
   PERSISTENT THEME TOGGLE (Light / Dark Mode)
   ========================================================================== */

const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Determine initial theme: check localStorage, fallback to system preference, fallback to dark
const getPreferredTheme = () => {
    if (currentTheme) {
        return currentTheme;
    }
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
};

// Apply theme to document element
const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update Accessibility tags
    const isDark = theme === 'dark';
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
};

// Initialize theme
const initialTheme = getPreferredTheme();
applyTheme(initialTheme);

// Theme Toggle Button Event Listener
themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
});


/* ==========================================================================
   MOBILE BURGER MENU TOGGLE
   ========================================================================== */

const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

const toggleMobileMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    mobileToggle.classList.toggle('active');
    mobileToggle.setAttribute('aria-expanded', isOpen);
};

mobileToggle.addEventListener('click', toggleMobileMenu);

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
            toggleMobileMenu();
        }
    });
});


/* ==========================================================================
   NAVBAR COMPACT SCROLL EFFECT
   ========================================================================== */

const navbar = document.getElementById('navbar');

const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};

window.addEventListener('scroll', handleNavbarScroll);
// Run on load too
handleNavbarScroll();


/* ==========================================================================
   DYNAMIC TYPEWRITER EFFECT
   ========================================================================== */

const typewriterElement = document.getElementById('typewriter-text');
const words = ["Entrenador de Mamíferos Marinos", "Desarrollador Full Stack"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Decrement character count
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40; // Faster deleting speed
    } else {
        // Increment character count
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80; // Standard typing speed
    }

    // Logic transitions
    if (!isDeleting && charIndex === currentWord.length) {
        // Full word typed, pause before deletion
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Word cleared, move to the next word
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before starting typing next word
    }

    setTimeout(typeEffect, typeSpeed);
};

// Start typewriter effect after content loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
});


/* ==========================================================================
   ACTIVE LINK SCROLL INDICATOR
   ========================================================================== */

const sections = document.querySelectorAll('section');

const updateActiveLink = () => {
    let currentActive = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Threshold: 30% from the viewport top
        if (window.scrollY >= (sectionTop - sectionHeight * 0.3)) {
            currentActive = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentActive}`) {
            link.classList.add('active');
        }
    });
};

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();


/* ==========================================================================
   SCROLL REVEAL (IntersectionObserver)
   ========================================================================== */

const revealElements = document.querySelectorAll('.reveal-text, .project-card, .skills-card');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Element revealed, stop observing it
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12, // Trigger when 12% of the element is visible
    rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});
