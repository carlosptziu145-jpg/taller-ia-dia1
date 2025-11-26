// Conversor Celsius -> Fahrenheit
// Función simple que convierte grados Celsius a Fahrenheit
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

const inputC = document.getElementById('celsius');
const btnConvertir = document.getElementById('btnConvertir');
const btnLimpiar = document.getElementById('btnLimpiar');
const valorF = document.getElementById('valorF');

function mostrarResultado(text, isError = false) {
  valorF.textContent = text;
  if (isError) {
    valorF.classList.add('error');
  } else {
    valorF.classList.remove('error');
  }
}

btnConvertir.addEventListener('click', () => {
  const v = parseFloat(inputC.value);
  if (Number.isNaN(v)) return mostrarResultado('Introduce un número válido', true);
  const f = celsiusToFahrenheit(v);
  // Formatear a 2 decimales si tiene decimales
  const display = Number.isInteger(f) ? f.toString() : f.toFixed(2);
  mostrarResultado(display + ' °F');
});

btnLimpiar.addEventListener('click', () => {
  inputC.value = '';
  mostrarResultado('—');
  inputC.focus();
});

// Permitir Enter para convertir
inputC.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') btnConvertir.click();
});
