/**
 * navigation.js
 * Handles sticky topbar, navbar behavior, mobile menu and active states.
 */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const currentUrl = window.location.pathname.split('/').pop();
    
    // 1. Sticky Navbar logic
    if (navbar) {
        const topbar = document.querySelector('.topbar');
        const navbarOffset = topbar ? topbar.offsetHeight : 0;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > navbarOffset) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });
    }

    // 2. Mobile Menu Toggle
    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // 3. Active Link Highlighting
    const navLinks = document.querySelectorAll('.nav-links a');
    let hasActiveSet = false;
    
    navLinks.forEach(link => {
        const linkUrl = link.getAttribute('href');
        
        // Match base URL, handle index.html scenario
        if ((currentUrl === '' || currentUrl === 'index.html') && linkUrl === 'index.html') {
            link.classList.add('active');
            hasActiveSet = true;
        } else if (currentUrl !== '' && linkUrl.includes(currentUrl)) {
            link.classList.add('active');
            hasActiveSet = true;
        }
    });

    if (!hasActiveSet && navLinks.length > 0 && (currentUrl === '' || currentUrl === 'index.html')) {
         navLinks[0].classList.add('active');
    }
});
