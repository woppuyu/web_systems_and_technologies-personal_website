// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    // Show/hide scroll to top button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add click and hover effects to images only
    const images = document.querySelectorAll('figure img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    images.forEach(img => {
        // Click to open lightbox
        img.addEventListener('click', function() {
            lightboxImage.src = this.src;
            lightboxImage.alt = this.alt;
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
        
        // Hover effects
        img.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1) saturate(1.2)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    });
    
    // Close lightbox functionality
    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
    
    // Close lightbox when clicking anywhere
    lightbox.addEventListener('click', function(event) {
        closeLightbox();
    });
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
    
    // Show custom welcome modal when page loads
    const welcomeModal = document.getElementById('welcomeModal');
    const closeBtn = document.querySelector('.close');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggleBtn.textContent = '☀️ Light Mode';
    }
    
    setTimeout(() => {
        welcomeModal.style.display = 'block';
    }, 1000);
    
    // Theme toggle functionality
    themeToggleBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeToggleBtn.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleBtn.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Close modal when clicking the X button
    closeBtn.addEventListener('click', function() {
        welcomeModal.style.display = 'none';
    });
    
    // Close modal when clicking the "Get Started" button
    modalCloseBtn.addEventListener('click', function() {
        welcomeModal.style.display = 'none';
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === welcomeModal) {
            welcomeModal.style.display = 'none';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && welcomeModal.style.display === 'block') {
            welcomeModal.style.display = 'none';
        }
    });
});
