document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 700);
        }
    });

    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
    });

    // 2. Custom Cursor & Mouse Glow & Magnetic Buttons
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const mouseGlow = document.getElementById('mouse-glow');
    
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows exactly
            if(cursorDot) {
                cursorDot.style.left = `${posX}px`;
                cursorDot.style.top = `${posY}px`;
            }

            // Outline follows with delay
            if(cursorOutline) {
                cursorOutline.animate({
                    left: `${posX}px`,
                    top: `${posY}px`
                }, { duration: 150, fill: "forwards" });
            }

            // Background mouse glow
            if(mouseGlow) {
                mouseGlow.animate({
                    left: `${posX}px`,
                    top: `${posY}px`
                }, { duration: 500, fill: "forwards" });
            }
        });

        // Add hover effect to clickable elements
        const clickables = document.querySelectorAll('a, button, input, textarea, select, .cursor-pointer');
        clickables.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                if(cursorOutline) cursorOutline.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                if(cursorOutline) cursorOutline.classList.remove('cursor-hover');
            });
        });

        // Add 'View' state for portfolio items
        const viewHoverables = document.querySelectorAll('.cursor-view-hover');
        viewHoverables.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                if(cursorOutline) {
                    const color = el.getAttribute('data-color') || '#38bdf8';
                    cursorOutline.style.setProperty('--cursor-color', color);
                    cursorOutline.classList.add('cursor-view');
                    cursorOutline.innerText = 'View\nCase';
                }
                document.body.classList.add('cursor-view-hidden');
            });
            el.addEventListener('mouseleave', () => {
                if(cursorOutline) {
                    cursorOutline.classList.remove('cursor-view');
                    cursorOutline.innerText = '';
                    cursorOutline.style.removeProperty('--cursor-color');
                }
                document.body.classList.remove('cursor-view-hidden');
            });
        });

        // Hover to play videos
        const hoverVideos = document.querySelectorAll('.idea-video');
        hoverVideos.forEach(video => {
            const container = video.closest('.idea');
            if (container) {
                container.addEventListener('mouseenter', () => {
                    video.play().catch(e => console.log('Video play failed:', e));
                });
                container.addEventListener('mouseleave', () => {
                    video.pause();
                    // optional: reset to start -> video.currentTime = 0;
                });
            }
        });

        // Magnetic Buttons
        const magneticBtns = document.querySelectorAll('.magnetic-btn');
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                
                if(cursorOutline) cursorOutline.classList.add('cursor-magnetic');
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0px, 0px)`;
                if(cursorOutline) cursorOutline.classList.remove('cursor-magnetic');
            });
        });

    } else {
        // Disable custom cursor on mobile
        document.body.style.cursor = 'auto';
        if(cursorDot) cursorDot.style.display = 'none';
        if(cursorOutline) cursorOutline.style.display = 'none';
        if(mouseGlow) mouseGlow.style.display = 'none';
    }

    // 3. Navbar Scroll Effect & Scroll Progress Bar
    const navbar = document.getElementById('navbar');
    const navbarContainer = document.getElementById('navbar-container');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Navbar shadow and blur
        if (window.scrollY > 50) {
            navbar.classList.add('bg-dark-900/80', 'backdrop-blur-lg', 'border-b', 'border-white/5');
            navbarContainer.classList.remove('h-24');
            navbarContainer.classList.add('h-20');
        } else {
            navbar.classList.remove('bg-dark-900/80', 'backdrop-blur-lg', 'border-b', 'border-white/5');
            navbarContainer.classList.remove('h-20');
            navbarContainer.classList.add('h-24');
        }

        // Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if(scrollProgress) scrollProgress.style.width = scrolled + '%';

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    // Back to top click
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        }
    });

    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 5. Active Link Highlight on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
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

    // 6. Initialize Swiper for Client Logos
    const clientSwiper = new Swiper('.client-swiper', {
        slidesPerView: 2,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        breakpoints: {
            640: {
                slidesPerView: 3,
            },
            768: {
                slidesPerView: 4,
            },
            1024: {
                slidesPerView: 5,
            },
        }
    });

    // 7. Initialize Swiper for Testimonials
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });

    // 8. CountUp Animation (Triggered on Scroll)
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // ms
            const step = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };

    // Use Intersection Observer for Counters
    const statsSection = document.querySelector('.counter')?.closest('section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                startCounters();
                hasCounted = true;
            }
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
});
