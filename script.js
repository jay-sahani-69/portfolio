// Tactical Portfolio JavaScript
// All animations and interactions for the Valorant-inspired portfolio

// Configuration
const CONFIG = {
    typewriterSpeed: 100,
    scrollThreshold: 0.8,
    particleCount: 50,
    loadingDuration: 3000
};

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const mainContent = document.getElementById('main-content');
const glitchText = document.getElementById('glitch-text');
const typewriter = document.getElementById('typewriter');
const nav = document.querySelector('.tactical-nav');
const navLinks = document.querySelectorAll('.nav-link');
const connectionStatus = document.getElementById('connection-status');
const missionModal = document.getElementById('missionModal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.querySelector('.modal-mission-title');
const modalDescription = document.querySelector('.mission-description');
const modalTechBadges = document.querySelector('.tech-badges');
const contactForm = document.getElementById('contactForm');
const particlesContainer = document.querySelector('.particles');

// Mission Data
const missions = {
    'mission-01': {
        title: 'MERN Stack E-Commerce Platform',
        description: 'A comprehensive e-commerce solution built with MongoDB, Express, React, and Node.js. Features include user authentication, admin dashboard, product management, payment integration, and responsive design. The platform handles inventory management, order processing, and customer accounts with real-time updates and secure transactions.',
        tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux', 'Stripe API', 'JWT Authentication']
    },
    'mission-02': {
        title: 'Machine Learning Systems',
        description: 'Advanced machine learning projects including crop spoilage prediction using ensemble methods and a hybrid recommendation system combining collaborative filtering with content-based approaches. Implemented data preprocessing pipelines, feature engineering, and model optimization techniques for production deployment.',
        tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'Docker']
    },
    'mission-03': {
        title: 'Book Recommendation System',
        description: 'An intelligent book recommendation engine that analyzes user preferences and reading history to provide personalized suggestions. Features collaborative filtering, content-based recommendations, and hybrid approaches. Includes interactive UI with real-time recommendations and user feedback integration.',
        tech: ['React', 'Node.js', 'MongoDB', 'Machine Learning', 'API Integration', 'Responsive Design']
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initParticles();
    initScrollAnimations();
    initNavigation();
    initSkillsAnimation();
    initContactForm();
    initCursorEffects();
    initConnectionStatus();
});

// Loading Screen Animation
function initLoadingScreen() {
    // Typewriter effect for glitch text
    const text = "INITIALIZING AGENT: ARJIT SAHANI";
    glitchText.textContent = "";
    
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < text.length) {
            glitchText.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
            // Start main content after loading
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    mainContent.classList.remove('hidden');
                    startTypewriter();
                }, 500);
            }, 1000);
        }
    }, 100);
}

// Typewriter Effect for Tagline
function startTypewriter() {
    const phrases = [
        "Scalable Code & Intelligent Systems",
        "Innovative Solutions & Cutting-Edge Technology", 
        "Performance Optimization & User Experience",
        "Data-Driven Development & Automation"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }
    
    type();
}

