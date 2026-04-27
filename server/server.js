import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import {question} from "./Question.js";
import preguntas from "./datos.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar las preguntas desde el archivo json y guardarlas en un array de objetos
const { cineQuestions, historiaQuestions, cienciaQuestions } = preguntas;

//

// -----------------------------
// CREATE EXPRESS APP
// -----------------------------
const app = express();

// Enable CORS so the frontend can connect
app.use(cors());

// Enable JSON parsing in request bodies
app.use(express.json());

// Serve static frontend files from the public folder
app.use(express.static(path.join(__dirname, "..", "public")));

// -----------------------------
// DATABASE SIMULATION
// -----------------------------

// -----------------------------
// LOGIN ENDPOINT
// -----------------------------
// TRIVIA - Preguntas de historia básica

//meter todas las preguntas en un array de objetos, cada objeto tendra la pregunta y las opciones

// las preguntas las cargaremos en el array de objetos a través de un fichero json


//const todasLasPreguntas = [];

// Usamos el Spread Operator para unir los arrays y for...of para iterar
// Al extraer { question, options } directamente en el for, ignoramos "correct"
//for (const { question, options } of [...cineQuestions, ...historiaQuestions, ...cienciaQuestions]) {
  //  todasLasPreguntas.push({ question, options });
//}

console.log(preguntas);

app.get("/question/random/:tema", (req, res) => {


 // Get the coupon code from URL and make it uppercase
    const tema = req.params.tema.toLowerCase();

    console.log(`Received request for random question with topic: ${tema}`);
    
    let questions = [];
    if (tema === "cine") {
        questions = cineQuestions;
    } else if (tema === "historia") {
        questions = historiaQuestions;
    } else if (tema === "ciencia") {
        questions = cienciaQuestions;
    }

    if (questions.length === 0) {
        return res.status(404).json({ error: `Tema '${tema}' no encontrado. Usa 'cine', 'historia' o 'ciencia'.` });
    }

    const randomIndex = Math.floor(Math.random() * questions.length);
    console.log('Selected question:', questions[randomIndex]);
    res.json(questions[randomIndex]);

});

// -----------------------------
// START SERVER
// -----------------------------
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});







