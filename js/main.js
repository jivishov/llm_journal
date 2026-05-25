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
      var href = this.getAttribute('href');
      if (href === '#' || href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Timeline: drag-to-scroll + wheel-to-horizontal + click-to-section ----

  var timeline = document.querySelector('.timeline');
  if (timeline) {
    var isDown = false;
    var startX = 0;
    var startScroll = 0;
    var moved = 0;            // total px moved during a drag — used to distinguish drag from click
    var DRAG_THRESHOLD = 5;   // px

    timeline.addEventListener('mousedown', function (e) {
      // Only react to the primary (left) button
      if (e.button !== 0) return;
      isDown = true;
      moved = 0;
      startX = e.pageX;
      startScroll = timeline.scrollLeft;
      timeline.classList.add('is-dragging');
    });

    // Listen on window so the drag continues even if the cursor leaves the timeline
    window.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      var dx = e.pageX - startX;
      moved = Math.max(moved, Math.abs(dx));
      timeline.scrollLeft = startScroll - dx;
    });

    window.addEventListener('mouseup', function () {
      if (!isDown) return;
      isDown = false;
      // Defer removing the class so the click handler below can read `moved`
      setTimeout(function () { timeline.classList.remove('is-dragging'); }, 0);
    });

    // Vertical wheel → horizontal scroll (only when there's overflow to scroll)
    timeline.addEventListener('wheel', function (e) {
      var canScrollHorizontally = timeline.scrollWidth > timeline.clientWidth;
      if (!canScrollHorizontally) return;
      // If the user is using a trackpad with horizontal intent, leave it alone
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      timeline.scrollLeft += e.deltaY;
    }, { passive: false });

    // Click (or Enter/Space) on a timeline item → scroll to its phase section
    timeline.querySelectorAll('.timeline-item').forEach(function (item) {
      item.addEventListener('click', function () {
        if (moved > DRAG_THRESHOLD) return;  // it was a drag, not a click
        var targetSel = item.getAttribute('data-scroll-target');
        if (!targetSel) return;
        var target = document.querySelector(targetSel);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      item.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var targetSel = item.getAttribute('data-scroll-target');
        if (!targetSel) return;
        var target = document.querySelector(targetSel);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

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
