
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const newsForm = document.getElementById('newsletter-form');
  if (newsForm) newsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Dziękujemy! (W produkcji dodaj embed MailerLite/Brevo)');
  });
});
