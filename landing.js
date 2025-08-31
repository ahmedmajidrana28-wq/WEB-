// Landing Page JavaScript with Advanced Animations

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initializeAnimations();
    initializeScrollEffects();
    initializeCounterAnimations();
    initializeParallaxEffects();
    initializeInteractiveElements();
    initializeLoadingScreen();
});

// Loading Screen
function initializeLoadingScreen() {
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loading);
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            loading.classList.add('hidden');
            setTimeout(() => {
                loading.remove();
            }, 500);
        }, 1000);
    });
}

// Scroll Effects and Animations
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger counter animation for achievement cards
                if (entry.target.classList.contains('achievement-card')) {
                    animateCounter(entry.target);
                }
                
                // Stagger animation for feature cards
                if (entry.target.classList.contains('features-grid')) {
                    staggerFeatureCards(entry.target);
                }
                
                // Animate stat items
                if (entry.target.classList.contains('stats-grid')) {
                    staggerStatItems(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll(
        '.feature-card, .achievement-card, .stat-item, .section-header, .cta-content, .footer-content, .features-grid, .stats-grid'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Counter Animations
function initializeCounterAnimations() {
    const counters = document.querySelectorAll('.achievement-number');
    
    counters.forEach(counter => {
        counter.style.opacity = '0';
        counter.style.transform = 'scale(0.5)';
    });
}

function animateCounter(card) {
    const counter = card.querySelector('.achievement-number');
    if (!counter || counter.classList.contains('animated')) return;
    
    counter.classList.add('animated');
    const target = parseInt(counter.getAttribute('data-target'));
    const isMonetary = counter.textContent.includes('$');
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    counter.style.opacity = '1';
    counter.style.transform = 'scale(1)';
    counter.style.transition = 'all 0.5s ease';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isMonetary) {
            counter.textContent = '$' + formatNumber(Math.floor(current)) + (target >= 1000000 ? 'M+' : '+');
        } else {
            counter.textContent = formatNumber(Math.floor(current)) + '+';
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1);
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + ',000';
    }
    return num.toString();
}

// Stagger Animations
function staggerFeatureCards(container) {
    const cards = container.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s both`;
            card.classList.add('visible');
        }, index * 200);
    });
}

function staggerStatItems(container) {
    const items = container.querySelectorAll('.stat-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s both`;
            item.classList.add('visible');
        }, index * 100);
    });
}

// Parallax Effects
function initializeParallaxEffects() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background, .hero-overlay');
        
        parallaxElements.forEach(element => {
            const speed = element.classList.contains('hero-background') ? 0.5 : 0.3;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Interactive Elements
function initializeInteractiveElements() {
    // Navbar scroll effect
    initializeNavbarEffects();
    
    // Button hover effects
    initializeButtonEffects();
    
    // Feature card interactions
    initializeFeatureCardEffects();
    
    // Smooth scrolling for navigation links
    initializeSmoothScrolling();
    
    // Mouse cursor effects
    initializeCursorEffects();
}

function initializeNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

function initializeButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
    });
}

function initializeFeatureCardEffects() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add glow effect
            this.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.2)';
            
            // Animate the overlay icon
            const overlay = this.querySelector('.feature-overlay');
            if (overlay) {
                overlay.style.transform = 'scale(1.2) rotate(360deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            
            const overlay = this.querySelector('.feature-overlay');
            if (overlay) {
                overlay.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initializeCursorEffects() {
    // Create custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);
    
    // Add cursor styles
    const cursorStyles = `
        .custom-cursor {
            position: fixed;
            width: 10px;
            height: 10px;
            background: #4ecdc4;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        }
        
        .cursor-follower {
            position: fixed;
            width: 30px;
            height: 30px;
            border: 2px solid rgba(102, 126, 234, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transition: all 0.3s ease;
        }
        
        .custom-cursor.hover {
            transform: scale(2);
            background: #764ba2;
        }
        
        .cursor-follower.hover {
            transform: scale(1.5);
            border-color: rgba(118, 75, 162, 0.5);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = cursorStyles;
    document.head.appendChild(styleSheet);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.9;
        cursorY += (mouseY - cursorY) * 0.9;
        
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        cursorFollower.style.left = followerX - 15 + 'px';
        cursorFollower.style.top = followerY - 15 + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .feature-card, .achievement-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

// Initialize all animations
function initializeAnimations() {
    // Add entrance animations to hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 500 + (index * 200));
    });
    
    // Add floating animation to scroll indicator
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (scrollIndicator) {
        setInterval(() => {
            scrollIndicator.style.animation = 'bounce 2s infinite';
        }, 2000);
    }
    
    // Add shimmer effect to highlight text
    const highlights = document.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
        setInterval(() => {
            highlight.style.animation = 'shimmer 2s linear infinite';
        }, 3000);
    });
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimization
const debouncedResize = debounce(() => {
    // Handle resize events
    console.log('Window resized');
}, 250);

window.addEventListener('resize', debouncedResize);

// Add some easter eggs
// Konami code easter egg
let konamiIndex = 0;
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // Trigger special animation
            document.body.style.animation = 'pulse 0.5s ease-in-out 3';
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Console message for developers
console.log('%c🚀 Welcome to our amazing landing page!', 'color: #4ecdc4; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with love and lots of animations ❤️', 'color: #4ecdc4; font-size: 12px;');