// Particle System
function initParticles() {
    for (let i = 0; i < CONFIG.particleCount; i++) {
        createParticle();
    }
}

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    // Random size
    const size = Math.random() * 3 + 1;
    
    // Random animation duration
    const duration = Math.random() * 10 + 5;
    
    // Random delay
    const delay = Math.random() * 10;
    
    particle.style.left = `${x}%`;
    particle.style.top = `${y}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    
    particlesContainer.appendChild(particle);
    
    // Remove and recreate particles for performance
    setTimeout(() => {
        particle.remove();
        createParticle();
    }, duration * 1000 + delay * 1000);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate skill bars when skills section is visible
                if (entry.target.classList.contains('loadout-category')) {
                    animateSkillBars(entry.target);
                }
                
                // Animate stats when hero section is visible
                if (entry.target.classList.contains('hero-section')) {
                    animateStats();
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.loadout-category, .hero-section, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

function animateSkillBars(category) {
    const skillCards = category.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        setTimeout(() => {
            const fill = card.querySelector('.skill-fill');
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 100);
        }, index * 200);
    });
}

function animateStats() {
    const stats = document.querySelectorAll('.stat-fill');
    stats.forEach((stat, index) => {
        setTimeout(() => {
            const width = stat.style.width;
            stat.style.width = '0%';
            setTimeout(() => {
                stat.style.width = width;
            }, 500 + (index * 200));
        }, index * 200);
    });
}

// Navigation
function initNavigation() {
    // Scroll event for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId);
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Modal System
function openModal(missionId) {
    const mission = missions[missionId];
    if (!mission) return;
    
    // Update modal content
    modalTitle.textContent = mission.title;
    modalDescription.innerHTML = `<p>${mission.description}</p>`;
    
    // Update tech badges
    modalTechBadges.innerHTML = '';
    mission.tech.forEach(tech => {
        const badge = document.createElement('span');
        badge.classList.add('tech-badge');
        badge.textContent = tech;
        modalTechBadges.appendChild(badge);
    });
    
    // Show modal with animation
    missionModal.classList.add('active');
    
    // Add glitch effect to modal
    setTimeout(() => {
        const modalContent = document.querySelector('.modal-content');
        modalContent.style.animation = 'glitch 0.5s ease-in-out';
        setTimeout(() => {
            modalContent.style.animation = '';
        }, 500);
    }, 100);
}

function closeModal() {
    missionModal.classList.remove('active');
}

// Close modal when clicking outside
missionModal.addEventListener('click', (e) => {
    if (e.target === missionModal) {
        closeModal();
    }
});

// Contact Form
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showFormMessage('Message transmitted successfully!', 'success');
        contactForm.reset();
        
        // Add transmission effect
        const submitBtn = document.querySelector('.form-submit');
        submitBtn.style.background = 'var(--neon-cyan)';
        submitBtn.style.color = 'var(--bg-color)';
        setTimeout(() => {
            submitBtn.style.background = '';
            submitBtn.style.color = '';
        }, 1000);
    });
}

function showFormMessage(message, type) {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.textContent = message;
    
    // Add to form
    const form = document.getElementById('contactForm');
    form.appendChild(messageEl);
    
    // Animate message
    setTimeout(() => {
        messageEl.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageEl.style.opacity = '0';
        setTimeout(() => {
            messageEl.remove();
        }, 300);
    }, 3000);
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Cursor Effects
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.classList.add('cursor-glow');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Hide cursor on scroll for performance
    window.addEventListener('scroll', () => {
        cursor.style.display = 'none';
    });
    
    window.addEventListener('mousemove', () => {
        cursor.style.display = 'block';
    });
}

// Connection Status Animation
function initConnectionStatus() {
    const statusDot = connectionStatus.querySelector('.status-dot');
    const statusText = connectionStatus.querySelector('.status-text');
    
    // Blinking effect
    setInterval(() => {
        statusDot.style.boxShadow = '0 0 10px var(--hud-green-glow)';
        setTimeout(() => {
            statusDot.style.boxShadow = '0 0 10px var(--hud-green)';
        }, 500);
    }, 2000);
    
    // Status text animation
    let online = true;
    setInterval(() => {
        if (online) {
            statusText.textContent = 'CONNECTED';
            statusDot.style.background = 'var(--hud-green)';
        } else {
            statusText.textContent = 'SYNCING...';
            statusDot.style.background = 'var(--hud-blue)';
        }
        online = !online;
    }, 4000);
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K: Toggle dark mode (simulated)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleDarkMode();
    }
    
    // Escape: Close modal
    if (e.key === 'Escape') {
        closeModal();
    }
});

function toggleDarkMode() {
    document.body.style.filter = document.body.style.filter ? '' : 'invert(1) hue-rotate(180deg)';
}

// Performance Optimization
// Debounce scroll events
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

// Resize observer for responsive animations
const resizeObserver = new ResizeObserver(debounce(() => {
    // Recalculate animations on resize
    initScrollAnimations();
}, 250));

resizeObserver.observe(document.body);

// Accessibility improvements
document.addEventListener('focusin', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        e.target.parentElement.classList.add('focused');
    }
});

document.addEventListener('focusout', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        e.target.parentElement.classList.remove('focused');
    }
});

// Add ARIA labels for better accessibility
document.querySelectorAll('.tactical-btn, .mission-btn').forEach(btn => {
    btn.setAttribute('aria-label', btn.textContent);
});

// Export functions for global access if needed
window.scrollToSection = scrollToSection;
window.openModal = openModal;
window.closeModal = closeModal;