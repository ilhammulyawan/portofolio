/* ===================================================
   MULYAWAN WEB - JavaScript
   =================================================== */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ---- Back to top ----
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navbarHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});

// ---- Pricing toggle ----
const pricingToggle = document.getElementById('pricingToggle');
const labelMonthly = document.getElementById('labelMonthly');
const labelYearly = document.getElementById('labelYearly');
const priceAmounts = document.querySelectorAll('.price-amount');

let isYearly = false;

pricingToggle.addEventListener('click', () => {
  isYearly = !isYearly;
  pricingToggle.classList.toggle('on', isYearly);
  labelMonthly.classList.toggle('active', !isYearly);
  labelYearly.classList.toggle('active', isYearly);

  priceAmounts.forEach(el => {
    if (isYearly) {
      el.textContent = el.dataset.yearly;
    } else {
      el.textContent = el.dataset.oneTime;
    }
  });
});

// ---- Portfolio filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        requestAnimationFrame(() => {
          item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        });
      } else {
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        setTimeout(() => { item.style.display = 'none'; }, 300);
      }
    });
  });
});

// ---- FAQ Accordion ----
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all
    faqItems.forEach(i => i.classList.remove('open'));
    // Open clicked if was closed
    if (!isOpen) item.classList.add('open');
  });
});

// ---- Contact form -> WhatsApp redirect ----
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const budget = document.getElementById('budget').value;
  const message = document.getElementById('message').value.trim();

  const serviceLabels = {
    landing: 'Landing Page',
    company: 'Company Profile',
    ecommerce: 'Toko Online / E-Commerce',
    booking: 'Website Booking',
    blog: 'Blog / Berita',
    maintenance: 'Maintenance / Revamp',
    custom: 'Custom'
  };

  const budgetLabels = {
    '500k': '< Rp 500.000',
    '1jt': 'Rp 500.000 – Rp 1.000.000',
    '2jt': 'Rp 1.000.000 – Rp 2.000.000',
    '5jt': 'Rp 2.000.000 – Rp 5.000.000',
    '5jt+': '> Rp 5.000.000'
  };

  const waMessage =
    `Halo Mulyawan Web! 👋\n\n` +
    `Saya ingin konsultasi pembuatan website:\n\n` +
    `👤 Nama: ${name}\n` +
    `📱 No. WA: ${phone}\n` +
    (email ? `📧 Email: ${email}\n` : '') +
    `🖥️ Layanan: ${serviceLabels[service] || service}\n` +
    (budget ? `💰 Budget: ${budgetLabels[budget] || budget}\n` : '') +
    `\n📝 Kebutuhan:\n${message}\n\n` +
    `Mohon informasinya. Terima kasih! 🙏`;

  const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

// ---- Intersection Observer for animations ----
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-animated');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => {
  const delay = el.dataset.delay;
  if (delay) {
    el.style.transitionDelay = delay + 'ms';
  }
  observer.observe(el);
});

// ---- Counter animation for hero stats ----
function animateCounter(el, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (el.dataset.suffix || '');
  }, 16);
}

// Trigger counter when hero stats are visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stats are already showing text values, no need to animate from raw numbers
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a:not(.btn)');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinksAll.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--primary)';
    }
  });
}, { passive: true });
