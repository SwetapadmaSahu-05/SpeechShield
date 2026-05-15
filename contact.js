// Contact Page Functionality

document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const formContainer = document.getElementById('formContainer');
    const successMessage = document.getElementById('successMessage');
    const sendAnotherBtn = document.getElementById('sendAnotherBtn');
    
    // Form inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Input focus animations
    const inputs = document.querySelectorAll('.input-wrapper input, .input-wrapper textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', (e) => {
            const wrapper = e.target.closest('.input-wrapper');
            wrapper.style.transform = 'scale(1.02)';
            wrapper.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', (e) => {
            const wrapper = e.target.closest('.input-wrapper');
            wrapper.style.transform = 'scale(1)';
        });
        
        // Typing animation effect
        input.addEventListener('input', (e) => {
            const icon = e.target.parentElement.querySelector('.input-icon');
            if (icon) {
                icon.style.transform = e.target === messageInput ? 'scale(1.1)' : 'translateY(-50%) scale(1.1)';
                setTimeout(() => {
                    icon.style.transform = e.target === messageInput ? 'scale(1)' : 'translateY(-50%) scale(1)';
                }, 200);
            }
        });
    });
    
    // Form submission with particles effect
    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Validate inputs
        if (!nameInput.value || !emailInput.value || !subjectInput.value || !messageInput.value) {
            alert('Please fill in all fields before submitting.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Create particle burst effect
        createParticleBurst(submitBtn);
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        const btnContent = submitBtn.querySelector('.btn-content');
        const originalContent = btnContent.innerHTML;
        btnContent.innerHTML = `
            <svg class="btn-icon spinning" viewBox="0 0 24 24" width="20" height="20">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="3" opacity="0.3"/>
                <path d="M12 2 A10 10 0 0 1 22 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </svg>
            <span>Sending...</span>
        `;
        
        // Add spinning animation
        const style = document.createElement('style');
        style.textContent = `
            .spinning {
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Hide form and show success message
            formContainer.style.opacity = '0';
            formContainer.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                formContainer.classList.add('hidden');
                successMessage.classList.remove('hidden');
                
                // Reset button
                submitBtn.disabled = false;
                btnContent.innerHTML = originalContent;
            }, 300);
            
            // Here you would normally send the data to your backend
            // Example:
            /*
            fetch('http://your-backend-url/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: nameInput.value,
                    email: emailInput.value,
                    subject: subjectInput.value,
                    message: messageInput.value
                })
            })
            .then(response => response.json())
            .then(data => {
                // Handle success
            })
            .catch(error => {
                // Handle error
            });
            */
        }, 2000);
    });
    
    // Send another message button
    sendAnotherBtn.addEventListener('click', () => {
        successMessage.style.opacity = '0';
        successMessage.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            successMessage.classList.add('hidden');
            formContainer.classList.remove('hidden');
            formContainer.style.opacity = '1';
            formContainer.style.transform = 'scale(1)';
            
            // Clear form inputs
            nameInput.value = '';
            emailInput.value = '';
            subjectInput.value = '';
            messageInput.value = '';
        }, 300);
    });
    
    // Particle burst effect
    function createParticleBurst(button) {
        const rect = button.getBoundingClientRect();
        const particleContainer = button.querySelector('.btn-particles');
        const colors = ['#60a5fa', '#4ade80', '#d4c5e0', '#a8c5dd'];
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            particleContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }
    
    // Info cards hover effect
    const infoItems = document.querySelectorAll('.info-item');
    
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('.info-icon');
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('.info-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Social buttons wave effect
    const socialBtns = document.querySelectorAll('.social-btn');
    
    socialBtns.forEach((btn, index) => {
        btn.addEventListener('mouseenter', () => {
            socialBtns.forEach((otherBtn, otherIndex) => {
                if (otherIndex !== index) {
                    const distance = Math.abs(otherIndex - index);
                    const delay = distance * 50;
                    
                    setTimeout(() => {
                        otherBtn.style.transform = 'translateY(-3px)';
                        setTimeout(() => {
                            otherBtn.style.transform = 'translateY(0)';
                        }, 200);
                    }, delay);
                }
            });
        });
    });
    
    // FAQ links animation
    const faqLinks = document.querySelectorAll('.faq-link');
    
    faqLinks.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            const emoji = link.querySelector('span');
            emoji.style.transform = 'scale(1.3) rotate(10deg)';
            emoji.style.transition = 'transform 0.3s ease';
        });
        
        link.addEventListener('mouseleave', (e) => {
            const emoji = link.querySelector('span');
            emoji.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Floating animation for info icons
    const infoIcons = document.querySelectorAll('.info-icon');
    
    infoIcons.forEach((icon, index) => {
        icon.style.animation = `iconFloat 3s ease-in-out ${index * 0.2}s infinite`;
    });
    
    // Progressive form validation indicators
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const wrapper = input.closest('.input-wrapper');
            
            if (input.value.trim()) {
                if (input.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (emailRegex.test(input.value)) {
                        input.style.borderColor = 'var(--accent-green)';
                    } else {
                        input.style.borderColor = 'var(--accent-red)';
                    }
                } else {
                    input.style.borderColor = 'var(--accent-green)';
                }
            }
        });
        
        input.addEventListener('focus', () => {
            input.style.borderColor = 'var(--accent-blue)';
        });
    });
    
    // Typewriter effect for page subtitle
    const subtitle = document.querySelector('.page-subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';
    
    let charIndex = 0;
    function typeWriter() {
        if (charIndex < text.length) {
            subtitle.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 30);
        }
    }
    
    setTimeout(typeWriter, 500);
    
    // Create floating particles around form
    function createFloatingParticles() {
        const formCard = document.querySelector('.form-card');
        const particleCount = 5;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.borderRadius = '50%';
            particle.style.background = 'var(--accent-blue)';
            particle.style.opacity = '0.3';
            particle.style.pointerEvents = 'none';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animation = `floatAnimation ${3 + Math.random() * 2}s ease-in-out infinite`;
            particle.style.animationDelay = `${Math.random() * 2}s`;
            
            formCard.style.position = 'relative';
            formCard.appendChild(particle);
        }
    }
    
    createFloatingParticles();
});