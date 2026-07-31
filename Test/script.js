(function () {
  'use strict';

  /* =========================================================
     DATA
     ========================================================= */

  var skillCategories = [
    {
      title: 'Frontend',
      color: 'var(--primary)',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 5L3 12l5 7M16 5l5 7-5 7M14 4l-4 16"/></svg>',
      skills: [
        { name: 'HTML / CSS', level: 90, icon: '🌐' },
        { name: 'JavaScript', level: 80, icon: '⚡' },
        { name: 'React', level: 72, icon: '⚛️' },
        { name: 'Tailwind CSS', level: 85, icon: '🎨' }
      ]
    },
    {
      title: 'Backend',
      color: 'var(--accent)',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><circle cx="7" cy="7" r="0.5" fill="currentColor"/><circle cx="7" cy="17" r="0.5" fill="currentColor"/></svg>',
      skills: [
        { name: 'Node.js', level: 70, icon: '🟢' },
        { name: 'PHP / Laravel', level: 75, icon: '🔵' },
        { name: 'MySQL', level: 80, icon: '🗄️' },
        { name: 'REST APIs', level: 74, icon: '🔗' }
      ]
    },
    {
      title: 'Mobile',
      color: '#7C3AED',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
      skills: [
        { name: 'React Native', level: 68, icon: '📱' },
        { name: 'Flutter', level: 60, icon: '🦋' },
        { name: 'Android (Java)', level: 65, icon: '🤖' }
      ]
    },
    {
      title: 'Tools & Others',
      color: '#059669',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.1-3.1a5 5 0 01-6.4 6.4L6.7 20.3a2 2 0 01-2.8-2.8L11.6 9.8a5 5 0 016.4-6.4l-3.1 3.1z"/></svg>',
      skills: [
        { name: 'Git / GitHub', level: 85, icon: '🔧' },
        { name: 'Figma', level: 70, icon: '🎭' },
        { name: 'VS Code', level: 92, icon: '💙' },
        { name: 'Linux CLI', level: 65, icon: '🐧' }
      ]
    }
  ];

  var projects = [
    {
      title: 'EMB DENR Region 6 System',
      description: 'Environmental Monitoring Bureau document management and permit tracking system. Built for real government operations during OJT.',
      tags: ['PHP', 'MySQL', 'Bootstrap', 'Laravel'],
      image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c1eb3d60-1777367904588.png',
      alt: 'Dark government office with monitors showing data dashboards',
      highlight: 'Real-world government deployment',
      period: '3 months OJT',
      type: 'Web App'
    },
    {
      title: 'Mobile Inventory Tracker',
      description: 'Cross-platform mobile app for inventory management with barcode scanning and real-time sync.',
      tags: ['React Native', 'SQLite', 'REST API'],
      image: 'https://images.unsplash.com/photo-1653022053712-9bbe4c1de4be',
      alt: 'Phone screen with inventory app in dark room',
      highlight: 'Cross-platform iOS & Android',
      period: 'Capstone Project',
      type: 'Mobile App'
    },
    {
      title: 'Campus Event Portal',
      description: 'Full-stack web portal for ISUFST campus events — registration, scheduling, and notification system for students and faculty.',
      tags: ['React', 'Node.js', 'MongoDB'],
      image: 'https://img.rocket.new/generatedImages/rocket_gen_img_11c6d919a-1778241377796.png',
      alt: 'University auditorium event space with stage lighting',
      highlight: 'Used by 200+ students',
      period: 'Academic Project',
      type: 'Web App'
    }
  ];

  /* =========================================================
     RENDER: Skills
     ========================================================= */

  function renderSkills() {
    var grid = document.getElementById('skillsGrid');
    if (!grid) return;
    var html = '';

    skillCategories.forEach(function (cat) {
      html += '<div class="skill-card">';
      html += '  <div class="skill-card-header">';
      html += '    <div class="skill-cat-icon" style="background:' + cat.color + '20; border:1.5px solid ' + cat.color + '40; color: var(--foreground);">' + cat.icon + '</div>';
      html += '    <h3 class="skill-cat-title">' + cat.title + '</h3>';
      html += '  </div>';

      cat.skills.forEach(function (skill) {
        html += '  <div class="skill-row">';
        html += '    <div class="skill-row-top">';
        html += '      <span class="skill-name"><span>' + skill.icon + '</span>' + skill.name + '</span>';
        html += '      <span class="skill-percent">' + skill.level + '%</span>';
        html += '    </div>';
        html += '    <div class="skill-bar-track">';
        html += '      <div class="skill-bar-fill" data-width="' + skill.level + '"></div>';
        html += '    </div>';
        html += '  </div>';
      });

      html += '</div>';
    });

    grid.innerHTML = html;
  }

  /* =========================================================
     RENDER: Projects
     ========================================================= */

  function renderProjects() {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return;
    var html = '';

    projects.forEach(function (p) {
      html += '<div class="project-card" data-cursor-hover>';
      html += '  <div class="project-image-wrap">';
      html += '    <img src="' + p.image + '" alt="' + p.alt + '" loading="lazy" onerror="this.src=\'https://via.placeholder.com/600x400?text=Project+Image\'" />';
      html += '    <div class="project-overlay"></div>';
      html += '    <div class="badge-type">' + p.type + '</div>';
      html += '    <div class="badge-period">' + p.period + '</div>';
      html += '    <div class="project-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg></div>';
      html += '  </div>';
      html += '  <div class="project-body">';
      html += '    <p class="project-highlight">' + p.highlight + '</p>';
      html += '    <h3 class="project-title">' + p.title + '</h3>';
      html += '    <p class="project-desc">' + p.description + '</p>';
      html += '    <div class="project-tags">';
      p.tags.forEach(function (tag) {
        html += '<span class="project-tag">' + tag + '</span>';
      });
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
    });

    grid.innerHTML = html;
  }

  /* =========================================================
     CUSTOM CURSOR
     ========================================================= */

  function initCustomCursor() {
    var dot = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;
    if (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    var mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    function onEnter() {
      dot.style.width = '6px';
      dot.style.height = '6px';
      dot.style.background = 'var(--accent)';
      ring.style.width = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = 'rgba(212,160,23,0.6)';
    }

    function onLeave() {
      dot.style.width = '12px';
      dot.style.height = '12px';
      dot.style.background = 'var(--primary)';
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(0,179,168,0.5)';
    }

    function bindInteractive() {
      var els = document.querySelectorAll('a, button, [data-cursor-hover]');
      els.forEach(function (el) {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    }

    bindInteractive();
    // Re-bind after dynamic content (projects/skills) renders
    window.addEventListener('content-rendered', bindInteractive);
  }

  /* =========================================================
     PARTICLE CANVAS (Hero background)
     ========================================================= */

  function initParticles() {
    var canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var colors = ['rgba(0,179,168,', 'rgba(0,122,114,', 'rgba(212,160,23,'];
    var particles = [];
    var rafId;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    var count = 55;
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ')';
        ctx.fill();
      });

      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(0,179,168,' + (0.12 * (1 - dist / 110)) + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    draw();
  }

  /* =========================================================
     NAVBAR: scroll state + mobile menu + smooth scroll
     ========================================================= */

  function initNav() {
    var navbar = document.getElementById('navbar');
    var navbarInner = document.getElementById('navbarInner');
    var hamburgerBtn = document.getElementById('hamburgerBtn');
    var hamburgerIcon = document.getElementById('hamburgerIcon');
    var mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

    function onScroll() {
      var scrolled = window.scrollY > 40;
      if (navbar) navbar.classList.toggle('scrolled', scrolled);
      if (navbarInner) navbarInner.classList.toggle('scrolled', scrolled);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function closeMenu() {
      if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('open');
      if (hamburgerIcon) {
        hamburgerIcon.innerHTML = '<path d="M4 6h16M4 12h16M4 18h16"/>';
      }
    }

    function openMenu() {
      if (mobileMenuOverlay) mobileMenuOverlay.classList.add('open');
      if (hamburgerIcon) {
        hamburgerIcon.innerHTML = '<path d="M6 6l12 12M6 18L18 6"/>';
      }
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', function () {
        var isOpen = mobileMenuOverlay && mobileMenuOverlay.classList.contains('open');
        if (isOpen) { closeMenu(); } else { openMenu(); }
      });
    }

    if (mobileMenuOverlay) {
      mobileMenuOverlay.addEventListener('click', function (e) {
        if (e.target === mobileMenuOverlay) closeMenu();
      });
    }

    // Smooth scroll for all [data-target] elements
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-target]');
      if (!el) return;
      var targetSel = el.getAttribute('data-target');
      var targetEl = document.querySelector(targetSel);
      if (targetEl) {
        e.preventDefault();
        closeMenu();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Footer/other anchor links with href starting with #
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (href.length > 1) {
          var targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }

  /* =========================================================
     SCROLL REVEAL: skill bars, skill cards, project cards
     ========================================================= */

  function initScrollReveal() {
    // Skill bar fills
    var bars = document.querySelectorAll('.skill-bar-fill');
    if (bars.length) {
      var barObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var bar = entry.target;
            var target = bar.getAttribute('data-width') || '0';
            bar.style.width = target + '%';
          }
        });
      }, { threshold: 0.3 });
      bars.forEach(function (bar) { barObserver.observe(bar); });
    }

    // Skill cards fade-in
    var skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length) {
      var skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              entry.target.classList.add('visible');
            }, i * 100);
          }
        });
      }, { threshold: 0.15 });
      skillCards.forEach(function (c) { skillObserver.observe(c); });
    }

    // Project cards fade-in
    var projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length) {
      var projObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              entry.target.classList.add('visible');
            }, i * 120);
          }
        });
      }, { threshold: 0.1 });
      projectCards.forEach(function (c) { projObserver.observe(c); });
    }
  }

  /* =========================================================
     CONTACT FORM
     ========================================================= */

  function initContactForm() {
    var form = document.getElementById('contactForm');
    var submitBtn = document.getElementById('submitBtn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Mock submit handler — connect to a backend endpoint here
      if (submitBtn) submitBtn.textContent = '✓ Message Sent!';
      setTimeout(function () {
        if (submitBtn) submitBtn.textContent = 'Send Message';
      }, 3000);
      form.reset();
    });
  }

  /* =========================================================
     INIT
     ========================================================= */

  document.addEventListener('DOMContentLoaded', function () {
    renderSkills();
    renderProjects();
    window.dispatchEvent(new Event('content-rendered'));

    initCustomCursor();
    initParticles();
    initNav();
    initScrollReveal();
    initContactForm();
  });
})();