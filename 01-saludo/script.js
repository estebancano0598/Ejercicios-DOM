const nombre = document.getElementById('nombre');
const saludar = document.getElementById('saludar');
const resultado = document.getElementById('resultado');

saludar.addEventListener('click', () => {
  const valor = nombre.value.trim();

  if (valor === '') {
    resultado.textContent = 'Por favor, primero escribe tu nombre.';
    return;
  }

  resultado.textContent = `¡Hola, ${valor}! Bienvenid@.`;
});
