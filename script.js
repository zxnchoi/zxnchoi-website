// Theme toggle
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  toggle.addEventListener('click', () => {
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  });

  // Open contact modal
  const modal = document.getElementById('contactModal');
  function openModal() { modal.classList.add('open'); }
  function closeModal() { modal.classList.remove('open'); }

  const openContactBtn = document.getElementById('openContact');
  if (openContactBtn) openContactBtn.addEventListener('click', () => { const s = document.getElementById('contact'); if(s) s.scrollIntoView({ behavior: 'smooth' }); });
  const heroContactBtn = document.getElementById('heroContact');
  if (heroContactBtn) heroContactBtn.addEventListener('click', openModal);
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('closeModal2').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(s => observer.observe(s));

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';
  });