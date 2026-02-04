// NDRIO Website Main JavaScript
class NDRIOWebsite {
  constructor() {
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.initializeAnimations();
    this.setupIntersectionObserver();
    this.initializeParallax();
    this.setupSmoothScrolling();
    this.initializeNavigation();
    this.initializeHeroSlider();
    this.initializeEducationalSlider();
  }

  setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        this.animateMobileMenu(mobileMenu);
      });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (mobileMenu && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.add('hidden');
      }
    });

    // Form submissions
    this.setupFormHandlers();

    // Window scroll effects
    window.addEventListener('scroll', () => {
      this.handleScroll();
    });

    // Window resize
    window.addEventListener('resize', () => {
      this.handleResize();
    });
  }

  initializeAnimations() {
    // Add entrance animations to elements
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach((element, index) => {
      const animationType = element.dataset.animate;
      element.style.animationDelay = `${index * 100}ms`;
      element.classList.add(`animate-${animationType}`);
    });
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Trigger counter animations
          if (entry.target.hasAttribute('data-counter')) {
            this.animateCounter(entry.target);
          }
          
          // Trigger chart animations
          if (entry.target.hasAttribute('data-chart')) {
            this.animateChart(entry.target);
          }
        }
      });
    }, observerOptions);

    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in-observer').forEach(el => {
      observer.observe(el);
    });

    // Observe cards for staggered animation
    document.querySelectorAll('.card').forEach((card, index) => {
      card.style.animationDelay = `${index * 150}ms`;
      observer.observe(card);
    });
  }

  initializeParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrollTop * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    });
  }

  setupSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  initializeNavigation() {
    // Add active class to current page navigation
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      if (link.getAttribute('href') === currentPath || 
          (currentPath === '/' && link.getAttribute('href') === '/index.html')) {
        link.classList.add('active');
      }
    });

    // Navbar background on scroll
    const navbar = document.querySelector('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  animateMobileMenu(menu) {
    const menuItems = menu.querySelectorAll('li');
    menuItems.forEach((item, index) => {
      item.style.animationDelay = `${index * 100}ms`;
      item.classList.toggle('animate-fade-in-down');
    });
  }

  animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }

  animateChart(element) {
    const bars = element.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
      setTimeout(() => {
        const height = bar.dataset.height || '100%';
        bar.style.height = height;
        bar.classList.add('animate-slide-up');
      }, index * 200);
    });
  }

  setupFormHandlers() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmission(form);
      });
    });
  }

  handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      this.showNotification('Message sent successfully!', 'success');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
      type === 'success' ? 'bg-green-500 text-white' : 
      type === 'error' ? 'bg-red-500 text-white' : 
      'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  handleScroll() {
    const scrollTop = window.pageYOffset;
    
    // Update scroll progress
    const scrollProgress = (scrollTop / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
      progressBar.style.width = `${scrollProgress}%`;
    }
    
    // Parallax effects
    this.updateParallax(scrollTop);
  }

  updateParallax(scrollTop) {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
      const speed = parseFloat(element.dataset.parallax) || 0.5;
      const yPos = scrollTop * speed;
      element.style.transform = `translateY(${yPos}px)`;
    });
  }

  handleResize() {
    // Handle responsive adjustments
    const mobileMenu = document.getElementById('mobile-menu');
    if (window.innerWidth >= 1024 && mobileMenu) {
      mobileMenu.classList.add('hidden');
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new NDRIOWebsite();
});

// Utility functions
window.NDRIO = {
  // Smooth scroll to element
  scrollTo: (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  },
  
  // Toggle element visibility with animation
  toggle: (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.classList.toggle('hidden');
      element.classList.toggle('animate-fade-in');
    }
  },
  
  // Add floating animation to element
  addFloat: (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.classList.add('animate-float');
    }
  }
};

// Hero Carousel initialization
NDRIOWebsite.prototype.initializeHeroSlider = function() {
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.carousel-indicator');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let autoPlayInterval;
  
  const goToSlide = (slideIndex) => {
    // Remove active class from current slide and indicator
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Update current slide
    currentSlide = slideIndex;
    
    // Add active class to new slide and indicator
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  };
  
  const nextSlide = () => {
    const nextSlideIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextSlideIndex);
  };
  
  const prevSlide = () => {
    const prevSlideIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prevSlideIndex);
  };
  
  // Add click handlers to indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      goToSlide(index);
      resetAutoPlay();
    });
  });
  
  // Add click handlers to navigation buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
  }
  
  const resetAutoPlay = () => {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
    }
    startAutoPlay();
  };
  
  const startAutoPlay = () => {
    autoPlayInterval = setInterval(nextSlide, 5000);
  };
  
  // Start auto-play
  startAutoPlay();
  
  // Pause auto-play on hover
  const carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
      }
    });
    
    carousel.addEventListener('mouseleave', () => {
      startAutoPlay();
    });
  }
};

