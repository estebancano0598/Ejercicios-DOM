const clave = document.getElementById('clave');
const ayuda = document.getElementById('ayuda');

clave.addEventListener('input', () => {
  const largo = clave.value.length;

  if (largo === 0) {
    ayuda.textContent = 'Escribe tu contraseña.';
    ayuda.className = '';
  } else if (largo < 6) {
    ayuda.textContent = 'Contraseña muy corta';
    ayuda.className = 'corta';
  } else if (largo < 10) {
    ayuda.textContent = 'Contraseña aceptable';
    ayuda.className = 'aceptable';
  } else {
    ayuda.textContent = 'Contraseña fuerte';
    ayuda.className = 'fuerte';
  }
});
