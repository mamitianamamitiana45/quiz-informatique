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
let tempsRestant = 30;
let minuterie = null;

function demarrer() {
  numero = 0;
  points = 0;
  afficherQuestion();
}

function arreterChronometre() {
  clearInterval(minuterie);
}

function lancerChronometre() {
  arreterChronometre();

  tempsRestant = 30;

  let affichage = document.getElementById("temps");
  affichage.textContent = "Temps restant : " + tempsRestant + " s";

  minuterie = setInterval(function () {
    tempsRestant--;

    affichage.textContent = "Temps restant : " + tempsRestant + " s";

    if (tempsRestant <= 0) {
      arreterChronometre();
      repondu = true;

      document.getElementById("message").textContent =
        "Temps écoulé !";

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
  }, 1000);
}

function afficherQuestion() {
  repondu = false;

  document.getElementById("progression").textContent =
    "Question " + (numero + 1) + " sur " + questions.length;

  let pourcentage = ((numero + 1) / questions.length) * 100;

document.getElementById("barre-progression").style.width =
  pourcentage + "%";

  // Création automatique de l'affichage du chronomètre
  let affichage = document.getElementById("temps");

  if (!affichage) {
    affichage = document.createElement("p");
    affichage.id = "temps";
    document.getElementById("progression")
      .insertAdjacentElement("afterend", affichage);
  }

  document.getElementById("question").textContent =
    questions[numero].question;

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
let tempsRestant = 30;
let minuterie = null;

function demarrer() {
  numero = 0;
  points = 0;
  afficherQuestion();
}

function arreterChronometre() {
  clearInterval(minuterie);
}

function lancerChronometre() {
  arreterChronometre();

  tempsRestant = 30;

  let affichage = document.getElementById("temps");
  affichage.textContent = "Temps restant : " + tempsRestant + " s";

  minuterie = setInterval(function () {
    tempsRestant--;

    affichage.textContent = "Temps restant : " + tempsRestant + " s";

    if (tempsRestant <= 0) {
      arreterChronometre();
      repondu = true;

      document.getElementById("message").textContent =
        "Temps écoulé !";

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
  }, 1000);
}

function afficherQuestion() {
  repondu = false;

  document.getElementById("progression").textContent =
    "Question " + (numero + 1) + " sur " + questions.length;

  let pourcentage = ((numero + 1) / questions.length) * 100;

document.getElementById("barre-progression").style.width =
  pourcentage + "%";

  // Création automatique de l'affichage du chronomètre
  let affichage = document.getElementById("temps");

  if (!affichage) {
    affichage = document.createElement("p");
    affichage.id = "temps";
    document.getElementById("progression")
      .insertAdjacentElement("afterend", affichage);
  }

  document.getElementById("question").textContent =
    questions[numero].question;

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

  lancerChronometre();
}

function verifier(index) {
  if (repondu) return;

  repondu = true;
  arreterChronometre();

  let bonneReponse = questions[numero].correct;

  if (index === bonneReponse) {
    points++;
    document.getElementById("message").textContent =
      "Bravo ! Bonne réponse !";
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
  arreterChronometre();

  document.getElementById("barre-progression").style.width = "100%";

  document.getElementById("progression").textContent = "Quiz terminé !";

  document.getElementById("temps").textContent = "";

  document.getElementById("question").textContent = "Félicitations !";

  document.getElementById("choix").innerHTML = "";

  document.getElementById("message").textContent =
    "Tu as obtenu " + points + " sur " + questions.length;

  document.getElementById("suivant").hidden = true;

  document.getElementById("recommencer").hidden = false;
}

demarrer();
