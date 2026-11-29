const presupuesto = document.getElementById('presupuesto');
const nombreGasto = document.getElementById('nombreGasto');
const valorGasto = document.getElementById('valorGasto');
const agregar = document.getElementById('agregar');
const aviso = document.getElementById('aviso');
const lista = document.getElementById('lista');
const inicial = document.getElementById('inicial');
const gastado = document.getElementById('gastado');
const filaRestante = document.getElementById('filaRestante');
const restante = document.getElementById('restante');
const alerta = document.getElementById('alerta');

const gastos = [];

function formato(numero) {
  return numero.toLocaleString('es-CO');
}

function actualizarResumen() {
  const total = Number(presupuesto.value);
  const suma = gastos.reduce((acumulado, gasto) => acumulado + gasto.valor, 0);
  const queda = total - suma;

  inicial.textContent = formato(total);
  gastado.textContent = formato(suma);
  restante.textContent = formato(queda);

  filaRestante.classList.toggle('negativo', queda < 0);
  alerta.textContent = queda < 0 ? 'Has superado tu presupuesto' : '';
}

presupuesto.addEventListener('input', actualizarResumen);

agregar.addEventListener('click', () => {
  const nombre = nombreGasto.value.trim();
  const valor = Number(valorGasto.value);

  if (presupuesto.value === '' || Number(presupuesto.value) < 0) {
    aviso.textContent = 'Primero escribe un presupuesto válido.';
    return;
  }

  if (nombre === '' || !(valor > 0)) {
    aviso.textContent = 'Escribe el nombre y un valor mayor que cero.';
    return;
  }

  gastos.push({ nombre, valor });

  const item = document.createElement('li');
  item.textContent = `${nombre}: $${formato(valor)}`;
  lista.appendChild(item);

  aviso.textContent = '';
  nombreGasto.value = '';
  valorGasto.value = '';
  nombreGasto.focus();
  actualizarResumen();
});
