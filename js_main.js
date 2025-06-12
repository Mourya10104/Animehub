// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navBar = document.querySelector('.nav-bar');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navBar.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    const navBtns = document.querySelectorAll('.nav-btn');
    let currentSlide = 0;
    
    // Initialize slider if slides exist
    if (slides.length > 0) {
        // Auto slide change
        const autoSlide = setInterval(nextSlide, 5000);
        
        // Manual slide change with navigation buttons
        navBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                clearInterval(autoSlide);
                changeSlide(index);
            });
        });
        
        // Function to change slide
        function changeSlide(index) {
            slides[currentSlide].classList.remove('active');
            navBtns[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            navBtns[currentSlide].classList.add('active');
        }
        
        // Function for next slide
        function nextSlide() {
            let nextIndex = currentSlide + 1;
            if (nextIndex >= slides.length) {
                nextIndex = 0;
            }
            changeSlide(nextIndex);
        }
    }
    
    // Scroll Animation
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
        );
    }
    
    // Add appear class to elements in viewport
    function checkFade() {
        fadeElements.forEach(element => {
            if (isInViewport(element)) {
                element.classList.add('appear');
            }
        });
    }
    
    // Check on scroll
    window.addEventListener('scroll', checkFade);
    
    // Check on page load
    checkFade();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});