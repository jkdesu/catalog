// ===========================
// VISUAL CULTURE GARDEN
// Main JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    initializeGarden();
});

// Initialize main interactions
function initializeGarden() {
    // Add cursor effects
    initCursorEffect();
    
    // Add card interactions
    initCardInteractions();
    
    // Add scroll animations
    initScrollAnimations();
    
    console.log('🌱 Visual Culture Garden initialized');
}

// Custom cursor effect for desktop
function initCursorEffect() {
    if (window.innerWidth < 768) return; // Skip on mobile
    
    const cards = document.querySelectorAll('.garden-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// Card interaction effects
function initCardInteractions() {
    const cards = document.querySelectorAll('.garden-card');
    
    cards.forEach((card, index) => {
        // Add entrance animation on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(card);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
}

// Page transition effect
function initPageTransition() {
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only animate internal links
            if (href && href.includes('.html')) {
                e.preventDefault();
                
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.3s ease';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
}

// Add smooth reveal on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Export for use in entry pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeGarden,
        initScrollAnimations
    };
}

