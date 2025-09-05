// Tab navigation
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href').substring(1);

    // Remove active from all
    links.forEach(a => a.classList.remove('active'));
    sections.forEach(sec => sec.classList.remove('active'));

    // Add active to clicked link + target section
    this.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// Contact form fake submit
document.querySelector('.contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert("Message Sent! (This is just a demo)");
});
