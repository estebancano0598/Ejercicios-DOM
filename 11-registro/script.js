const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const edad = document.getElementById('edad');
const errorNombre = document.getElementById('errorNombre');
const errorCorreo = document.getElementById('errorCorreo');
const errorEdad = document.getElementById('errorEdad');
const exito = document.getElementById('exito');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  errorNombre.textContent = nombre.value.trim() === '' ? 'Escribe tu nombre' : '';
  errorCorreo.textContent = correo.value.includes('@') ? '' : 'Escribe un correo válido';

  if (edad.value === '') {
    errorEdad.textContent = 'Escribe tu edad';
  } else if (Number(edad.value) < 18) {
    errorEdad.textContent = 'Debes tener 18 años o más';
  } else {
    errorEdad.textContent = '';
  }

  const valido = !errorNombre.textContent && !errorCorreo.textContent && !errorEdad.textContent;
  exito.textContent = valido ? 'Registro completado correctamente' : '';
});
