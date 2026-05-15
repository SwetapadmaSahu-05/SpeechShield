// About Page Animations

// Animate elements on scroll
function handleScrollAnimations() {
    const elements = document.querySelectorAll('[data-aos]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        observer.observe(el);
    });
}

// SVG Animation Controller
function animateSVGElements() {
    const shieldOutline = document.querySelector('.shield-outline');
    const checkMark = document.querySelector('.check-mark');
    
    if (shieldOutline && checkMark) {
        // Restart animations on hover
        const missionVisual = document.querySelector('.mission-visual');
        
        missionVisual.addEventListener('mouseenter', () => {
            shieldOutline.style.animation = 'none';
            checkMark.style.animation = 'none';
            
            setTimeout(() => {
                shieldOutline.style.animation = 'drawShield 2s ease-in-out forwards';
                checkMark.style.animation = 'drawCheck 1s ease-in-out 0.5s forwards';
            }, 10);
        });
    }
}

// Value Cards Interactive Animation
function initValueCards() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            valueCards.forEach((otherCard, otherIndex) => {
                if (otherIndex !== index) {
                    otherCard.style.opacity = '0.6';
                    otherCard.style.transform = 'scale(0.95)';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            valueCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = 'scale(1)';
            });
        });
    });
}

// Team Member Card Animations
function initTeamCards() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const avatar = member.querySelector('.avatar-circle');
        
        member.addEventListener('mouseenter', () => {
            avatar.style.transition = 'transform 0.6s ease';
        });
        
        // Add parallax effect to avatar on mouse move
        member.addEventListener('mousemove', (e) => {
            const rect = member.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            avatar.style.transform = `scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        member.addEventListener('mouseleave', () => {
            avatar.style.transform = 'scale(1) rotateX(0) rotateY(0)';
        });
    });
}

// Tech Features Progressive Reveal
function initTechFeatures() {
    const techFeatures = document.querySelectorAll('.tech-feature');
    
    techFeatures.forEach((feature, index) => {
        const number = feature.querySelector('.tech-number');
        
        feature.addEventListener('mouseenter', () => {
            number.style.transform = 'scale(1.2) rotate(5deg)';
            number.style.transition = 'transform 0.3s ease';
        });
        
        feature.addEventListener('mouseleave', () => {
            number.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Counter Animation for Tech Numbers
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toString().padStart(2, '0');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toString().padStart(2, '0');
        }
    }, 16);
}

// Smooth reveal animation for sections
function initSectionReveals() {
    const sections = document.querySelectorAll('.mission-section, .values-section, .team-section, .tech-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Background gradient animation
function animateBackgroundGradient() {
    let hue = 210; // Starting blue hue
    
    setInterval(() => {
        hue = (hue + 0.5) % 360;
        document.body.style.background = `linear-gradient(135deg, 
            hsl(${hue}, 50%, 5%) 0%, 
            hsl(${(hue + 20) % 360}, 40%, 15%) 50%, 
            hsl(${(hue + 40) % 360}, 35%, 20%) 100%)`;
    }, 100);
}

// Social link ripple effect
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.width = '100%';
            ripple.style.height = '100%';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            link.style.position = 'relative';
            link.style.overflow = 'hidden';
            link.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Initialize all animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    handleScrollAnimations();
    animateSVGElements();
    initValueCards();
    initTeamCards();
    initTechFeatures();
    initSectionReveals();
    initSocialLinks();
     
 /* ==============================
   3D WORKFLOW INTERACTION + AUTO ROTATION
   ============================== */

const workflowGrid = document.querySelector('.workflow-grid');
const workflowCards = document.querySelectorAll('.workflow-card');

let angle = 0;
let autoRotate = true;

// Arrange cards in 3D flow arc
function positionCards() {
    const centerIndex = Math.floor(workflowCards.length / 2);

    workflowCards.forEach((card, index) => {
        const offset = index - centerIndex;
        const z = 220 - Math.abs(offset) * 120;
        const x = offset * 280;
        const rotateY = offset * -18;

        card.style.transform = `
            translateX(${x}px)
            translateZ(${z}px)
            rotateY(${rotateY}deg)
        `;

        card.style.opacity = offset === 0 ? '1' : '0.75';
        card.style.filter = offset === 0 ? 'brightness(1.15)' : 'brightness(0.85)';
    });
}

// Hover parallax effect on each card
workflowCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 14;
        const rotateY = (x - centerX) / 14;

        card.style.transform += ` rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });

    card.addEventListener('mouseleave', () => positionCards());
});

// Auto rotation animation
function animateFlow() {
    if (!autoRotate) return;
    angle += 0.015;
    workflowGrid.style.transform = `rotateY(${Math.sin(angle) * 18}deg)`;
    requestAnimationFrame(animateFlow);
}

// Pause rotation on hover
workflowGrid.addEventListener('mouseenter', () => autoRotate = false);
workflowGrid.addEventListener('mouseleave', () => {
    autoRotate = true;
    animateFlow();
});

// Initialize workflow
positionCards();
animateFlow();


    // Animate tech numbers
    const techNumbers = document.querySelectorAll('.tech-number');
    const techObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                const value = parseInt(number.textContent);
                number.textContent = '00';
                animateCounter(number, value, 1000);
                techObserver.unobserve(number);
            }
        });
    }, { threshold: 0.5 });
    
    techNumbers.forEach(num => techObserver.observe(num));
});

// Add CSS for ripple animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);