// Educational Slider initialization
NDRIOWebsite.prototype.initializeEducationalSlider = function() {
  const sliderTrack = document.querySelector('.slider-track');
  const dots = document.querySelectorAll('.slider-dot');
  const slides = document.querySelectorAll('.educational-slider .slide');
  
  if (!sliderTrack || dots.length === 0) return;
  
  let currentSlide = 0;
  
  const goToSlide = (slideIndex) => {
    // Update track position
    const slideWidth = 100; // 100% per slide
    sliderTrack.style.transform = `translateX(-${slideIndex * slideWidth}%)`;
    
    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    dots[slideIndex].classList.add('active');
    
    currentSlide = slideIndex;
  };
  
  // Add click handlers to dots
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });
  
  // Auto-advance slides every 6 seconds
  setInterval(() => {
    const nextSlide = (currentSlide + 1) % slides.length;
    goToSlide(nextSlide);
  }, 6000);
};

// Enhanced Gallery Module - Professional and Conflict-Free
class NDRIOGalleryModule {
  constructor() {
    this.namespace = 'ndrio_gallery';
    this.galleryItems = [];
    this.filteredItems = [];
    this.currentIndex = 0;
    this.activeFilter = 'all';
    this.isModalOpen = false;
    
    // Unique selectors to avoid conflicts
    this.selectors = {
      galleryItems: '.gallery-item',
      modalOverlay: '#modal-overlay',
      modalContent: '#modal-content',
      modalClose: '#modal-close',
      modalPrev: '#modal-prev',
      modalNext: '#modal-next',
      filterBtns: '.filter-btn',
      viewMorePhotos: '#viewMorePhotos',
      viewMoreShorts: '#viewMoreShorts'
    };
    
    this.init();
  }

  init() {
    // Only initialize if we're on the gallery page
    if (!this.isGalleryPage()) return;
    
    // Wait for other components to initialize first
    setTimeout(() => {
      this.cacheElements();
      this.setupEventListeners();
      this.setupFilterSystem();
      this.setupModalSystem();
      this.setupKeyboardNavigation();
      this.setupViewMoreButtons();
      this.injectCustomCSS();
      this.filterGallery('all');
      
      console.log(`${this.namespace}: Gallery module initialized successfully`);
    }, 100);
  }

  isGalleryPage() {
    return document.querySelector(this.selectors.galleryItems) !== null ||
           window.location.pathname.includes('gallery.html');
  }

  cacheElements() {
    this.elements = {
      galleryItems: document.querySelectorAll(this.selectors.galleryItems),
      modalOverlay: document.querySelector(this.selectors.modalOverlay),
      modalContent: document.querySelector(this.selectors.modalContent),
      modalClose: document.querySelector(this.selectors.modalClose),
      modalPrev: document.querySelector(this.selectors.modalPrev),
      modalNext: document.querySelector(this.selectors.modalNext),
      filterBtns: document.querySelectorAll(this.selectors.filterBtns),
      viewMorePhotos: document.querySelector(this.selectors.viewMorePhotos),
      viewMoreShorts: document.querySelector(this.selectors.viewMoreShorts)
    };
  }

