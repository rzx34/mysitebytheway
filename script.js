// Анимация появления + прогресс-бары
const observer = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      const fill = entry.target.querySelector('.skill-fill');
      if (fill) {
        const targetWidth = fill.getAttribute('data-width');

        setTimeout(function() {
          fill.style.width = targetWidth;
        }, 200);
      }

      observer.unobserve(entry.target);
    }

  });

}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(function(el) {
  observer.observe(el);
});


// Форма
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', function(event) {

  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Пожалуйста, заполните все поля!');
    return;
  }

  successMsg.style.display = 'block';
  form.reset();

  setTimeout(function() {
    successMsg.style.display = 'none';
  }, 5000);

});