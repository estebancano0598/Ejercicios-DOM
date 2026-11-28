const tarea = document.getElementById('tarea');
const resultado = document.getElementById('resultado');

tarea.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Enter') return;

  const valor = tarea.value.trim();
  if (valor === '') return;

  resultado.textContent = `Nueva tarea: ${valor}`;
  tarea.value = '';
});
