// 🖱️ Ejercicio: DOM (Document Object Model)

// 1. Seleccionar elementos
// Pídele a la IA: "¿Cómo selecciono un elemento por su ID en JavaScript?"
// Selecciona el botón 'btnCambiarColor' y la 'miCaja'.

// Ejemplo: seleccionar por ID usando getElementById
const btnCambiarColor = document.getElementById('btnCambiarColor');
const miCaja = document.getElementById('miCaja');

// Alternativa: seleccionar por ID usando querySelector
// const btnCambiarColor = document.querySelector('#btnCambiarColor');

// Verificamos que se seleccionaron correctamente (útil en la consola del navegador)
console.log('btnCambiarColor ->', btnCambiarColor);
console.log('miCaja ->', miCaja);


// 2. Escuchar eventos (Clicks)
// Pídele a la IA: "¿Cómo hago que pase algo cuando hago click en un botón?"

// Añadir un listener para el botón 'Cambiar Color'
if (btnCambiarColor && miCaja) {
	btnCambiarColor.addEventListener('click', function () {
		// 3. Modificar elementos: cambiar el color de fondo de la caja a rojo
		miCaja.style.backgroundColor = 'red';
	});
} else {
	console.warn('No se encontraron btnCambiarColor o miCaja en la página. Revisa los IDs.');
}


// 3. Modificar elementos
// Cuando den click en 'Cambiar Color', cambia el color de fondo de la caja a rojo.
// Pídele a la IA: "¿Cómo cambio el estilo background-color de un elemento con JS?"


// Reto:
// Haz que el botón 'Cambiar Texto' cambie lo que dice dentro de la caja por "¡Hola DOM!".

// Solución al reto: seleccionamos el botón y cambiamos el texto
const btnCambiarTexto = document.getElementById('btnCambiarTexto');
if (btnCambiarTexto && miCaja) {
	btnCambiarTexto.addEventListener('click', function () {
		miCaja.textContent = '¡Hola DOM!';
	});
} else {
	// Si no están presentes, es normal si la página todavía no los tiene en el HTML
	console.info('btnCambiarTexto no encontrado (verifica que exista en el HTML)');
}

	// --- Lógica de la calculadora (4 operaciones) ---
	// Seleccionamos los elementos de la calculadora estática añadida en index.html
	const calcA = document.getElementById('calc-a');
	const calcB = document.getElementById('calc-b');
	const calcValor = document.getElementById('calc-valor');

	const btnCalcSum = document.getElementById('calc-sumar');
	const btnCalcRest = document.getElementById('calc-restar');
	const btnCalcMul = document.getElementById('calc-multiplicar');
	const btnCalcDiv = document.getElementById('calc-dividir');
	const btnCalcClear = document.getElementById('calc-limpiar');

	function mostrarCalc(text, isError = false) {
		if (!calcValor) return;
		calcValor.textContent = text;
		calcValor.style.color = isError ? '#b00020' : 'inherit';
	}

	function obtenerNumsCalc() {
		if (!calcA || !calcB) return { ok: false };
		const a = parseFloat(calcA.value);
		const b = parseFloat(calcB.value);
		if (Number.isNaN(a) || Number.isNaN(b)) return { ok: false };
		return { ok: true, a, b };
	}

	if (btnCalcSum && btnCalcRest && btnCalcMul && btnCalcDiv && btnCalcClear && calcA && calcB && calcValor) {
		btnCalcSum.addEventListener('click', () => {
			const { ok, a, b } = obtenerNumsCalc();
			if (!ok) return mostrarCalc('Introduce dos números válidos', true);
			const r = a + b;
			mostrarCalc(Number.isInteger(r) ? r : r.toFixed(2));
		});

		btnCalcRest.addEventListener('click', () => {
			const { ok, a, b } = obtenerNumsCalc();
			if (!ok) return mostrarCalc('Introduce dos números válidos', true);
			const r = a - b;
			mostrarCalc(Number.isInteger(r) ? r : r.toFixed(2));
		});

		btnCalcMul.addEventListener('click', () => {
			const { ok, a, b } = obtenerNumsCalc();
			if (!ok) return mostrarCalc('Introduce dos números válidos', true);
			const r = a * b;
			mostrarCalc(Number.isInteger(r) ? r : r.toFixed(2));
		});

		btnCalcDiv.addEventListener('click', () => {
			const { ok, a, b } = obtenerNumsCalc();
			if (!ok) return mostrarCalc('Introduce dos números válidos', true);
			if (b === 0) return mostrarCalc('No se puede dividir por cero', true);
			const r = a / b;
			mostrarCalc(Number.isInteger(r) ? r : r.toFixed(2));
		});

		btnCalcClear.addEventListener('click', () => {
			calcA.value = '';
			calcB.value = '';
			mostrarCalc('—');
			calcA.focus();
		});

		// Permitir Enter en el segundo input para realizar suma
		calcB.addEventListener('keydown', (e) => { if (e.key === 'Enter') btnCalcSum.click(); });
	} else {
		// Si alguno falta, lo más probable es que el script se cargue antes; no hacemos nada
		// (el archivo `dom.js` está incluido al final del body en index.html, por lo que debería funcionar)
	}

