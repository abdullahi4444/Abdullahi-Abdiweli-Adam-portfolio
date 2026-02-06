document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Theme Toggle
       ========================================= */
    const themeBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const themeIcon = themeBtn.querySelector('i');

    function setTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        // Update Icon
        if (theme === 'dark') {
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        } else {
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        }
    }

    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    // Mobile Theme Toggle logic
    const mobileThemeBtn = document.querySelector('.mobile-theme-toggle');
    if (mobileThemeBtn) {
        mobileThemeBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);

            // Update main icon too if needed, though function handles it via class replacement on 'themeIcon' variable.
            // We need to update the mobile icon as well.
            const mobileIcon = mobileThemeBtn.querySelector('i');
            if (newTheme === 'dark') {
                mobileIcon.classList.replace('ph-sun', 'ph-moon');
            } else {
                mobileIcon.classList.replace('ph-moon', 'ph-sun');
            }
        });
    }

    /* =========================================
       2. Sticky Header & Active Nav
       ========================================= */
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* =========================================
       3. Mobile Menu Toggle
       ========================================= */
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Toggle Icon
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.replace('ph-list', 'ph-x');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        } else {
            menuIcon.classList.replace('ph-x', 'ph-list');
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.replace('ph-x', 'ph-list');
            document.body.style.overflow = 'auto';
        });
    });

    /* =========================================
       4. Scroll Animations (Intersection Observer)
       ========================================= */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });

    /* =========================================
       5. Project Filtering
       ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    // Optional: Add animation/fade here for smoother transition
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
        });
    });

    /* =========================================
       6. Contact Form Validation & WhatsApp Integration
       ========================================= */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const showError = (input, message) => {
            const formGroup = input.parentElement;
            const errorDisplay = formGroup.querySelector('.error-msg');
            input.classList.add('input-error');
            errorDisplay.innerText = message;
        };

        const clearError = (input) => {
            const formGroup = input.parentElement;
            const errorDisplay = formGroup.querySelector('.error-msg');
            input.classList.remove('input-error');
            errorDisplay.innerText = '';
        };

        // Clear errors on input
        [nameInput, emailInput, messageInput].forEach(input => {
            input.addEventListener('input', () => clearError(input));
        });

        const isValidEmail = (email) => {
            const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Validate Name
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Please enter your name');
                isValid = false;
            }

            // Validate Email
            if (emailInput.value.trim() === '') {
                showError(emailInput, 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(emailInput.value.trim())) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'Please enter a message');
                isValid = false;
            }

            if (isValid) {
                const btn = contactForm.querySelector('button');
                const originalText = btn.innerHTML;

                btn.innerHTML = 'Opening WhatsApp...';
                btn.style.opacity = '0.7';

                // Construct WhatsApp Message
                const phoneNumber = '252613667595'; // No '+' for wa.me links usually, or handled automatically. Clean format is best.
                const text = `Hello, my name is ${nameInput.value}.\nMy email is ${emailInput.value}.\n\nMessage:\n${messageInput.value}`;
                const encodedText = encodeURIComponent(text);
                const waUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

                // Redirect after brief delay
                setTimeout(() => {
                    window.open(waUrl, '_blank');

                    btn.innerHTML = 'Message Sent! <i class="ph ph-check"></i>';
                    btn.style.background = '#10b981'; // Success Green

                    // Reset form
                    contactForm.reset();

                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.background = '';
                        btn.style.opacity = '1';
                    }, 3000);
                }, 1000);
            }
        });
    }



    /* =========================================
       7. Advanced Animations & Interactivity
       ========================================= */

    // --- 7.1 3D Tilt Effect ---
    const tiltCards = document.querySelectorAll('.skill-card, .project-card, .tech-card, .contact-item, .hero-visual');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation (max 10deg)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5; // Inverted for natural feel
            const rotateY = ((x - centerX) / centerX) * 5;

            // Set CSS variables for spotlight and tilt
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);

            // Apply transform directly for smoothness
            // Using perspective in CSS
        });

        card.addEventListener('mouseleave', () => {
            // Reset position
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
        });
    });

    // --- 7.2 Staggered Scroll Animations ---
    const staggerObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                staggerObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, staggerObserverOptions);

    // Target lists and grids for staggered entry
    document.querySelectorAll('.skills-grid, .projects-grid, .timeline, .contact-container').forEach(container => {
        // Add stagger-item class to children
        Array.from(container.children).forEach((child, index) => {
            child.classList.add('stagger-item');
            child.style.setProperty('--delay', `${index * 100}ms`);
            staggerObserver.observe(child);
        });
    });

    // --- 7.3 Magnetic Buttons ---
    const magneticBtns = document.querySelectorAll('.btn, .nav-links a');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move button slightly (magnetic pull)
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

});
