const titulo = document.getElementById('titulo');
const principal = document.getElementById('principal');
const miniaturas = document.querySelectorAll('.miniatura');

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener('click', () => {
    principal.src = miniatura.src;
    principal.alt = miniatura.alt;
    titulo.textContent = miniatura.alt;

    miniaturas.forEach((otra) => otra.classList.remove('activa'));
    miniatura.classList.add('activa');
  });
});
