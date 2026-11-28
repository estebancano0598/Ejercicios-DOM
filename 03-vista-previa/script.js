const texto = document.getElementById('texto');
const vista = document.getElementById('vista');

texto.addEventListener('input', () => {
  vista.textContent = texto.value;
});
