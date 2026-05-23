/* ==========================================================================
   AETHERIS // THE INTERACTIVE ENGINE
   Futuristic 3D Hyper Showroom & Real-Time Telemetry Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // State Management
  const state = {
    isDashboardActive: false,
    activePreset: 'normal', // normal, high, low
    grossRevenue: 14840200,
    chassisDelivered: 164,
    activeBidders: 1840,
    acquisitionRate: 4.8,
    isMobile: window.innerWidth <= 768,
    cursor: { x: 0, y: 0, targetX: 0, targetY: 0, hover: false },
    bgParticles: [],
    graphData: [],
    graphTargetData: [],
    graphLabels: []
  };

  // Helper: Format Numbers with Commas
  const formatNumber = (num) => {
    return Math.floor(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Helper: Generate Random Number in Range
  const randomRange = (min, max) => Math.random() * (max - min) + min;

  // Global Configs
  const carDatabase = [
    { name: 'Lamborghini Revuelto', price: 608000, speed: '350 KM/H', propulsion: 'Plug-in V12', rating: '4.9', code: 'REVUELTO-82', badge: 'HYBRID HYPERCAR' },
    { name: 'Ferrari SF90', price: 524000, speed: '340 KM/H', propulsion: 'V8 Hybrid', rating: '4.9', code: 'SF90-44', badge: 'RACING SOUL' },
    { name: 'Porsche Taycan S', price: 194900, speed: '260 KM/H', propulsion: '100% Electric', rating: '4.9', code: 'TAYCAN-09', badge: 'ZERO EMISSION' },
    { name: 'BMW i8 Cyber', price: 147500, speed: '250 KM/H', propulsion: 'Hybrid Sync', rating: '4.7', code: 'I8-CYBER-11', badge: 'HYBRID DESIGN' },
    { name: 'Audi e-tron GT', price: 104900, speed: '245 KM/H', propulsion: '100% Electric', rating: '4.8', code: 'E-TRON-67', badge: 'MATRIX TECH' }
  ];

  const firstNames = ['K.', 'E.', 'A.', 'M.', 'J.', 'T.', 'R.', 'S.', 'L.', 'V.'];
  const lastNames = ['ARASAKA', 'RASMUSSEN', 'AL-SABAH', 'SCHMIDT', 'DUPONT', 'TAKAHASHI', 'KOWALSKI', 'COOPER', 'VEGA', 'BELLINI'];
  const locations = ['TOKYO', 'OSLO', 'DUBAI', 'MUNICH', 'PARIS', 'NEO-SEOUL', 'LONDON', 'NEW YORK', 'ZURICH', 'MILAN'];


  /* ==========================================================================
     1. SYSTEM INITIALIZATION & LOADING SCREEN
     ========================================================================== */
  const initSystemLoader = () => {
    const loadingScreen = document.getElementById('loading-screen');
    const loaderFill = document.getElementById('loader-fill');
    const loaderPercent = document.getElementById('loader-percent');
    
    if (!loadingScreen) return;

    let progress = 0;
    const duration = 2000; // 2 seconds loader
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const loadTimer = setInterval(() => {
      // Add slight randomness to loading ticks
      const randomBoost = Math.random() > 0.85 ? randomRange(2, 6) : 0;
      progress += step + randomBoost;

      if (progress >= 100) {
        progress = 100;
        clearInterval(loadTimer);
        
        // Loader filled - trigger exit animations
        setTimeout(() => {
          loadingScreen.style.opacity = '0';
          loadingScreen.style.transform = 'translateY(-100%)';
          
          // Re-enable page scrolling
          document.body.style.overflow = 'visible';
          
          // Trigger animations that should fire immediately
          triggerEntranceAnimations();
        }, 300);
      }

      loaderFill.style.width = `${progress}%`;
      loaderPercent.textContent = `${Math.floor(progress)}%`;
    }, intervalTime);
  };


  /* ==========================================================================
     2. DYNAMIC ENTRANCE ANIMATIONS
     ========================================================================== */
  const triggerEntranceAnimations = () => {
    // Initial Stat Counters Trigger
    animateAllCounters();

    // Trigger hero texts immediate entry
    const heroTexts = document.querySelectorAll('.animate-txt');
    heroTexts.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, index * 180);
    });
  };


  /* ==========================================================================
     3. HIGH-PERFORMANCE CUSTOM CURSOR & BACKLIGHT GLOW
     ========================================================================== */
  const initCustomCursor = () => {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    const mouseGlow = document.getElementById('mouse-glow');

    if (state.isMobile) {
      if (cursorDot) cursorDot.style.display = 'none';
      if (cursorOutline) cursorOutline.style.display = 'none';
      if (mouseGlow) mouseGlow.style.display = 'none';
      return;
    }

    // Set initial custom cursor properties
    state.cursor.x = window.innerWidth / 2;
    state.cursor.y = window.innerHeight / 2;
    state.cursor.targetX = state.cursor.x;
    state.cursor.targetY = state.cursor.y;

    document.addEventListener('mousemove', (e) => {
      state.cursor.targetX = e.clientX;
      state.cursor.targetY = e.clientY;
    }, { passive: true });

    // Smooth linear interpolation loop for elegant lag/elastic cursor outline
    const updateCursor = () => {
      const easeFactor = 0.15; // Elastic speed for outline
      
      state.cursor.x += (state.cursor.targetX - state.cursor.x) * easeFactor;
      state.cursor.y += (state.cursor.targetY - state.cursor.y) * easeFactor;

      // Position absolute dot immediately
      if (cursorDot) {
        cursorDot.style.left = `${state.cursor.targetX}px`;
        cursorDot.style.top = `${state.cursor.targetY}px`;
      }

      // Position outlines with smooth easing delay
      if (cursorOutline) {
        cursorOutline.style.left = `${state.cursor.x}px`;
        cursorOutline.style.top = `${state.cursor.y}px`;
      }

      // Position backlight spotlight
      if (mouseGlow) {
        mouseGlow.style.left = `${state.cursor.x}px`;
        mouseGlow.style.top = `${state.cursor.y}px`;
      }

      requestAnimationFrame(updateCursor);
    };

    requestAnimationFrame(updateCursor);

    // Click interactive hover animations
    const addHoverListeners = () => {
      const hoverables = document.querySelectorAll('a, button, .car-card, .btn-preset, .slider-arrow, .dot, .form-input, .dashboard-toggle-btn');
      
      hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
          document.body.classList.add('cursor-hover');
        });
        item.addEventListener('mouseleave', () => {
          document.body.classList.remove('cursor-hover');
        });
      });
    };

    addHoverListeners();

    // Re-verify elements when DOM changes (like views switching)
    document.addEventListener('click', () => {
      setTimeout(addHoverListeners, 100);
    });
  };


  /* ==========================================================================
     4. GLOBAL CANVAS FLOATING PARTICLES BACKGROUND
     ========================================================================== */
  const initGlobalParticles = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId = null;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Populate Particles array
    const maxParticles = state.isMobile ? 35 : 85;
    state.bgParticles = [];

    for (let i = 0; i < maxParticles; i++) {
      state.bgParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: randomRange(-0.4, 0.4),
        vy: randomRange(-0.4, 0.4),
        radius: randomRange(1.2, 3),
        alpha: randomRange(0.15, 0.65),
        pulseSpeed: randomRange(0.01, 0.03),
        pulseDir: 1
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Loop & Render Particles
      const len = state.bgParticles.length;
      for (let i = 0; i < len; i++) {
        const p = state.bgParticles[i];

        // Kinetic Drifting Movement
        p.x += p.vx;
        p.y += p.vy;

        // Subtle pulsing opacity
        p.alpha += p.pulseSpeed * p.pulseDir;
        if (p.alpha > 0.75 || p.alpha < 0.15) {
          p.pulseDir *= -1;
        }

        // Particle mouse attraction factor (subtle drift)
        if (!state.isMobile) {
          const dx = state.cursor.targetX - p.x;
          const dy = state.cursor.targetY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            p.x += (dx / dist) * 0.08;
            p.y += (dy / dist) * 0.08;
          }
        }

        // Bound collisions
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#00f0ff';
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < len; j++) {
          const p2 = state.bgParticles[j];
          const distNodes = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));

          if (distNodes < 110) {
            const lineAlpha = (1 - distNodes / 110) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(157, 0, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.55;
            ctx.shadowBlur = 0; // Disable heavy shadows on connectors for performance
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(drawParticles);
    };

    drawParticles();
  };


  /* ==========================================================================
     5. 3D HERO HOLOGRAM CAR CAROUSEL & TILT PARALLAX
     ========================================================================== */
  const initHeroHologramCarousel = () => {
    const slides = document.querySelectorAll('.holo-car-slide');
    const dotsContainer = document.getElementById('hero-slider-dots');
    const prevBtn = document.getElementById('hero-slider-prev');
    const nextBtn = document.getElementById('hero-slider-next');
    const displayWrapper = document.querySelector('.hero-hologram-display');

    if (slides.length === 0) return;

    let currentSlide = 0;
    let autoTimer = null;

    // Helper: Update Active Slide
    const setSlide = (index) => {
      slides.forEach(slide => slide.classList.remove('active'));
      
      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');

      // Update dots
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, idx) => {
          if (idx === currentSlide) {
            dot.classList.add('active');
          } else {
            dot.classList.remove('active');
          }
        });
      }
    };

    // Construct Slide dots dynamically if needed, or bind existing
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
          setSlide(idx);
          resetAutoTimer();
        });
        dotsContainer.appendChild(dot);
      });
    }

    // Carousel buttons binding
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        setSlide(currentSlide - 1);
        resetAutoTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        setSlide(currentSlide + 1);
        resetAutoTimer();
      });
    }

    // Auto rotate carousel logic
    const startAutoTimer = () => {
      autoTimer = setInterval(() => {
        setSlide(currentSlide + 1);
      }, 6000);
    };

    const resetAutoTimer = () => {
      clearInterval(autoTimer);
      startAutoTimer();
    };

    startAutoTimer();

    // Pause auto timer on mouse hover
    if (displayWrapper) {
      displayWrapper.addEventListener('mouseenter', () => clearInterval(autoTimer));
      displayWrapper.addEventListener('mouseleave', startAutoTimer);
    }

    // 3D Parallax Hologram mouse-drift effect
    if (displayWrapper && !state.isMobile) {
      displayWrapper.addEventListener('mousemove', (e) => {
        const rect = displayWrapper.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Compute offsets from center (-0.5 to 0.5)
        const xOffset = (mouseX / rect.width) - 0.5;
        const yOffset = (mouseY / rect.height) - 0.5;

        // Apply dynamic matrix transformation to active slide car image
        const activeCar = displayWrapper.querySelector('.holo-car-slide.active .holo-car-img');
        if (activeCar) {
          activeCar.style.transform = `perspective(1000px) rotateY(${xOffset * 22}deg) rotateX(${-yOffset * 18}deg) scale(1.05)`;
          activeCar.style.filter = `drop-shadow(${xOffset * -15}px ${yOffset * -15}px 30px rgba(0, 240, 255, 0.5))`;
        }

        // Slightly rotate the glowing holographic rings
        const gridPlane = displayWrapper.querySelector('.holo-grid-plane');
        const glowRing = displayWrapper.querySelector('.holo-glow-ring');
        if (gridPlane) {
          gridPlane.style.transform = `rotateX(${72 + yOffset * 10}deg) rotateY(${xOffset * 10}deg) translateY(50px) translateZ(-80px)`;
        }
        if (glowRing) {
          glowRing.style.transform = `rotateX(${72 + yOffset * 8}deg) rotateY(${xOffset * 8}deg) translateY(50px) translateZ(-79px)`;
        }
      });

      // Reset transformations smoothly on mouse exit
      displayWrapper.addEventListener('mouseleave', () => {
        const activeCar = displayWrapper.querySelector('.holo-car-slide.active .holo-car-img');
        if (activeCar) {
          activeCar.style.transform = '';
          activeCar.style.filter = '';
        }

        const gridPlane = displayWrapper.querySelector('.holo-grid-plane');
        const glowRing = displayWrapper.querySelector('.holo-glow-ring');
        if (gridPlane) gridPlane.style.transform = '';
        if (glowRing) glowRing.style.transform = '';
      });
    }
  };


  /* ==========================================================================
     6. CHASSIS CARD 3D TILT EFFECT & NEON GLOW SPOTLIGHT
     ========================================================================= */
  const initChassisCards3DTilt = () => {
    const cards = document.querySelectorAll('.car-card');

    if (state.isMobile) {
      // Disable 3D transforms completely on mobile touch screens for accessibility
      cards.forEach(card => {
        card.style.transform = 'none';
        const inner = card.querySelector('.card-inner');
        if (inner) inner.style.transform = 'none';
      });
      return;
    }

    cards.forEach(card => {
      const inner = card.querySelector('.card-inner');
      const glow = card.querySelector('.card-glow-layer');
      const img = card.querySelector('.car-card-img');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        // Coordinates relative to card dimensions
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Convert coordinates to percentages for radial spotlight
        const xPct = (x / rect.width) * 100;
        const yPct = (y / rect.height) * 100;

        card.style.setProperty('--mx', `${xPct}%`);
        card.style.setProperty('--my', `${yPct}%`);

        // Compute rotation angles (-15 to +15)
        const rotX = ((y / rect.height) - 0.5) * -22; // Inverted Y tilt
        const rotY = ((x / rect.width) - 0.5) * 22;

        // Direct drop-in inline transforms utilizing CSS 3D perspective layers
        if (inner) {
          inner.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
        }
        
        // Slight counter-depth translate for card contents
        if (img) {
          img.style.transform = `translateZ(70px) scale(1.12) translateY(-12px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        // Smoothly animate back to normal resting values
        if (inner) {
          inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        }
        if (img) {
          img.style.transform = '';
        }
        
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      });
    });
  };


  /* ==========================================================================
     7. SECURE SYSTEM CONSOLE VIEW SWITCHING & SIDEBAR
     ========================================================================== */
  const initViewManager = () => {
    const dbSwitchBtn = document.getElementById('db-switch-btn');
    const dbExitBtn = document.getElementById('db-exit-btn');
    const quickViewDashboard = document.getElementById('quick-view-dashboard');
    const footerDbLink = document.getElementById('footer-db-link');

    const showroomView = document.getElementById('showroom-view');
    const dashboardView = document.getElementById('dashboard-view');
    const navLinks = document.querySelectorAll('.nav-link');

    const switchView = (targetView) => {
      if (targetView === 'dashboard') {
        state.isDashboardActive = true;
        showroomView.classList.remove('active');
        dashboardView.classList.add('active');

        // Scroll to top and active admin styles
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.body.style.background = '#06030e';

        // Trigger counters up immediately
        animateAllCounters();

        // Refresh/Redraw canvas graph because container width changes
        setTimeout(resizeGraphCanvas, 150);

        // Highlight Telemetry Admin Link active
        navLinks.forEach(link => link.classList.remove('active'));
      } else {
        state.isDashboardActive = false;
        dashboardView.classList.remove('active');
        showroomView.classList.add('active');
        document.body.style.background = '';

        // Reset nav states
        const activeLink = document.querySelector('.nav-link[href="#showroom"]');
        if (activeLink) activeLink.classList.add('active');
      }
    };

    if (dbSwitchBtn) {
      dbSwitchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.isDashboardActive) {
          switchView('showroom');
        } else {
          switchView('dashboard');
        }
      });
    }

    if (dbExitBtn) {
      dbExitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('showroom');
      });
    }

    if (quickViewDashboard) {
      quickViewDashboard.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('dashboard');
      });
    }

    if (footerDbLink) {
      footerDbLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('dashboard');
      });
    }

    // Direct section anchor page mapping on Consumer View
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#db')) return; // Ignore admin dashboard tags
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        if (state.isDashboardActive) {
          switchView('showroom');
        }

        // Smooth scroll adjustment
        const targetSection = document.querySelector(href);
        if (targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Dashboard sidebar panel tab toggle (Simulated Diagnostics UI)
    const sidebarLinks = document.querySelectorAll('.db-nav-link');
    sidebarLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        sidebarLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Create console notifications about telemetry tuning!
        const panel = link.getAttribute('data-panel');
        spawnToastNotification(
          `SYSTEM ARCHIVE TUNNEL`,
          `Synchronizing telemetry credentials. Selected partition: [${panel.toUpperCase()}]. Console secure connection nominal.`
        );
      });
    });
  };


  /* ==========================================================================
     8. CANVAS TELEMETRY REAL-TIME GRAPH
     ========================================================================== */
  const canvas = document.getElementById('sales-chart');
  const tooltip = document.getElementById('chart-tooltip');
  let graphCtx = null;
  let graphAnimationId = null;

  // Initialize values
  const initCanvasSalesGraph = () => {
    if (!canvas) return;
    graphCtx = canvas.getContext('2d');

    // Populate baseline graph parameters
    state.graphLabels = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    
    // Normal base points
    state.graphData = [620000, 850000, 780000, 1100000, 1250000, 1180000, 1420000, 1550000, 1680000, 1850000, 1950000, 2450000];
    state.graphTargetData = [...state.graphData];

    resizeGraphCanvas();
    window.addEventListener('resize', resizeGraphCanvas, { passive: true });

    // Preset Controls Binding
    const normalBtn = document.getElementById('graph-preset-normal');
    const highBtn = document.getElementById('graph-preset-high');
    const lowBtn = document.getElementById('graph-preset-low');

    const updatePresetClasses = (activeBtn) => {
      [normalBtn, highBtn, lowBtn].forEach(btn => {
        if (btn) btn.classList.remove('active');
      });
      if (activeBtn) activeBtn.classList.add('active');
    };

    if (normalBtn) {
      normalBtn.addEventListener('click', () => {
        state.activePreset = 'normal';
        updatePresetClasses(normalBtn);
        state.graphTargetData = [620000, 850000, 780000, 1100000, 1250000, 1180000, 1420000, 1550000, 1680000, 1850000, 1950000, 2450000];
        updateChartFooterStats(2450000, 1484020, 620000);
        spawnToastNotification('TELEMETRY NOMINAL', 'Standard sales tracking restored. Smooth data projections applied.');
      });
    }

    if (highBtn) {
      highBtn.addEventListener('click', () => {
        state.activePreset = 'high';
        updatePresetClasses(highBtn);
        // Elevate curve points drastically
        state.graphTargetData = [950000, 1200000, 1450000, 1850000, 2100000, 2480000, 2950000, 3150000, 3500000, 3950000, 4200000, 4900000];
        updateChartFooterStats(4900000, 2750000, 950000);
        spawnToastNotification('HIGH VELOCITY ENABLED', 'Sales index spiked! Projecting exponential hypercar deliveries for high-margin grid brokers.', 'rgba(157, 0, 255, 0.85)');
      });
    }

    if (lowBtn) {
      lowBtn.addEventListener('click', () => {
        state.activePreset = 'low';
        updatePresetClasses(lowBtn);
        // Depress curve points
        state.graphTargetData = [450000, 520000, 480000, 590000, 640000, 610000, 720000, 780000, 820000, 890000, 920000, 1050000];
        updateChartFooterStats(1050000, 702000, 450000);
        spawnToastNotification('LOW FREQUENCY ENABLED', 'Grid market cooling down. Diagnostic margins stabilized at critical parameters.', 'rgba(255, 0, 127, 0.85)');
      });
    }

    // Chart mouse interactions for custom floating tooltip
    canvas.addEventListener('mousemove', (e) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      // Find nearest data point segment
      const segmentWidth = canvas.width / (state.graphData.length - 1);
      const index = Math.round(mouseX / segmentWidth);

      if (index >= 0 && index < state.graphData.length) {
        const val = state.graphData[index];
        const pointX = index * segmentWidth;
        const pointY = canvas.height - 40 - ((val - 300000) / (5000000 - 300000)) * (canvas.height - 80);

        // Position tooltip using bounding positions
        if (tooltip) {
          tooltip.style.opacity = '1';
          tooltip.style.left = `${(pointX / scaleX) + 15}px`;
          tooltip.style.top = `${(pointY / scaleY) - 50}px`;
          
          tooltip.innerHTML = `
            <span class="tt-date">${state.graphLabels[index]} TELEMETRY</span>
            <span class="tt-val">$${formatNumber(val)}</span>
          `;
        }

        // Draw vertical highlight line on graph frame in drawing loop
        state.hoveredPointIndex = index;
      }
    });

    canvas.addEventListener('mouseleave', () => {
      if (tooltip) tooltip.style.opacity = '0';
      state.hoveredPointIndex = null;
    });

    // Start drawing rendering loops
    drawCanvasGraph();
  };

  const resizeGraphCanvas = () => {
    if (!canvas) return;
    const rect = canvas.parentNode.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
  };

  const updateChartFooterStats = (max, avg, min) => {
    const maxVal = document.getElementById('chart-max-val');
    const avgVal = document.getElementById('chart-avg-val');
    const minVal = document.getElementById('chart-min-val');

    if (maxVal) maxVal.textContent = `$${formatNumber(max)}`;
    if (avgVal) avgVal.textContent = `$${formatNumber(avg)}`;
    if (minVal) minVal.textContent = `$${formatNumber(min)}`;
  };

  // Rendering algorithm utilizing cubic/bezier formulas & glows
  const drawCanvasGraph = () => {
    if (!canvas || !graphCtx) return;

    const ctx = graphCtx;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    const len = state.graphData.length;
    const paddingBottom = 40;
    const paddingTop = 40;
    const minVal = 300000;
    const maxVal = 5000000;
    const graphHeight = h - paddingTop - paddingBottom;
    const segmentWidth = w / (len - 1);

    // Dynamic morphing: interpolate current points to target values smoothly
    for (let i = 0; i < len; i++) {
      state.graphData[i] += (state.graphTargetData[i] - state.graphData[i]) * 0.08;
    }

    // 1. Draw horizontal grid background ticks
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 0; // Performance
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const lineY = paddingTop + (graphHeight / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(0, lineY);
      ctx.lineTo(w, lineY);
      ctx.stroke();
    }

    // 2. Draw vertical highlight line if hovered
    if (state.hoveredPointIndex !== null && state.hoveredPointIndex !== undefined) {
      const idx = state.hoveredPointIndex;
      const x = idx * segmentWidth;
      
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h - paddingBottom);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.setLineDash([]); // Reset
    }

    // 3. Render Area Neon Gradient Fill
    const points = [];
    for (let i = 0; i < len; i++) {
      const val = state.graphData[i];
      const x = i * segmentWidth;
      // Linear map values from database ranges
      const y = h - paddingBottom - ((val - minVal) / (maxVal - minVal)) * graphHeight;
      points.push({ x, y });
    }

    // Draw Bezier Smooth path
    if (points.length > 0) {
      // Create Gradient Line
      const strokeGrad = ctx.createLinearGradient(0, 0, w, 0);
      strokeGrad.addColorStop(0, '#bd00ff');
      strokeGrad.addColorStop(0.5, '#00f0ff');
      strokeGrad.addColorStop(1, '#ff007f');

      // Setup Neon Glow Shadows
      ctx.shadowColor = 'rgba(0, 240, 255, 0.5)';
      ctx.shadowBlur = 18;

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      // Bezier curve calculations
      for (let i = 0; i < len - 1; i++) {
        const cpX1 = points[i].x + segmentWidth / 2;
        const cpY1 = points[i].y;
        const cpX2 = points[i + 1].x - segmentWidth / 2;
        const cpY2 = points[i + 1].y;
        ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, points[i + 1].x, points[i + 1].y);
      }

      ctx.strokeStyle = strokeGrad;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Draw Gradient Glow Area under curve
      ctx.shadowBlur = 0; // Disable heavy glow on fill for smooth performance
      ctx.lineTo(w, h - paddingBottom);
      ctx.lineTo(0, h - paddingBottom);
      ctx.closePath();

      const areaGrad = ctx.createLinearGradient(0, 0, 0, h - paddingBottom);
      areaGrad.addColorStop(0, 'rgba(0, 240, 255, 0.08)');
      areaGrad.addColorStop(0.5, 'rgba(157, 0, 255, 0.03)');
      areaGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = areaGrad;
      ctx.fill();

      // 4. Draw glowing nodes on data ticks
      for (let i = 0; i < len; i++) {
        const p = points[i];
        const isHovered = (i === state.hoveredPointIndex);

        ctx.beginPath();
        ctx.arc(p.x, p.y, isHovered ? 8 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#ffffff' : '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = isHovered ? 15 : 6;
        ctx.fill();

        // Extra outer pulsing ring on hover node
        if (isHovered) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 14, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }

    // 5. Draw text coordinates labels along x-axis
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#a9a2b8';
    ctx.font = '10px Orbitron';
    ctx.textAlign = 'center';
    for (let i = 0; i < len; i++) {
      ctx.fillText(state.graphLabels[i], i * segmentWidth, h - 12);
    }

    graphAnimationId = requestAnimationFrame(drawCanvasGraph);
  };


  /* ==========================================================================
     9. STATISTICAL COUNTER COUNT-UP EFFECTS
     ========================================================================== */
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = el.id === 'rate-decimal';
    let current = 0;
    const duration = 1200; // milliseconds
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const count = () => {
      frame++;
      // Easing function: easeOutQuad
      const progress = frame / totalFrames;
      const easeProgress = progress * (2 - progress);
      current = target * easeProgress;

      if (frame < totalFrames) {
        el.textContent = isDecimal ? Math.floor(current) : formatNumber(current);
        requestAnimationFrame(count);
      } else {
        el.textContent = isDecimal ? target : formatNumber(target);
      }
    };

    count();
  };

  const animateAllCounters = () => {
    const counters = document.querySelectorAll('.stat-counter');
    counters.forEach(counter => {
      animateCounter(counter);
    });
  };


  /* ==========================================================================
     10. LIVE INTERACTIVE SALES NOTIFICATIONS & TICKER LOG
     ========================================================================== */
  const spawnToastNotification = (title, message, glowColor = 'rgba(0, 240, 255, 0.85)') => {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    // Construct toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderColor = glowColor;

    toast.innerHTML = `
      <div class="toast-icon">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 12 12 8 12"></polyline><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
      </div>
      <div class="toast-body">
        <span class="toast-title">${title}</span>
        <span class="toast-msg">${message}</span>
        <span class="toast-time">JUST NOW // ENCRYPTED NODE</span>
      </div>
    `;

    toastContainer.appendChild(toast);

    // Slide out and remove toast after 6 seconds
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 5500);
  };

  // Run dynamic telemetry transaction updates in dashboard
  const initLiveTransactionTicker = () => {
    const ticker = document.getElementById('dashboard-transaction-list');
    
    const simulateTransaction = () => {
      // Only stream when user is on dashboard, or periodically in background
      const randomDelay = randomRange(9000, 16000); // Trigger every 9-16 seconds

      setTimeout(() => {
        // Construct random purchase variables
        const buyerInit = firstNames[Math.floor(Math.random() * firstNames.length)];
        const buyerLast = lastNames[Math.floor(Math.random() * lastNames.length)];
        const city = locations[Math.floor(Math.random() * locations.length)];
        const car = carDatabase[Math.floor(Math.random() * carDatabase.length)];
        const bidPrice = car.price + Math.floor(randomRange(5000, 35000)); // Slightly higher than MSRP
        
        // Update Globals state variables live!
        state.grossRevenue += bidPrice;
        state.chassisDelivered += 1;
        state.activeBidders += Math.floor(randomRange(-15, 25)); // Fluctuating bidders

        // Dynamic counter update
        const revCounter = document.getElementById('gross-revenue-counter');
        const chCounter = document.getElementById('chassis-counter');
        const bidCounter = document.getElementById('bidders-counter');

        if (revCounter) {
          revCounter.setAttribute('data-target', state.grossRevenue);
          animateCounter(revCounter);
        }
        if (chCounter) {
          chCounter.setAttribute('data-target', state.chassisDelivered);
          animateCounter(chCounter);
        }
        if (bidCounter) {
          bidCounter.setAttribute('data-target', state.activeBidders);
          animateCounter(bidCounter);
        }

        // Live spawner trigger toast
        spawnToastNotification(
          `CHASSIS DISPATCHED`,
          `Sovereign agent ${buyerInit} ${buyerLast} (${city}) secured a ${car.name.toUpperCase()} for $${formatNumber(bidPrice)}.`
        );

        // Append to dashboard list feed if present
        if (ticker) {
          const txItem = document.createElement('div');
          txItem.className = 'transaction-item';
          txItem.style.opacity = '0';
          txItem.style.transform = 'translateY(-20px)';

          txItem.innerHTML = `
            <div class="tx-chassis font-orbitron">${car.code}</div>
            <div class="tx-details">
              <span class="tx-buyer">${buyerInit} ${buyerLast} (${city})</span>
              <span class="tx-date">JUST NOW</span>
            </div>
            <div class="tx-status status-success">SECURED</div>
            <div class="tx-val">$${formatNumber(bidPrice)}</div>
          `;

          ticker.insertBefore(txItem, ticker.firstChild);

          // Animate transaction card entrance
          setTimeout(() => {
            txItem.style.transition = 'all 0.5s ease';
            txItem.style.opacity = '1';
            txItem.style.transform = 'translateY(0)';
          }, 100);

          // Keep list concise (max 5)
          const currentItems = ticker.querySelectorAll('.transaction-item');
          if (currentItems.length > 5) {
            currentItems[currentItems.length - 1].remove();
          }
        }

        // Inject new variable to canvas graph as dynamic spike!
        if (state.activePreset === 'high') {
          // Push spikes into graph target array
          state.graphTargetData[11] += bidPrice * 0.15;
          if (state.graphTargetData[11] > 6000000) state.graphTargetData[11] = 6000000;
        } else if (state.activePreset === 'normal') {
          state.graphTargetData[11] += bidPrice * 0.08;
          if (state.graphTargetData[11] > 4000000) state.graphTargetData[11] = 4000000;
        }

        // Continue recursion loop
        simulateTransaction();
      }, randomDelay);
    };

    simulateTransaction();
  };


  /* ==========================================================================
     11. SECURE BID CONTACT PORTAL VALIDATION
     ========================================================================== */
  const initContactPortalBid = () => {
    const contactForm = document.getElementById('contact-form');
    const selectCar = document.getElementById('c-car');

    // Click Buy button on showcase maps option selection inside secure bid portal
    const buyButtons = document.querySelectorAll('.btn-card-buy');
    buyButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const carName = btn.getAttribute('data-car-name');
        
        // Find match inside form select option
        if (selectCar) {
          for (let i = 0; i < selectCar.options.length; i++) {
            if (selectCar.options[i].text.includes(carName)) {
              selectCar.selectedIndex = i;
              break;
            }
          }

          // Pre-populate message variables
          const msgArea = document.getElementById('c-msg');
          if (msgArea) {
            msgArea.value = `INITIATE ENCRYPTED DIRECTIVE:\nConfigure Secured Chassis ${carName.toUpperCase()}.\nAssign delivery parameters to digital address: \n[Insert secure delivery coordinates].`;
          }

          // Scroll to form smoothly
          const contactSec = document.getElementById('contact');
          if (contactSec) {
            contactSec.scrollIntoView({ behavior: 'smooth' });
          }

          // Spawn feedback toast
          spawnToastNotification(
            'CHASSIS TARGET SET',
            `Selected ${carName}. Encryption portal initialized in bid panel.`
          );
        }
      });
    });

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const identity = document.getElementById('c-name').value;
        const targetSelect = selectCar.options[selectCar.selectedIndex].text;

        // Custom cyber bid simulation toast trigger
        spawnToastNotification(
          `TRANSMISSION COMPLETED`,
          `Verifying credentials for ${identity.toUpperCase()}. Secured bid for ${targetSelect} queued on distributed ledger node.`,
          '#39ff14'
        );

        contactForm.reset();
      });
    }
  };


  /* ==========================================================================
     12. RESPONSIVE MOBILE TOGGLE MENU DRAWER
     ========================================================================== */
  const initMobileNavigation = () => {
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const individualLinks = document.querySelectorAll('.nav-link');

    if (!toggleBtn || !navLinksContainer) return;

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBtn.classList.toggle('mobile-active-toggle');
      navLinksContainer.classList.toggle('mobile-active');
    });

    // Close menu drawer if clicking a link
    individualLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('mobile-active-toggle');
        navLinksContainer.classList.remove('mobile-active');
      });
    });

    // Close menu if clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.classList.remove('mobile-active-toggle');
        navLinksContainer.classList.remove('mobile-active');
      }
    });
  };


  /* ==========================================================================
     13. SCROLL-TRIGGERED REVEAL INTERSECTION OBSERVER
     ========================================================================== */
  const initScrollRevealer = () => {
    const reveals = document.querySelectorAll('.scroll-reveal');
    const scrollIndicator = document.getElementById('scroll-indicator');

    // Scroll progress bar indicator calculation
    window.addEventListener('scroll', () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      if (scrollIndicator) {
        scrollIndicator.style.width = `${progress}%`;
      }

      // Smooth sticky navbar shrinking
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            
            // If entry is a widget panel, animate its counters
            const counters = entry.target.querySelectorAll('.stat-counter');
            counters.forEach(c => animateCounter(c));
            
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      });

      reveals.forEach(el => observer.observe(el));
    } else {
      // Fallback if IntersectionObserver isn't supported
      reveals.forEach(el => el.classList.add('revealed'));
    }
  };


  /* ==========================================================================
     14. INITIATE CORE ENGINES
     ========================================================================== */
  // Lock body scroll until load screen completes
  document.body.style.overflow = 'hidden';

  initSystemLoader();
  initCustomCursor();
  initGlobalParticles();
  initHeroHologramCarousel();
  initChassisCards3DTilt();
  initViewManager();
  initCanvasSalesGraph();
  initLiveTransactionTicker();
  initContactPortalBid();
  initMobileNavigation();
  initScrollRevealer();
});
