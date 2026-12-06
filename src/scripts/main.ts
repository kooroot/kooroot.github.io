// Mobile menu toggle
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  // Close menu on link click
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

// Header scroll background
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-primary/95', 'backdrop-blur-lg', 'border-b', 'border-border');
    } else {
      header.classList.remove('bg-primary/95', 'backdrop-blur-lg', 'border-b', 'border-border');
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// IntersectionObserver scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.fade-in-up, .stagger-children').forEach((el) => {
    observer.observe(el);
  });
}


// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initScrollAnimations();
});

// Re-init on Astro page transitions (if using View Transitions)
document.addEventListener('astro:after-swap', () => {
  initMobileMenu();
  initHeaderScroll();
  initScrollAnimations();
});
