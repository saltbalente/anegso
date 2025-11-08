// DOM Elements
const navbar = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const testimonialItems = document.querySelectorAll('.testimonial-item');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Variables
let currentTestimonial = 0;

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the website
    initWebsite();
});

// Initialize Website
function initWebsite() {
    // Mobile Navigation Toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Testimonial slider
    if (testimonialItems.length > 0) {
        if (prevBtn) prevBtn.addEventListener('click', showPrevTestimonial);
        if (nextBtn) nextBtn.addEventListener('click', showNextTestimonial);
        
        // Auto-rotate testimonials
        setInterval(showNextTestimonial, 5000);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
    
    // Animate elements on scroll
    animateOnScroll();
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close Mobile Menu
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Handle Navbar Scroll
function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
}

// Testimonial Slider Functions
function showTestimonial(index) {
    testimonialItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    currentTestimonial = index;
}

function showNextTestimonial() {
    const nextIndex = (currentTestimonial + 1) % testimonialItems.length;
    showTestimonial(nextIndex);
}

function showPrevTestimonial() {
    const prevIndex = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
    showTestimonial(prevIndex);
}

// Handle Form Submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const subject = document.querySelector('#subject').value;
    const message = document.querySelector('#message').value;
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        showNotification('Por favor, completa todos los campos del formulario.', 'error');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show a success message
    showNotification('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.', 'success');
    
    // Reset form
    e.target.reset();
}

// Show Notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.zIndex = '9999';
    notification.style.transform = 'translateX(120%)';
    notification.style.transition = 'transform 0.3s ease';
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animate Elements on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.value-card, .project-card, .team-member, .mvv-card, .stat-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Counter Animation for Statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-count');
            const data = +counter.innerText;
            const time = value / speed;
            
            if (data < value) {
                counter.innerText = Math.ceil(data + time);
                setTimeout(animate, 1);
            } else {
                counter.innerText = value;
            }
        }
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Initialize counter animation when DOM is loaded
document.addEventListener('DOMContentLoaded', animateCounters);

// Parallax Effect for Hero Section
function parallaxEffect() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('.video-background');
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }
}

// Initialize parallax effect when DOM is loaded
document.addEventListener('DOMContentLoaded', parallaxEffect);

// Add current year to footer
function updateCurrentYear() {
    const yearElement = document.querySelector('#current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Initialize current year when DOM is loaded
document.addEventListener('DOMContentLoaded', updateCurrentYear);

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
});

// Add active class to current page in navigation
function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (href === pageName || (pageName === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Initialize active nav link when DOM is loaded
document.addEventListener('DOMContentLoaded', setActiveNavLink);

// Newsletter subscription
function handleNewsletterSubscription(e) {
    e.preventDefault();
    
    const emailInput = document.querySelector('#newsletter-email');
    const email = emailInput.value;
    
    if (!email) {
        showNotification('Por favor, introduce tu correo electrónico.', 'error');
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Por favor, introduce un correo electrónico válido.', 'error');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show a success message
    showNotification('¡Gracias por suscribirte a nuestro boletín!', 'success');
    
    // Reset form
    emailInput.value = '';
}

// Initialize newsletter subscription when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubscription);
    }
});

// Donation form handling
function handleDonationForm(e) {
    e.preventDefault();
    
    const amount = document.querySelector('#donation-amount').value;
    const name = document.querySelector('#donor-name').value;
    const email = document.querySelector('#donor-email').value;
    
    if (!amount || !name || !email) {
        showNotification('Por favor, completa todos los campos del formulario.', 'error');
        return;
    }
    
    // In a real application, you would process the payment
    // For this demo, we'll just show a success message
    showNotification(`¡Gracias por tu donación de ${amount}€! Tu apoyo marca la diferencia.`, 'success');
    
    // Reset form
    e.target.reset();
}

// Initialize donation form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const donationForm = document.querySelector('.donation-form');
    if (donationForm) {
        donationForm.addEventListener('submit', handleDonationForm);
    }
});

// Volunteer form handling
function handleVolunteerForm(e) {
    e.preventDefault();
    
    const name = document.querySelector('#volunteer-name').value;
    const email = document.querySelector('#volunteer-email').value;
    const phone = document.querySelector('#volunteer-phone').value;
    const interests = document.querySelector('#volunteer-interests').value;
    
    if (!name || !email || !phone || !interests) {
        showNotification('Por favor, completa todos los campos del formulario.', 'error');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show a success message
    showNotification('¡Gracias por tu interés en voluntariado! Nos pondremos en contacto contigo pronto.', 'success');
    
    // Reset form
    e.target.reset();
}

// Initialize volunteer form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const volunteerForm = document.querySelector('.volunteer-form');
    if (volunteerForm) {
        volunteerForm.addEventListener('submit', handleVolunteerForm);
    }
});

