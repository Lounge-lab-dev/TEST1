// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Create the scroll animation
gsap.to(".hero-contant", {
    width: "95%",
    height: "85vh",
    borderRadius: "24px",
      border: "1px #f2f1ef4b solid",
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "50% top", // Animation completes when scrolled 10%
        scrub: 1, // Smooth animation tied to scroll position
        pin: true, // Pin the hero section during animation
        onUpdate: self => {
            // Optional: Add any additional effects during scroll
            const progress = self.progress;
            gsap.to(".demo-text", {
                opacity: 1 - progress,
                scale: 1 - (progress * 0.1),
                duration: 0.1
            });
        }
    }
});

// Slide auto-rotation (optional)
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

// Auto-rotate slides every 5 seconds
setInterval(nextSlide, 5000);

// Optional: Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});



// ===== SLIDESHOW =====
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll('.slide');
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  // Show first slide immediately
  if (slides.length > 0) {
    showSlide(currentIndex);
    setInterval(nextSlide, 6000);
  }

  // ===== REAL ESTATE PROJECTS FUNCTIONALITY =====
  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.project-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
  
  // Bookmark functionality
  const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
  bookmarkBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const icon = btn.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.background = 'var(--accent-gold)';
        btn.style.color = 'var(--darkest-bg)';
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.background = 'var(--glass-bg)';
        btn.style.color = 'var(--primary-white)';
      }
    });
  });
  
  // Card click functionality
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.project-title').textContent;
      alert(`اليامي: ${title}`);
    });
  });
  
  // Load more functionality
  const loadMoreBtn = document.querySelector('.load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      alert('Ø³ÙŠØªÙ… ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ù…Ø²ÙŠØ¯ Ù…Ù† Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹...');
    });
  }
  
  // Add fade-in animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
});

