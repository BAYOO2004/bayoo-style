/* ===== Données produits ===== */
const products = [
  {
    id: 1,
    name: 'Robe Wax Élégance',
    category: 'Robes',
    price: 189,
    emoji: '👗',
    badge: 'NOUVEAU',
    pattern: 'linear-gradient(135deg, #c9a84c 0%, #9a7b2e 50%, #0a0a0a 100%)',
  },
  {
    id: 2,
    name: 'Boubou Traditionnel',
    category: 'Tenues',
    price: 245,
    emoji: '🥻',
    badge: null,
    pattern: 'linear-gradient(160deg, #0a0a0a 0%, #c9a84c 40%, #e8c96a 100%)',
  },
  {
    id: 3,
    name: 'Sac Kente Artisanal',
    category: 'Accessoires',
    price: 95,
    emoji: '👜',
    badge: null,
    pattern: 'repeating-linear-gradient(45deg, #c9a84c, #c9a84c 10px, #0a0a0a 10px, #0a0a0a 20px)',
  },
  {
    id: 4,
    name: 'Chemise Bogolan',
    category: 'Homme',
    price: 120,
    emoji: '👔',
    badge: null,
    pattern: 'radial-gradient(circle at 30% 70%, #9a7b2e, #0a0a0a 70%)',
  },
  {
    id: 5,
    name: 'Collier Perles Massaï',
    category: 'Bijoux',
    price: 68,
    emoji: '📿',
    badge: null,
    pattern: 'linear-gradient(90deg, #0a0a0a, #c9a84c, #0a0a0a)',
  },
  {
    id: 6,
    name: 'Ensemble Dashiki',
    category: 'Ensembles',
    price: 210,
    emoji: '✨',
    badge: 'NOUVEAU',
    pattern: 'linear-gradient(45deg, #e8c96a 0%, #c9a84c 50%, #9a7b2e 100%)',
  },
];

/* ===== Données témoignages ===== */
const testimonials = [
  {
    id: 1,
    text: 'La qualité des tissus est exceptionnelle. Ma robe wax est devenue ma pièce préférée pour toutes les occasions spéciales.',
    name: 'Fatou Diallo',
    role: 'Cliente fidèle — Paris',
    initials: 'FD',
    stars: 5,
  },
  {
    id: 2,
    text: 'Un service impeccable et des créations uniques. BAYOO STYLE allie parfaitement tradition et modernité. Je recommande à 100 %.',
    name: 'Aminata Koné',
    role: 'Styliste — Abidjan',
    initials: 'AK',
    stars: 5,
  },
  {
    id: 3,
    text: 'J\'ai offert un boubou traditionnel à ma mère, elle était émue aux larmes. Chaque détail témoigne d\'un savoir-faire authentique.',
    name: 'Ibrahim Touré',
    role: 'Client — Lyon',
    initials: 'IT',
    stars: 5,
  },
];

/* ===== Rendu des produits ===== */
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-card__image">
          <div class="product-card__pattern" style="background: ${product.pattern}"></div>
          <span class="product-card__emoji">${product.emoji}</span>
          ${product.badge ? `<span class="product-card__badge${product.badge === 'NOUVEAU' ? ' product-card__badge--nouveau' : ''}">${product.badge}</span>` : ''}
        </div>
        <div class="product-card__body">
          <p class="product-card__category">${product.category}</p>
          <h3 class="product-card__name">${product.name}</h3>
          <p class="product-card__price"><strong>${product.price} €</strong></p>
        </div>
      </article>
    `
    )
    .join('');
}

/* ===== Rendu des témoignages ===== */
function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = testimonials
    .map(
      (t) => `
      <article class="testimonial-card" data-id="${t.id}">
        <div class="testimonial-card__quote">"</div>
        <div class="testimonial-card__stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
        <p class="testimonial-card__text">${t.text}</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">${t.initials}</div>
          <div>
            <p class="testimonial-card__name">${t.name}</p>
            <p class="testimonial-card__role">${t.role}</p>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ===== Header scroll ===== */
function initHeaderScroll() {
  const header = document.getElementById('header');

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader);
}

/* ===== Menu mobile ===== */
function initMobileMenu() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      nav.classList.remove('open');
    });
  });
}

/* ===== Navigation active ===== */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ===== Animation au scroll ===== */
function initScrollAnimations(selector) {
  const cards = document.querySelectorAll(selector);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ===== Initialisation ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderTestimonials();
  initHeaderScroll();
  initMobileMenu();
  initActiveNav();
  initScrollAnimations('.product-card');
  initScrollAnimations('.testimonial-card');
});
