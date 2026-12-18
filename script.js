/* ========================================
   Portfolio JavaScript - Collins Olokpedje
   ======================================== */

// ========================================
// Project Data
// ========================================
const projects = [
  {
    id: 'minesible',
    title: 'Minesible',
    description: 'Deploy on-demand Minecraft servers with persistent world saves using OpenTofu, Ansible, and Spacelift stack dependencies. Infrastructure-as-Code for game server orchestration.',
    tech: ['JavaScript', 'OpenTofu', 'Ansible', 'Spacelift', 'AWS', 'Docker'],
    category: ['cloud', 'backend'],
    icon: '☁️',
    iconBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/minesible', external: true }
    ]
  },
  {
    id: 'bank-api-mcp',
    title: 'Bank API MCP',
    description: 'Model Context Protocol server for banking API integration. Enables AI assistants to interact with banking services through standardized MCP interfaces.',
    tech: ['JavaScript', 'MCP', 'Node.js', 'TypeScript', 'API Integration'],
    category: ['backend', 'fullstack'],
    icon: '🏦',
    iconBg: 'linear-gradient(135deg, #10b981, #059669)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/bank_api_mcp', external: true }
    ]
  },
  {
    id: 'http-streamable-mcp',
    title: 'HTTP Streamable MCP',
    description: 'HTTP-based streamable Model Context Protocol implementation for real-time AI tool communication. Supports server-sent events and bidirectional streaming.',
    tech: ['JavaScript', 'MCP', 'SSE', 'Streaming', 'Node.js'],
    category: ['backend'],
    icon: '🔄',
    iconBg: 'linear-gradient(135deg, #06b6d4, #0891b2)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/http-streamable-mcp', external: true }
    ]
  },
  {
    id: 'fastifyApi',
    title: 'Fastify API',
    description: 'High-performance REST API built with Fastify featuring JWT authentication, rate limiting, validation, and comprehensive API documentation with OpenAPI/Swagger.',
    tech: ['JavaScript', 'Fastify', 'JWT', 'OpenAPI', 'TypeScript'],
    category: ['backend'],
    icon: '⚡',
    iconBg: 'linear-gradient(135deg, #f59e0b, #d97706)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/fastifyApi', external: true }
    ]
  },
  {
    id: 'express-jwt',
    title: 'Express JWT Auth',
    description: 'Production-ready Express.js authentication boilerplate with JWT access/refresh tokens, role-based access control, password reset, and email verification.',
    tech: ['JavaScript', 'Express.js', 'JWT', 'MongoDB', 'Nodemailer'],
    category: ['backend', 'fullstack'],
    icon: '🔐',
    iconBg: 'linear-gradient(135deg, #ef4444, #dc2626)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/express-jwt', external: true }
    ]
  },
  {
    id: 'serverless-express-api',
    title: 'Serverless Express API',
    description: 'Serverless Express.js API deployed on AWS Lambda with API Gateway. Features auto-scaling, custom domains, and CI/CD pipeline with GitHub Actions.',
    tech: ['JavaScript', 'Express.js', 'AWS Lambda', 'API Gateway', 'Serverless Framework'],
    category: ['cloud', 'backend'],
    icon: '🚀',
    iconBg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/serverless_Express_API', external: true }
    ]
  },
  {
    id: 'personal-budget',
    title: 'Personal Budget Tracker',
    description: 'Full-stack personal finance application with transaction tracking, budget categories, spending analytics, and data visualization. Built with modern JavaScript stack.',
    tech: ['JavaScript', 'Node.js', 'Express', 'Chart.js', 'SQLite'],
    category: ['fullstack'],
    icon: '💰',
    iconBg: 'linear-gradient(135deg, #10b981, #34d399)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/personal_budget', external: true }
    ]
  },
  {
    id: 'online-career-portal',
    title: 'Online Career Portal',
    description: 'Complete job portal platform where recruiters post vacancies and job seekers search/apply. Features role-based dashboards, application tracking, and email notifications.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'Apache'],
    category: ['fullstack'],
    icon: '💼',
    iconBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/Online-Career-Portal', external: true }
    ]
  },
  {
    id: 'image-inspector',
    title: 'Image Inspector',
    description: 'CLI tool to find and digest-pin official container base images in seconds. Supports Python, .NET, Java, Go, Node.js, Rust, Ubuntu, and more. Security-focused supply chain tool.',
    tech: ['Python', 'Docker', 'CLI', 'Container Security', 'Supply Chain'],
    category: ['backend', 'cloud'],
    icon: '🔍',
    iconBg: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/image-inspector', external: true }
    ]
  },
  {
    id: 'sangrah',
    title: 'Sangrah - Cloud Gallery',
    description: 'Innovative cloud-based photo and video storage platform with event-driven architecture for storing and sharing digital memories. Built with Java and cloud services.',
    tech: ['Java', 'Spring Boot', 'AWS S3', 'Event-Driven', 'Microservices'],
    category: ['fullstack', 'cloud'],
    icon: '📸',
    iconBg: 'linear-gradient(135deg, #f59e0b, #f97316)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/Sangrah---A-cloud-based-gallery', external: true }
    ]
  },
  {
    id: 'terraform-learning',
    title: 'Terraform Beginner to Advanced',
    description: 'Comprehensive Terraform learning resource covering HashiCorp Certified Terraform Associate 2026 curriculum. Infrastructure as Code patterns, modules, and best practices.',
    tech: ['HCL', 'Terraform', 'AWS', 'Azure', 'GCP', 'IaC'],
    category: ['cloud'],
    icon: '🏗️',
    iconBg: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/terraform-beginner-to-advanced-resource', external: true }
    ]
  },
  {
    id: 'hono-serverless-api',
    title: 'Hono Serverless API',
    description: 'Ultra-fast web API built with Hono framework deployed on Cloudflare Workers. Edge computing, minimal bundle size, and TypeScript-first development experience.',
    tech: ['TypeScript', 'Hono', 'Cloudflare Workers', 'Edge Computing'],
    category: ['backend', 'cloud'],
    icon: '⚡',
    iconBg: 'linear-gradient(135deg, #f97316, #fb923c)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/hono-serverless-api', external: true }
    ]
  },
  {
    id: 'hosting-aws-s3-terraform',
    title: 'Static Hosting on AWS S3 + Terraform',
    description: 'Infrastructure as Code for hosting static websites on AWS S3 with CloudFront CDN, Route53 DNS, and ACM certificates. Fully automated with Terraform.',
    tech: ['HCL', 'Terraform', 'AWS S3', 'CloudFront', 'Route53', 'ACM'],
    category: ['cloud'],
    icon: '🌐',
    iconBg: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    links: [
      { text: 'View Code', url: 'https://github.com/Colin-Stark/hosting-website-on-aws-s3-with-terraform-IAC-', external: true }
    ]
  }
];

