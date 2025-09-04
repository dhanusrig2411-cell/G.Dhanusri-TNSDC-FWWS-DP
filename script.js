// Basic interactivity: mobile toggle, modal project details, contact form validation
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Project modal
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalLinks = document.getElementById('modalLinks');
  const modalClose = document.getElementById('modalClose');

  function openModal(title, desc, linksObj){
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLinks.innerHTML = '';
    if (linksObj) {
      const code = linksObj.code ? `<a href="${linksObj.code}" target="_blank" rel="noopener">Code</a>` : '';
      const live = linksObj.live ? ` <a href="${linksObj.live}" target="_blank" rel="noopener">Live</a>` : '';
      modalLinks.innerHTML = `<p class="small">Links: ${code}${live}</p>`;
    }
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Attach click to project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.dataset.title || card.querySelector('h3')?.textContent || 'Project';
      const desc = card.dataset.desc || '';
      let links = {};
      try {
        links = JSON.parse(card.getAttribute('data-links') || '{}');
      } catch (err) { links = {}; }
      openModal(title, desc, links);
    });
  });

  // Contact form validation (client-side)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Simple validation
    if (!name || !email || !message) {
      status.textContent = 'Please fill out all fields.';
      status.style.color = '#ffb4b4';
      return;
    }
    // rudimentary email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#ffb4b4';
      return;
    }

    // Simulate sending (replace with real endpoint or email handler)
    status.textContent = 'Sending…';
    status.style.color = '#9aa7bf';

    // Fake send with timeout to show feedback
    setTimeout(() => {
      status.textContent = 'Message sent — thank you! I will get back to you soon.';
      status.style.color = '#b7ffd6';
      form.reset();
    }, 850);
  });
});