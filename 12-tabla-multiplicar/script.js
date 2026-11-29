const numero = document.getElementById('numero');
const generar = document.getElementById('generar');
const resultados = document.getElementById('resultados');

generar.addEventListener('click', () => {
  resultados.textContent = '';

  if (numero.value === '') {
    resultados.textContent = 'Primero escribe un número.';
    return;
  }

  const n = Number(numero.value);
  const tabla = document.createElement('table');
  const encabezado = tabla.createTHead().insertRow();

  ['Operación', 'Resultado'].forEach((texto) => {
    const th = document.createElement('th');
    th.textContent = texto;
    encabezado.appendChild(th);
  });

  const cuerpo = tabla.createTBody();

  for (let i = 1; i <= 10; i++) {
    const fila = cuerpo.insertRow();
    fila.insertCell().textContent = `${n} × ${i}`;
    fila.insertCell().textContent = Number((n * i).toFixed(10));
  }

  resultados.appendChild(tabla);
});
