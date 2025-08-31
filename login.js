document.addEventListener('DOMContentLoaded', function() {
    // 3D Card Animation
    const loginCard = document.querySelector('.login-card');
    
    if (loginCard) {
        document.addEventListener('mousemove', function(e) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            loginCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
        
        // Reset card position when mouse leaves
        document.addEventListener('mouseleave', function() {
            loginCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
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
    const form = document.getElementById('login-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.login-submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnIcon = submitBtn.querySelector('.btn-icon');
            
            // Change button text and add loading animation
            btnText.innerHTML = 'Logging in';
            btnIcon.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            btnIcon.style.opacity = '1';
            btnIcon.style.width = '20px';
            
            // Simulate form submission
            setTimeout(function() {
                btnText.innerHTML = 'Success!';
                btnIcon.innerHTML = '<i class="fas fa-check"></i>';
                submitBtn.style.background = 'linear-gradient(90deg, #28a745, #4ecdc4)';
                
                // Redirect to dashboard or home page after successful login
                setTimeout(function() {
                    // In a real application, you would redirect to the dashboard
                    // window.location.href = 'dashboard.html';
                    
                    // For demo purposes, just reset the form
                    form.reset();
                    btnText.innerHTML = 'Login';
                    btnIcon.innerHTML = '<i class="fas fa-arrow-right"></i>';
                    btnIcon.style.opacity = '0';
                    btnIcon.style.width = '0';
                    submitBtn.style.background = 'linear-gradient(90deg, #4ecdc4, #2c3e50)';
                    
                    // Show success message
                    const successMessage = document.createElement('div');
                    successMessage.className = 'success-message';
                    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Login successful!';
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
    
    // Input field animations
    const formInputs = document.querySelectorAll('input');
    
    formInputs.forEach(input => {
        // Initial check for filled inputs
        if (input.value !== '') {
            input.parentElement.querySelector('.input-icon').style.color = '#4ecdc4';
        }
        
        input.addEventListener('focus', function() {
            this.parentElement.querySelector('.input-icon').style.color = '#4ecdc4';
            this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1.2)';
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.querySelector('.input-icon').style.color = 'rgba(255, 255, 255, 0.5)';
                this.parentElement.querySelector('.input-icon').style.transform = 'translateY(-50%) scale(1)';
            }
        });
    });
    
    // Particle animation in the background
    const createParticles = () => {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        document.body.appendChild(particleContainer);
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position, size and animation duration
            const size = Math.random() * 5 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            particleContainer.appendChild(particle);
        }
    };
    
    // Add CSS for particles
    const addParticleStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            .particle-container {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                overflow: hidden;
                z-index: -1;
            }
            
            .particle {
                position: absolute;
                background-color: rgba(78, 205, 196, 0.3);
                border-radius: 50%;
                animation: float linear infinite;
            }
            
            @keyframes float {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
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
        `;
        document.head.appendChild(style);
    };
    
    // Initialize particles
    addParticleStyles();
    createParticles();
    
    // Add typing animation to the header
    const headerText = document.querySelector('.card-header h2');
    if (headerText) {
        const text = headerText.textContent;
        headerText.textContent = '';
        
        // Add cursor element
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        cursor.textContent = '|';
        headerText.after(cursor);
        
        // Add cursor animation style
        const cursorStyle = document.createElement('style');
        cursorStyle.textContent = `
            .cursor {
                display: inline-block;
                width: 2px;
                height: 1.2em;
                background-color: #4ecdc4;
                margin-left: 2px;
                animation: blink 1s infinite;
                vertical-align: middle;
            }
            
            @keyframes blink {
                0%, 100% {
                    opacity: 1;
                }
                50% {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(cursorStyle);
        
        // Type text character by character
        let i = 0;
        const typeText = () => {
            if (i < text.length) {
                headerText.textContent += text.charAt(i);
                i++;
                setTimeout(typeText, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    cursor.style.display = 'none';
                }, 1500);
            }
        };
        
        // Start typing animation after a short delay
        setTimeout(typeText, 1000);
    }
});