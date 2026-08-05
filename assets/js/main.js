document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Header Shrink on Scroll
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlEl.classList.add('dark');
        updateThemeIcon('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            htmlEl.classList.toggle('dark');
            const isDark = htmlEl.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark ? 'dark' : 'light');
        });
    }

    function updateThemeIcon(theme) {
        const btns = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
        btns.forEach(btn => {
            if (theme === 'dark') {
                btn.innerHTML = '<i data-lucide="sun"></i>';
            } else {
                btn.innerHTML = '<i data-lucide="moon"></i>';
            }
        });
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // 4. RTL Toggle
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    
    const savedDir = localStorage.getItem('dir');
    if (savedDir === 'rtl') {
        htmlEl.setAttribute('dir', 'rtl');
    }

    if (rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', () => {
            const currentDir = htmlEl.getAttribute('dir');
            const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
            htmlEl.setAttribute('dir', newDir);
            localStorage.setItem('dir', newDir);
        });
    }

    // 5. Scroll Reveal Animations (Intersection Observer)
    const animateElements = document.querySelectorAll('.reveal-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the specific animation class based on data attribute or default to fade-up
                const animClass = entry.target.getAttribute('data-animation') || 'animate-fade-up';
                entry.target.classList.add(animClass);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        // Ensure element is hidden initially before animation
        el.style.opacity = '0';
        revealObserver.observe(el);
    });

    // 6. Mobile Menu Logic
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

    if (mobileMenuBtn) {
        console.log("Mobile menu button found, initializing sidebar...");
        const sidebar = document.createElement('div');
        sidebar.className = 'mobile-sidebar';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'mobile-menu-close';
        closeBtn.innerHTML = '<i data-lucide="x"></i>';
        sidebar.appendChild(closeBtn);
        
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            const mobileNavLinks = navLinks.cloneNode(true);
            mobileNavLinks.className = 'mobile-nav-links';
            sidebar.appendChild(mobileNavLinks);
        }
        
        const mobileActions = document.createElement('div');
        mobileActions.className = 'mobile-nav-actions';
        
        const themeBtnOrig = document.getElementById('theme-toggle');
        const rtlBtnOrig = document.getElementById('rtl-toggle');
        const loginBtnOrig = document.querySelector('.nav-actions a[href*="login"]');
        const bookBtnOrig = document.querySelector('.nav-actions a.btn');
        
        const themeBtnClone = themeBtnOrig ? themeBtnOrig.cloneNode(true) : null;
        if(themeBtnClone) themeBtnClone.id = 'theme-toggle-mobile';
        
        const rtlBtnClone = rtlBtnOrig ? rtlBtnOrig.cloneNode(true) : null;
        if(rtlBtnClone) rtlBtnClone.id = 'rtl-toggle-mobile';
        
        const loginBtnClone = loginBtnOrig ? loginBtnOrig.cloneNode(true) : null;
        const bookBtnClone = bookBtnOrig ? bookBtnOrig.cloneNode(true) : null;
        
        const topRow = document.createElement('div');
        topRow.className = 'mobile-actions-top';
        if(themeBtnClone) topRow.appendChild(themeBtnClone);
        if(rtlBtnClone) topRow.appendChild(rtlBtnClone);
        if(loginBtnClone) topRow.appendChild(loginBtnClone);
        
        const bottomRow = document.createElement('div');
        bottomRow.className = 'mobile-actions-bottom';
        if(bookBtnClone) bottomRow.appendChild(bookBtnClone);
        
        mobileActions.appendChild(topRow);
        mobileActions.appendChild(bottomRow);
        sidebar.appendChild(mobileActions);
        
        document.body.appendChild(sidebar);
        
        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        document.body.appendChild(overlay);
        
        const toggleMenu = (e) => {
            if(e) {
                e.preventDefault();
                e.stopPropagation();
            }
            console.log("Hamburger clicked!");
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            if (typeof lucide !== 'undefined') lucide.createIcons();
        };
        
        mobileMenuBtn.addEventListener('click', toggleMenu);
        closeBtn.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
        
        const mobileLinks = sidebar.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        if(themeBtnClone) {
            themeBtnClone.addEventListener('click', () => {
                htmlEl.classList.toggle('dark');
                const isDark = htmlEl.classList.contains('dark');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
                updateThemeIcon(isDark ? 'dark' : 'light');
            });
        }
        
        if(rtlBtnClone) {
            rtlBtnClone.addEventListener('click', () => {
                const currentDir = htmlEl.getAttribute('dir');
                const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
                htmlEl.setAttribute('dir', newDir);
                localStorage.setItem('dir', newDir);
            });
        }
    }
    // 7. Button Ripple Effect
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.style.position = 'absolute';
            ripples.style.background = 'rgba(255, 255, 255, 0.5)';
            ripples.style.width = '100px';
            ripples.style.height = '100px';
            ripples.style.borderRadius = '50%';
            ripples.style.transform = 'translate(-50%, -50%) scale(0)';
            ripples.style.animation = 'ripple 0.6s linear';
            ripples.style.pointerEvents = 'none';
            
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // Append ripple animation to stylesheet dynamically if not exists
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.innerHTML = `
            @keyframes ripple {
                to {
                    transform: translate(-50%, -50%) scale(3);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // 8. Scroll to Top Button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.id = 'scroll-to-top';
    scrollToTopBtn.className = 'icon-btn scroll-to-top-btn';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollToTopBtn.innerHTML = '<i data-lucide="arrow-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
