document.addEventListener('DOMContentLoaded', () => {

  // --- SCROLL ANIMATION OBSERVER ---
  const observerOptions = {
    root: null,       // viewport
    threshold: 0.15   // trigger when 15% visible
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Target general sections
  const sections = document.querySelectorAll('.fade-in-section');
  sections.forEach(section => observer.observe(section));

  // --- PARALLAX EFFECT FOR HERO (Optional Polish) ---
  const heroContent = document.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    if (heroContent) {
      heroContent.style.transform = `translateY(${scrollPosition * 0.4}px)`;
      heroContent.style.opacity = 1 - (scrollPosition / 700);
    }
  });

  console.log("Astin Web Design Portfolio Loaded Successfully");
});
