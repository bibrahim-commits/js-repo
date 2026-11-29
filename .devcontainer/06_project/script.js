const buttons = document.querySelectorAll('.theme-btn');
const label = document.querySelector('#current-theme');

// 2. Apply a theme: change the page, the label and the active button
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  label.textContent = 'Current theme: ' + theme.charAt(0).toUpperCase() + theme.slice(1);

  buttons.forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });

  localStorage.setItem('theme', theme); // remember the choice
}

// 3. Switch theme when a button is clicked
buttons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    applyTheme(btn.dataset.theme);
  });
});

// 4. On page load, use the saved theme (or light by default)
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);