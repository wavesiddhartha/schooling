/**
 * Ultimate Alpine High School Interactive Experience
 * Premium JavaScript with advanced features and animations
 */

// Advanced Configuration
const CONFIG = {
    animations: {
        duration: 800,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        stagger: 100
    },
    particles: {
        count: 50,
        speed: 2,
        colors: ['#00F5FF', '#FF073A', '#BF00FF', '#39FF14']
    },
    performance: {
        throttleDelay: 16,
        debounceDelay: 300
    }
};

// Ultimate Navigation System
class UltimateNavigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.hamburger = document.querySelector('.hamburger');
        this.mobileMenu = document.querySelector('.nav-menu');
        this.scrollThreshold = 100;
        this.isScrolled = false;
        
        this.init();
    }
    
    init() {
        this.setupScrollEffect();
        this.setupActiveLink();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupNavAnimation();
    }
    
    setupScrollEffect() {
        let ticking = false;
        
        const updateNavbar = () => {
            const scrollY = window.scrollY;
            const shouldBeScrolled = scrollY > this.scrollThreshold;
            
            if (shouldBeScrolled !== this.isScrolled) {
                this.isScrolled = shouldBeScrolled;
                this.navbar.classList.toggle('scrolled', this.isScrolled);
                
                // Add parallax effect
                this.navbar.style.transform = `translateY(${Math.min(scrollY * 0.2, 20)}px)`;
            }
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        });
    }
    
    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        
        const updateActiveLink = () => {
            const scrollY = window.scrollY + 200;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.id;
                const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    this.navLinks.forEach(link => link.classList.remove('active'));
                    navLink?.classList.add('active');
                }
            });
        };
        
        window.addEventListener('scroll', this.throttle(updateActiveLink, CONFIG.performance.throttleDelay));
    }
    
    setupMobileMenu() {
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.mobileMenu.classList.toggle('active');
                this.hamburger.classList.toggle('active');
                
                // Animate hamburger bars
                const bars = this.hamburger.querySelectorAll('.bar');
                bars.forEach((bar, index) => {
                    bar.style.transform = this.hamburger.classList.contains('active') 
                        ? `rotate(${index === 0 ? 45 : index === 2 ? -45 : 0}deg) translate(${index === 1 ? '10px' : '0'}, 0)`
                        : 'none';
                });
            });
        }
    }
    
    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const target = document.getElementById(targetId);
                    
                    if (target) {
                        this.smoothScrollTo(target);
                        
                        // Close mobile menu if open
                        this.mobileMenu?.classList.remove('active');
                        this.hamburger?.classList.remove('active');
                    }
                }
            });
        });
    }
    
    setupNavAnimation() {
        // Staggered animation for nav links
        this.navLinks.forEach((link, index) => {
            link.style.animationDelay = `${index * 0.1}s`;
            link.classList.add('animate-in');
        });
    }
    
    smoothScrollTo(element) {
        const targetPosition = element.offsetTop - 100;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = this.easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        };
        
        requestAnimationFrame(animation);
    }
    
    easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    }
    
    throttle(func, limit) {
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
}

// Premium Particle System
class ParticleSystem {
    constructor(container = document.body) {
        this.container = container;
        this.particles = [];
        this.animationId = null;
        this.isActive = false;
        
        this.init();
    }
    
    init() {
        this.createParticles();
        this.startAnimation();
    }
    
    createParticles() {
        for (let i = 0; i < CONFIG.particles.count; i++) {
            const particle = this.createParticle();
            this.particles.push(particle);
            this.container.appendChild(particle.element);
        }
    }
    
