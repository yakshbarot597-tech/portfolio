// ============================================
// MODERN AI/ML PORTFOLIO - JAVASCRIPT
// ============================================

// ============================================
// TYPING ANIMATION
// ============================================

const typingTexts = [
    "AI & ML Engineer",
    "Full Stack Developer",
    "Problem Solver",
    "Innovation Enthusiast",
    "Tech Innovator"
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeText() {
    const typingElement = document.getElementById('typingText');
    const currentText = typingTexts[currentTextIndex];
    
    if (!isDeleting) {
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        
        if (currentCharIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeText, 2000);
            return;
        }
    } else {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        
        if (currentCharIndex === 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
            setTimeout(typeText, 500);
            return;
        }
    }
    
    setTimeout(typeText, isDeleting ? 50 : 100);
}

// ============================================
// NAVIGATION
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.style.transform = navMenu.classList.contains('active') 
        ? 'scale(1.1)' 
        : 'scale(1)';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        updateActiveNav(link.getAttribute('data-section'));
    });
});

// Update active nav link
function updateActiveNav(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// SMOOTH SCROLL REVEAL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Trigger animations for specific elements
            if (entry.target.classList.contains('section-header')) {
                entry.target.style.animation = 'fadeInScale 0.6s ease-out';
            }
            
            if (entry.target.classList.contains('skill-card')) {
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                entry.target.style.animation = `fadeInScale 0.6s ease-out ${delay * 0.1}s both`;
            }
            
            if (entry.target.classList.contains('project-card')) {
                const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                entry.target.style.animation = `fadeInScale 0.6s ease-out ${delay * 0.1}s both`;
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .section-header, .skill-card, .project-card, .achievement-item, .stat-card').forEach(el => {
    observer.observe(el);
});

// ============================================
// ANIMATED COUNTERS
// ============================================

function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const targetCount = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = targetCount / (duration / 16);
        let currentCount = 0;
        
        const counter = setInterval(() => {
            currentCount += increment;
            
            if (currentCount >= targetCount) {
                stat.textContent = targetCount;
                clearInterval(counter);
            } else {
                stat.textContent = Math.floor(currentCount);
            }
        }, 16);
    });
}

// Trigger counters when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('.about-stats');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// ============================================
// SKILL BARS ANIMATION
// ============================================

const skillBarsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelectorAll('.skill-progress');
            skillProgress.forEach((bar, index) => {
                const width = bar.style.width;
                bar.style.animation = `expandWidth 1s ease-out ${index * 0.1}s both`;
            });
            skillBarsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
    skillBarsObserver.observe(card);
});

// ============================================
// FORM HANDLING
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Create mailto link
        const mailtoLink = `mailto:yakshbarot597@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
        
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Message prepared! Your email client will open.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#00d9ff' : '#7c3aed'};
        color: #0f0f1e;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// PARALLAX EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const particles = document.querySelectorAll('.particle');
    const scrollY = window.scrollY;
    
    particles.forEach((particle, index) => {
        const offset = scrollY * (0.1 + index * 0.05);
        particle.style.transform = `translateY(${offset}px)`;
    });
});

// ============================================
// ACTIVE SECTION ON SCROLL
// ============================================

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    updateActiveNav(current);
});

// ============================================
// SCROLL TO SECTION SMOOTH
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// PROJECT CARD HOVER EFFECT
// ============================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        projectCards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.6';
            }
        });
    });
    
    card.addEventListener('mouseleave', function() {
        projectCards.forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ============================================
// SKILL CARD INTERACTION
// ============================================

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) rotateX(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0)';
    });
});

// ============================================
// SCROLL REVEAL WITH STAGGER
// ============================================

function revealOnScroll() {
    const revealElements = document.querySelectorAll('.fade-in');
    
    revealElements.forEach((element, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight) {
            setTimeout(() => {
                element.style.opacity = '1';
            }, index * 100);
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Start typing animation
    typeText();
    
    // Initialize loading screen fade out
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2500);
    
    // Add initial animations
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.opacity = '0';
        setTimeout(() => {
            heroText.style.opacity = '1';
            heroText.style.animation = 'slideInLeft 0.8s ease-out';
        }, 500);
    }
});

// ============================================
// MOUSE CURSOR EFFECT
// ============================================

document.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.particle');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    particles.forEach((particle, index) => {
        const offsetX = mouseX * (20 + index * 10);
        const offsetY = mouseY * (20 + index * 10);
        particle.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
});

// ============================================
// RESPONSIVE NAVIGATION
// ============================================

let lastScrollTop = 0;
const navBar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        navBar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navBar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// INTERSECTION OBSERVER FOR LAZY ANIMATIONS
// ============================================

const lazyAnimationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            lazyAnimationObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Apply to all cards and content
document.querySelectorAll('.project-card, .skill-card, .education-card, .achievement-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    lazyAnimationObserver.observe(el);
});

// ============================================
// SMOOTH TRANSITION ON PAGE LOAD
// ============================================

window.addEventListener('load', () => {
    document.body.style.animation = 'fadeInScale 0.6s ease-out';
});

// ============================================
// RESIZE HANDLER
// ============================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Adjust any dynamic styles on resize if needed
    }, 250);
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (e) => {
    console.error('Error:', e.message);
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce scroll events
let ticking = false;
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Perform scroll operations
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// ============================================
// DARK MODE PREFERENCE
// ============================================

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        navMenu.classList.remove('active');
    }
});

// ============================================
// ANALYTICS TRACKING (Optional)
// ============================================

function trackPageView(section) {
    if (window.gtag) {
        gtag('event', 'page_view', {
            'page_title': `Portfolio - ${section}`,
            'page_path': `#${section}`
        });
    }
}

// Track section views
window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            trackPageView(section.id);
        }
    });
});
