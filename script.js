// NexusIQ Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all interactive features
    initSmoothScrolling();
    initAnimations();
    initDashboardAnimation();
    initLogoCarousel();
    initTestimonialAutoPlay();
    initScrollEffects();
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Initialize scroll-triggered animations
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.capability-card, .pricing-card, .testimonial-card');
        animateElements.forEach(el => observer.observe(el));
    }
    
    // Dashboard chart animation
    function initDashboardAnimation() {
        const chartBars = document.querySelectorAll('.chart-bar');
        const metrics = document.querySelectorAll('.metric');
        
        // Animate chart bars on scroll into view
        const chartObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    chartBars.forEach((bar, index) => {
                        setTimeout(() => {
                            bar.style.height = bar.style.height;
                            bar.style.opacity = '1';
                        }, index * 200);
                    });
                    
                    metrics.forEach((metric, index) => {
                        setTimeout(() => {
                            metric.style.opacity = '1';
                            metric.style.transform = 'translateY(0)';
                        }, index * 300);
                    });
                }
            });
        }, { threshold: 0.5 });
        
        const dashboardPreview = document.querySelector('.dashboard-preview');
        if (dashboardPreview) {
            chartObserver.observe(dashboardPreview);
        }
        
        // Add initial styles for animation
        chartBars.forEach(bar => {
            bar.style.opacity = '0';
            bar.style.transition = 'height 0.8s ease, opacity 0.5s ease';
        });
        
        metrics.forEach(metric => {
            metric.style.opacity = '0';
            metric.style.transform = 'translateY(20px)';
            metric.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
    }
    
    // Logo carousel animation
    function initLogoCarousel() {
        const logoItems = document.querySelectorAll('.logo-item');
        
        logoItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
            item.classList.add('fade-in-up');
        });
    }
    
    // Testimonial carousel auto-play
    function initTestimonialAutoPlay() {
        const carousel = document.getElementById('testimonialCarousel');
        if (carousel) {
            const carouselInstance = new bootstrap.Carousel(carousel, {
                interval: 5000,
                pause: 'hover'
            });
            
            // Pause auto-play when user interacts
            carousel.addEventListener('mouseenter', () => {
                carouselInstance.pause();
            });
            
            carousel.addEventListener('mouseleave', () => {
                carouselInstance.cycle();
            });
        }
    }
    
    // Scroll effects for enhanced UX
    function initScrollEffects() {
        let lastScrollTop = 0;
        const navbar = document.querySelector('.navbar');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Navbar background effect
            if (scrollTop > 100) {
                navbar.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.backgroundColor = 'var(--dark-slate)';
                navbar.style.backdropFilter = 'none';
            }
            
            // Parallax effect for hero section
            const heroSection = document.querySelector('.hero-section');
            if (heroSection) {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                heroSection.style.transform = `translateY(${rate}px)`;
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Tab content animations
    const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
    tabButtons.forEach(button => {
        button.addEventListener('shown.bs.tab', function(e) {
            const targetTab = document.querySelector(e.target.getAttribute('data-bs-target'));
            if (targetTab) {
                targetTab.style.opacity = '0';
                targetTab.style.transform = 'translateX(20px)';
                
                setTimeout(() => {
                    targetTab.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    targetTab.style.opacity = '1';
                    targetTab.style.transform = 'translateX(0)';
                }, 50);
            }
        });
    });
    
    // Pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // Form validation for demo button (placeholder)
    const demoButton = document.querySelector('.btn-primary');
    if (demoButton) {
        demoButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show demo modal or redirect (placeholder)
            showNotification('Demo feature coming soon!', 'info');
        });
    }
    
    // Utility function to show notifications
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--cyan);
            color: var(--darker-slate);
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 255, 255, 0.3);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }
    
    // Performance optimization: Lazy load images and heavy content
    if ('IntersectionObserver' in window) {
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Load any lazy content here
                    entry.target.classList.add('loaded');
                }
            });
        });
        
        // Observe elements that might need lazy loading
        const lazyElements = document.querySelectorAll('.use-case-visual');
        lazyElements.forEach(el => lazyObserver.observe(el));
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-in {
            animation: slideInUp 0.6s ease-out forwards;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background-color 0.3s ease;
        }
        
        .notification-close:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }
    `;
    
    document.head.appendChild(style);
    
    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
    
    // Console welcome message
    console.log(`
    🚀 NexusIQ Landing Page Loaded Successfully!
    
    Features:
    ✅ Smooth scrolling navigation
    ✅ Interactive dashboard preview
    ✅ Animated elements on scroll
    ✅ Responsive design
    ✅ Modern UI/UX
    
    Developed by RiverTheme
    `);
});
