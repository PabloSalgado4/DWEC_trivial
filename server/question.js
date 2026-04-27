//clase que almancera las preguntas y respuestas
export class question {
    constructor(question, options, correct) {
        this.question = question;
        this.options = Array.isArray(options) ? options : [];       
        this.correct = correct;

    }

    topPublicJson() {
        return {
            question: this.question,
            options: this.options,
            correct: this.correct
    };
    
    }
    isCorrect(optionIndex) {
        return optionIndex === this.correct;
    }
}
//export default Question;