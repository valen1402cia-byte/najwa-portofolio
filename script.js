// script.js - Versi terstruktur

// ========== GLOBAL VARIABLES ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');

// ========== UTILITY FUNCTIONS ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== MAIN FUNCTIONS ==========

// Fungsi untuk scroll ke tengah antara hero dan about
function scrollToHeroandAbout() {
    const hero = document.querySelector(".hero");
    const about = document.getElementById("about");

    if (!hero || !about) return;

    const heroBottom = hero.offsetTop + hero.offsetHeight;
    const aboutTop = about.offsetTop;
    const middlePoint = (heroBottom + aboutTop) / 2;

    window.scrollTo({
        top: middlePoint,
        behavior: "smooth"
    });
}

// Fungsi untuk menampilkan alert
function showAlert() {
    alert("Silakan hubungi saya melalui email atau media sosial!");
}

// Fungsi untuk menutup mobile menu
function closeMobileMenu() {
    if (navMenu && hamburger && navOverlay) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
    }
}

// ========== NAVIGATION ==========
function initNavigation() {
    if (!hamburger || !navMenu || !navOverlay) {
        console.warn('Elemen navigasi tidak ditemukan');
        return;
    }

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        navOverlay.classList.toggle('active');
    });

    // Close menu triggers
    navOverlay.addEventListener('click', closeMobileMenu);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu jika terbuka
                closeMobileMenu();
                
                // Hitung offset untuk navbar fixed
                const navbarHeight = document.querySelector('.navbar').offsetHeight || 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - navbarHeight - 20;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    // Navbar shadow effect
    window.addEventListener('scroll', debounce(function() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.05)';
        }
    }, 10));
}

// ========== ANIMATIONS ==========
function initAnimations() {
    // Intersection Observer untuk fade-in animations
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Animasi untuk cards
    document.querySelectorAll('.project-card, .skill-card, .contact-card').forEach(card => {
        card.classList.add('fade-in-hidden');
        fadeInObserver.observe(card);
    });

    // Button click effect
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSmoothScroll();
    initScrollEffects();
    initAnimations();
    
    console.log('Portfolio initialized successfully!');
});

// ========== WINDOW LOAD ==========
window.addEventListener('load', function() {
    // Tambahan efek saat semua konten sudah dimuat
    document.body.classList.add('loaded');
});