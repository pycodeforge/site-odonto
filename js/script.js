// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
  });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Testimonials Slider
const track = document.querySelector('.testimonials-track');
const cards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

let currentIndex = 0;
let cardsPerView = 3;

function updateCardsPerView() {
  if (window.innerWidth <= 768) {
    cardsPerView = 1;
  } else if (window.innerWidth <= 1024) {
    cardsPerView = 2;
  } else {
    cardsPerView = 3;
  }
}

function createDots() {
  dotsContainer.innerHTML = '';
  const totalDots = Math.ceil(cards.length / cardsPerView);
  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 16;
  track.style.transform = `translateX(-${currentIndex * cardWidth * cardsPerView}px)`;
  
  // Update dots
  document.querySelectorAll('.slider-dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function goToSlide(index) {
  const totalSlides = Math.ceil(cards.length / cardsPerView);
  currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
  updateSlider();
}

prevBtn.addEventListener('click', () => {
  goToSlide(currentIndex - 1);
});

nextBtn.addEventListener('click', () => {
  goToSlide(currentIndex + 1);
});

// Auto slide
let autoSlideInterval = setInterval(() => {
  const totalSlides = Math.ceil(cards.length / cardsPerView);
  goToSlide((currentIndex + 1) % totalSlides);
}, 5000);

// Pause auto slide on hover
const slider = document.getElementById('testimonialsSlider');
slider.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
slider.addEventListener('mouseleave', () => {
  autoSlideInterval = setInterval(() => {
    const totalSlides = Math.ceil(cards.length / cardsPerView);
    goToSlide((currentIndex + 1) % totalSlides);
  }, 5000);
});

// Initialize slider
updateCardsPerView();
createDots();

window.addEventListener('resize', () => {
  updateCardsPerView();
  createDots();
  updateSlider();
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');
    
    // Close all items
    document.querySelectorAll('.faq-item').forEach(faqItem => {
      faqItem.classList.remove('active');
      faqItem.querySelector('.faq-answer').style.maxHeight = null;
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Appointment Form
const appointmentForm = document.getElementById('appointmentForm');
const successModal = document.getElementById('successModal');

// Set minimum date to today
const dateInput = document.getElementById('data');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Phone mask
const phoneInput = document.getElementById('telefone');
phoneInput.addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  
  if (value.length > 6) {
    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
  } else if (value.length > 2) {
    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
  } else if (value.length > 0) {
    value = `(${value}`;
  }
  
  e.target.value = value;
});

// CPF mask
const cpfInput = document.getElementById('cpf');
cpfInput.addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  
  if (value.length > 9) {
    value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9)}`;
  } else if (value.length > 6) {
    value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
  } else if (value.length > 3) {
    value = `${value.slice(0, 3)}.${value.slice(3)}`;
  }
  
  e.target.value = value;
});

// Form submission
appointmentForm.addEventListener('submit', function (e) {
  e.preventDefault();
  
  // Simulate form submission
  const submitBtn = this.querySelector('button[type="submit"]');
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    // Show success modal
    successModal.classList.add('active');
    
    // Reset form
    appointmentForm.reset();
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Solicitar Agendamento';
    submitBtn.disabled = false;
  }, 1500);
});

// Close modal
function closeModal() {
  successModal.classList.remove('active');
}

// Close modal on outside click
successModal.addEventListener('click', (e) => {
  if (e.target === successModal) {
    closeModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .team-card, .contact-card, .feature-item, .faq-item, .blog-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Stagger animations
document.querySelectorAll('.services-grid, .team-grid, .contact-grid, .features-grid, .blog-grid').forEach(grid => {
  const items = grid.children;
  Array.from(items).forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  function update() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start) + (element.dataset.suffix || '');
      requestAnimationFrame(update);
    } else {
      element.textContent = target + (element.dataset.suffix || '');
    }
  }
  
  update();
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text);
        const suffix = text.replace(/[0-9]/g, '');
        stat.dataset.suffix = suffix;
        animateCounter(stat, number);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

// WhatsApp button pulse animation control
const whatsappBtn = document.querySelector('.whatsapp-float');
let pulseTimeout;

function startPulse() {
  whatsappBtn.style.animation = 'pulse 2s infinite';
}

function stopPulse() {
  whatsappBtn.style.animation = 'none';
  clearTimeout(pulseTimeout);
  pulseTimeout = setTimeout(startPulse, 10000);
}

whatsappBtn.addEventListener('mouseenter', stopPulse);
whatsappBtn.addEventListener('mouseleave', startPulse);

console.log('OdontoVida website loaded successfully! 🦷');
