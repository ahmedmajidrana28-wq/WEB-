document.addEventListener('DOMContentLoaded', function() {
    // 3D Tilt effect for signup card
    const signupCard = document.querySelector('.signup-card');
    
    if (signupCard) {
        signupCard.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top; // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const deltaX = (x - centerX) / centerX * 10; // max 10 degrees
            const deltaY = (y - centerY) / centerY * 10; // max 10 degrees
            
            this.style.transform = `perspective(1000px) rotateX(${-deltaY}deg) rotateY(${deltaX}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        signupCard.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            this.style.transition = 'transform 0.5s ease';
        });
    }
    
    // Password visibility toggle
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            const eyeIcon = this.querySelector('i');
            eyeIcon.classList.toggle('fa-eye');
            eyeIcon.classList.toggle('fa-eye-slash');
        });
    }
    
    // Form submission animation
    const form = document.getElementById('signup-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            
            // Simulate form submission
            setTimeout(function() {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
                submitBtn.style.backgroundColor = '#28a745';
                
                // Reset form after success
                setTimeout(function() {
                    form.reset();
                    submitBtn.innerHTML = 'Create Account';
                    submitBtn.style.backgroundColor = '#4ecdc4';
                    
                    // Show success message
                    const successMessage = document.createElement('div');
                    successMessage.className = 'success-message';
                    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Your account has been created successfully!';
                    form.parentNode.insertBefore(successMessage, form.nextSibling);
                    
                    // Remove success message after 5 seconds
                    setTimeout(function() {
                        successMessage.style.opacity = '0';
                        setTimeout(function() {
                            successMessage.remove();
                        }, 500);
                    }, 5000);
                    
                }, 2000);
            }, 2000);
        });
    }
    
    // Enhanced animations for form fields
    const formInputs = document.querySelectorAll('input, select');
    const formGroups = document.querySelectorAll('.form-group');
    
    // Add staggered entrance animation to form groups
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        setTimeout(() => {
            group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, 100 * index);
        
        // Add animated label effect
        const label = group.querySelector('label');
        if (label) {
            // Create a wrapper for the label text
            const text = label.textContent;
            label.textContent = '';
            
            // Create individual spans for each character with staggered animation
            [...text].forEach((char, charIndex) => {
                const span = document.createElement('span');
                span.textContent = char;
                span.style.display = 'inline-block';
                span.style.transition = 'transform 0.3s ease, color 0.3s ease';
                span.style.transitionDelay = `${charIndex * 0.03}s`;
                label.appendChild(span);
            });
            
            // Add hover effect to the label
            label.addEventListener('mouseenter', () => {
                Array.from(label.children).forEach((span, charIndex) => {
                    span.style.color = '#4ecdc4';
                    span.style.transform = 'translateY(-2px)';
                    span.style.transitionDelay = `${charIndex * 0.03}s`;
                });
            });
            
            label.addEventListener('mouseleave', () => {
                Array.from(label.children).forEach((span, charIndex) => {
                    span.style.color = '';
                    span.style.transform = 'translateY(0)';
                    span.style.transitionDelay = `${charIndex * 0.03}s`;
                });
            });
        }
    });
    
    formInputs.forEach(input => {
        // Add ripple effect on focus
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
            
            // Create and add ripple element
            const ripple = document.createElement('span');
            ripple.className = 'input-ripple';
            this.parentElement.appendChild(ripple);
            
            // Animate ripple
            setTimeout(() => {
                ripple.style.opacity = '0';
                ripple.style.transform = 'scale(2)';
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }, 50);
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input already has value on page load
        if (input.value !== '') {
            input.parentElement.classList.add('focused');
        }
        
        // Add typing animation
        input.addEventListener('input', function() {
            this.classList.add('typing');
            clearTimeout(this.typingTimeout);
            
            this.typingTimeout = setTimeout(() => {
                this.classList.remove('typing');
            }, 1000);
        });
    });
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Add animation to signup card when it comes into view
    const signupCard = document.querySelector('.signup-card');
    
    if (signupCard) {
        // Create an Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideUp 0.8s ease forwards';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        // Start observing the signup card
        observer.observe(signupCard);
    }
    
    // Add floating animation to the highlight elements
    const highlights = document.querySelectorAll('.highlight');
    
    highlights.forEach((highlight, index) => {
        highlight.style.animation = `float 3s ease-in-out ${index * 0.5}s infinite alternate`;
    });
    
    // Add pulsing animation to submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        setInterval(() => {
            submitBtn.classList.add('pulse');
            setTimeout(() => {
                submitBtn.classList.remove('pulse');
            }, 1000);
        }, 3000);
    }
    
    // Add particle background to signup card
    if (signupCard) {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        signupCard.appendChild(particleContainer);
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particle.style.animationDuration = `${5 + Math.random() * 10}s`;
            particleContainer.appendChild(particle);
        }
        
        // Add glowing border animation to the card
        signupCard.classList.add('glowing-border');
        
        // Add animated header
        const cardHeader = signupCard.querySelector('h2');
        if (cardHeader) {
            // Create a gradient text effect
            cardHeader.classList.add('gradient-text');
            
            // Add a typing animation to the header
            const headerText = cardHeader.textContent;
            cardHeader.textContent = '';
            cardHeader.style.borderRight = '2px solid #4ecdc4';
            
            let charIndex = 0;
            const typeHeader = () => {
                if (charIndex < headerText.length) {
                    cardHeader.textContent += headerText.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeHeader, 100);
                } else {
                    cardHeader.style.borderRight = 'none';
                    // Add a subtle pulse to the header after typing
                    cardHeader.classList.add('pulse-text');
                }
            };
            
            // Start typing animation after a short delay
            setTimeout(typeHeader, 500);
        }
    }
    
    // Add this CSS for all animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0);
            }
            100% {
                transform: translateY(-10px);
            }
        }
        
        .success-message {
            background-color: rgba(40, 167, 69, 0.2);
            border: 1px solid rgba(40, 167, 69, 0.3);
            color: #28a745;
            padding: 1rem;
            border-radius: 4px;
            margin-top: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            opacity: 1;
            transition: opacity 0.5s ease;
        }
        
        .form-group.focused label {
            color: #4ecdc4;
        }
        
        /* New animations */
        .signup-card {
            transition: transform 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .input-ripple {
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, rgba(78, 205, 196, 0.2) 0%, rgba(78, 205, 196, 0) 70%);
            border-radius: 4px;
            top: 0;
            left: 0;
            opacity: 1;
            transform: scale(0);
            transition: transform 0.6s ease, opacity 0.6s ease;
            pointer-events: none;
        }
        
        input.typing, select.typing {
            border-color: #4ecdc4 !important;
            animation: typing 0.5s ease infinite alternate;
        }
        
        @keyframes typing {
            0% {
                box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.1);
            }
            100% {
                box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.3);
            }
        }
        
        .submit-btn.pulse {
            animation: pulse 1s ease;
        }
        
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(78, 205, 196, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(78, 205, 196, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(78, 205, 196, 0);
            }
        }
        
        .particle-container {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }
        
        .particle {
            position: absolute;
            width: 6px;
            height: 6px;
            background: rgba(78, 205, 196, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: particleFloat linear infinite;
        }
        
        @keyframes particleFloat {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            50% {
                opacity: 0.5;
            }
            100% {
                transform: translateY(-100px) translateX(20px);
                opacity: 0;
            }
        }
        
        .glowing-border {
            animation: glowingBorder 3s ease-in-out infinite alternate;
        }
        
        @keyframes glowingBorder {
            0% {
                box-shadow: 0 0 5px rgba(78, 205, 196, 0.3), 0 0 10px rgba(78, 205, 196, 0.2), 0 0 15px rgba(78, 205, 196, 0.1);
            }
            100% {
                box-shadow: 0 0 10px rgba(78, 205, 196, 0.5), 0 0 20px rgba(78, 205, 196, 0.3), 0 0 30px rgba(78, 205, 196, 0.1);
            }
        }
        
        .gradient-text {
            background: linear-gradient(90deg, #4ecdc4, #ffffff, #4ecdc4);
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            animation: gradientText 5s linear infinite;
        }
        
        @keyframes gradientText {
            0% {
                background-position: 0% center;
            }
            100% {
                background-position: 200% center;
            }
        }
        
        .pulse-text {
            animation: pulseText 2s ease-in-out infinite alternate;
        }
        
        @keyframes pulseText {
            0% {
                text-shadow: 0 0 5px rgba(78, 205, 196, 0.3);
            }
            100% {
                text-shadow: 0 0 10px rgba(78, 205, 196, 0.7), 0 0 15px rgba(78, 205, 196, 0.5);
            }
        }
    `;
    document.head.appendChild(style);
});