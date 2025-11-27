document.addEventListener('DOMContentLoaded', function () {
  const box = document.getElementById('color-box');
  const btn = document.getElementById('change-color-btn');

  function getRandomColor() {
    // Generate a random hex color like #3a5fcd
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
    return `#${hex}`;
  }

  btn.addEventListener('click', function () {
    const color = getRandomColor();
    box.style.background = color;
    btn.textContent = `Change Color (${color})`;
  });
});
