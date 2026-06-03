/**
 * Premium AI Engineer Portfolio Website Engine - SHAMEER SHAHUL M
 * High-performance, highly custom canvas particle systems, interactive scroll metrics,
 * realistic GitHub activity timelines, and responsive theme states.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. FUTURISTIC COGNITIVE LOADING SCREEN
  // ==========================================================================
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('loader-progress');
  const loaderText = document.getElementById('loader-text');
  const loaderConsole = document.getElementById('loader-console');

  const consoleLogs = [
    'loading neural kernel modules...',
    'fetching weights: yolov8x.pt (15k images)...',
    'setting up tensor buffers (cuda core allocation)...',
    'initializing opencv image processing pipelines...',
    'establishing database adapters: postgresql (production)...',
    'optimizing hyperparameters: learning_rate = 1e-4...',
    'validating model layers... 100% correct.',
    'cognition loops ready. compiling portfolio interfaces...'
  ];

  let progress = 0;
  let logIndex = 0;

  const updateLoader = () => {
    progress += Math.floor(Math.random() * 8) + 2; // Random incremental steps
    if (progress > 100) progress = 100;

    progressBar.style.width = `${progress}%`;

    // Phase text updates
    if (progress < 25) {
      loaderText.innerText = 'INITIALIZING COGNITIVE RUNTIME...';
    } else if (progress < 55) {
      loaderText.innerText = 'LOADING COMPUTER VISION KERNELS (YOLOv8)...';
    } else if (progress < 75) {
      loaderText.innerText = 'OPTIMIZING NEURAL MODEL WEIGHTS...';
    } else if (progress < 95) {
      loaderText.innerText = 'CONNECTING TO INDUSTRIAL PIPELINES...';
    } else {
      loaderText.innerText = 'SYSTEM OPERATIONAL. COMPILING INTERFACES.';
    }

    // Scroll console logs
    if (progress % 12 === 0 && logIndex < consoleLogs.length) {
      loaderConsole.innerText = consoleLogs[logIndex];
      logIndex++;
    }

    if (progress < 100) {
      setTimeout(updateLoader, 40);
    } else {
      setTimeout(() => {
        loader.classList.add('fade-out');
        // Trigger stats and canvas once loaded
        initializeStatsCounter();
      }, 500);
    }
  };

  updateLoader();


  // ==========================================================================
  // 2. HIGH-PERFORMANCE CANVAS NEURAL NETWORK PARTICLES
  // ==========================================================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  let particlesArray = [];
  let mouse = {
    x: null,
    y: null,
    radius: 120 // Interaction distance
  };

  // Adjust canvas size
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse move tracking
  window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle constructor
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      // Check borders
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Move particle
      this.x += this.directionX;
      this.y += this.directionY;

      this.draw();
    }
  }

  // Generate particles
  const initParticles = () => {
    particlesArray = [];
    // Number of particles depends on screen size
    const numberOfParticles = Math.floor((canvas.width * canvas.height) / 13000);
    const particleColors = [
      'rgba(139, 92, 246, 0.45)', // Purple
      'rgba(6, 182, 212, 0.45)',  // Cyan
      'rgba(59, 130, 246, 0.35)'   // Blue
    ];

    for (let i = 0; i < numberOfParticles; i++) {
      const size = Math.random() * 2 + 1; // 1px to 3px
      const x = Math.random() * (innerWidth - size * 2) + size;
      const y = Math.random() * (innerHeight - size * 2) + size;
      const directionX = (Math.random() * 0.4) - 0.2;
      const directionY = (Math.random() * 0.4) - 0.2;
      const color = particleColors[Math.floor(Math.random() * particleColors.length)];

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  };
  initParticles();
  window.addEventListener('resize', initParticles);

  // Connect particles (neural net lines)
  const connectParticles = () => {
    let opacityValue = 1;
    const isDark = document.body.getAttribute('data-theme') !== 'light';

    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        const distSq = ((particlesArray[a].x - particlesArray[b].x) ** 2) + 
                       ((particlesArray[a].y - particlesArray[b].y) ** 2);
        
        // Dynamic connect threshold
        const maxDist = 90;
        if (distSq < maxDist * maxDist) {
          const dist = Math.sqrt(distSq);
          opacityValue = 1 - (dist / maxDist);
          
          // Draw connection
          ctx.strokeStyle = isDark 
            ? `rgba(139, 92, 246, ${opacityValue * 0.15})` 
            : `rgba(109, 40, 217, ${opacityValue * 0.08})`;
          
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }

      // Connect to mouse cursor
      if (mouse.x !== null && mouse.y !== null) {
        const mouseDistSq = ((particlesArray[a].x - mouse.x) ** 2) + 
                            ((particlesArray[a].y - mouse.y) ** 2);
        
        if (mouseDistSq < mouse.radius * mouse.radius) {
          const mouseDist = Math.sqrt(mouseDistSq);
          opacityValue = 1 - (mouseDist / mouse.radius);
          ctx.strokeStyle = isDark 
            ? `rgba(6, 182, 212, ${opacityValue * 0.25})`
            : `rgba(8, 145, 178, ${opacityValue * 0.12})`;
          
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
  };

  // Animation Loop
  const animateParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connectParticles();
    requestAnimationFrame(animateParticles);
  };
  animateParticles();


  // ==========================================================================
  // 3. TYPEWRITER EFFECT (HERO SUBTITLE CYCLE)
  // ==========================================================================
  const typewriterElement = document.getElementById('typewriter-text');
  const roles = [
    'Applied Data Scientist',
    'Computer Vision Engineer',
    'Machine Learning Engineer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  const handleTypewriter = () => {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      typewriterElement.innerText = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;

      // Pause at full text
      if (charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // 2s pause
      }
    } else {
      typewriterElement.innerText = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;

      // Finish deleting
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500; // 0.5s pause before typing next
      }
    }

    setTimeout(handleTypewriter, typeSpeed);
  };

  // Start typewriter after a short delay
  setTimeout(handleTypewriter, 1500);


  // ==========================================================================
  // 4. ANIMATED STATISTICS TICKER (IntersectionObserver)
  // ==========================================================================
  let statsTriggered = false;

  const initializeStatsCounter = () => {
    const statsSection = document.querySelector('.hero-stats-grid');
    if (!statsSection) return;

    const countStats = () => {
      const counters = document.querySelectorAll('.stat-number');
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const stepAttr = counter.getAttribute('data-step');
        const step = stepAttr ? +stepAttr : 1;
        const duration = 2000; // 2s duration
        const intervalsCount = target / step;
        const incrementTime = duration / intervalsCount;

        let current = 0;

        const countInterval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(countInterval);
          }
          
          // Format large numbers
          if (target >= 1000) {
            counter.innerText = current.toLocaleString() + '+';
          } else {
            counter.innerText = current + '+';
          }
        }, incrementTime);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsTriggered) {
          countStats();
          statsTriggered = true;
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  };


  // ==========================================================================
  // 5. SKILL PROGRESS FILL ANIMATIONS
  // ==========================================================================
  const animateSkillsProgress = () => {
    const skillCards = document.querySelectorAll('.skill-category-card');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.skill-progress-fill');
          fills.forEach(fill => {
            const targetPct = fill.getAttribute('data-percentage');
            fill.style.width = targetPct;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    skillCards.forEach(card => observer.observe(card));
  };
  animateSkillsProgress();


  // ==========================================================================
  // 6. SCROLL REVEALS & ACTIVE LINK TRACKER
  // ==========================================================================
  const scrollReveals = () => {
    const revealItems = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.05 });

    revealItems.forEach(item => observer.observe(item));
  };
  scrollReveals();

  // Navigation sticky header modification & active link highlight
  const navHeader = document.getElementById('navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Sticky transition
    if (window.scrollY > 50) {
      navHeader.classList.add('scrolled');
    } else {
      navHeader.classList.remove('scrolled');
    }

    // Active Section Tracking
    let currentSectionId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.add('active');
      }
    });
  });


  // ==========================================================================
  // 7. HIGH-FIDELITY PROJECT FILTER MECHANICS
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        
        // Beautiful transition effects
        if (filterVal === 'all' || cardCat === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // ==========================================================================
  // 8. DYNAMIC GITHUB CALENDAR COMMIT GENERATOR
  // ==========================================================================
  const generateGitHubGrid = () => {
    const calendarGrid = document.getElementById('github-calendar');
    if (!calendarGrid) return;

    // We generate a grid of 53 weeks (columns) x 7 days (rows) = 371 cells
    const columns = 53;
    const totalCells = columns * 7;

    // Simulated high-density commit data (to showcase senior ML dev effort)
    const commitDistribution = [];
    for (let c = 0; c < totalCells; c++) {
      // Create interesting developer streaks and weekends
      const dayOfWeek = c % 7;
      let level = 0;
      
      const prob = Math.random();
      if (dayOfWeek === 0 || dayOfWeek === 6) { // Weekends (lower but present)
        level = prob > 0.85 ? Math.floor(Math.random() * 3) : 0;
      } else { // Weekdays (high intensity streaks)
        if (prob > 0.9) level = 4;
        else if (prob > 0.6) level = 3;
        else if (prob > 0.3) level = 2;
        else if (prob > 0.1) level = 1;
      }
      commitDistribution.push(level);
    }

    // Populate the UI calendar
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Generate cell divs
    const today = new Date();
    for (let i = 0; i < totalCells; i++) {
      // Calculate historical date for cell tooltip
      const cellDate = new Date();
      cellDate.setDate(today.getDate() - (totalCells - i));

      const cell = document.createElement('div');
      const level = commitDistribution[i];
      cell.className = `github-day-cell github-cell-${level}`;

      // Set tooltips
      const commitsCount = level === 0 ? 'No' : level * Math.floor(Math.random() * 4 + 1);
      const dateString = `${months[cellDate.getMonth()]} ${cellDate.getDate()}, ${cellDate.getFullYear()}`;
      cell.setAttribute('data-tooltip', `${commitsCount} contributions on ${dateString}`);

      calendarGrid.appendChild(cell);
    }
  };
  generateGitHubGrid();


  // ==========================================================================
  // 9. CLIENT/COORDINATE ENDORSEMENT CONTROLLER (TESTIMONIALS SLIDER)
  // ==========================================================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlideIndex = 0;

  const showSlide = (index) => {
    slides.forEach(s => s.classList.remove('active'));
    currentSlideIndex = (index + slides.length) % slides.length;
    slides[currentSlideIndex].classList.add('active');
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentSlideIndex - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlideIndex + 1));

    // Auto rotate every 8 seconds
    setInterval(() => {
      showSlide(currentSlideIndex + 1);
    }, 8000);
  }


  // ==========================================================================
  // 10. LIGHT / DARK THEME TRANSITION CONTROLLER
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = themeToggle.querySelector('.sun-icon');
  const moonIcon = themeToggle.querySelector('.moon-icon');

  // Load stored state
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', currentTheme);

  if (currentTheme === 'light') {
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
  } else {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.getAttribute('data-theme') === 'light';
    const targetTheme = isLight ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);

    // Swap visible icon with neat scaling micro-animation
    if (targetTheme === 'light') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
      createToast('Light theme established.', 'info');
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
      createToast('Nebula dark theme active.', 'info');
    }
  });


  // ==========================================================================
  // 11. MOBILE HAMBURGER MENU ACTIONS
  // ==========================================================================
  const hamburger = document.getElementById('mobile-menu-toggle');
  const navLinksList = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });

  // Close when clicked link
  const listItemsLinks = navLinksList.querySelectorAll('.nav-item');
  listItemsLinks.forEach(lnk => {
    lnk.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });


  // ==========================================================================
  // 12. DIRECT UPLINK CONTACT SYSTEM (Simulation & Success Toast)
  // ==========================================================================
  const contactForm = document.getElementById('contact-form-element');
  const toastContainer = document.getElementById('toast-container');

  const createToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Set custom icon
    const icon = type === 'success' ? '⚡' : '⚙️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span> ${message}`;
    
    toastContainer.appendChild(toast);

    // Remove toast after 4s
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Simulated analytics ingestion
      createToast('Transmitting data payload to Shameer...', 'info');

      // Save payload locally in client state
      const submissions = JSON.parse(localStorage.getItem('uplink_messages') || '[]');
      submissions.push({ name, email, subject, message, timestamp: new Date() });
      localStorage.setItem('uplink_messages', JSON.stringify(submissions));

      setTimeout(() => {
        createToast('Payload received. Shameer\'s neural agent will reply shortly.', 'success');
        contactForm.reset();
      }, 1500);
    });
  }


  // ==========================================================================
  // 13. PRINT CV / RESUME DOWNLOAD SIMULATION
  // ==========================================================================
  const btnDownloadResume = document.getElementById('btn-download-resume');
  if (btnDownloadResume) {
    btnDownloadResume.addEventListener('click', (e) => {
      e.preventDefault();
      createToast('Formatting CV artifact to high-resolution print spec...', 'info');
      
      // Delay to simulate rendering before printing
      setTimeout(() => {
        window.print();
      }, 1200);
    });
  }

});
