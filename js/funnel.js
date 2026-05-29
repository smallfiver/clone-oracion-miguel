/**
 * Oracion Miguel Arcangel - Funnel Logic
 * Platform: InLead Digital (Clone)
 * 
 * FUNNEL FLOW (main path):
 * Step 1 (cp5BqD) -> Intro + Button "QUIERO RECIBIR" -> Step 2
 * Step 2 (HSMuSb) -> Quiz images (4 options) -> Step 4
 * Step 3 (rxdkxo) -> [Alternate: Video + Button] -> Step 4
 * Step 4 (iVME1p) -> Quiz: Relación con dinero -> Step 5
 * Step 5 (I0HYn1) -> Quiz: ¿Te esfuerzas? -> Step 6
 * Step 6 (D7XtyD) -> Quiz: ¿Temes por alguien? -> Step 7
 * Step 7 (jDg5Sc) -> Quiz: Señales espirituales -> Step 8
 * Step 8 (rM5OMj) -> Texto motivacional + Button -> Step 9
 * Step 9 (T74MVr) -> Texto motivacional + Button -> Step 10
 * Step 10 (SxXXn2) -> Quiz: ¿Estás dispuesto? -> Step 11
 * Step 11 (qNaFkE) -> Quiz: ¿Te comprometes? -> Step 12
 * Step 12 (VZlXP3) -> Quiz: ¿Estás listo? -> Step 13
 * Step 13 (61TZlo) -> Video testimonials + Button -> Step 14
 * Step 14 (T6lGcB) -> Loading screens -> Step 15
 * Step 15 (9Zq7zJ) -> VSL + CTA (Checkout)
 * 
 * ConverteAI Players:
 * - 6999fca91619114c9714c93c (Step 3 - alternate video)
 * - 69a2fee14c54c72e8c75001b (Step 13 - testimonial 1)
 * - 69a300d36d8aeabb2b1fe8ce (Step 13 - testimonial 2)
 * - 69df9378d951d4c0af5c28eb (Step 15 - Main VSL)
 * 
 * Account: 22bdc0a2-17dd-4b3c-9fd4-e5131aaad44b
 */

