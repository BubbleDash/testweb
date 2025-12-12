// JavaScript for interactive effects and animations

// DOM Elements
const navbarToggle = document.getElementById('navbarToggle');
const navbarNav = document.querySelector('.navbar-nav');
const navbar = document.querySelector('.navbar');
const filterButtons = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');
const fadeElements = document.querySelectorAll('.fade-in');
const navLinks = document.querySelectorAll('.nav-link');

// Responsive Navigation Menu
navbarToggle.addEventListener('click', () => {
    navbarNav.classList.toggle('active');
    navbarToggle.classList.toggle('active');
    
    // Animate the hamburger menu
    const bars = navbarToggle.querySelectorAll('.bar');
    bars[0].style.transform = navbarNav.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'rotate(0) translate(0, 0)';
    bars[1].style.opacity = navbarNav.classList.contains('active') ? '0' : '1';
    bars[2].style.transform = navbarNav.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'rotate(0) translate(0, 0)';
});

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navbarNav.classList.contains('active')) {
            navbarNav.classList.remove('active');
            navbarToggle.classList.remove('active');
            
            const bars = navbarToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'rotate(0) translate(0, 0)';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'rotate(0) translate(0, 0)';
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Portfolio Filtering
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get filter value
        const filter = button.getAttribute('data-filter');
        
        // Filter work items
        workItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                // Add animation when showing items
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    item.classList.add('hidden');
                }, 300);
            }
        });
    });
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe fade-in elements
fadeElements.forEach(element => {
    observer.observe(element);
});

// Add fade-in class to elements that should animate on scroll
function addFadeInClass() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        if (!section.querySelector('.fade-in')) {
            const children = section.querySelectorAll('div, h2, h3, p, button, .work-card');
            children.forEach(child => {
                if (!child.classList.contains('section-header') && !child.closest('.section-header')) {
                    child.classList.add('fade-in');
                    observer.observe(child);
                }
            });
        }
    });
}

// Call the function after DOM is loaded
document.addEventListener('DOMContentLoaded', addFadeInClass);

// Smooth scroll for anchor links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Adjust for navbar height
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Work card hover effects
workItems.forEach(item => {
    const card = item.querySelector('.work-card');
    const info = item.querySelector('.work-info');
    
    if (card && info) {
        card.addEventListener('mouseenter', () => {
            info.style.transform = 'translateY(-10px)';
            info.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            info.style.transform = 'translateY(0)';
        });
    }
});

// Button hover effects
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
    });
});

// Social link hover effects
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateY(-3px)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0)';
    });
});

// Skill bar animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Animate skill bars when about section is visible
const aboutSection = document.getElementById('about');
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

aboutObserver.observe(aboutSection);

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.textContent = '消息发送成功！';
        successMessage.style.cssText = `
            background-color: #4CAF50;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            font-weight: 600;
            animation: slideInUp 0.5s ease;
        `;
        
        contactForm.appendChild(successMessage);
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    });
}

// Add slide-in-up animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Initial load animations
window.addEventListener('load', () => {
    // Add loading animation class
    document.body.classList.add('loaded');
    
    // Animate skill bars if about section is already visible
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
        animateSkillBars();
    }
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Add hover effects to skill tags
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'translateY(-3px) scale(1.05)';
        tag.style.boxShadow = '0 5px 15px rgba(255, 46, 99, 0.3)';
    });
    
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = 'translateY(0) scale(1)';
        tag.style.boxShadow = 'none';
    });
});

// Dynamic copyright year
const currentYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.footer-bottom p');
if (copyrightElement) {
    copyrightElement.textContent = `© ${currentYear} Creative Portfolio. All rights reserved.`;
}