// ========================================
// DOM Elements Cache
// ========================================
const elements = {
  nav: document.getElementById('nav'),
  navToggle: document.getElementById('navToggle'),
  navMenu: document.getElementById('navMenu'),
  navLinks: document.querySelectorAll('.nav-link'),
  themeToggle: document.getElementById('themeToggle'),
  heroCanvas: document.getElementById('heroCanvas'),
  statNumbers: document.querySelectorAll('.stat-number'),
  projectsGrid: document.getElementById('projectsGrid'),
  filterBtns: document.querySelectorAll('.filter-btn'),
  contactForm: document.getElementById('contactForm'),
  scrollIndicator: document.querySelector('.scroll-indicator')
};

// ========================================
// Theme Management
// ========================================
function initTheme() {
  const savedTheme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  // Icon switching is handled by CSS
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
  // Mobile menu toggle
  elements.navToggle.addEventListener('click', () => {
    const isExpanded = elements.navToggle.getAttribute('aria-expanded') === 'true';
    elements.navToggle.setAttribute('aria-expanded', !isExpanded);
    elements.navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  elements.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      elements.navToggle.setAttribute('aria-expanded', 'false');
      elements.navMenu.classList.remove('active');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    rootMargin: '-100px 0px -66% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        elements.navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // Nav background on scroll
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      elements.nav.style.background = 'rgba(var(--color-bg-elevated), 0.95)';
      elements.nav.style.boxShadow = 'var(--shadow-md)';
    } else {
      elements.nav.style.background = 'rgba(var(--color-bg-elevated), 0.8)';
      elements.nav.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// ========================================
// Hero Canvas Animation
// ========================================
function initHeroCanvas() {
  const canvas = elements.heroCanvas;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;
  let mouseX = 0;
  let mouseY = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width / window.devicePixelRatio;
      this.y = Math.random() * canvas.height / window.devicePixelRatio;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 2 + 1;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '#6366f1' : '#06b6d4';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Mouse interaction
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.02;
        this.vx -= dx * force;
        this.vy -= dy * force;
      }

      // Boundary wrap
      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;
      if (this.x < 0) this.x = w;
      if (this.x > w) this.x = 0;
      if (this.y < 0) this.y = h;
      if (this.y > h) this.y = 0;

      // Velocity decay
      this.vx *= 0.99;
      this.vy *= 0.99;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function initParticles() {
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = Array.from({ length: count }, () => new Particle());
  }

  function connectParticles() {
    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;

    ctx.clearRect(0, 0, w, h);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    connectParticles();

    animationId = requestAnimationFrame(animate);
  }

  function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  }

  // Initialize
  resize();
  initParticles();
  animate();

  canvas.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  // Cleanup on page hide
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

// ========================================
// Counter Animation
// ========================================
function animateCounters() {
  const counters = elements.statNumbers;
  const options = {
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const current = Math.floor(eased * target);
          counter.textContent = current.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = target.toLocaleString();
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(counter);
      }
    });
  }, options);

  counters.forEach(counter => observer.observe(counter));
}

