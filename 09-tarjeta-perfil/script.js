const nombre = document.getElementById('nombre');
const profesion = document.getElementById('profesion');
const foto = document.getElementById('foto');
const imagen = document.getElementById('imagen');
const vistaNombre = document.getElementById('vistaNombre');
const vistaProfesion = document.getElementById('vistaProfesion');

nombre.addEventListener('input', () => {
  vistaNombre.textContent = nombre.value.trim() || 'Tu nombre';
});

profesion.addEventListener('input', () => {
  vistaProfesion.textContent = profesion.value.trim() || 'Tu profesión';
});

foto.addEventListener('input', () => {
  const url = foto.value.trim();

  if (url === '') {
    imagen.src = 'avatar.svg';
    return;
  }

  const prueba = new Image();
  prueba.onload = () => {
    if (foto.value.trim() === url) imagen.src = url;
  };
  prueba.onerror = () => {
    if (foto.value.trim() === url) imagen.src = 'avatar.svg';
  };
  prueba.src = url;
});