    createParticle() {
        const element = document.createElement('div');
        element.classList.add('particle');
        
        const particle = {
            element,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * CONFIG.particles.speed,
            vy: (Math.random() - 0.5) * CONFIG.particles.speed,
            color: CONFIG.particles.colors[Math.floor(Math.random() * CONFIG.particles.colors.length)],
            opacity: Math.random() * 0.5 + 0.2,
            size: Math.random() * 4 + 2
        };
        
        element.style.cssText = `
            position: fixed;
            width: ${particle.size}px;
            height: ${particle.size}px;
            background: ${particle.color};
            opacity: ${particle.opacity};
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            box-shadow: 0 0 ${particle.size * 2}px ${particle.color};
        `;
        
        return particle;
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around screen edges
            if (particle.x > window.innerWidth) particle.x = 0;
            if (particle.x < 0) particle.x = window.innerWidth;
            if (particle.y > window.innerHeight) particle.y = 0;
            if (particle.y < 0) particle.y = window.innerHeight;
            
            // Apply position
            particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
            
            // Subtle opacity animation
            particle.opacity = Math.sin(Date.now() * 0.002 + particle.x * 0.01) * 0.3 + 0.4;
            particle.element.style.opacity = particle.opacity;
        });
    }
    
    startAnimation() {
        if (this.isActive) return;
        this.isActive = true;
        
        const animate = () => {
            if (!this.isActive) return;
            this.updateParticles();
            this.animationId = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    stopAnimation() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    toggle() {
        if (this.isActive) {
            this.stopAnimation();
        } else {
            this.startAnimation();
        }
    }
}

// Advanced Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.elements = [];
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.collectElements();
        this.observeElements();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: [0, 0.1, 0.5, 1],
            rootMargin: '0px 0px -100px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target, entry.intersectionRatio);
                } else {
                    this.resetElement(entry.target);
                }
            });
        }, options);
    }
    
    collectElements() {
        this.elements = [
            ...document.querySelectorAll('.card'),
            ...document.querySelectorAll('.feature-card'),
            ...document.querySelectorAll('.stat-card'),
            ...document.querySelectorAll('.testimonial-card'),
            ...document.querySelectorAll('.news-card'),
            ...document.querySelectorAll('.achievement-card'),
            ...document.querySelectorAll('.club-card'),
            ...document.querySelectorAll('.resource-card')
        ];
    }
    
    observeElements() {
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }
    
    animateElement(element, ratio) {
        const animationType = element.dataset.animation || 'fadeInUp';
        const delay = parseInt(element.dataset.delay) || 0;
        
        setTimeout(() => {
            element.classList.add('animate-in');
            
            // Apply specific animation based on type
            switch (animationType) {
                case 'fadeInLeft':
                    element.classList.add('animate-in-left');
                    break;
                case 'fadeInRight':
                    element.classList.add('animate-in-right');
                    break;
                case 'fadeInScale':
                    element.classList.add('animate-fade-scale');
                    break;
                default:
                    element.classList.add('animate-in');
            }
            
            // Add interactive hover effects
            this.addHoverEffects(element);
            
        }, delay);
    }
    
    resetElement(element) {
        // Optional: Reset animations when element leaves viewport
        // element.classList.remove('animate-in', 'animate-in-left', 'animate-in-right', 'animate-fade-scale');
    }
    
    addHoverEffects(element) {
        element.addEventListener('mouseenter', (e) => {
            e.target.style.transform = 'translateY(-8px) scale(1.02)';
            e.target.style.filter = 'brightness(1.1) saturate(1.2)';
        });
        
        element.addEventListener('mouseleave', (e) => {
            e.target.style.transform = '';
            e.target.style.filter = '';
        });
    }
}

// Interactive Statistics Counter
class StatisticsCounter {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.hasAnimated = false;
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCounters();
                    this.hasAnimated = true;
                }
            });
        });
        
        if (this.counters.length > 0) {
            observer.observe(this.counters[0].closest('.stats-section'));
        }
    }
    
    animateCounters() {
        this.counters.forEach((counter, index) => {
            const target = parseInt(counter.dataset.target) || 0;
            const duration = 2000 + (index * 200); // Staggered animation
            const startTime = performance.now();
            
            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentValue = Math.floor(easeOutQuart * target);
                
                counter.textContent = this.formatNumber(currentValue);
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    counter.textContent = this.formatNumber(target);
                    // Add completion effect
                    counter.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        counter.style.transform = '';
                    }, 200);
                }
            };
            
            // Delay start for staggered effect
            setTimeout(() => {
                requestAnimationFrame(animate);
            }, index * 100);
        });
    }
    
    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}

