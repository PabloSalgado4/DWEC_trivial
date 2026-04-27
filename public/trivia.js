let puntos = 0;
let preguntaActual = null;
let preguntasActivas = [];

// --- TUS PREGUNTAS ORIGINALES ---entById("resultado").textContent = "Cargando...";

// Contenedores principales
const divSelectorTema = document.getElementById('selectorTema');
const divJuego = document.getElementById('juego');

// Elementos de texto e información
const textoPuntos = document.getElementById('puntos');
const textoPregunta = document.getElementById('question');
const textoResultado = document.getElementById('resultado');

// Contenedor de los botones de respuesta
const divOpciones = document.getElementById('opciones');

// Función auxiliar para mantener el código limpio en caso de fallo del GET
/*function activarSalvavidas(tema) {
    if (tema === "cine") {
        preguntasActivas = cineQuestions;
    } else if (tema === "historia") {
        preguntasActivas = historiaQuestions;
    } else if (tema === "ciencia") {
        preguntasActivas = cienciaQuestions;
    }
    cargarPregunta();
}
*/


function elegirTema(tema) {
    //recoger la opcion seleccionada y cargar las preguntas correspondientes
    divSelectorTema.style.display = "none";
    divJuego.style.display = "block";
    cargarPregunta(tema);

}
    
async function cargarPregunta(tema) {
// obtener el tema seleccionado
window.alert(tema);
try {
        // Send a GET request to the server to validate the coupon
        const response = await fetch(
            `http://localhost:3000/question/random/${tema}`
        );

        // Convert the response to JSON
        const data = await response.json();

        // Check if the coupon is valid
        if (data) {
            // If valid, show the success message
            textoPregunta.textContent = data.question;
            textoResultado.textContent = "";    

            const opciones = divOpciones;
            opciones.innerHTML = "";        
            data.options.forEach((opcion, index) => {
                const btn = document.createElement("button");
                btn.textContent = opcion;
                btn.onclick = () => comprobar(index);
                opciones.appendChild(btn);
            });

        }   
        else {
            // If not valid, show the error message
            textoResultado.style.color = "red";
            textoResultado.textContent = data.message || "ERROR";    }
    } catch (error) {
        // Error if the server is not reachable
        textoResultado.style.color = "red";
        textoResultado.textContent = "Error receiving questions from the server.";
    }




    /*const index = Math.floor(Math.random() * preguntasActivas.length);
    preguntaActual = preguntasActivas[index];
    
   textoPregunta.textContent = preguntaActual.question;
    textoResultado.textContent = "";
    
    const opciones = divOpciones;
    opciones.innerHTML = "";
    
    preguntaActual.options.forEach((opcion, index) => {
        const btn = document.createElement("button");
        btn.textContent = opcion;
        btn.onclick = () => comprobar(index);
        opciones.appendChild(btn);
    });
    */
}

function comprobar(index) {
    if (index === preguntaActual.correct) {
        puntos++;
        document.getElementById("resultado").textContent = "✓ ¡Correcto! Volviendo al menú...";
        document.getElementById("resultado").style.color = "green";
    } else {
        document.getElementById("resultado").textContent = "✗ Incorrecto. Volviendo al menú...";
        document.getElementById("resultado").style.color = "red";
    }
    
    document.getElementById("puntos").textContent = "Puntos: " + puntos;
    
    document.querySelectorAll("#opciones button").forEach(btn => btn.disabled = true);
    
    setTimeout(() => {
        document.getElementById("juego").style.display = "none";
        document.getElementById("selectorTema").style.display = "block";
        document.getElementById("resultado").textContent = ""; 
    }, 2000);
}


btnCine.addEventListener('click', () => elegirTema('cine'));
btnHistoria.addEventListener('click', () => elegirTema('historia'));
btnCiencia.addEventListener('click', () => elegirTema('ciencia'));

// Listener para el botón de nueva pregunta (si lo llegas a usar manual)
btnNuevaPregunta.addEventListener('click', () => cargarPregunta());