const header = document.querySelector('.site-header--home');
const toggle = header.querySelector('.nav-toggle');

toggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu after a link is tapped (needed for "Growth playbook",
// which scrolls down the same page instead of loading a new one)
header.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});