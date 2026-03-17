let questions = [
  {
    question: "Wer hat HTML erfunden?",
    answer_1: "Robbie Williams",
    answer_2: "Lady Gaga",
    answer_3: "Tim Berners-Lee",
    answer_4: "Justin Bieber",
    "right_answer": 3,
  },
  {
    question: "Was bedeutet das HTML Tag &lt;a&gt;?",
    answer_1: "Text Fett",
    answer_2: "Container",
    answer_3: "Ein Link",
    answer_4: "Kursiv",
    "right_answer": 3,
  },
  {
    question: "Wie bindet man eine Website in eine Website ein?",
    answer_1: "&lt;iframe&gt;, &lt;frame&gt;, and &lt;frameset&gt;",
    answer_2: "&lt;iframe&gt;",
    answer_3: "&lt;frame&gt;",
    answer_4: "&lt;frameset&gt;",
    "right_answer": 3,
  },
  {
    question: "Wie stellt man Text am BESTEN fett dar?",
    answer_1: "&lt;strong&gt;",
    answer_2: "CSS nutzen",
    answer_3: "lt&bold&gt;",
    answer_4: "&lt;b&gt;",
    "right_answer": 1,
  },
  {
    question: "Welches Attribut kann man NICHT für Textarea verwenden?",
    answer_1: "redonly",
    answer_2: "max",
    answer_3: "from",
    answer_4: "spellcheck",
    "right_answer": 1,
  },
  {
    question:"Wie wählst du alle Elemente von Typ&lt;a&gt; mit dem attribut title aus?",
    answer_1: "a[title]{...}",
    answer_2: "a > title {...}",
    answer_3: "a.title {...}",
    answer_4: "a=title {...}",
    "right_answer": 1,
  },
  {
    question: "Wie definiert man in JavaScript eine Variable?",
    answer_1: "let 100 = rate;",
    answer_2: "100 = let rate;",
    answer_3: "rate = 100;",
    answer_4: "let rate = 100;",
    "right_answer": 4,
  },
];

let rightQuestions = 0;
let currentQuestion = 0;
let AUDIO_SUCCESS = new Audio('./audio/success.mp3');
let AUDIO_FAIL = new Audio('./audio/fail.mp3');

function init() {
    document.getElementById('all-questions').innerHTML = questions.length;

    showQuestion();
}

function showQuestion() {

    if(gameIsOver()) { // ist 7 größer oder gleich 7 , um nach der 7 Frage nicht mehr weiter zu machen.
       showEndScreen();
    } else { 
       updateProgressBar(); // Udpate Progess-Bar
       updateToNextQuestion(); // Update nächste Frage
          
    }  
}

function gameIsOver() {
  return currentQuestion >= questions.length; // ist 7 größer oder gleich 7 , um nach der 7 Frage nicht mehr weiter zu machen.
}

function showEndScreen() {
  document.getElementById("endScreen").style = ""; // display = None wird aus dem Style im HTML entfernt und dadurch wird der End Screen angezeigt.
  document.getElementById("questionBody").style = "display: none"; // hier wird dann der Hauptscreen nicht mehr eingeblendet und nur noch der End Screen gezeigt, wenn alle Fragen beantwortet wurden.

  document.getElementById("amount-of-questions").innerHTML = questions.length;
  document.getElementById("amount-of-right-questions").innerHTML =
    rightQuestions;

  document.getElementById("header-image").src = "./img/pokal-win.jpg";
}

function updateProgressBar() {
    let percent = (currentQuestion + 1) / questions.length; // wir teilen, die aktuelle Frage durch die Länge aller Fragen + um nicht bei Stelle Null anzufangen machen wir +1 um am Ende auf 100% zu kommen
    percent = Math.round(percent * 100); // um eine gerundte Ganzzahl herauszubekommen
    document.getElementById("progress-bar").innerHTML = `${percent} %`; // hier greifen wir auf die Prozente zu und zeigen den aktuellen Fortschritt an
    document.getElementById("progress-bar").style = `width: ${percent}%`;
}

function updateToNextQuestion() {    
    let question = questions[currentQuestion];

    document.getElementById("question-number").innerHTML = currentQuestion + 1; // den Counter der unten die Frage anzeigt verändern. Und +1 damit er nicht bei 0 startet zuzählen.
    document.getElementById("questiontext").innerHTML = question["question"];
    document.getElementById("answer_1").innerHTML = question["answer_1"];
    document.getElementById("answer_2").innerHTML = question["answer_2"];
    document.getElementById("answer_3").innerHTML = question["answer_3"];
    document.getElementById("answer_4").innerHTML = question["answer_4"];
}



function answer(selection) {//selection = Parameter/String
  let question = questions[currentQuestion]; // aus Questions die 0- Stelle, wie bei showQuestions
  let selectedQuestionNumber = selection.slice(-1); // Javascript get last character of string! =str.slice(-1) => in Variable selection hier in der Zeile, der letzte Buchstabe von selection aus dem console.log vorher gespeichert ist!

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (selectedQuestionNumber == question["right_answer"]) { // Richtige Frage beantwortet
    document.getElementById(selection).parentNode.classList.add("bg-success"); // damit wird die Farbe in grün geändert, wenn die Antwort richtig ist
    AUDIO_SUCCESS.play();
    rightQuestions++;
  } else {
    document.getElementById(selection).parentNode.classList.add("bg-danger"); // damit ändert sich die Hintergrund-Farbe in Rot, wenn die Antwort falsch ist.
    document.getElementById(idOfRightAnswer).parentNode.classList.add("bg-success"); // wenn man auf eine falsche Antwort klickt, wird automatisch nun die richtige in Grün angezeigt.
    AUDIO_FAIL.play();
  }
  document.getElementById("next-button").disabled = false; // damit wird der Button wird enabled, spricht ist nicht mehr ausgegraut und funktioniert wieder sobald eine Antwort ausgewählt wurde.
}


function nextQuestion() {
  currentQuestion++; // Variable wird um 1 erhöht, spricht z.B. im ersten Schritt von 0 auf 1

  document.getElementById("next-button").disabled = true; // Button wird wieder disabled um für nächste Seite nicht mehr anklickbar zu machen

  resetAnswerButtons(); // bevor showQuestions aufgerufen wird, wieder Farben der Button die richtig oder/und falsch sind zurückgesetzt.

  showQuestion();
}

function resetAnswerButtons() {
    document.getElementById('answer_1').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_1').parentNode.classList.remove('bg-success');
    document.getElementById('answer_2').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_2').parentNode.classList.remove('bg-success');
    document.getElementById('answer_3').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_3').parentNode.classList.remove('bg-success');
    document.getElementById('answer_4').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_4').parentNode.classList.remove('bg-success');
}

function restartGame() {
     document.getElementById("header-image").src = "./img/brainbg.jpg"; // wieder auf das normale Brain-Bild zurück
     document.getElementById("questionBody").style = ""; // questionBody wieder anzeigen
     document.getElementById("endScreen").style = "display: none"; // Endscreen ausblenden
     rightQuestions = 0;
     currentQuestion = 0;
     init();

}

