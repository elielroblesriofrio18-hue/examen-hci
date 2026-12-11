const form = document.querySelector('#form1');
const input = document.querySelector('#correo');
const error = document.querySelector('#correo-error');
const estado = document.querySelector('#estado');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const valido = input.checkValidity();
  input.setAttribute('aria-invalid', String(!valido));
  error.textContent = valido ? '' : 'Ingresa un correo válido, por ejemplo ana@correo.com.';
  estado.textContent = valido ? 'Reserva confirmada.' : '';
});

document.querySelector('#btn-hora').addEventListener('click', () => {
  const elegido = document.querySelector('input[name="hora"]:checked');
  document.querySelector('#resumen').textContent = elegido
    ? 'Elegiste el horario de las ' + elegido.value + ':00.'
    : 'Selecciona un horario primero.';
});
