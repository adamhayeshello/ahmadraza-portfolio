// Ahmad Raza Portfolio — small, friendly interactions
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const links = document.querySelector('.nav-links');
  if (btn && links) btn.addEventListener('click', () => links.classList.toggle('open'));

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Contact form -> opens visitor's email app with the message ready
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const d = new FormData(form);
      const subject = encodeURIComponent('Project enquiry from ' + d.get('name'));
      const body = encodeURIComponent(
        'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') +
        '\nProject type: ' + d.get('type') + '\n\n' + d.get('message'));
      window.location.href = 'mailto:hello@ahmadraza.dev?subject=' + subject + '&body=' + body;
    });
  }

  // Current year in footer
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});
