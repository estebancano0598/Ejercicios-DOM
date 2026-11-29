const tarea = document.getElementById('tarea');
const prioridad = document.getElementById('prioridad');
const agregar = document.getElementById('agregar');
const aviso = document.getElementById('aviso');
const pendientes = document.getElementById('pendientes');
const filtros = document.querySelectorAll('.filtro');
const mensaje = document.getElementById('mensaje');
const lista = document.getElementById('lista');

let filtroActual = 'todas';

function actualizar() {
  pendientes.textContent = lista.querySelectorAll('li:not(.completada)').length;

  lista.querySelectorAll('li').forEach((item) => {
    const completada = item.classList.contains('completada');
    item.hidden =
      (filtroActual === 'pendientes' && completada) ||
      (filtroActual === 'completadas' && !completada);
  });
}

function crearTarea(nombre, nivel) {
  const item = document.createElement('li');

  const texto = document.createElement('span');
  texto.textContent = `${nombre} (Prioridad: ${nivel})`;

  const completar = document.createElement('button');
  completar.textContent = 'Completar';
  completar.addEventListener('click', () => {
    item.classList.add('completada');
    completar.disabled = true;
    actualizar();
  });

  const eliminar = document.createElement('button');
  eliminar.textContent = 'Eliminar';
  eliminar.addEventListener('click', () => {
    item.remove();
    mensaje.textContent = '';
    actualizar();
  });

  item.addEventListener('mouseenter', () => {
    const estado = item.classList.contains('completada') ? 'completada' : 'pendiente';
    mensaje.textContent = `"${nombre}" está ${estado}.`;
  });

  item.addEventListener('mouseleave', () => {
    mensaje.textContent = '';
  });

  item.append(texto, completar, eliminar);
  lista.appendChild(item);
}

function agregarTarea() {
  const nombre = tarea.value.trim();

  if (nombre === '') {
    aviso.textContent = 'Escribe una tarea.';
    return;
  }

  crearTarea(nombre, prioridad.value);
  aviso.textContent = '';
  tarea.value = '';
  tarea.focus();
  actualizar();
}

agregar.addEventListener('click', agregarTarea);

tarea.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') agregarTarea();
});

filtros.forEach((boton) => {
  boton.addEventListener('click', () => {
    filtroActual = boton.dataset.filtro;
    filtros.forEach((otro) => otro.classList.remove('activo'));
    boton.classList.add('activo');
    actualizar();
  });
});
