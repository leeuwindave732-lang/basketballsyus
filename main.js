// small interactions
function toggleMenu(){
  const el = document.getElementById('mobileMenu');
  if(!el) return;
  el.style.display = (el.style.display === 'block') ? 'none' : 'block';
}

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Optional: lazy-load images (basic)
document.addEventListener('DOMContentLoaded', ()=>{
  const imgs = document.querySelectorAll('.collage-grid img, .card img');
  if('loading' in HTMLImageElement.prototype){
    imgs.forEach(i => i.setAttribute('loading','lazy'));
  } else {
    // fallback: nothing heavy, browser will load normally
  }
});

/*=============== FADE IN ANIMATION ===============*/
const fadeInElements = document.querySelectorAll('.fade-in');

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.1 });

fadeInElements.forEach(element => {
    fadeInObserver.observe(element);
});

// Search functionality for shoe collection
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('shoeSearch');
  const cards = document.querySelectorAll('.card');

  if (searchInput && cards.length > 0) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase().trim();

      cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();

        if (title.includes(searchTerm) || description.includes(searchTerm)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
});
