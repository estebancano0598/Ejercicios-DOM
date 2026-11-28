const contador = document.getElementById('contador');
const sumar = document.getElementById('sumar');
const reiniciar = document.getElementById('reiniciar');

let clics = 0;

function actualizar() {
  contador.textContent = clics;
  contador.classList.toggle('verde', clics >= 10);
}

sumar.addEventListener('click', () => {
  clics++;
  actualizar();
});

reiniciar.addEventListener('click', () => {
  clics = 0;
  actualizar();
});
