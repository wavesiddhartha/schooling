/**
 * Google Material Design 3 - Alpine High School
 * Premium Material UI components with smooth Google-style interactions
 */

class MaterialDesignSystem {
    constructor() {
        this.ripples = new Map();
        this.scrollController = new ScrollController();
        this.navigationController = new NavigationController();
        this.animationController = new AnimationController();
        this.init();
    }

    init() {
        this.setupRippleEffects();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupMaterialComponents();
        this.initializeProgressIndicator();
        console.log('🎨 Google Material Design System initialized');
    }

    setupRippleEffects() {
        // Add ripple effect to all interactive elements
        const rippleElements = document.querySelectorAll('.md-button, .md-nav-link, .md-chip, .md-list-item, .md-card');
        
        rippleElements.forEach(element => {
            element.classList.add('md-ripple');
            
            element.addEventListener('click', (e) => {
                this.createRipple(element, e);
            });
        });
    }

    createRipple(element, event) {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        // Remove existing ripple if any
        const existingRipple = element.querySelector('.material-ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        // Create new ripple
        const ripple = document.createElement('span');
        ripple.className = 'material-ripple';
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background-color: currentColor;
            border-radius: 50%;
            opacity: 0.12;
            transform: scale(0);
            animation: material-ripple 600ms cubic-bezier(0.2, 0, 0, 1);
            pointer-events: none;
            z-index: 1;
        `;

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    setupScrollEffects() {
        // Smooth scroll behavior for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('md-animate-in');
                        
                        // Stagger animations for grid items
                        if (entry.target.classList.contains('md-card')) {
                            const cards = Array.from(entry.target.parentElement.children);
                            const index = cards.indexOf(entry.target);
                            entry.target.style.animationDelay = `${index * 100}ms`;
                        }
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe all animatable elements
        document.querySelectorAll('.md-card, .md-list-item, .md-chip').forEach(el => {
            observer.observe(el);
        });
    }

    setupMaterialComponents() {
        this.setupTabs();
        this.setupFAB();
        this.setupCards();
        this.setupChips();
    }

    setupTabs() {
        const tabContainers = document.querySelectorAll('.md-tabs');
        
        tabContainers.forEach(container => {
            const tabs = container.querySelectorAll('.md-tab');
            const panels = container.querySelectorAll('.md-tab-panel');
            
            tabs.forEach((tab, index) => {
                tab.addEventListener('click', () => {
                    // Update active tab
                    tabs.forEach(t => t.classList.remove('active'));
                    panels.forEach(p => p.classList.remove('active'));
                    
                    tab.classList.add('active');
                    if (panels[index]) {
                        panels[index].classList.add('active');
                    }
                });
            });
        });
    }

    setupFAB() {
        const fabs = document.querySelectorAll('.md-fab');
        
        fabs.forEach(fab => {
            // Add smooth scale animation on interaction
            fab.addEventListener('mousedown', () => {
                fab.style.transform = 'scale(0.95)';
            });
            
            fab.addEventListener('mouseup', () => {
                fab.style.transform = 'scale(1)';
            });
            
            fab.addEventListener('mouseleave', () => {
                fab.style.transform = 'scale(1)';
            });
        });
    }

    setupCards() {
        const cards = document.querySelectorAll('.md-card');
        
        cards.forEach(card => {
            // Add subtle hover animation
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-2px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }

    setupChips() {
        const chips = document.querySelectorAll('.md-chip[data-selectable]');
        
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chip.classList.toggle('selected');
            });
        });
    }

    initializeProgressIndicator() {
        // Create scroll progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'md-scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, var(--md-primary), var(--md-tertiary));
            z-index: 1001;
            transition: width 0.1s cubic-bezier(0.2, 0, 0, 1);
        `;
        document.body.appendChild(progressBar);

        // Update progress on scroll
        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = `${scrollPercent}%`;
        });
    }
}

class ScrollController {
    constructor() {
        this.scrollY = 0;
        this.init();
    }

    init() {
        let ticking = false;
        
        const updateScroll = () => {
            this.scrollY = window.scrollY;
            this.updateNavigation();
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScroll);
                ticking = true;
            }
        });
    }

    updateNavigation() {
        const navbar = document.querySelector('.md-navigation-bar');
        if (navbar) {
            if (this.scrollY > 64) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }
}

class NavigationController {
    constructor() {
        this.activeSection = '';
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupSectionHighlighting();
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.md-hamburger');
        const mobileMenu = document.querySelector('.md-mobile-menu');
        
        if (hamburger && mobileMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                mobileMenu.classList.toggle('active');
            });
        }
    }

    setupSectionHighlighting() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.md-nav-link[href^="#"]');
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
                        const id = entry.target.id;
                        
                        // Update active nav link
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            },
            {
                threshold: [0.3, 0.7],
                rootMargin: '-20% 0px -20% 0px'
            }
        );

        sections.forEach(section => observer.observe(section));
    }
}

