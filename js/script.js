// 1. Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle Nav
    nav.classList.toggle('nav-active');
    
    // Animate Links
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

// 2. Form Validation (Raven Logic)
const form = document.getElementById('raven-form');
if(form) { // Only run if form exists on page
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const successMsg = document.getElementById('success-msg');
        let isValid = true;

        // Reset errors
        document.querySelectorAll('.error-msg').forEach(msg => msg.style.display = 'none');
        
        if(name.value.trim() === '') {
            name.nextElementSibling.style.display = 'block';
            isValid = false;
        }

        if(!email.value.includes('@')) {
            email.nextElementSibling.style.display = 'block';
            isValid = false;
        }

        if(message.value.trim() === '') {
            message.nextElementSibling.style.display = 'block';
            isValid = false;
        }

        if(isValid) {
            successMsg.style.display = 'block';
            form.reset();
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }
    });
}