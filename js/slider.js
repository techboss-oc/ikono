/**
 * slider.js
 * Handles hero slider and galleries
 */

class SimpleSlider {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;
        
        this.slides = this.container.querySelectorAll('.slide');
        if (this.slides.length <= 1) return; // No need for slider logic
        
        this.autoplay = options.autoplay !== undefined ? options.autoplay : true;
        this.interval = options.interval || 5000;
        
        this.currentIndex = 0;
        this.timer = null;
        
        this.init();
    }
    
    init() {
        // Initial setup
        this.slides.forEach((slide, index) => {
            slide.style.opacity = index === 0 ? '1' : '0';
            slide.style.zIndex = index === 0 ? '1' : '0';
            slide.style.transition = 'opacity 1s ease-in-out';
            slide.style.position = index === 0 ? 'relative' : 'absolute';
            slide.style.top = '0';
            slide.style.left = '0';
            slide.style.width = '100%';
            slide.style.height = '100%';
        });
        
        if (this.autoplay) {
            this.start();
        }
        
        // Add navigation if needed (optional implementation)
    }
    
    goTo(index) {
        if (index === this.currentIndex) return;
        
        const prevIndex = this.currentIndex;
        this.currentIndex = index;
        
        // Setup positions for absolute positioning
        this.slides[prevIndex].style.position = 'absolute';
        if(this.slides[this.currentIndex]) {
           this.slides[this.currentIndex].style.position = 'absolute';
        }
        
        // Fade out previous
        this.slides[prevIndex].style.opacity = '0';
        this.slides[prevIndex].style.zIndex = '0';
        
        // Fade in new
        this.slides[this.currentIndex].style.opacity = '1';
        this.slides[this.currentIndex].style.zIndex = '1';
        
    }
    
    next() {
        let index = this.currentIndex + 1;
        if (index >= this.slides.length) index = 0;
        this.goTo(index);
    }
    
    prev() {
        let index = this.currentIndex - 1;
        if (index < 0) index = this.slides.length - 1;
        this.goTo(index);
    }
    
    start() {
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => this.next(), this.interval);
    }
    
    stop() {
        if (this.timer) clearInterval(this.timer);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Initialize hero slider if it exists
    new SimpleSlider('.hero-slider', {
        autoplay: true,
        interval: 6000
    });
});