(function() {
  'use strict';

  // Funnel configuration
  const FUNNEL_CONFIG = {
    // Step order (sequential, following main path)
    stepOrder: [
      'step-1',   // Intro
      'step-2',   // Quiz images
      'step-3',   // Alternate video (skipped in main flow)
      'step-4',   // Quiz: Dinero
      'step-5',   // Quiz: Esfuerzo
      'step-6',   // Quiz: Seguridad
      'step-7',   // Quiz: Señales
      'step-8',   // Texto motivacional
      'step-9',   // Texto motivacional 2
      'step-10',  // Quiz: Dispuesto
      'step-11',  // Quiz: Comprometes
      'step-12',  // Quiz: Listo
      'step-13',  // Videos testimonials
      'step-14',  // Loading
      'step-15'   // VSL + CTA
    ],

    // Checkout URL (Hotmart)
    checkoutUrl: 'https://pay.hotmart.com/F106040604N?checkoutMode=10',

    // Notification config
    notifications: {
      names: [
        'Rafael Santos', 'Beatriz Pedroza', 'Carlos José', 
        'Cláudia', 'Marcelly Garcia', 'Douglas P.',
        'Maria Gonzalez', 'Marcelinha', 'Glória Farias'
      ],
      interval: 6000,
      duration: 5000,
      startDelay: 230000 // 230 seconds after VSL step loads
    },

    // Button reveal delay on VSL step (seconds)
    ctaRevealDelay: 180
  };

  let currentStepIndex = 0;
  let notificationInterval = null;
  let ctaTimeout = null;

  // Initialize funnel
  function init() {
    showStep(0);
    setupOptionListeners();
    setupButtonListeners();
    setupBackButtons();
    updateProgressBar();
  }

  // Show a specific step by index
  function showStep(index) {
    if (index < 0 || index >= FUNNEL_CONFIG.stepOrder.length) return;

    const steps = document.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('active'));

    const stepId = FUNNEL_CONFIG.stepOrder[index];
    const step = document.getElementById(stepId);
    if (step) {
      step.classList.add('active');
      currentStepIndex = index;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      updateProgressBar();

      // Handle loading step (step-14)
      if (stepId === 'step-14') {
        startLoadingSequence();
      }

      // Handle VSL step (step-15)
      if (stepId === 'step-15') {
        startVSLStep();
      }
    }
  }

  // Go to next step
  function goNext() {
    showStep(currentStepIndex + 1);
  }

  // Go to previous step
  function goBack() {
    if (currentStepIndex > 0) {
      showStep(currentStepIndex - 1);
    }
  }

  // Jump to specific step by ID
  function jumpToStep(stepId) {
    const index = FUNNEL_CONFIG.stepOrder.indexOf(stepId);
    if (index !== -1) {
      showStep(index);
    }
  }

  // Setup option click listeners
  function setupOptionListeners() {
    document.querySelectorAll('.option-item').forEach(option => {
      option.addEventListener('click', function() {
        const container = this.closest('.options-grid');
        
        // Remove selected from siblings
        container.querySelectorAll('.option-item').forEach(o => o.classList.remove('selected'));
        
        // Select this option
        this.classList.add('selected');

        // Determine navigation
        const nav = this.dataset.nav;
        
        // Delay before navigation for visual feedback
        setTimeout(() => {
          if (nav === 'jump-3') {
            jumpToStep('step-2');
          } else if (nav === 'jump-4') {
            jumpToStep('step-4');
          } else {
            goNext();
          }
        }, 500);
      });
    });
  }

  // Setup button click listeners
  function setupButtonListeners() {
    document.querySelectorAll('.btn-next').forEach(btn => {
      btn.addEventListener('click', function() {
        const nav = this.dataset.nav;
        if (nav === 'jump-3') {
          jumpToStep('step-2');
        } else if (nav === 'jump-4') {
          jumpToStep('step-4');
        } else {
          goNext();
        }
      });
    });

    document.querySelectorAll('.btn-checkout').forEach(btn => {
      btn.addEventListener('click', function() {
        window.open(FUNNEL_CONFIG.checkoutUrl, '_blank');
      });
    });
  }

  // Setup back button listeners
  function setupBackButtons() {
    document.querySelectorAll('.back-button').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        goBack();
      });
    });
  }

  // Update progress bar
  function updateProgressBar() {
    const totalSteps = FUNNEL_CONFIG.stepOrder.length;
    const progress = ((currentStepIndex + 1) / totalSteps) * 100;
    const bar = document.querySelector('.progress-bar-top .fill');
    if (bar) {
      bar.style.width = progress + '%';
    }
  }

  // Loading sequence (Step 14) - All bars visible simultaneously
  function startLoadingSequence() {
    const loadings = document.querySelectorAll('#step-14 .loading-container');
    let completedCount = 0;
    const totalLoadings = loadings.length;

    loadings.forEach((loading, index) => {
      const bar = loading.querySelector('.loading-bar-fill');
      const percent = loading.querySelector('.loading-percent');
      const duration = parseInt(loading.dataset.seconds || '8') * 1000;

      // All bars visible from start
      loading.style.display = 'flex';

      // Stagger the start slightly for natural feel
      const startDelay = index * 500;

      setTimeout(() => {
        animateLoading(bar, percent, duration, () => {
          completedCount++;
          if (completedCount === totalLoadings) {
            // All loadings complete, go to VSL step
            setTimeout(() => goNext(), 1500);
          }
        });
      }, startDelay);
    });
  }

  // Animate a loading bar
  function animateLoading(bar, percentEl, duration, callback) {
    let start = null;
    
    function animate(timestamp) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min((elapsed / duration) * 100, 100);
      
      bar.style.width = progress + '%';
      if (percentEl) {
        percentEl.textContent = Math.round(progress) + '%';
      }

      if (progress < 100) {
        requestAnimationFrame(animate);
      } else {
        if (callback) callback();
      }
    }

    requestAnimationFrame(animate);
  }

  // VSL Step (Step 15)
  function startVSLStep() {
    // Show CTA button after delay
    const ctaBtn = document.querySelector('#step-15 .btn-checkout');
    if (ctaBtn) {
      ctaBtn.style.display = 'none';
      ctaTimeout = setTimeout(() => {
        ctaBtn.style.display = 'block';
        ctaBtn.classList.add('pulse');
      }, FUNNEL_CONFIG.ctaRevealDelay * 1000);
    }

    // Start notifications after delay
    setTimeout(() => {
      startNotifications();
    }, FUNNEL_CONFIG.notifications.startDelay);
  }

  // Notification system
  function startNotifications() {
    const toast = document.getElementById('notification-toast');
    if (!toast) return;

    let nameIndex = 0;

    function showNotification() {
      const name = FUNNEL_CONFIG.notifications.names[nameIndex % FUNNEL_CONFIG.notifications.names.length];
      
      toast.querySelector('.toast-title').innerHTML = 
        `<strong>${name}</strong> acaba de adquirir la oración!`;
      
      toast.classList.add('show');

      setTimeout(() => {
        toast.classList.remove('show');
      }, FUNNEL_CONFIG.notifications.duration);

      nameIndex++;
    }

    showNotification();
    notificationInterval = setInterval(showNotification, FUNNEL_CONFIG.notifications.interval);
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