// ========================================
// Projects Filtering & Rendering
// ========================================
function renderProjects(filter = 'all') {
  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category.includes(filter));

  elements.projectsGrid.innerHTML = filtered.map(project => `
    <article class="project-card" data-category="${project.category.join(' ')}">
      <div class="project-header" style="background: ${project.iconBg}">
        <div class="project-icon">${project.icon}</div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech">
          ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project-links">
          ${project.links.map(link => `
            <a href="${link.url}" class="project-link" target="_blank" rel="noopener noreferrer">
              ${link.text}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          `).join('')}
        </div>
      </div>
    </article>
  `).join('');

  // Re-observe for scroll animations
  observeElements();
}

function initProjectFilters() {
  elements.filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });
}

// ========================================
// Scroll Animations
// ========================================
function observeElements() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .project-card, .skill-category, .stat-card, .timeline-item, .achievement-badge');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 50);
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });

  animatedElements.forEach(el => observer.observe(el));
}

// Add animation classes to elements
function addAnimationClasses() {
  // Sections
  document.querySelectorAll('.section-header, .about-content, .about-image, .skills-proficiency, .projects-filter, .contact-info, .contact-form, .footer').forEach(el => {
    el.classList.add('animate-on-scroll');
  });

  // Proficiency bars animation
  document.querySelectorAll('.proficiency-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 100}ms`;
    item.classList.add('animate-on-scroll');
  });
}

