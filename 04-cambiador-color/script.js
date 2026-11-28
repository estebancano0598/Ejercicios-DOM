const color = document.getElementById('color');
const tarjeta = document.getElementById('tarjeta');

color.addEventListener('change', () => {
  tarjeta.style.backgroundColor = color.value;
});
