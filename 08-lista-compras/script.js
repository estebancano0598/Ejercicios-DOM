const producto = document.getElementById('producto');
const agregar = document.getElementById('agregar');
const aviso = document.getElementById('aviso');
const lista = document.getElementById('lista');

agregar.addEventListener('click', () => {
  const valor = producto.value.trim();

  if (valor === '') {
    aviso.textContent = 'No puedes agregar un producto vacío.';
    producto.focus();
    return;
  }

  const item = document.createElement('li');
  item.textContent = valor;
  lista.appendChild(item);

  aviso.textContent = '';
  producto.value = '';
  producto.focus();
});
