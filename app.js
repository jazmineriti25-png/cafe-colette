/* ==========================================
   CAFÉ COLETTE - INTERACTIVE JAVASCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. HEADER SCROLL EFFECT ---
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initially


    // --- 2. MOBILE MENU DRAWER ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = () => {
        mobileToggle.classList.toggle('open');
        mobileNav.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });


    // --- 3. MENU FILTERING SYSTEM ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuGrid = document.getElementById('menu-grid');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Fade grid out
            menuGrid.style.opacity = '0';

            setTimeout(() => {
                menuCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
                // Fade grid back in
                menuGrid.style.opacity = '1';
            }, 300);
        });
    });


    // --- 4. GALLERY LIGHTBOX SYSTEM ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    let activeImageIndex = 0;
    const galleryImages = [];

    // Initialize list of images in gallery
    galleryItems.forEach((item, index) => {
        const imgSrc = item.getAttribute('data-src');
        const imgAlt = item.querySelector('img').getAttribute('alt');
        galleryImages.push({ src: imgSrc, alt: imgAlt });

        item.addEventListener('click', () => {
            activeImageIndex = index;
            openLightbox();
        });
    });

    const openLightbox = () => {
        lightbox.classList.add('open');
        document.body.classList.add('no-scroll');
        updateLightboxContent();
    };

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    const updateLightboxContent = () => {
        const activeImg = galleryImages[activeImageIndex];
        lightboxImg.style.opacity = '0';
        
        setTimeout(() => {
            lightboxImg.setAttribute('src', activeImg.src);
            lightboxImg.setAttribute('alt', activeImg.alt);
            lightboxCaption.textContent = activeImg.alt;
            lightboxImg.style.opacity = '1';
        }, 150);
    };

    const showNextImage = () => {
        activeImageIndex = (activeImageIndex + 1) % galleryImages.length;
        updateLightboxContent();
    };

    const showPrevImage = () => {
        activeImageIndex = (activeImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxContent();
    };

    lightboxClose.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);

    // Close lightbox on clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    });


    // --- 5. CONTACT FORM VALIDATION & SIMULATION ---
    const contactForm = document.getElementById('colette-contact-form');
    const formSuccessCard = document.getElementById('form-success-card');
    const submitBtn = document.getElementById('submit-btn');
    const resetFormBtn = document.getElementById('reset-form-btn');

    // Inputs
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    // Validation Functions
    const setError = (input, messageId) => {
        const group = input.closest('.form-group');
        group.classList.add('has-error');
    };

    const clearError = (input) => {
        const group = input.closest('.form-group');
        group.classList.remove('has-error');
    };

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    };

    // Remove validation error classes on typing
    const inputs = [nameInput, emailInput, messageInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                clearError(input);
            }
            if (input === emailInput && validateEmail(emailInput.value)) {
                clearError(emailInput);
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Name check
        if (nameInput.value.trim() === '') {
            setError(nameInput);
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Email check
        if (emailInput.value.trim() === '' || !validateEmail(emailInput.value)) {
            setError(emailInput);
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Message check
        if (messageInput.value.trim() === '') {
            setError(messageInput);
            isValid = false;
        } else {
            clearError(messageInput);
        }

        if (isValid) {
            // Trigger Loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Simulate API request delay
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');

                // Animate to Success Screen
                setTimeout(() => {
                    contactForm.style.opacity = '0';
                    
                    setTimeout(() => {
                        contactForm.style.display = 'none';
                        formSuccessCard.style.display = 'block';
                    }, 300);

                }, 1000);

            }, 1800);
        }
    });

    // Reset Form for another message
    resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
        
        formSuccessCard.style.display = 'none';
        contactForm.style.display = 'block';
        
        setTimeout(() => {
            contactForm.style.opacity = '1';
        }, 50);
    });


    // --- 6. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER) ---
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }


    // --- 7. ACTIVE NAV LINK ON SCROLL ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateActiveNavLink = () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Adjust threshold to triggers in the middle of screen
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveNavLink);
});