// Premium Testimonial Carousel
class TestimonialCarousel {
    constructor() {
        this.container = document.querySelector('.testimonials-slider');
        this.testimonials = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.nav-dot');
        this.currentSlide = 0;
        this.isAutoPlaying = true;
        this.autoPlayInterval = null;
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        this.setupEventListeners();
        this.startAutoPlay();
        this.setupSwipeGestures();
    }
    
    setupEventListeners() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
                this.pauseAutoPlay();
            });
        });
        
        // Pause on hover
        this.container.addEventListener('mouseenter', () => this.pauseAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlides();
        this.updateDots();
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
        this.updateSlides();
        this.updateDots();
    }
    
    updateSlides() {
        this.testimonials.forEach((slide, index) => {
            slide.classList.toggle('active', index === this.currentSlide);
            
            // Add smooth transition effect
            if (index === this.currentSlide) {
                slide.style.opacity = '1';
                slide.style.transform = 'translateX(0) scale(1)';
            } else {
                slide.style.opacity = '0';
                slide.style.transform = 'translateX(20px) scale(0.95)';
            }
        });
    }
    
    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }
    
    startAutoPlay() {
        if (this.autoPlayInterval) return;
        
        this.autoPlayInterval = setInterval(() => {
            if (this.isAutoPlaying) {
                this.nextSlide();
            }
        }, 5000);
    }
    
    pauseAutoPlay() {
        this.isAutoPlaying = false;
        setTimeout(() => {
            this.isAutoPlaying = true;
        }, 10000); // Resume after 10 seconds
    }
    
    setupSwipeGestures() {
        let startX = 0;
        let endX = 0;
        
        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.currentSlide = this.currentSlide === 0 ? this.testimonials.length - 1 : this.currentSlide - 1;
                    this.updateSlides();
                    this.updateDots();
                }
                this.pauseAutoPlay();
            }
        });
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            fps: 0,
            frameCount: 0,
            lastTime: performance.now()
        };
        
        if (process.env.NODE_ENV === 'development') {
            this.startMonitoring();
        }
    }
    
    startMonitoring() {
        const measureFPS = (currentTime) => {
            this.metrics.frameCount++;
            
            if (currentTime - this.metrics.lastTime >= 1000) {
                this.metrics.fps = this.metrics.frameCount;
                this.metrics.frameCount = 0;
                this.metrics.lastTime = currentTime;
                
                // Log performance metrics
                console.log(`FPS: ${this.metrics.fps}`);
                
                // Warn if performance is low
                if (this.metrics.fps < 30) {
                    console.warn('Low FPS detected. Consider optimizing animations.');
                }
            }
            
            requestAnimationFrame(measureFPS);
        };
        
        requestAnimationFrame(measureFPS);
    }
}

// Enhanced Theme System
class ThemeSystem {
    constructor() {
        this.currentTheme = 'vibrant';
        this.themes = {
            vibrant: {
                name: 'Vibrant',
                primaryColor: '#6C5CE7',
                secondaryColor: '#FF6B9D'
            },
            neon: {
                name: 'Neon',
                primaryColor: '#00F5FF',
                secondaryColor: '#FF073A'
            },
            cosmic: {
                name: 'Cosmic',
                primaryColor: '#667eea',
                secondaryColor: '#764ba2'
            }
        };
        
        this.init();
    }
    
    init() {
        this.loadSavedTheme();
        this.createThemeToggle();
    }
    
