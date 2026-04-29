// EmailJS Configuration
const SERVICE_ID = 'service_82svxq8';
const TEMPLATE_ID = 'template_qpgvn2k';
const PUBLIC_KEY = 'q4vjvs5b03ZnTr9LV';

// Initialize EmailJS
(function() {
    emailjs.init(PUBLIC_KEY);
})();

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const enrollmentForm = document.getElementById('enrollmentForm');
const modalEnrollmentForm = document.getElementById('modalEnrollmentForm');
const enrollModal = document.getElementById('enrollModal');
const successPopup = document.getElementById('successPopup');

// Mobile Menu Toggle (Touch and Click Support)
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

mobileMenuToggle.addEventListener('touchstart', (e) => {
    e.preventDefault();
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Sticky Navbar on Scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Reveal Animations on Scroll
const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealElements);
window.addEventListener('load', revealElements);

// Testimonials Slider
class TestimonialSlider {
    constructor() {
        this.testimonials = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        this.startAutoPlay();
        
        // Pause auto-play on hover
        const sliderContainer = document.querySelector('.testimonials-slider');
        sliderContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
        sliderContainer.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    goToSlide(index) {
        this.testimonials[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex].classList.remove('active');
        
        this.currentIndex = index;
        
        this.testimonials[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.testimonials.length;
        this.goToSlide(nextIndex);
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Initialize Testimonial Slider
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialSlider();
});

// Modal Functions
function openEnrollModal() {
    enrollModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeEnrollModal() {
    enrollModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside (Desktop and Mobile)
enrollModal.addEventListener('click', (e) => {
    if (e.target === enrollModal) {
        closeEnrollModal();
    }
});

// Touch support for modal close
enrollModal.addEventListener('touchstart', (e) => {
    if (e.target === enrollModal) {
        e.preventDefault();
        closeEnrollModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && enrollModal.classList.contains('show')) {
        closeEnrollModal();
    }
});

// Form Submission with EmailJS (Original Form)
if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleFormSubmit(enrollmentForm);
    });
}

// Modal Form Submission
if (modalEnrollmentForm) {
    modalEnrollmentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleFormSubmit(modalEnrollmentForm);
    });
}

// Unified Form Handler
async function handleFormSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Submitting...';
    submitButton.disabled = true;
    
    try {
        // Prepare email template parameters
        const templateParams = {
            student_name: data.studentName,
            parent_name: data.parentName,
            age: data.age,
            phone_number: data.phoneNumber,
            email: data.email,
            course: data.course,
            preferred_time: data.preferredTime,
            message: data.message || 'No additional message',
            to_email: 'askillbridgeacademy@gmail.com'
        };
        
        // Send email using EmailJS
        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
        
        if (response.status === 200) {
            // Close modal if it's the modal form
            if (form.id === 'modalEnrollmentForm') {
                closeEnrollModal();
            }
            
            // Show success popup
            showSuccessPopup();
            
            // Reset form
            form.reset();
        } else {
            throw new Error('Failed to send email');
        }
        
    } catch (error) {
        console.error('Error sending email:', error);
        
        // Show error message
        alert('There was an error submitting your enrollment. Please try again or contact us directly at askillbridgeacademy@gmail.com');
        
    } finally {
        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Success Popup Functions
function showSuccessPopup() {
    successPopup.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    successPopup.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close popup when clicking outside
successPopup.addEventListener('click', (e) => {
    if (e.target === successPopup) {
        closePopup();
    }
});

// Counter Animation (for future use)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.ceil(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Form Validation
function validateForm() {
    const form = document.getElementById('enrollmentForm');
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
                isValid = false;
                input.classList.add('error');
            }
        }
    });
    
    return isValid;
}

// Add input event listeners for real-time validation
document.querySelectorAll('#enrollmentForm input, #enrollmentForm select').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    input.addEventListener('input', () => {
        input.classList.remove('error');
    });
});

// Add CSS for form validation errors
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    .error:focus {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;
    }
`;
document.head.appendChild(style);

// Page Load Animations
window.addEventListener('load', () => {
    // Add fade-in animation to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedReveal = debounce(revealElements, 100);
window.addEventListener('scroll', optimizedReveal);

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successPopup.classList.contains('show')) {
        closePopup();
    }
});

// Add touch gestures for mobile testimonials
let touchStartX = 0;
let touchEndX = 0;

const testimonialsSlider = document.querySelector('.testimonials-slider');

testimonialsSlider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

testimonialsSlider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe left - next slide
        const slider = new TestimonialSlider();
        slider.nextSlide();
    }
    
    if (touchEndX > touchStartX + 50) {
        // Swipe right - previous slide
        const slider = new TestimonialSlider();
        const prevIndex = slider.currentIndex - 1;
        if (prevIndex >= 0) {
            slider.goToSlide(prevIndex);
        }
    }
}

// Performance optimization - lazy loading for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add smooth parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Mobile Viewport and Keyboard Optimizations
function handleMobileViewport() {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (window.innerWidth <= 768) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
    } else {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
    }
}

// Handle keyboard visibility on mobile
function handleKeyboardVisibility() {
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            if (window.innerWidth <= 768) {
                setTimeout(() => {
                    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            }
        });
        
        input.addEventListener('blur', () => {
            if (window.innerWidth <= 768) {
                window.scrollTo(0, 0);
            }
        });
    });
}

// Prevent zoom on input focus (iOS)
function preventZoomOnInput() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="number"], textarea, select');
    inputs.forEach(input => {
        input.addEventListener('touchstart', () => {
            input.style.fontSize = '16px';
        });
    });
}

// Initialize mobile optimizations
document.addEventListener('DOMContentLoaded', () => {
    handleMobileViewport();
    handleKeyboardVisibility();
    preventZoomOnInput();
});

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        handleMobileViewport();
    }, 100);
});

// SEO and Analytics Tracking
function initializeSEOTracking() {
    // Track page views
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Track form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', () => {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submission', {
                    event_category: 'engagement',
                    event_label: form.id || 'enrollment_form'
                });
            }
        });
    });
    
    // Track button clicks
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'button_click', {
                    event_category: 'engagement',
                    event_label: button.textContent || 'button'
                });
            }
        });
    });
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: `${scrollPercent}%`
                });
            }
        }
    });
}

// Initialize SEO tracking when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeSEOTracking();
    
    // Add structured data for FAQ if needed
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is the age group for online abacus classes?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our online abacus classes are designed for children aged 4 to 16 years."
                }
            },
            {
                "@type": "Question",
                "name": "How do online abacus classes help children?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Online abacus classes improve memory, calculation speed, concentration, confidence, and overall brain development in children."
                }
            },
            {
                "@type": "Question",
                "name": "How can I enroll my child in Skill Bridge Academy?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can enroll your child by filling out the enrollment form on our website or contacting us directly at askillbridge@gmail.com or +917530027616."
                }
            }
        ]
    };
    
    // Add FAQ schema to head
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);
});

// Console welcome message
console.log('%c Skill Bridge Academy Website ', 'background: #667eea; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Built with premium mobile-responsive design and SEO optimization ', 'background: #764ba2; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