// ===== NAV & MENU =====
document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(CustomEase, ScrollTrigger);

  CustomEase.create(
    "hop",
    "M0,0 C0.354,0 0.464,0.133 0.498,0.502 0.532,0.872 0.651,1 1,1"
  );

  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  const links = document.querySelectorAll(".link");
  const socialLinks = document.querySelectorAll(".socials p");
  let isAnimating = false;

  // Split header text into spans
  const splitTextIntoSpans = (selector) => {
    document.querySelectorAll(selector).forEach(element => {
      let text = element.innerText;
      element.innerHTML = text
        .split("")
        .map(char => `<span>${char === " " ? "&nbsp;&nbsp;" : char}</span>`)
        .join("");
    });
  };
  splitTextIntoSpans(".header h1");

  // ===== MENU TOGGLE CLICK =====
  menuToggle.addEventListener("click", () => {
    if (isAnimating) return;

    if (menuToggle.classList.contains("closed")) {
      menuToggle.classList.remove("closed");
      menuToggle.classList.add("opened");
      isAnimating = true;

      // Prevent scroll
      document.body.style.overflow = "hidden";

      gsap.to(menu, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "hop",
        duration: 1.5,
        onStart: () => { menu.style.pointerEvents = "all"; },
        onComplete: () => { isAnimating = false; }
      });

      gsap.to(links, { y: 0, opacity: 1, stagger: 0.1, delay: 0.85, duration: 1, ease: "power3.out" });
      gsap.to(socialLinks, { y: 0, opacity: 1, stagger: 0.05, delay: 0.85, duration: 1, ease: "power3.out" });
      gsap.to(".video-wrapper", { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", ease: "hop", duration: 1.5, delay: 0.5 });
      gsap.to(".header h1 span", { rotateY: 0, y: 0, scale: 1, stagger: 0.05, delay: 0.5, duration: 1.5, ease: "power4.out" });

    } else {
      menuToggle.classList.remove("opened");
      menuToggle.classList.add("closed");
      isAnimating = true;

      // Allow scroll
      document.body.style.overflow = "auto";

      gsap.to(menu, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        ease: "hop",
        duration: 1.5,
        onComplete: () => {
          menu.style.pointerEvents = "none";
          gsap.set(menu, { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" });
          gsap.set(links, { y: 30, opacity: 0 });
          gsap.set(socialLinks, { y: 30, opacity: 0 });
          gsap.set(".video-wrapper", { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" });
          gsap.set(".header h1 span", { y: 500, rotateY: 90, scale: 0.75 });
          isAnimating = false;
        }
      });
    }
  });

  // ===== CLOSE MENU ON LINK CLICK =====
  links.forEach(link => {
    link.addEventListener("click", () => {
      if (menuToggle.classList.contains("opened")) {
        menuToggle.click(); // trigger closing
      }
    });
  });
});




// ===== GSAP SCROLLTRIGGER ANIMATIONS =====
// About section animations
gsap.set(".about-logo img", { y: 60, opacity: 0, scale: 0.8 });
gsap.set(".feature-card, .feature-card2", { y: 300, opacity: 0, rotateX: 15 });
gsap.set(".about-card-text p", { y: 30, opacity: 0 });
gsap.set(".about-card-text h3", { y: 40, opacity: 0 });

// Logo animation
gsap.to(".about-logo img", {
  y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out",
  scrollTrigger: { trigger: ".about-logo", start: "top 80%", end: "bottom 20%" }
});

// Feature cards
gsap.to(".feature-card, .feature-card2", {
  y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power3.out", stagger: 0.2,
  scrollTrigger: { trigger: ".features", start: "top 80%", end: "bottom 20%" }
});

// Card content text
gsap.to(".about-card-text p", {
  y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1,
  scrollTrigger: { trigger: ".features", start: "top 75%", end: "bottom 25%" }
});
gsap.to(".about-card-text h3", {
  y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.15,
  scrollTrigger: { trigger: ".features", start: "top 75%", end: "bottom 25%" }
});

// Projects section animations
gsap.set(".projects-header", { y: 50, opacity: 0 });
gsap.set(".filter-tabs", { y: 30, opacity: 0 });
gsap.set(".project-card", { y: 80, opacity: 0, scale: 0.9 });

gsap.to(".projects-header", {
  y: 0, opacity: 1, duration: 1, ease: "power3.out",
  scrollTrigger: { trigger: ".Projects", start: "top 80%", end: "bottom 20%" }
});

gsap.to(".filter-tabs", {
  y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2,
  scrollTrigger: { trigger: ".Projects", start: "top 75%", end: "bottom 25%" }
});

gsap.to(".project-card", {
  y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.4,
  scrollTrigger: { trigger: ".projects-grid", start: "top 85%", end: "bottom 15%" }
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.feature-card h3, .feature-card2 h3');
counters.forEach(counter => {
  const originalText = counter.innerHTML;
  const numberMatch = originalText.match(/\+?(\d{1,3}(?:,\d{3})*|\d+)/);

  if (numberMatch) {
    const numberStr = numberMatch[1];
    const finalNumber = parseInt(numberStr.replace(/,/g, ''));
    const hasPlus = originalText.includes('+');
    const restOfText = originalText.replace(/\+?\d{1,3}(?:,\d{3})*|\+?\d+/, '');

    gsap.set(counter, { innerHTML: (hasPlus ? '+' : '') + '0' + restOfText });

    gsap.to({ value: 0 }, {
      value: finalNumber,
      duration: 2,
      ease: "power2.out",
      onUpdate: function() {
        const currentNum = Math.ceil(this.targets()[0].value);
        const formattedNum = numberStr.includes(',') ? currentNum.toLocaleString() : currentNum.toString();
        counter.innerHTML = (hasPlus ? '+' : '') + formattedNum + restOfText;
      },
      scrollTrigger: { trigger: counter, start: "top 100%", end: "bottom 20%" }
    });
  }
});


// Split both selectors
let split = new SplitText(".about-text p, .projects-title", { type: "words" });

gsap.from(split.words, {
  y: 100,
  autoAlpha: 0,
  stagger: { amount: 1 },
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".about-text",  // better to trigger the parent
    start: "top 80%",        // when parent hits 80% of viewport
    toggleActions: "play none none none", // only play once
  }
});


const backToTop = document.getElementById('backToTop');
const progressCircle = document.getElementById('progress');
const radius = progressCircle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;

// Initialize circle
progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = circumference;

function setProgress(percent) {
  const offset = circumference - (percent / 100) * circumference;
  progressCircle.style.strokeDashoffset = offset;
}

// Show/hide button with fade
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / scrollHeight) * 100;

  setProgress(scrollPercent);

  if(scrollTop > 200) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// Scroll to top on click
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


