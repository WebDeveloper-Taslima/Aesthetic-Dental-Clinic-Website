// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('open');
    });
  });

  // Pricing accordion
  document.querySelectorAll('.pricing-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const items = btn.nextElementSibling;
      const isOpen = items.classList.contains('open');
      // Close all
      document.querySelectorAll('.pricing-items').forEach(el => el.classList.remove('open'));
      document.querySelectorAll('.pricing-cat-btn').forEach(el => el.classList.remove('open'));
      if (!isOpen) {
        items.classList.add('open');
        btn.classList.add('open');
      }
    });
  });

  // Pricing search
  const pricingSearch = document.getElementById('pricing-search');
  if (pricingSearch) {
    pricingSearch.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.pricing-cat-group').forEach(group => {
        const rows = group.querySelectorAll('.pricing-row');
        let visible = 0;
        rows.forEach(row => {
          const text = row.textContent.toLowerCase();
          const show = text.includes(q);
          row.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        group.style.display = visible > 0 || !q ? '' : 'none';
        if (q && visible > 0) {
          group.querySelector('.pricing-items').classList.add('open');
          group.querySelector('.pricing-cat-btn').classList.add('open');
        }
      });
    });
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Wiadomość wysłana!', 'Skontaktujemy się z Tobą wkrótce.');
      contactForm.reset();
    });
  }

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

function showToast(title, message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<h4>${title}</h4><p>${message}</p>`;
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3000);
}