  setupEventListeners() {
    // Gallery item clicks
    this.elements.galleryItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.openModal(index);
      });
    });

    // Modal controls
    if (this.elements.modalClose) {
      this.elements.modalClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.closeModal();
      });
    }

    if (this.elements.modalPrev) {
      this.elements.modalPrev.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.navigateModal(-1);
      });
    }

    if (this.elements.modalNext) {
      this.elements.modalNext.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.navigateModal(1);
      });
    }

    // Close modal on overlay click
    if (this.elements.modalOverlay) {
      this.elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === this.elements.modalOverlay) {
          this.closeModal();
        }
      });
    }
  }

  setupFilterSystem() {
    this.elements.filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const filter = btn.getAttribute('data-filter');
        this.setActiveFilter(btn);
        this.filterGallery(filter);
      });
    });
  }

  setActiveFilter(activeBtn) {
    // Remove active state from all buttons
    this.elements.filterBtns.forEach(btn => {
      btn.classList.remove('active', 'bg-teal-600', 'text-white');
      btn.classList.add('bg-white', 'border', 'border-slate-200', 'text-slate-600');
    });
    
    // Set active state on clicked button
    activeBtn.classList.add('active', 'bg-teal-600', 'text-white');
    activeBtn.classList.remove('bg-white', 'border', 'border-slate-200', 'text-slate-600');
  }

  filterGallery(filter) {
    this.activeFilter = filter;
    let visibleCount = 0;
    
    this.elements.galleryItems.forEach(item => {
      const categories = item.getAttribute('data-category') || '';
      const type = item.getAttribute('data-type') || '';
      const categoryArray = categories.split(' ');
      
      let shouldShow = this.shouldShowItem(filter, categoryArray, type);
      
      if (shouldShow) {
        this.showItem(item);
        visibleCount++;
      } else {
        this.hideItem(item);
      }
    });

    // Update filtered items array
    this.updateFilteredItems();
    this.updateSectionVisibility(filter);
    
    console.log(`${this.namespace}: Filtered to '${filter}', showing ${visibleCount} items`);
  }

  shouldShowItem(filter, categoryArray, type) {
    if (filter === 'all') return true;
    if (filter === 'photos' && (categoryArray.includes('photos') || type === 'photo')) return true;
    if (filter === 'videos' && (categoryArray.includes('videos') || type === 'video')) return true;
    if (filter === 'workshops' && categoryArray.includes('workshops')) return true;
    if (filter === 'events' && categoryArray.includes('events')) return true;
    if (filter === 'research' && categoryArray.includes('research')) return true;
    return false;
  }

  showItem(item) {
    item.classList.remove(`${this.namespace}-hidden`);
    item.style.display = 'block';
    item.style.opacity = '1';
    item.style.transform = 'scale(1)';
  }

  hideItem(item) {
    item.classList.add(`${this.namespace}-hidden`);
    item.style.display = 'none';
    item.style.opacity = '0';
    item.style.transform = 'scale(0.95)';
  }

  updateFilteredItems() {
    this.filteredItems = Array.from(this.elements.galleryItems).filter(item => 
      !item.classList.contains(`${this.namespace}-hidden`)
    );
  }

  updateSectionVisibility(filter) {
    const sections = document.querySelectorAll('section[data-category]');
    sections.forEach(section => {
      const sectionCategory = section.getAttribute('data-category');
      if (filter === 'all' || sectionCategory === filter) {
        section.style.display = 'block';
      } else {
        section.style.display = 'none';
      }
    });
  }

  openModal(index) {
    this.updateFilteredItems();
    
    if (this.filteredItems.length === 0) return;
    
    // Find the correct index in filtered items
    const clickedItem = this.elements.galleryItems[index];
    const filteredIndex = this.filteredItems.indexOf(clickedItem);
    
    if (filteredIndex === -1) return;
    
    this.currentIndex = filteredIndex;
    this.isModalOpen = true;
    
    this.updateModalContent();
    this.showModal();
    
    console.log(`${this.namespace}: Opened modal for item ${this.currentIndex}`);
  }

  closeModal() {
    if (!this.isModalOpen) return;
    
    this.isModalOpen = false;
    this.hideModal();
    
    // Clear modal content
    if (this.elements.modalContent) {
      this.elements.modalContent.innerHTML = '';
    }
    
    console.log(`${this.namespace}: Closed modal`);
  }

  showModal() {
    if (this.elements.modalOverlay) {
      this.elements.modalOverlay.classList.remove('hidden');
      this.elements.modalOverlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  hideModal() {
    if (this.elements.modalOverlay) {
      this.elements.modalOverlay.classList.add('hidden');
      this.elements.modalOverlay.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  navigateModal(direction) {
    if (!this.isModalOpen || this.filteredItems.length === 0) return;
    
    const newIndex = this.currentIndex + direction;
    
    if (newIndex >= 0 && newIndex < this.filteredItems.length) {
      this.currentIndex = newIndex;
      this.updateModalContent();
      console.log(`${this.namespace}: Navigated to item ${this.currentIndex}`);
    }
  }

  updateModalContent() {
    if (!this.elements.modalContent || this.filteredItems.length === 0) return;
    
    const item = this.filteredItems[this.currentIndex];
    const type = item.getAttribute('data-type');
    const caption = item.getAttribute('data-caption') || 'No description available';
    
    if (type === 'video') {
      this.createVideoContent(item, caption);
    } else {
      this.createImageContent(item, caption);
    }
  }

  createVideoContent(item, caption) {
    const videoUrl = item.getAttribute('data-video');
    const title = item.querySelector('h4, h5')?.textContent || 'Video Content';
    
    if (!videoUrl) {
      this.elements.modalContent.innerHTML = '<p class="text-center text-slate-600">Video URL not available</p>';
      return;
    }
    
    this.elements.modalContent.innerHTML = `
      <div class="${this.namespace}-modal-content space-y-6">
        <div class="aspect-video bg-slate-100 rounded-xl overflow-hidden">
          <iframe 
            src="${videoUrl}" 
            class="w-full h-full border-none"
            allowfullscreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy">
          </iframe>
        </div>
        <div class="px-4">
          <h3 class="text-2xl font-bold text-slate-900 mb-3">${this.escapeHtml(title)}</h3>
          <p class="text-slate-600 leading-relaxed">${this.escapeHtml(caption)}</p>
          <div class="mt-4 text-sm text-slate-500">
            <span class="inline-flex items-center">
              <i class="fas fa-video mr-2"></i> Video Content
            </span>
          </div>
        </div>
      </div>
    `;
  }

  createImageContent(item, caption) {
    const img = item.querySelector('img');
    if (!img) {
      this.elements.modalContent.innerHTML = '<p class="text-center text-slate-600">Image not available</p>';
      return;
    }
    
    const title = img.alt || 'Gallery Image';
    const src = img.src;
    
    this.elements.modalContent.innerHTML = `
      <div class="${this.namespace}-modal-content space-y-6">
        <div class="relative bg-slate-100 rounded-xl overflow-hidden">
          <img 
            src="${src}" 
            alt="${this.escapeHtml(title)}"
            class="w-full max-h-[70vh] object-contain rounded-xl"
            loading="lazy"
          />
        </div>
        <div class="px-4">
          <h3 class="text-2xl font-bold text-slate-900 mb-3">${this.escapeHtml(title)}</h3>
          <p class="text-slate-600 leading-relaxed">${this.escapeHtml(caption)}</p>
          <div class="mt-4 text-sm text-slate-500">
            <span class="inline-flex items-center">
              <i class="fas fa-image mr-2"></i> Photo
            </span>
          </div>
        </div>
      </div>
    `;
  }

  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (!this.isModalOpen) return;
      
      switch(e.key) {
        case 'Escape':
          e.preventDefault();
          this.closeModal();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          this.navigateModal(-1);
          break;
        case 'ArrowRight':
          e.preventDefault();
          this.navigateModal(1);
          break;
      }
    });
  }

  setupViewMoreButtons() {
    // View More Photos functionality
    if (this.elements.viewMorePhotos) {
      this.elements.viewMorePhotos.addEventListener('click', (e) => {
        e.preventDefault();
        this.scrollToPhotos();
      });
    }

    // View More Shorts functionality  
    if (this.elements.viewMoreShorts) {
      this.elements.viewMoreShorts.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleShorts();
      });
    }
  }

  scrollToPhotos() {
    const photoGallery = document.getElementById('photo-gallery');
    if (photoGallery) {
      photoGallery.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }
  }

  toggleShorts() {
    const extraShorts = document.querySelectorAll('.extra-short');
    const btn = this.elements.viewMoreShorts;
    
    if (!btn || extraShorts.length === 0) return;
    
    const isExpanded = btn.dataset.expanded === 'true';
    
    if (!isExpanded) {
      extraShorts.forEach(short => {
        short.classList.remove('hidden');
        short.style.opacity = '1';
        short.style.transform = 'scale(1)';
      });
      btn.innerHTML = 'View Less <i class="fas fa-arrow-up ml-1"></i>';
      btn.dataset.expanded = 'true';
    } else {
      extraShorts.forEach(short => {
        short.classList.add('hidden');
        short.style.opacity = '0';
        short.style.transform = 'scale(0.95)';
      });
      btn.innerHTML = 'View More <i class="fas fa-arrow-right ml-1"></i>';
      btn.dataset.expanded = 'false';
    }
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  // Public API methods
  setFilter(filter) {
    const filterBtn = Array.from(this.elements.filterBtns).find(btn => 
      btn.getAttribute('data-filter') === filter
    );
    
    if (filterBtn) {
      this.setActiveFilter(filterBtn);
      this.filterGallery(filter);
    }
  }

  getCurrentFilter() {
    return this.activeFilter;
  }

  getVisibleItemsCount() {
    return this.filteredItems.length;
  }

  // Initialize custom CSS
  injectCustomCSS() {
    const style = document.createElement('style');
    style.textContent = `
      .${this.namespace}-hidden { 
        display: none !important; 
        opacity: 0;
        transform: scale(0.95);
        transition: all 0.3s ease;
      }
      
      .${this.namespace}-modal-content {
        animation: ${this.namespace}-fadeIn 0.3s ease;
      }
      
      @keyframes ${this.namespace}-fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .gallery-item {
        transition: all 0.3s ease;
      }
      
      .gallery-item:not(.${this.namespace}-hidden) {
        animation: ${this.namespace}-slideIn 0.5s ease;
      }
      
      @keyframes ${this.namespace}-slideIn {
        from { opacity: 0; transform: scale(0.9) translateY(20px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize Gallery Module when document is ready
document.addEventListener('DOMContentLoaded', () => {
  // Add gallery module to NDRIO website
  if (window.NDRIO) {
    window.NDRIO.Gallery = new NDRIOGalleryModule();
  } else {
    // Fallback if NDRIO namespace doesn't exist
    window.NDRIOGallery = new NDRIOGalleryModule();
  }
});
