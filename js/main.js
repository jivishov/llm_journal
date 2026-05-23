/* ============================================
   LLM Portfolio — Main JS
   ============================================ */

// ---- Theme Management ----
// Runs immediately (before DOMContentLoaded) to prevent flash

(function initTheme() {
  var stored = localStorage.getItem('theme-preference');
  var theme = stored || getTimeBasedTheme();
  applyTheme(theme);
})();

function getTimeBasedTheme() {
  var hour = new Date().getHours(); // 0-23, client local time
  // Dark: 20:00 – 06:59 | Light: 07:00 – 19:59
  return (hour >= 7 && hour < 20) ? 'light' : 'dark';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  var current = document.documentElement.getAttribute('data-theme');
  var next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme-preference', next);
}

// ---- DOM Ready ----

document.addEventListener('DOMContentLoaded', function () {

  // Bind toggle button
  var toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }

  // ---- Scroll-triggered fade-in animations ----

  var animatedElements = document.querySelectorAll('.animate-in, .project-card, .timeline-item');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(function (el, index) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease ' + (index * 0.08) + 's, transform 0.5s ease ' + (index * 0.08) + 's';
      observer.observe(el);
    });
  } else {
    animatedElements.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // ---- Smooth scroll for anchor links ----

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Active nav highlighting on scroll ----

  var sections = document.querySelectorAll('.phase-section[id]');
  var navLinks = document.querySelectorAll('.header-nav a[href^="#"]');

  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', function () {
      var current = '';
      sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(function (link) {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
          link.style.color = 'var(--text-primary)';
        }
      });
    });
  }
});
