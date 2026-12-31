let questions = [
  {
    question: "Que signifie HTML ?",
    choix: [
      "HyperText Markup Language",
      "High Technology Machine Language",
      "Home Tool Markup Language",
      "Hyper Transfer Main Link",
    ],
    correct: 0,
  },

  {
    question: "Quel langage sert à styliser une page web ?",
    choix: ["Python", "CSS", "Java", "SQL"],
    correct: 1,
  },

  {
    question: "Quel langage rend une page web interactive ?",
    choix: ["HTML", "CSS", "JavaScript", "XML"],
    correct: 2,
  },

  {
    question: "À quoi sert Git ?",
    choix: [
      "À dessiner des images",
      "À gérer les versions du code",
      "À créer des vidéos",
      "À naviguer sur Internet",
    ],
    correct: 1,
  },

  {
    question: "Qu'est-ce que GitHub ?",
    choix: [
      "Un éditeur de photos",
      "Un langage de programmation",
      "Une plateforme pour héberger et partager du code",
      "Un système d'exploitation",
    ],
    correct: 2,
  },
];

let numero = 0;
let points = 0;
let repondu = false;

function demarrer() {
  numero = 0;
  points = 0;
  afficherQuestion();
}

function afficherQuestion() {
  repondu = false;

  document.getElementById("progression").textContent =
    "Question " + (numero + 1) + " sur " + questions.length;

  document.getElementById("question").textContent = questions[numero].question;

  document.getElementById("message").textContent = "";

  document.getElementById("score").textContent = "Score : " + points;

  document.getElementById("suivant").hidden = true;
  document.getElementById("recommencer").hidden = true;

  let zone = document.getElementById("choix");
  zone.innerHTML = "";

  questions[numero].choix.forEach(function (texte, index) {
    let bouton = document.createElement("button");

    bouton.textContent = texte;
    bouton.className = "reponse";

    bouton.onclick = function () {
      verifier(index);
    };

    zone.appendChild(bouton);
  });
}

function verifier(index) {
  if (repondu) return;

  repondu = true;

  let bonneReponse = questions[numero].correct;

  if (index === bonneReponse) {
    points++;
    document.getElementById("message").textContent = "Bravo ! Bonne réponse !";
  } else {
    document.getElementById("message").textContent =
      "Incorrect ! La bonne réponse était : " +
      questions[numero].choix[bonneReponse];
  }

  document.getElementById("score").textContent = "Score : " + points;

  let boutons = document.querySelectorAll(".reponse");

  boutons.forEach(function (bouton) {
    bouton.disabled = true;
  });

  if (numero < questions.length - 1) {
    document.getElementById("suivant").hidden = false;
  } else {
    terminer();
  }
}

function questionSuivante() {
  numero++;
  afficherQuestion();
}

function terminer() {
  document.getElementById("progression").textContent = "Quiz terminé !";

  document.getElementById("question").textContent = "Félicitations !";

  document.getElementById("choix").innerHTML = "";

  document.getElementById("message").textContent =
    "Tu as obtenu " + points + " sur " + questions.length;

  document.getElementById("suivant").hidden = true;

  document.getElementById("recommencer").hidden = false;
}

demarrer();