// Trigger proficiency bar fills
function animateProficiencyBars() {
  const bars = document.querySelectorAll('.proficiency-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.style.width;
        fill.style.width = '0';
        requestAnimationFrame(() => {
          fill.style.width = width;
        });
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
}

// ========================================
// Contact Form
// ========================================
function initContactForm() {
  elements.contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(elements.contactForm);
    const data = Object.fromEntries(formData);

    const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px; animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1"></path>
      </svg>
      <span>Sending...</span>
    `;

    try {
      // For demo purposes - in production, use Formspree, Netlify Forms, or your own backend
      const response = await fetch(elements.contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        showToast('Message sent successfully!', 'success');
        elements.contactForm.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      // Fallback: open email client
      const mailtoLink = `mailto:collins.olokpedje@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;
      window.location.href = mailtoLink;
      showToast('Opening email client...', 'info');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

// Toast notification
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button class="toast-close" aria-label="Dismiss">&times;</button>
  `;

  const styles = `
    .toast {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      padding: 1rem 1.5rem;
      background: var(--color-bg-elevated);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      display: flex;
      align-items: center;
      gap: 1rem;
      z-index: var(--z-tooltip);
      animation: slideIn 0.3s ease-out;
      max-width: 400px;
    }
    .toast-success { border-left: 4px solid var(--color-success); }
    .toast-error { border-left: 4px solid var(--color-error); }
    .toast-info { border-left: 4px solid var(--color-primary); }
    .toast-close {
      background: none;
      border: none;
      font-size: 1.25rem;
      color: var(--color-text-muted);
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `;

  if (!document.getElementById('toast-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'toast-styles';
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
  }

  document.body.appendChild(toast);

  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  });

  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideIn 0.3s ease-out reverse';
      setTimeout(() => toast.remove(), 300);
    }
  }, 5000);
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========================================
// Parallax Effect
// ========================================
function initParallax() {
  const orbs = document.querySelectorAll('.gradient-orb');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    orbs.forEach((orb, index) => {
      const speed = 0.3 + index * 0.1;
      orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }, { passive: true });
}

// ========================================
// Keyboard Navigation
// ========================================
function initKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    // Escape closes mobile menu
    if (e.key === 'Escape' && elements.navMenu.classList.contains('active')) {
      elements.navToggle.setAttribute('aria-expanded', 'false');
      elements.navMenu.classList.remove('active');
      elements.navToggle.focus();
    }

    // Tab trapping in mobile menu (basic)
    if (e.key === 'Tab' && elements.navMenu.classList.contains('active')) {
      const focusableElements = elements.navMenu.querySelectorAll('a, button');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  });
}

// ========================================
// Performance: Reduce motion
// ========================================
function respectReducedMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReduced.matches) {
    document.documentElement.style.setProperty('--transition-base', '0.01ms');
    document.documentElement.style.setProperty('--transition-slow', '0.01ms');
    document.documentElement.style.setProperty('--transition-spring', '0.01ms');
  }

  prefersReduced.addEventListener('change', (e) => {
    if (e.matches) {
      document.documentElement.style.setProperty('--transition-base', '0.01ms');
      document.documentElement.style.setProperty('--transition-slow', '0.01ms');
      document.documentElement.style.setProperty('--transition-spring', '0.01ms');
    } else {
      document.documentElement.style.removeProperty('--transition-base');
      document.documentElement.style.removeProperty('--transition-slow');
      document.documentElement.style.removeProperty('--transition-spring');
    }
  });
}

// ========================================
// Initialize Everything
// ========================================
function init() {
  // Core features
  initTheme();
  initNavigation();
  initSmoothScroll();
  initKeyboardNav();
  respectReducedMotion();

  // Visual effects
  initHeroCanvas();
  initParallax();

  // Animations
  addAnimationClasses();
  animateCounters();
  animateProficiencyBars();
  observeElements();

  // Projects
  renderProjects();
  initProjectFilters();

  // Forms
  initContactForm();

  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);

  // Add loaded class for CSS transitions
  document.body.classList.add('loaded');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for potential testing
window.PortfolioApp = {
  projects,
  renderProjects,
  toggleTheme
};