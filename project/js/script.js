// Navigation handling
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.flexDirection = 'column';
      navLinks.style.gap = '15px';
      navLinks.style.padding = '20px';
      navLinks.style.backdropFilter = 'blur(20px)';
      navLinks.style.background = 'rgba(15, 15, 30, 0.9)';
      navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
      navLinks.style.zIndex = '999';
    });
  }

  // Set active nav item based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Close mobile menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', function () {
      if (hamburger) {
        hamburger.classList.remove('active');
        navLinks.style.display = 'none';
      }
    });
  });

  // Form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      if (name && email && message) {
        console.log('Form submitted:', { name, email, message });
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
      } else {
        alert('Please fill in all fields.');
      }
    });
  }
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Add hover glow effect to icons
document.querySelectorAll('.nav-icon, .feature-icon').forEach(icon => {
  icon.addEventListener('mouseenter', function () {
    this.style.filter = 'drop-shadow(0 0 15px var(--rose-pink))';
  });

  icon.addEventListener('mouseleave', function () {
    this.style.filter = 'drop-shadow(0 0 10px var(--rose-pink))';
  });
});
