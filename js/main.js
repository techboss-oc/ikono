/**
 * main.js
 * Core JavaScript functionality for Ikono LGA Website
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize standard features
    initScrollReveal();
    initScrollToTop();
});

/**
 * Scroll Reveal Animation
 * Adds the 'active' class to elements with the 'reveal' class when they come into viewport
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    // Initial check on load
    checkReveal();
    
    // Check on scroll
    window.addEventListener('scroll', checkReveal);
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger distance from bottom
        
        reveals.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
}

/**
 * Scroll To Top functionality
 */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Contact Form Validation Functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Get inputs
            const nameInput = document.getElementById('fullname');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const alertBox = document.getElementById('form-alert');
            
            // Reusable error handler
            const setError = (input, messageStr, condition) => {
                const parent = input.parentElement;
                const errorMsg = parent.querySelector('.error-msg');
                if (condition) {
                    input.style.borderColor = '#e74c3c';
                    if(errorMsg) {
                        errorMsg.style.display = 'block';
                        errorMsg.innerText = messageStr;
                    }
                    isValid = false;
                } else {
                    input.style.borderColor = '#2ecc71';
                    if(errorMsg) errorMsg.style.display = 'none';
                }
            };
            
            // Rules
            const nameVal = nameInput.value.trim();
            setError(nameInput, 'Please provide your full name.', nameVal.length < 3);
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            setError(emailInput, 'Please provide a valid email address.', !emailRegex.test(emailInput.value.trim()));
            
            setError(subjectInput, 'Please select a valid subject from the list.', subjectInput.value === '');
            
            const msgVal = messageInput.value.trim();
            setError(messageInput, 'Message cannot be empty and should have at least 15 characters.', msgVal.length < 15);
            
            // Processing Check
            if(isValid) {
                // UI Feedback
                alertBox.style.display = 'block';
                alertBox.style.backgroundColor = '#d4edda';
                alertBox.style.color = '#155724';
                alertBox.style.border = '1px solid #c3e6cb';
                alertBox.innerText = 'Thank you! Your message has been received successfully. We will get back to you shortly.';
                
                // Reset Form
                contactForm.reset();
                nameInput.style.borderColor = '';
                emailInput.style.borderColor = '';
                subjectInput.style.borderColor = '';
                messageInput.style.borderColor = '';
                
                // Hide alert after 5s
                setTimeout(() => {
                    alertBox.style.display = 'none';
                }, 5000);
            } else {
                alertBox.style.display = 'block';
                alertBox.style.backgroundColor = '#f8d7da';
                alertBox.style.color = '#721c24';
                alertBox.style.border = '1px solid #f5c6cb';
                alertBox.innerText = 'Error: Please correct the highlighted fields and try again.';
            }
        });
    }
});
