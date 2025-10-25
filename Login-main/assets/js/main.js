// Main portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize portfolio functionality
    initializePortfolio();
    initializeNavigation();
    initializePreloader();
    initializeMobileMenu();
});

function initializePortfolio() {
    // Portfolio grid functionality
    const portfolioItems = document.querySelectorAll('.portfolio .grid li');
    
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            // Handle portfolio item click
            console.log('Portfolio item clicked');
        });
    });
}

function initializeNavigation() {
    // Desktop Navigation functionality
    const desktopNavItems = document.querySelectorAll('.desktop-nav-element[data-page]');
    
    desktopNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            navigateToPage(targetPage);
            
            // Update active states
            desktopNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Mobile Navigation functionality
    const mobileNavItems = document.querySelectorAll('.mobile-nav-element[data-page]');
    
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            navigateToPage(targetPage);
            
            // Update active states
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            closeMobileMenu();
        });
    });
}

function navigateToPage(pageId) {
    // Hide all pages with slide out animation
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('page--current');
        page.classList.add('slide-out');
    });
    
    // Show target page with slide in animation after a short delay
    setTimeout(() => {
        allPages.forEach(page => {
            page.classList.remove('slide-out');
        });
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('page--current', 'slide-in');
        }
        
        // Remove slide-in class after animation completes
        setTimeout(() => {
            if (targetPage) {
                targetPage.classList.remove('slide-in');
            }
        }, 600);
    }, 300);
    
    // Smooth scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function initializeMobileMenu() {
    const trigger = document.getElementById('trigger-mobile');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (trigger && mobileNav) {
        trigger.addEventListener('change', function() {
            if (this.checked) {
                mobileNav.classList.add('show');
                document.body.style.overflow = 'hidden';
            } else {
                closeMobileMenu();
            }
        });
    }
}

function closeMobileMenu() {
    const trigger = document.getElementById('trigger-mobile');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (trigger && mobileNav) {
        trigger.checked = false;
        mobileNav.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

function initializePreloader() {
    // Preloader functionality
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('preloaded');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000);
        }
    });
}

// Smooth scrolling for navigation
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Contact form handling
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Basic form validation
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', { name, email, message });
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
}

// Handle About button click
document.addEventListener('DOMContentLoaded', function() {
    const aboutButton = document.getElementById('link-about');
    if (aboutButton) {
        aboutButton.addEventListener('click', function(e) {
            e.preventDefault();
            navigateToPage('about');
            
            // Update navigation active states
            const desktopNavItems = document.querySelectorAll('.desktop-nav-element[data-page]');
            const mobileNavItems = document.querySelectorAll('.mobile-nav-element[data-page]');
            
            desktopNavItems.forEach(nav => nav.classList.remove('active'));
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            
            const aboutDesktop = document.querySelector('.desktop-nav-element[data-page="about"]');
            const aboutMobile = document.querySelector('.mobile-nav-element[data-page="about"]');
            
            if (aboutDesktop) aboutDesktop.classList.add('active');
            if (aboutMobile) aboutMobile.classList.add('active');
        });
    }
});
