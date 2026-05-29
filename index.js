/* ==========================================================================
   Abhay Panday Portfolio - Interactive System (index.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initializing all core modules
    initThemeManager();
    initStickyHeader();
    initMobileNavigation();
    initTypewriterEffect();
    initScrollObserver();
    initTimelineFilters();
    initActiveNavObserver();
});

/* ==========================================================================
   1. Light/Dark Theme Manager
   ========================================================================== */
function initThemeManager() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('abhay-portfolio-theme') || 'dark';
    
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('abhay-portfolio-theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('abhay-portfolio-theme', 'dark');
        }
    });
}

/* ==========================================================================
   2. Sticky Navigation Header
   ========================================================================== */
function initStickyHeader() {
    const header = document.getElementById('mainHeader');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerLinks = mobileDrawer.querySelectorAll('.drawer-link');
    
    function toggleMenu() {
        menuToggle.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        // Prevent body scrolling when menu is open
        document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking link
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}

/* ==========================================================================
   4. Hero Typewriter Text Animation
   ========================================================================== */
function initTypewriterEffect() {
    const textTarget = document.getElementById('typewriterText');
    const words = [
        "IT Sourcing Sprints",
        "Technical Talent Headhunting",
        "Compensation Negotiations",
        "Full-Cycle TA Operations",
        "Stakeholder Advisory Sprints"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textTarget.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // speed up deletion
        } else {
            textTarget.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Logic check states
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // pause before typing next
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing loop
    if (textTarget) {
        setTimeout(type, 800);
    }
}

/* ==========================================================================
   5. Interactive Timeline Category Filters
   ========================================================================== */
function initTimelineFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active status in tabs
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetFilter = btn.getAttribute('data-filter');
            
            timelineItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (targetFilter === 'all' || category === targetFilter) {
                    item.style.display = 'block';
                    // Trigger reflow for animation
                    item.offsetHeight; 
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    // Delay display:none to let fadeout animation complete
                    setTimeout(() => {
                        if (btn.classList.contains('active') && btn.getAttribute('data-filter') !== 'all' && category !== btn.getAttribute('data-filter')) {
                            item.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   6. Interactive Sourcing Pipeline Dashboard
   ========================================================================== */
function showPipelineStage(stageId) {
    // 1. Toggle Active class on navigation tab buttons
    const tabs = document.querySelectorAll('.sim-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Map button IDs
    const currentBtnMap = {
        'sourcing': 'btnSimSourcing',
        'screening': 'btnSimScreening',
        'coordination': 'btnSimCoordination',
        'negotiation': 'btnSimNegotiation',
        'onboarding': 'btnSimOnboarding'
    };
    
    const activeTab = document.getElementById(currentBtnMap[stageId]);
    if (activeTab) activeTab.classList.add('active');
    
    // 2. Hide all pipeline content panes and fade in current active pane
    const panes = document.querySelectorAll('.pipeline-stage-pane');
    panes.forEach(pane => {
        pane.classList.remove('active');
    });
    
    const activePane = document.getElementById(`pane-${stageId}`);
    if (activePane) {
        activePane.classList.add('active');
    }
}

/* ==========================================================================
   7. Form Submission Handler (Simulation)
   ========================================================================== */
function handleContactSubmit(event) {
    event.preventDefault();
    
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('btnSubmitForm');
    const successAlert = document.getElementById('formSuccessAlert');
    
    // Disable submit button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';
    
    // Simulate API pipeline delay (1.2 seconds)
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Restore button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Secure Message';
        
        // Hide form & reveal beautiful success visual message
        contactForm.style.display = 'none';
        successAlert.style.display = 'flex';
        
        // Automatically restore contact form view after 6 seconds
        setTimeout(() => {
            successAlert.style.display = 'none';
            contactForm.style.display = 'block';
        }, 6000);
        
    }, 1200);
}

/* ==========================================================================
   8. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollObserver() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of element is in view
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // stop observing once animate state triggered
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    revealElements.forEach(el => {
        observer.observe(el);
    });
}

/* ==========================================================================
   9. Active Navigation Link Sync on Scroll
   ========================================================================== */
function initActiveNavObserver() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200; // offset for nav header depth
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            // Update desktop nav active
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
            
            // Update mobile drawer active
            const drawerLinks = document.querySelectorAll('.drawer-link');
            drawerLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Explicit window bindings for inline HTML event handlers
window.showPipelineStage = showPipelineStage;
window.handleContactSubmit = handleContactSubmit;

