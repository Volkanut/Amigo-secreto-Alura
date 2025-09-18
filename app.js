// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Array global
const amigos = [];

// Función para renderizar la lista en el HTML
function mostrarAmigos() {
  // Obtener el elemento de la lista
  const lista = document.getElementById('listaAmigos');

  // Limpiar la lista existente
  lista.innerHTML = "";

  // Recorrer el array amigos
  for (let i = 0; i < amigos.length; i++) {
    // Crear el elemento <li>
    const li = document.createElement('li');
    li.textContent = amigos[i];

    lista.appendChild(li);
  }
}

function agregarAmigo() {
  const input = document.getElementById('amigo');
  const nombre = input.value.trim();

  // Validación 1: no vacío
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Validación 2: no números (solo letras y espacios)
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
    alert("El nombre no puede contener números ni caracteres especiales.");
    return;
  }

  // Validación 3: no nombres de 1 sola letra
  if (nombre.length === 1) {
    alert("El nombre debe tener más de una letra.");
    return;
  }

  // Si pasa todas las validaciones, lo agregamos
  amigos.push(nombre);

  // Actualizar lista
  mostrarAmigos();

  // Limpiar input
  input.value = "";
  input.focus();
}


function sortearAmigo() {
  const resultado = document.getElementById('resultado');

  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);

  const amigoSorteado = amigos[indiceAleatorio];

  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
