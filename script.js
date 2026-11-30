// =====================================================
//  Calculadora° - suma, resta, multiplicación y división
// =====================================================

// Elementos de la página donde se muestran los textos
const pantalla = document.getElementById("pantalla");
const historial = document.getElementById("historial");

// Aquí guardamos lo que va haciendo el usuario
let numeroActual = "";    // el número que se está escribiendo
let numeroAnterior = "";  // el primer número de la operación
let operacion = "";       // + − × ÷ (vacío si no hay operación pendiente)


// ---------- 1. Escribir números ----------

function agregarNumero(numero) {
  // Si acabamos de ver un resultado, empezamos de cero
  if (operacion === "") {
    numeroAnterior = "";
  }

  // Evita que se escriba 05, 007, etc.
  if (numeroActual === "0") {
    numeroActual = numero;
  } else {
    numeroActual = numeroActual + numero;
  }

  mostrar();
}

function agregarPunto() {
  if (operacion === "") {
    numeroAnterior = "";
  }

  // Solo se permite un punto por número
  if (numeroActual.includes(".")) {
    return;
  }

  // Si no hay número, empieza con "0."
  if (numeroActual === "") {
    numeroActual = "0";
  }

  numeroActual = numeroActual + ".";
  mostrar();
}


// ---------- 2. Elegir la operación ----------

function elegirOperacion(simbolo) {
  // No hay ningún número todavía
  if (numeroActual === "" && numeroAnterior === "") {
    return;
  }

  // Si ya había una operación pendiente (ej: 2 + 3 y ahora pulsa ×),
  // primero se resuelve la anterior
  if (numeroActual !== "" && numeroAnterior !== "") {
    calcular();
  }

  // El número que se escribía pasa a ser el primero de la operación
  if (numeroActual !== "") {
    numeroAnterior = numeroActual;
    numeroActual = "";
  }

  operacion = simbolo;
  mostrar();
}


// ---------- 3. Calcular el resultado (botón =) ----------

function calcular() {
  // Faltan datos para calcular
  if (numeroAnterior === "" || numeroActual === "" || operacion === "") {
    return;
  }

  const a = Number(numeroAnterior);
  const b = Number(numeroActual);
  let resultado = 0;

  if (operacion === "+") {
    resultado = a + b;
  } else if (operacion === "−") {
    resultado = a - b;
  } else if (operacion === "×") {
    resultado = a * b;
  } else if (operacion === "÷") {
    // No se puede dividir entre 0
    if (b === 0) {
      borrarTodo();
      pantalla.textContent = "Error";
      historial.textContent = "No se puede dividir entre 0";
      return;
    }
    resultado = a / b;
  }

  // Redondea para evitar cosas como 0.1 + 0.2 = 0.30000000000000004
  resultado = parseFloat(resultado.toPrecision(12));

  const textoOperacion = numeroAnterior + " " + operacion + " " + numeroActual + " =";

  // El resultado queda guardado como "número anterior"
  numeroAnterior = String(resultado);
  numeroActual = "";
  operacion = "";

  mostrar();
  historial.textContent = textoOperacion;
}


// ---------- 4. Borrar ----------

function borrarUltimo() {
  // Quita el último dígito del número que se está escribiendo
  numeroActual = numeroActual.slice(0, -1);
  mostrar();
}

function borrarTodo() {
  numeroActual = "";
  numeroAnterior = "";
  operacion = "";
  mostrar();
}


// ---------- 5. Mostrar en pantalla ----------

function mostrar() {
  // Pantalla grande: lo que se escribe, o el resultado, o 0
  if (numeroActual !== "") {
    pantalla.textContent = numeroActual;
  } else if (numeroAnterior !== "") {
    pantalla.textContent = numeroAnterior;
  } else {
    pantalla.textContent = "0";
  }

  // Pantalla pequeña: la operación pendiente (ej: "5 +")
  if (operacion !== "") {
    historial.textContent = numeroAnterior + " " + operacion;
  } else {
    historial.innerHTML = "&nbsp;";
  }
}
