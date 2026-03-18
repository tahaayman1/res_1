/* =====================================================
   LA FAMILIA - ULTRA CINEMATIC JAVASCRIPT
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    CustomCursor.init();
    Preloader.init();
    Navigation.init();
    HeroSlider.init();
    ScrollReveal.init();
    MenuTabs.init();
    Gallery.init();
    SmoothScroll.init();
});

/* =====================================================
   CUSTOM CURSOR
   ===================================================== */
const CustomCursor = {
    init() {
        this.cursor = document.querySelector('.cursor');
        this.follower = document.querySelector('.cursor-follower');
        
        if (!this.cursor || !this.follower) return;
        
        // Check if touch device
        if ('ontouchstart' in window) {
            this.cursor.style.display = 'none';
            this.follower.style.display = 'none';
            return;
        }
        
        this.cursorX = 0;
        this.cursorY = 0;
        this.followerX = 0;
        this.followerY = 0;
        
        this.bindEvents();
        this.animate();
    },
    
    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.cursorX = e.clientX;
            this.cursorY = e.clientY;
        });
        
        // Hover effects on interactive elements
        const hoverElements = document.querySelectorAll('a, button, .menu-card, .gallery-item, .service-card');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.follower.classList.add('hover');
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.follower.classList.remove('hover');
            });
        });
    },
    
    animate() {
        // Smooth follow for cursor
        this.cursor.style.left = this.cursorX + 'px';
        this.cursor.style.top = this.cursorY + 'px';
        
        // Delayed follow for follower
        this.followerX += (this.cursorX - this.followerX) * 0.1;
        this.followerY += (this.cursorY - this.followerY) * 0.1;
        
        this.follower.style.left = this.followerX + 'px';
        this.follower.style.top = this.followerY + 'px';
        
        requestAnimationFrame(() => this.animate());
    }
};

/* =====================================================
   PRELOADER
   ===================================================== */
const Preloader = {
    init() {
        this.preloader = document.querySelector('.preloader');
        this.counter = document.querySelector('.preloader-counter');
        this.count = 0;
        
        this.animateCounter();
    },
    
    animateCounter() {
        const interval = setInterval(() => {
            this.count += Math.floor(Math.random() * 10) + 1;
            
            if (this.count >= 100) {
                this.count = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    this.preloader.classList.add('hidden');
                    document.body.classList.remove('no-scroll');
                }, 500);
            }
            
            if (this.counter) {
                this.counter.textContent = this.count + '%';
            }
        }, 50);
        
        // Fallback
        setTimeout(() => {
            this.preloader.classList.add('hidden');
            document.body.classList.remove('no-scroll');
        }, 4000);
    }
};

/* =====================================================
   NAVIGATION
   ===================================================== */
const Navigation = {
    init() {
        this.nav = document.querySelector('.nav');
        this.toggle = document.querySelector('.nav-toggle');
        this.mobileMenu = document.querySelector('.mobile-menu');
        this.mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');
        
        this.bindEvents();
        this.handleScroll();
    },
    
    bindEvents() {
        // Scroll handler
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Mobile menu toggle
        if (this.toggle) {
            this.toggle.addEventListener('click', () => this.toggleMenu());
        }
        
        // Close menu on link click
        this.mobileLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    },
    
    handleScroll() {
        if (window.scrollY > 100) {
            this.nav.classList.add('scrolled');
        } else {
            this.nav.classList.remove('scrolled');
        }
    },
    
    toggleMenu() {
        this.toggle.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    },
    
    closeMenu() {
        this.toggle.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
};

/* =====================================================
   HERO SLIDER WITH KEN BURNS EFFECT
   ===================================================== */
const HeroSlider = {
    init() {
        this.slides = document.querySelectorAll('.hero-slide');
        this.currentIndex = 0;
        this.interval = null;
        
        if (this.slides.length > 1) {
            this.startSlider();
        }
    },
    
    startSlider() {
        this.interval = setInterval(() => this.nextSlide(), 6000);
    },
    
    nextSlide() {
        // Remove active from current
        this.slides[this.currentIndex].classList.remove('active');
        
        // Move to next
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        
        // Add active to new slide
        this.slides[this.currentIndex].classList.add('active');
    }
};

/* =====================================================
   SCROLL REVEAL ANIMATIONS
   ===================================================== */
const ScrollReveal = {
    init() {
        this.elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-img');
        
        // Create Intersection Observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all elements
        this.elements.forEach(el => this.observer.observe(el));
    }
};

/* =====================================================
   MENU TABS
   ===================================================== */
const MenuTabs = {
    init() {
        this.tabs = document.querySelectorAll('.menu-tab');
        this.categories = document.querySelectorAll('.menu-category');
        
        this.bindEvents();
    },
    
    bindEvents() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.dataset.category;
                this.switchTab(tab, category);
            });
        });
    },
    
    switchTab(activeTab, category) {
        // Update tabs
        this.tabs.forEach(tab => tab.classList.remove('active'));
        activeTab.classList.add('active');
        
        // Update categories
        this.categories.forEach(cat => {
            cat.classList.remove('active');
            if (cat.id === `cat-${category}`) {
                cat.classList.add('active');
            }
        });
    }
};