class AnimationController {
    constructor() {
        this.animations = new Map();
        this.init();
    }

    init() {
        this.setupCounterAnimations();
        this.setupParallaxEffects();
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('.md-counter');
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.target) || 0;
        const duration = parseInt(element.dataset.duration) || 2000;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOutCubic * target);
            
            element.textContent = this.formatNumber(current);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = this.formatNumber(target);
            }
        };
        
        requestAnimationFrame(animate);
    }

    formatNumber(num) {
        return num.toLocaleString();
    }

    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.md-parallax');
        
        if (parallaxElements.length === 0) return;
        
        let ticking = false;
        
        const updateParallax = () => {
            const scrollY = window.scrollY;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.dataset.speed) || 0.5;
                const yPos = -(scrollY * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }
}

// Material Design Utilities
class MaterialUtils {
    static createSnackbar(message, duration = 4000) {
        const snackbar = document.createElement('div');
        snackbar.className = 'md-snackbar';
        snackbar.textContent = message;
        snackbar.style.cssText = `
            position: fixed;
            bottom: 16px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background-color: var(--md-surface-container-high);
            color: var(--md-on-surface);
            padding: 14px 16px;
            border-radius: 4px;
            font: var(--md-body-medium);
            box-shadow: var(--md-elevation-3);
            z-index: 1000;
            transition: transform 300ms cubic-bezier(0.2, 0, 0, 1);
        `;
        
        document.body.appendChild(snackbar);
        
        // Animate in
        requestAnimationFrame(() => {
            snackbar.style.transform = 'translateX(-50%) translateY(0)';
        });
        
        // Auto remove
        setTimeout(() => {
            snackbar.style.transform = 'translateX(-50%) translateY(100px)';
            setTimeout(() => snackbar.remove(), 300);
        }, duration);
        
        return snackbar;
    }
    
    static createDialog(title, content, actions = []) {
        const overlay = document.createElement('div');
        overlay.className = 'md-dialog-overlay';
        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            background-color: rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1001;
            opacity: 0;
            transition: opacity 300ms cubic-bezier(0.2, 0, 0, 1);
        `;
        
        const dialog = document.createElement('div');
        dialog.className = 'md-dialog';
        dialog.style.cssText = `
            background-color: var(--md-surface-container-high);
            border-radius: 28px;
            padding: 24px;
            max-width: 400px;
            min-width: 280px;
            box-shadow: var(--md-elevation-5);
            transform: scale(0.8);
            transition: transform 300ms cubic-bezier(0.2, 0, 0, 1);
        `;
        
        const dialogTitle = document.createElement('h2');
        dialogTitle.textContent = title;
        dialogTitle.style.cssText = `
            font: var(--md-headline-small);
            color: var(--md-on-surface);
            margin: 0 0 16px 0;
        `;
        
        const dialogContent = document.createElement('div');
        dialogContent.innerHTML = content;
        dialogContent.style.cssText = `
            font: var(--md-body-medium);
            color: var(--md-on-surface-variant);
            margin-bottom: 24px;
        `;
        
        const dialogActions = document.createElement('div');
        dialogActions.style.cssText = `
            display: flex;
            gap: 8px;
            justify-content: flex-end;
        `;
        
        actions.forEach(action => {
            const button = document.createElement('button');
            button.className = 'md-button md-button-text';
            button.textContent = action.text;
            button.onclick = () => {
                action.handler && action.handler();
                this.closeDialog(overlay);
            };
            dialogActions.appendChild(button);
        });
        
        dialog.appendChild(dialogTitle);
        dialog.appendChild(dialogContent);
        dialog.appendChild(dialogActions);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        
        // Animate in
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            dialog.style.transform = 'scale(1)';
        });
        
        // Close on overlay click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeDialog(overlay);
            }
        });
        
        return overlay;
    }
    
    static closeDialog(overlay) {
        const dialog = overlay.querySelector('.md-dialog');
        overlay.style.opacity = '0';
        dialog.style.transform = 'scale(0.8)';
        setTimeout(() => overlay.remove(), 300);
    }
}

// Add required CSS animations
const materialAnimations = `
@keyframes material-ripple {
    0% {
        transform: scale(0);
        opacity: 0.12;
    }
    100% {
        transform: scale(1);
        opacity: 0;
    }
}
`;

// Inject animations
const style = document.createElement('style');
style.textContent = materialAnimations;
document.head.appendChild(style);

// Initialize Material Design System
document.addEventListener('DOMContentLoaded', () => {
    window.materialDesign = new MaterialDesignSystem();
    
    // Add smooth page load animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 400ms cubic-bezier(0.2, 0, 0, 1)';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any open dialogs
            document.querySelectorAll('.md-dialog-overlay').forEach(dialog => {
                MaterialUtils.closeDialog(dialog);
            });
        }
    });
});

// Export utilities for global use
window.MaterialUtils = MaterialUtils;