    loadSavedTheme() {
        const savedTheme = localStorage.getItem('alpine-theme');
        if (savedTheme && this.themes[savedTheme]) {
            this.setTheme(savedTheme);
        }
    }
    
    setTheme(themeName) {
        if (!this.themes[themeName]) return;
        
        this.currentTheme = themeName;
        const theme = this.themes[themeName];
        
        document.documentElement.style.setProperty('--theme-primary', theme.primaryColor);
        document.documentElement.style.setProperty('--theme-secondary', theme.secondaryColor);
        
        localStorage.setItem('alpine-theme', themeName);
        
        // Dispatch theme change event
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: theme }));
    }
    
    createThemeToggle() {
        // This could be expanded to include a UI theme selector
        const toggleButton = document.createElement('button');
        toggleButton.innerHTML = '🎨';
        toggleButton.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 1000;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            background: var(--gradient-primary);
            color: white;
            font-size: 20px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        `;
        
        toggleButton.addEventListener('click', () => {
            const themeNames = Object.keys(this.themes);
            const currentIndex = themeNames.indexOf(this.currentTheme);
            const nextIndex = (currentIndex + 1) % themeNames.length;
            this.setTheme(themeNames[nextIndex]);
            
            // Add click effect
            toggleButton.style.transform = 'scale(0.9)';
            setTimeout(() => {
                toggleButton.style.transform = '';
            }, 150);
        });
        
        document.body.appendChild(toggleButton);
    }
}

// Initialize all systems when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core systems
    const navigation = new UltimateNavigation();
    const scrollAnimations = new ScrollAnimations();
    const statisticsCounter = new StatisticsCounter();
    const testimonialCarousel = new TestimonialCarousel();
    const themeSystem = new ThemeSystem();
    
    // Initialize particle system (can be disabled for performance)
    let particleSystem = null;
    if (window.innerWidth > 768) { // Only on desktop
        particleSystem = new ParticleSystem();
    }
    
    // Initialize performance monitoring in development
    const performanceMonitor = new PerformanceMonitor();
    
    // Add global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Toggle particles with 'P' key
        if (e.key === 'p' && e.ctrlKey && particleSystem) {
            particleSystem.toggle();
        }
        
        // Toggle theme with 'T' key
        if (e.key === 't' && e.ctrlKey) {
            const themeNames = Object.keys(themeSystem.themes);
            const currentIndex = themeNames.indexOf(themeSystem.currentTheme);
            const nextIndex = (currentIndex + 1) % themeNames.length;
            themeSystem.setTheme(themeNames[nextIndex]);
        }
    });
    
    // Add loading screen fade out
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }, 1000);
    }
    
    // Add smooth page transitions
    document.querySelectorAll('a[href^="/"], a[href^="./"]').forEach(link => {
        link.addEventListener('click', (e) => {
            if (!e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                document.body.style.opacity = '0.7';
                setTimeout(() => {
                    window.location.href = link.href;
                }, 300);
            }
        });
    });
    
    console.log('🚀 Alpine High School Ultimate Experience Initialized!');
    console.log('💡 Press Ctrl+P to toggle particles, Ctrl+T to change theme');
});

// Global utility functions
window.AlpineHighSchool = {
    // Utility to add staggered animations to elements
    staggerAnimation: (elements, animationClass, delay = 100) => {
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add(animationClass);
            }, index * delay);
        });
    },
    
    // Utility to create floating elements
    createFloatingElement: (text, x, y, color = '#00F5FF') => {
        const element = document.createElement('div');
        element.textContent = text;
        element.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            color: ${color};
            font-weight: bold;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2s ease-out forwards;
        `;
        
        document.body.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, 2000);
        
        return element;
    }
};

// Add CSS for floating animation
const floatingCSS = `
@keyframes floatUp {
    0% {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
    100% {
        opacity: 0;
        transform: translateY(-100px) scale(1.2);
    }
}
`;

const style = document.createElement('style');
style.textContent = floatingCSS;
document.head.appendChild(style);