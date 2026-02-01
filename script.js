// script.js — handles small interactive behaviors for the starter page

// Set copyright year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Button click handler
(function () {
  const btn = document.getElementById('cta');
  const msg = document.getElementById('message');
  let count = 0;
  if (!btn) return;

  btn.addEventListener('click', () => {
    count += 1;
    // Provide immediate feedback
    btn.classList.add('active');
    btn.disabled = true;
    btn.textContent = 'Thanks!';

    // Update message for assistive tech and users
    if (msg) {
      msg.textContent = `Button clicked ${count} ${count === 1 ? 'time' : 'times'}.`;
    }

    // Redirect to the form page after a short delay so the user sees feedback
    setTimeout(() => {
      window.location.href = 'form.html';
    }, 700);
  });
})();