// Project filter functionality
function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
}

// Initialize project filters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-filter');
            filterProjects(category);
        });
    });
});

// Search functionality
function handleSearch(e) {
    e.preventDefault();
    
    const searchTerm = document.querySelector('#search-input').value.toLowerCase();
    const searchResults = document.querySelector('#search-results');
    
    if (!searchTerm) {
        searchResults.innerHTML = '<p>Por favor, introduce un término de búsqueda.</p>';
        return;
    }
    
    // In a real application, you would search through your content
    // For this demo, we'll just show a message
    searchResults.innerHTML = `<p>Resultados de búsqueda para "${searchTerm}":</p>`;
}

// Initialize search when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
});

// Back to top button
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.style.position = 'fixed';
    button.style.bottom = '20px';
    button.style.right = '20px';
    button.style.width = '50px';
    button.style.height = '50px';
    button.style.borderRadius = '50%';
    button.style.backgroundColor = '#007bff';
    button.style.color = 'white';
    button.style.border = 'none';
    button.style.cursor = 'pointer';
    button.style.opacity = '0';
    button.style.visibility = 'hidden';
    button.style.transition = 'all 0.3s ease';
    button.style.zIndex = '999';
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when clicked
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top button when DOM is loaded
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// Print functionality
function handlePrint() {
    window.print();
}

// Initialize print button when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const printButton = document.querySelector('.print-btn');
    if (printButton) {
        printButton.addEventListener('click', handlePrint);
    }
});

// Share functionality
function handleShare() {
    if (navigator.share) {
        navigator.share({
            title: 'ANEGSO - Colectivo Empresarial',
            text: 'Descubre cómo ANEGSO está ayudando a personas en necesidad a través de diferentes proyectos.',
            url: window.location.href
        })
        .then(() => console.log('Shared successfully'))
        .catch((error) => console.log('Error sharing:', error));
    } else {
        // Fallback for browsers that don't support the Web Share API
        const dummy = document.createElement('input');
        document.body.appendChild(dummy);
        dummy.value = window.location.href;
        dummy.select();
        document.execCommand('copy');
        document.body.removeChild(dummy);
        showNotification('Enlace copiado al portapapeles', 'success');
    }
}

// Initialize share button when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const shareButton = document.querySelector('.share-btn');
    if (shareButton) {
        shareButton.addEventListener('click', handleShare);
    }
});

// Accessibility improvements
function improveAccessibility() {
    // Add ARIA labels to elements that don't have them
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        if (!button.textContent.trim()) {
            button.setAttribute('aria-label', 'Button');
        }
    });
    
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'skip-link';
    skipLink.style.position = 'absolute';
    skipLink.style.top = '-40px';
    skipLink.style.left = '0';
    skipLink.style.background = '#007bff';
    skipLink.style.color = 'white';
    skipLink.style.padding = '8px';
    skipLink.style.zIndex = '1000';
    skipLink.style.transition = 'top 0.3s';
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id to main sections
    const mainSections = document.querySelectorAll('section');
    mainSections.forEach(section => {
        if (!section.id) {
            section.id = 'main-content';
        }
    });
}

// Initialize accessibility improvements when DOM is loaded
document.addEventListener('DOMContentLoaded', improveAccessibility);

// Performance optimization
function optimizePerformance() {
    // Defer loading of non-critical CSS
    const nonCriticalCSS = document.createElement('link');
    nonCriticalCSS.rel = 'preload';
    nonCriticalCSS.href = 'css/non-critical.css';
    nonCriticalCSS.as = 'style';
    nonCriticalCSS.onload = function() {
        this.rel = 'stylesheet';
    };
    document.head.appendChild(nonCriticalCSS);
    
    // Preload critical resources
    const criticalResources = [
        { href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap', as: 'style' },
        { href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css', as: 'style' }
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource.href;
        link.as = resource.as;
        document.head.appendChild(link);
    });
}

// Initialize performance optimizations when DOM is loaded
document.addEventListener('DOMContentLoaded', optimizePerformance);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In a production environment, you might want to send this error to a logging service
});

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Use relative path for service worker registration
        navigator.serviceWorker.register('./sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed: ', error);
                // Log more detailed error information
                if (error instanceof Error) {
                    console.error('Service Worker Error Details:', error.message, error.stack);
                } else {
                    console.error('Service Worker Registration Error:', error);
                }
            });
    });
}