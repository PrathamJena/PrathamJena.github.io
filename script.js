// ===================================
// CYBERPUNK PORTFOLIO - JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    handleNavbarScroll();
    handleMobileMenu();
    handleThemeToggle();
    handleSmoothScroll();
    handleContactForm();
    animateSkillIcons();
    scrollReveal();
});

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        const duration = Math.random() * 20 + 10;
        particle.style.animationDuration = duration + 's';
        const delay = Math.random() * 5;
        particle.style.animationDelay = delay + 's';
        particle.style.position = 'absolute';
        particle.style.background = 'rgba(176, 38, 255, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = '0 0 10px rgba(176, 38, 255, 0.5)';
        particle.style.animation = 'float ' + duration + 's ease-in-out infinite';
        particlesContainer.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translate(0, 0); opacity: 0.3; }
            25% { transform: translate(20px, -30px); opacity: 0.7; }
            50% { transform: translate(-20px, -60px); opacity: 1; }
            75% { transform: translate(30px, -30px); opacity: 0.7; }
        }
    `;
    document.head.appendChild(style);
}

function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function handleMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function handleThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('theme-alt');
        if (document.body.classList.contains('theme-alt')) {
            themeIcon.textContent = '🌊';
        } else {
            themeIcon.textContent = '⚡';
        }
    });
}

function handleSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });
    
    const heroButtons = document.querySelectorAll('.hero-buttons a');
    heroButtons.forEach(button => {
        if (button.getAttribute('href').startsWith('#')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            });
        }
    });
}

function handleContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Button loading state
        btnText.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                showNotification('✅ Message sent! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                const data = await response.json();
                const errorMsg = data?.errors?.map(e => e.message).join(', ') || 'Something went wrong.';
                showNotification('❌ ' + errorMsg, 'error');
            }
        } catch (err) {
            showNotification('❌ Network error. Please try again.', 'error');
        }

        // Restore button
        btnText.textContent = 'Send Message';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 2rem';
    notification.style.background = type === 'success' ? 
        'linear-gradient(135deg, #39ff14 0%, #00f0ff 100%)' : 
        'linear-gradient(135deg, #ff0080 0%, #b026ff 100%)';
    notification.style.color = '#0a0a0f';
    notification.style.borderRadius = '8px';
    notification.style.boxShadow = '0 0 20px rgba(0, 240, 255, 0.5)';
    notification.style.zIndex = '10000';
    notification.style.fontWeight = '600';
    notification.style.animation = 'slideInRight 0.5s ease-out';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

function animateSkillIcons() {
    const skillCards = document.querySelectorAll('.skill-icon-card');
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

function scrollReveal() {
    const reveals = document.querySelectorAll('.about-card, .project-card, .timeline-item');
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    reveals.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    .nav-link.active { color: var(--color-primary); }
    .nav-link.active::after { width: 100%; }
`;
document.head.appendChild(style);

console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #ff0080; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with ❤️ by Pratham Jena', 'color: #00f0ff; font-size: 14px;');