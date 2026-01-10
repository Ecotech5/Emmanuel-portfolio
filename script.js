// script.js - Emmanuel Calistus Portfolio
// Cybersecurity & Elite Technical Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // ===== INITIALIZATION =====
    console.log('Initializing secure portfolio...');
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // ===== FIX: SHOW HERO SECTION IMMEDIATELY =====
    // Force show hero section and hide loader faster
    const loader = document.querySelector('.loader');
    const heroSection = document.getElementById('hero');
    
    // Immediately show hero section (it should be visible by default)
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.visibility = 'visible';
    }
    
    // Hide loader after very short delay
    setTimeout(() => {
        if (loader) {
            loader.classList.add('hidden');
            document.body.classList.add('loaded');
        }
        
        // Initialize all animations
        initAllFeatures();
    }, 500); // Reduced from 1000ms to 500ms
    
    // Also hide loader on window load (backup)
    window.addEventListener('load', function() {
        setTimeout(() => {
            if (loader && !loader.classList.contains('hidden')) {
                loader.classList.add('hidden');
                document.body.classList.add('loaded');
            }
        }, 1000);
    });
    
    // ===== FIX: PROFILE IMAGE DISPLAY =====
    function fixProfileImage() {
        const profileImg = document.getElementById('profile-img');
        if (profileImg) {
            // Ensure image covers properly
            profileImg.style.objectFit = 'cover';
            profileImg.style.objectPosition = 'center top'; // Adjust this based on your image
            
            // Add loading state handling
            if (!profileImg.complete) {
                profileImg.onload = function() {
                    console.log('Profile image loaded successfully');
                };
                profileImg.onerror = function() {
                    console.error('Profile image failed to load');
                    // Set fallback styling
                    profileImg.style.backgroundColor = '#0a0e17';
                    profileImg.style.display = 'flex';
                    profileImg.style.alignItems = 'center';
                    profileImg.style.justifyContent = 'center';
                    profileImg.innerHTML = '<span style="color: #00ffff; font-family: Space Grotesk;">EC</span>';
                };
            }
        }
    }
    
    // Call image fix immediately
    fixProfileImage();
    
    // ===== NAVIGATION FUNCTIONALITY =====
    function initNavigation() {
        // Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', function() {
                this.classList.toggle('active');
                navLinks.classList.toggle('active');
                document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
            });
            
            // Close menu when clicking on links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav dots
                    updateNavDots(targetId);
                }
            });
        });
    }
    
    // ===== NAVIGATION DOTS =====
    function initNavDots() {
        const sections = document.querySelectorAll('section[id]');
        const navDots = document.querySelectorAll('.nav-dot');
        
        // Set initial active state
        updateNavDots('#hero');
        
        // Click functionality for nav dots
        navDots.forEach(dot => {
            dot.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    updateNavDots(targetId);
                }
            });
        });
        
        // Update active dot on scroll
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    const headerHeight = document.querySelector('header').offsetHeight;
                    
                    if (window.scrollY >= (sectionTop - headerHeight - 200)) {
                        current = section.getAttribute('id');
                    }
                });
                
                if (current) {
                    updateNavDots('#' + current);
                }
            }, 100);
        });
    }
    
    function updateNavDots(targetId) {
        document.querySelectorAll('.nav-dot').forEach(dot => {
            dot.classList.remove('active');
        });
        
        const activeDot = document.querySelector(`.nav-dot[href="${targetId}"]`);
        if (activeDot) {
            activeDot.classList.add('active');
        }
    }
    
    // ===== SCROLL PROGRESS =====
    function initScrollProgress() {
        const scrollProgress = document.querySelector('.scroll-progress .scroll-bar');
        
        if (scrollProgress) {
            window.addEventListener('scroll', function() {
                const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (window.pageYOffset / windowHeight) * 100;
                scrollProgress.style.width = Math.min(scrolled, 100) + '%';
            });
        }
    }
    
    // ===== HEADER SCROLL BEHAVIOR =====
    function initHeaderScroll() {
        const header = document.querySelector('header');
        if (!header) return;
        
        let lastScroll = 0;
        let scrollTimeout;
        
        window.addEventListener('scroll', function() {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const currentScroll = window.pageYOffset;
                
                if (currentScroll <= 100) {
                    header.classList.remove('hidden');
                    return;
                }
                
                if (currentScroll > lastScroll && currentScroll > 100) {
                    header.classList.add('hidden');
                } else {
                    header.classList.remove('hidden');
                }
                
                lastScroll = currentScroll;
            }, 50);
        });
    }
    
    // ===== BACK TO TOP BUTTON =====
    function initBackToTop() {
        const backToTop = document.querySelector('.back-to-top');
        if (!backToTop) return;
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== TYPING ANIMATION =====
    function initTypingAnimation() {
        const typingElement = document.getElementById('typing');
        if (!typingElement) return;
        
        const texts = [
            'Cybersecurity Specialist',
            'Full-Stack Developer',
            'IoT Engineer',
            'Threat Intelligence Analyst',
            'Secure Systems Architect'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing after loader is hidden
        setTimeout(type, 800);
    }
    
    // ===== COUNTER ANIMATIONS =====
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (counters.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count')) || 0;
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    }
    
    // ===== SKILLS TABS =====
    function initSkillsTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        if (tabButtons.length === 0) return;
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                this.classList.add('active');
                const targetContent = document.getElementById(tabId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
    
    // ===== PROJECTS FILTER =====
    function initProjectsFilter() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        
        if (filterButtons.length === 0) return;
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                projectCards.forEach(card => {
                    const categories = card.getAttribute('data-category').split(',');
                    
                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ===== CONTACT FORM =====
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    company: document.getElementById('company').value,
                    purpose: document.getElementById('purpose').value,
                    message: document.getElementById('message').value
                };
                
                if (!formData.name || !formData.email || !formData.message || !formData.purpose) {
                    showFormMessage('Please fill in all required fields.', 'error');
                    return;
                }
                
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                }, 1500);
            });
        }
    }
    
    function showFormMessage(message, type) {
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) existingMessage.remove();
        
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}`;
        messageElement.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(messageElement);
        
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 3000);
    }
    
    // ===== SCROLL ANIMATIONS =====
    function initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in');
        if (fadeElements.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        fadeElements.forEach(element => observer.observe(element));
        
        // Immediately show elements that are already in view
        setTimeout(() => {
            fadeElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    element.classList.add('visible');
                }
            });
        }, 100);
    }
    
    // ===== INITIALIZE ALL FEATURES =====
    function initAllFeatures() {
        initNavigation();
        initNavDots();
        initScrollProgress();
        initHeaderScroll();
        initBackToTop();
        initTypingAnimation();
        initCounters();
        initSkillsTabs();
        initProjectsFilter();
        initContactForm();
        initScrollAnimations();
        
        // Add CSS for form messages if not present
        if (!document.querySelector('#form-message-styles')) {
            const styles = document.createElement('style');
            styles.id = 'form-message-styles';
            styles.textContent = `
                .form-message {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    padding: var(--space-md) var(--space-lg);
                    border-radius: var(--radius-md);
                    display: flex;
                    align-items: center;
                    gap: var(--space-md);
                    z-index: 9999;
                    animation: slideInRight 0.3s ease, fadeOut 0.3s ease 3s forwards;
                    max-width: 400px;
                    box-shadow: var(--shadow-lg);
                }
                
                .form-message.success {
                    background: rgba(46, 213, 115, 0.2);
                    border: 1px solid var(--success);
                    color: var(--success);
                }
                
                .form-message.error {
                    background: rgba(255, 71, 87, 0.2);
                    border: 1px solid var(--danger);
                    color: var(--danger);
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes fadeOut {
                    to {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                }
            `;
            document.head.appendChild(styles);
        }
    }
    
    // ===== KEYBOARD SHORTCUTS =====
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.querySelector('.modal-overlay');
            if (modal) modal.remove();
        }
    });
});
