const peso = document.getElementById('peso');
const estatura = document.getElementById('estatura');
const calcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

function colorSegunIMC(imc) {
  if (imc < 18.5) return 'blue';
  if (imc < 25) return 'green';
  if (imc < 30) return 'orange';
  return 'red';
}

function mostrar(mensaje, color) {
  resultado.textContent = mensaje;
  resultado.style.color = color;
}

calcular.addEventListener('click', () => {
  const kg = Number(peso.value);
  const m = Number(estatura.value);
  const faltantes = [];

  if (!(kg > 0)) faltantes.push('el peso');
  if (!(m > 0)) faltantes.push('la estatura');

  if (faltantes.length > 0) {
    mostrar(`Completa ${faltantes.join(' y ')} con un número válido.`, 'black');
    return;
  }

  const imc = kg / (m * m);
  mostrar(`Tu IMC es ${imc.toFixed(2)}`, colorSegunIMC(imc));
});
