// Modern MIT-Inspired JavaScript for Alpine High School

// Modern utility functions
const utils = {
    // Throttle function for performance
    throttle: (func, limit) => {
        let lastFunc;
        let lastRan;
        return function() {
            const context = this;
            const args = arguments;
            if (!lastRan) {
                func.apply(context, args);
                lastRan = Date.now();
            } else {
                clearTimeout(lastFunc);
                lastFunc = setTimeout(function() {
                    if ((Date.now() - lastRan) >= limit) {
                        func.apply(context, args);
                        lastRan = Date.now();
                    }
                }, limit - (Date.now() - lastRan));
            }
        }
    },
    
    // Debounce function
    debounce: (func, wait, immediate) => {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },
    
    // Modern intersection observer
    createObserver: (callback, options = {}) => {
        const defaultOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        return new IntersectionObserver(callback, { ...defaultOptions, ...options });
    }
};

// Modern Navigation System
class ModernNavigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isMenuOpen = false;
        this.lastScrollY = window.scrollY;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupSmoothScrolling();
    }
    
    setupEventListeners() {
        // Hamburger menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }
        
        // Close menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) this.toggleMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && !this.navbar.contains(e.target)) {
                this.toggleMenu();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', utils.throttle(() => {
            if (window.innerWidth > 768 && this.isMenuOpen) {
                this.toggleMenu();
            }
        }, 250));
    }
    
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        this.hamburger.classList.toggle('active', this.isMenuOpen);
        this.navMenu.classList.toggle('active', this.isMenuOpen);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        
        // Add stagger animation to menu items
        if (this.isMenuOpen) {
            this.navLinks.forEach((link, index) => {
                link.style.transitionDelay = `${index * 0.1}s`;
            });
        } else {
            this.navLinks.forEach(link => {
                link.style.transitionDelay = '0s';
            });
        }
    }
    
    setupScrollEffects() {
        const scrollHandler = utils.throttle(() => {
            const currentScrollY = window.scrollY;
            
            // Add scrolled class for backdrop blur effect
            if (currentScrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            // Hide/show navbar on scroll (only on mobile)
            if (window.innerWidth <= 768) {
                if (currentScrollY > this.lastScrollY && currentScrollY > 200 && !this.isMenuOpen) {
                    this.navbar.style.transform = 'translateY(-100%)';
                } else {
                    this.navbar.style.transform = 'translateY(0)';
                }
            }
            
            this.lastScrollY = currentScrollY;
        }, 10);
        
        window.addEventListener('scroll', scrollHandler);
    }
    
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerOffset = this.navbar.offsetHeight + 20;
                    const elementPosition = target.offsetTop;
                    const offsetPosition = elementPosition - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Modern Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = [];
        this.init();
    }
    
    init() {
        this.setupScrollReveal();
        this.setupParallaxEffects();
        this.setupCounterAnimations();
    }
    
    setupScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal');
        
        const revealObserver = utils.createObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        
        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
        
        // Auto-add scroll reveal to common elements
        const autoRevealSelectors = [
            '.card',
            '.section-header',
            '.hero-content',
            '.hero-visual'
        ];
        
        autoRevealSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                if (!el.classList.contains('scroll-reveal')) {
                    el.classList.add('scroll-reveal');
                    revealObserver.observe(el);
                }
            });
        });
    }
    
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        if (parallaxElements.length === 0) return;
        
        const parallaxHandler = utils.throttle(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }, 10);
        
        window.addEventListener('scroll', parallaxHandler);
    }
    
    setupCounterAnimations() {
        const counters = document.querySelectorAll('[data-counter]');
        
        const counterObserver = utils.createObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = parseInt(element.dataset.duration) || 2000;
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Modern Form Handler
class ModernForms {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }
    
    init() {
        this.setupFormValidation();
        this.setupFormAnimations();
    }
    
    setupFormValidation() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
            
            // Real-time validation
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', utils.debounce(() => this.validateField(input), 300));
            });
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        let isValid = true;
        let message = '';
        
        // Remove existing validation classes
        field.classList.remove('valid', 'invalid');
        this.removeErrorMessage(field);
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'This field is required';
        }
        
        // Email validation
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }
        }
        
        // Phone validation
        if (type === 'tel' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                message = 'Please enter a valid phone number';
            }
        }
        
        // Apply validation classes
        field.classList.add(isValid ? 'valid' : 'invalid');
        
        if (!isValid) {
            this.showErrorMessage(field, message);
        }
        
        return isValid;
    }
    
    showErrorMessage(field, message) {
        const errorEl = document.createElement('div');
        errorEl.className = 'field-error';
        errorEl.textContent = message;
        errorEl.style.cssText = `
            color: var(--accent-red, #ef4444);
            font-size: 0.875rem;
            margin-top: 0.25rem;
            animation: slideDown 0.3s ease-out;
        `;
        
        field.parentNode.appendChild(errorEl);
    }
    
    removeErrorMessage(field) {
        const errorEl = field.parentNode.querySelector('.field-error');
        if (errorEl) {
            errorEl.remove();
        }
    }
    
    handleFormSubmit(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            this.showNotification('Please correct the errors below', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            this.showNotification('Thank you! Your message has been sent successfully.', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Remove validation classes
            inputs.forEach(input => {
                input.classList.remove('valid', 'invalid');
                this.removeErrorMessage(input);
            });
        }, 1500);
    }
    
    setupFormAnimations() {
        // Floating label animation
        const floatingLabels = document.querySelectorAll('.floating-label');
        
        floatingLabels.forEach(container => {
            const input = container.querySelector('input, textarea');
            const label = container.querySelector('label');
            
            if (!input || !label) return;
            
            const handleFocus = () => {
                container.classList.add('focused');
            };
            
            const handleBlur = () => {
                if (!input.value) {
                    container.classList.remove('focused');
                }
            };
            
            input.addEventListener('focus', handleFocus);
            input.addEventListener('blur', handleBlur);
            
            // Check initial state
            if (input.value) {
                container.classList.add('focused');
            }
        });
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(notif => notif.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const colors = {
            success: 'var(--accent-green, #10b981)',
            error: 'var(--accent-red, #ef4444)',
            info: 'var(--accent-blue, #0066cc)'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '⚠' : 'ℹ'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: var(--shadow-xl);
            z-index: 9999;
            transform: translateX(400px);
            transition: transform 0.3s ease-out;
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.75rem;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.25rem;
            cursor: pointer;
            margin-left: auto;
            opacity: 0.8;
            transition: opacity 0.2s;
        `;
        
        closeBtn.addEventListener('mouseover', () => closeBtn.style.opacity = '1');
        closeBtn.addEventListener('mouseout', () => closeBtn.style.opacity = '0.8');
        
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto remove
        const autoRemove = setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);
        
        // Manual close
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeNotification(notification);
        });
    }
    
    removeNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }
}

// Modern Tab System
class ModernTabs {
    constructor() {
        this.tabGroups = document.querySelectorAll('[data-tabs]');
        this.init();
    }
    
    init() {
        this.tabGroups.forEach(group => this.setupTabGroup(group));
    }
    
    setupTabGroup(group) {
        const buttons = group.querySelectorAll('[data-tab-button]');
        const contents = group.querySelectorAll('[data-tab-content]');
        
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const target = button.dataset.tabButton;
                
                // Update buttons
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update contents
                contents.forEach(content => {
                    content.classList.remove('active');
                    if (content.dataset.tabContent === target) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
}

// Modern Carousel/Slider
class ModernCarousel {
    constructor(element) {
        this.carousel = element;
        this.slides = element.querySelectorAll('.carousel-slide');
        this.prevBtn = element.querySelector('.carousel-prev');
        this.nextBtn = element.querySelector('.carousel-next');
        this.indicators = element.querySelector('.carousel-indicators');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = parseInt(element.dataset.autoplay) || 5000;
        
        this.init();
    }
    
    init() {
        this.createIndicators();
        this.setupEventListeners();
        this.showSlide(0);
        
        if (this.autoPlayDelay > 0) {
            this.startAutoPlay();
        }
    }
    
    createIndicators() {
        if (!this.indicators || this.slides.length <= 1) return;
        
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => this.goToSlide(index));
            this.indicators.appendChild(dot);
        });
    }
    
    setupEventListeners() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Keyboard navigation
        this.carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Pause autoplay on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Touch/swipe support
        this.setupTouchEvents();
    }
    
    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        
        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.carousel.addEventListener('touchmove', (e) => {
            e.preventDefault();
        });
        
        this.carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
        });
    }
    
    showSlide(index) {
        // Hide all slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        
        // Show current slide
        this.slides[index].classList.add('active');
        
        // Update indicators
        const dots = this.indicators?.querySelectorAll('.carousel-dot');
        if (dots) {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index]?.classList.add('active');
        }
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    }
    
    previousSlide() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prev);
    }
    
    goToSlide(index) {
        this.showSlide(index);
        this.resetAutoPlay();
    }
    
    startAutoPlay() {
        if (this.autoPlayDelay > 0 && this.slides.length > 1) {
            this.autoPlayInterval = setInterval(() => {
                this.nextSlide();
            }, this.autoPlayDelay);
        }
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Modern Loading System
class ModernLoader {
    constructor() {
        this.createLoader();
    }
    
    createLoader() {
        const loader = document.createElement('div');
        loader.className = 'loading';
        loader.innerHTML = `
            <div class="loading-spinner"></div>
        `;
        document.body.appendChild(loader);
        
        // Hide loader when page is loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 500);
        });
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.init();
    }
    
    init() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            
            if (loadTime > 3000) {
                console.warn('Page load time is slow:', loadTime + 'ms');
            }
        });
        
        // Monitor scroll performance
        let scrollCount = 0;
        const scrollHandler = utils.throttle(() => {
            scrollCount++;
        }, 100);
        
        window.addEventListener('scroll', scrollHandler);
        
        // Monitor memory usage (if available)
        if (performance.memory) {
            setInterval(() => {
                const memory = performance.memory;
                const memoryUsage = memory.usedJSHeapSize / memory.jsHeapSizeLimit;
                
                if (memoryUsage > 0.9) {
                    console.warn('High memory usage detected:', memoryUsage * 100 + '%');
                }
            }, 30000);
        }
    }
}

// Initialize all systems when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core systems
    new ModernNavigation();
    new ScrollAnimations();
    new ModernForms();
    new ModernTabs();
    new PerformanceMonitor();
    
    // Initialize carousels
    document.querySelectorAll('.carousel').forEach(carousel => {
        new ModernCarousel(carousel);
    });
    
    // Initialize loader
    if (document.readyState === 'loading') {
        new ModernLoader();
    }
    
    // Global functions for backward compatibility
    window.showTab = (tabName) => {
        const button = document.querySelector(`[data-tab-button="${tabName}"]`);
        if (button) button.click();
    };
    
    window.showResourceTab = (tabName) => {
        const button = document.querySelector(`[data-tab-button="${tabName}"]`);
        if (button) button.click();
    };
    
    window.currentSlide = (index) => {
        const carousel = document.querySelector('.carousel');
        if (carousel && carousel.carouselInstance) {
            carousel.carouselInstance.goToSlide(index - 1);
        }
    };
    
    window.toggleFAQ = (element) => {
        const answer = element.nextElementSibling;
        const toggle = element.querySelector('.faq-toggle');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-question').forEach(question => {
            if (question !== element) {
                question.classList.remove('active');
                question.nextElementSibling.classList.remove('active');
                question.querySelector('.faq-toggle').textContent = '+';
            }
        });
        
        // Toggle current FAQ
        element.classList.toggle('active');
        answer.classList.toggle('active');
        toggle.textContent = element.classList.contains('active') ? '×' : '+';
    };
    
    console.log('🎓 Alpine High School - Modern systems initialized');
});

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ModernNavigation,
        ScrollAnimations,
        ModernForms,
        ModernTabs,
        ModernCarousel,
        utils
    };
}