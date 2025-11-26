/* ============================================
   PORTFOLIO IMAGES CONFIGURATION
   ============================================
   
   CARA MENAMBAHKAN GAMBAR KARYA:
   1. Taruh file gambar Anda di folder /images/
   2. Tambahkan nama file ke array portfolioImages di bawah
   3. Gambar akan otomatis muncul di website!
   
   Format: 'namafile.jpg' atau 'namafile.png'
*/

const portfolioImages = [
    'karya1.jpg',
    'karya2.jpg',
    'karya3.jpg',
    'karya4.jpg',
    'karya5.jpg',
    'karya6.jpg',
    'karya7.jpg',
    'karya8.jpg',
    'karya9.jpg',
    'karya10.jpg',
    'karya11.jpg',
    // Tambahkan nama file gambar Anda di sini
    // 'karya12.jpg',
    // 'karya13.jpg',
];

/* ============================================
   SMOOTH SCROLLING
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

/* ============================================
   MOBILE MENU TOGGLE
   ============================================ */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.getElementById('scrollTop');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Navbar shadow effect
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
    }
    
    // Show/hide scroll to top button
    if (currentScroll > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
});

// Scroll to top functionality
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ============================================
   FADE-IN ANIMATION ON SCROLL
   ============================================ */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

/* ============================================
   DYNAMIC PORTFOLIO GALLERY
   ============================================ */
function generatePortfolioGallery() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    if (!portfolioGrid) return;
    
    portfolioGrid.innerHTML = '';
    
    portfolioImages.forEach((image, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item fade-in';
        
        portfolioItem.innerHTML = `
            <img src="images/${image}" alt="Portfolio ${index + 1}" onerror="this.src='https://via.placeholder.com/500x500/6366f1/ffffff?text=Project+${index + 1}'">
            <div class="portfolio-overlay">
                <div class="portfolio-info">
                    <h3>Project ${index + 1}</h3>
                </div>
            </div>
        `;
        
        // Add click event to open modal
        portfolioItem.addEventListener('click', () => {
            openModal(image, `Project ${index + 1}`);
        });
        
        portfolioGrid.appendChild(portfolioItem);
        
        // Observe the new element for fade-in animation
        observer.observe(portfolioItem);
    });
    
    // Add hover effects after generation
    setTimeout(addPortfolioHoverEffect, 100);
}

/* ============================================
   MODAL FUNCTIONALITY
   ============================================ */
const modal = document.getElementById('portfolioModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.querySelector('.modal-close');

function openModal(imageSrc, caption) {
    modal.style.display = 'block';
    modalImg.src = `images/${imageSrc}`;
    modalCaption.textContent = caption;
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal on close button click
closeModal.addEventListener('click', closeModalFunc);

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModalFunc();
    }
});

/* ============================================
   IMAGE ERROR HANDLING
   ============================================ */
function handleImageError(img, index) {
    img.onerror = function() {
        this.src = `https://via.placeholder.com/500x500/6366f1/ffffff?text=Project+${index + 1}`;
    };
}

/* ============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================ */
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   INITIALIZE ON PAGE LOAD
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.classList.add('hidden');
        document.body.classList.remove('loading');
        
        // Trigger initial animations
        revealOnScroll();
    }, 1500);
    
    // Generate portfolio gallery
    generatePortfolioGallery();
    
    // Set active nav link
    setActiveNavLink();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    console.log('Portfolio website loaded successfully! ✨');
    console.log(`Total portfolio images: ${portfolioImages.length}`);
});

// Set body loading class
document.body.classList.add('loading');

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Debounce function for scroll events
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Smooth reveal for elements
function revealOnScroll() {
    const reveals = document.querySelectorAll('.fade-in:not(.visible)');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

/* ============================================
   ENHANCED PORTFOLIO HOVER EFFECT
   ============================================ */
function addPortfolioHoverEffect() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initial check for elements in viewport
window.addEventListener('load', revealOnScroll);
window.addEventListener('scroll', debounce(revealOnScroll));

/* ============================================
   WHATSAPP LINK HELPER
   ============================================ */
// Update all WhatsApp links with proper formatting
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Track WhatsApp clicks (optional: for analytics)
        console.log('WhatsApp link clicked');
    });
});

/* ============================================
   PARALLAX EFFECT FOR HERO SHAPES
   ============================================ */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.2);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px)`;
    });
});

/* ============================================
   SERVICE CARD TILT EFFECT
   ============================================ */
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});
