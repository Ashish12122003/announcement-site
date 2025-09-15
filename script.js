document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for Register Now button
    const registerBtn = document.getElementById('register-btn');
    const registrationSection = document.getElementById('registration');
    
    if (registerBtn && registrationSection) {
        registerBtn.addEventListener('click', function() {
            registrationSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Form submission handling
    const registerForm = document.getElementById('register-form');
    const successMessage = document.getElementById('success-message');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form input values
            const fullName = document.getElementById('fullname').value;
            const collegeName = document.getElementById('college').value;
            const email = document.getElementById('email').value;
            const selectedEvent = document.getElementById('event').value;
            
            // Here you would typically send this data to a server
            // For this example, we'll redirect to the thank you page
            
            // Store registration data in localStorage (for demo purposes)
            localStorage.setItem('registeredName', fullName);
            localStorage.setItem('registeredEvent', selectedEvent);
            
            // Redirect to thank you page
            window.location.href = 'thank-you.html';
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Display success message
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = 'Your message has been sent successfully!';
            
            contactForm.appendChild(successMsg);
            
            // Reset form
            contactForm.reset();
            
            // Remove success message after 5 seconds
            setTimeout(function() {
                successMsg.remove();
            }, 5000);
        });
    }
    
    // Gallery lightbox functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox');
    
    if (galleryItems.length > 0 && lightbox) {
        const lightboxImg = lightbox.querySelector('img');
        const lightboxClose = lightbox.querySelector('.lightbox-close');
        
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imgSrc = this.querySelector('img').getAttribute('src');
                lightboxImg.setAttribute('src', imgSrc);
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });
        });
        
        // Close lightbox when clicking the close button
        lightboxClose.addEventListener('click', function() {
            lightbox.classList.remove('active');
            document.body.style.overflow = ''; // Re-enable scrolling
        });
        
        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', function(event) {
            if (event.target === this) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close lightbox with ESC key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Display registered event details on thank you page
    const eventHighlight = document.querySelector('.registered-event-name');
    const userName = document.querySelector('.user-name');
    
    if (eventHighlight && userName) {
        const registeredName = localStorage.getItem('registeredName') || 'there';
        const registeredEvent = localStorage.getItem('registeredEvent') || 'the event';
        
        // Get event full name based on value
        let eventFullName = '';
        switch(registeredEvent) {
            case 'hackathon':
                eventFullName = 'Hackathon Challenge';
                break;
            case 'techtalks':
                eventFullName = 'Tech Talks';
                break;
            case 'exhibition':
                eventFullName = 'Project Exhibition';
                break;
            case 'networking':
                eventFullName = 'Networking Mixer';
                break;
            default:
                eventFullName = 'our event';
        }
        
        userName.textContent = registeredName;
        eventHighlight.textContent = eventFullName;
    }
    
    // Add subtle animation to cards on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Apply fade-in animation to event cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Apply fade-in animation to team members
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.style.opacity = 0;
        member.style.transform = 'translateY(20px)';
        member.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(member);
    });
    
    // Apply fade-in animation to gallery items
    const galleryImages = document.querySelectorAll('.gallery-item');
    galleryImages.forEach((item, index) => {
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
        observer.observe(item);
    });
}); 