/* =====================================================
   GALLERY WITH LIGHTBOX
   ===================================================== */
const Gallery = {
    init() {
        this.items = document.querySelectorAll('.gallery-item');
        this.lightbox = document.querySelector('.lightbox');
        this.lightboxImg = document.querySelector('.lightbox-img');
        this.lightboxClose = document.querySelector('.lightbox-close');
        this.lightboxPrev = document.querySelector('.lightbox-nav.prev');
        this.lightboxNext = document.querySelector('.lightbox-nav.next');
        
        this.currentLightboxIndex = 0;
        this.images = [];
        
        if (this.items.length === 0) return;
        
        this.collectImages();
        this.bindEvents();
    },
    
    collectImages() {
        this.items.forEach(item => {
            const img = item.querySelector('img');
            if (img) {
                this.images.push(img.src);
            }
        });
    },
    
    bindEvents() {
        // Click on gallery items to open lightbox
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => this.openLightbox(index));
        });
        
        // Lightbox close button
        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        }
        
        // Lightbox navigation
        if (this.lightboxPrev) {
            this.lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                this.navigateLightbox(-1);
            });
        }
        
        if (this.lightboxNext) {
            this.lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                this.navigateLightbox(1);
            });
        }
        
        // Close lightbox on backdrop click
        if (this.lightbox) {
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.closeLightbox();
                }
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox || !this.lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') this.closeLightbox();
            if (e.key === 'ArrowLeft') this.navigateLightbox(-1);
            if (e.key === 'ArrowRight') this.navigateLightbox(1);
        });
    },
    
    openLightbox(index) {
        if (!this.lightbox || this.images.length === 0) return;
        
        this.currentLightboxIndex = index;
        this.updateLightboxImage();
        this.lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    closeLightbox() {
        if (!this.lightbox) return;
        
        this.lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    },
    
    navigateLightbox(direction) {
        this.currentLightboxIndex = (this.currentLightboxIndex + direction + this.images.length) % this.images.length;
        this.updateLightboxImage();
    },
    
    updateLightboxImage() {
        if (this.lightboxImg && this.images[this.currentLightboxIndex]) {
            this.lightboxImg.src = this.images[this.currentLightboxIndex];
        }
    }
};

/* =====================================================
   SMOOTH SCROLL
   ===================================================== */
const SmoothScroll = {
    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

/* =====================================================
   PARALLAX EFFECT ON SCROLL
   ===================================================== */
const Parallax = {
    init() {
        this.elements = document.querySelectorAll('[data-parallax]');
        
        if (this.elements.length === 0) return;
        
        window.addEventListener('scroll', () => this.handleScroll());
    },
    
    handleScroll() {
        const scrolled = window.scrollY;
        
        this.elements.forEach(el => {
            const speed = el.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }
};

/* =====================================================
   TEXT SPLIT ANIMATION (for advanced effects)
   ===================================================== */
const TextSplit = {
    init() {
        const textElements = document.querySelectorAll('[data-split]');
        
        textElements.forEach(el => {
            const text = el.textContent;
            const chars = text.split('');
            
            el.innerHTML = chars.map((char, i) => 
                `<span class="char" style="animation-delay: ${i * 0.03}s">${char === ' ' ? '&nbsp;' : char}</span>`
            ).join('');
        });
    }
};

/* =====================================================
   MAGNETIC BUTTON EFFECT
   ===================================================== */
const MagneticButtons = {
    init() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta');
        
        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }
};

// Initialize magnetic buttons after load
window.addEventListener('load', () => {
    MagneticButtons.init();
    Parallax.init();
});

/* =====================================================
   INTERSECTION OBSERVER FOR LAZY LOADING
   ===================================================== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '100px 0px'
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* =====================================================
   CURRENT YEAR UPDATE
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(el => {
        el.innerHTML = el.innerHTML.replace('2026', currentYear);
    });
});
