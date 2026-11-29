const botones = document.querySelectorAll('button[data-color]');
const luces = document.querySelectorAll('.luz');
const estado = document.getElementById('estado');

const mensajes = {
  rojo: 'Detente',
  amarillo: 'Precaución',
  verde: 'Puedes avanzar'
};

botones.forEach((boton) => {
  boton.addEventListener('click', () => {
    const color = boton.dataset.color;

    luces.forEach((luz) => luz.classList.remove('encendida'));
    document.getElementById(color).classList.add('encendida');
    estado.textContent = mensajes[color];
  });
});
