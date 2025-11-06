const todos = [
  { id: 1, titre: "Acheter du pain", description: "Aller à la boulangerie avant 18h", termine: false, dateFin: "2025-10-06" },
  { id: 2, titre: "Envoyer un e-mail à Jean", description: "Répondre au sujet du projet web", termine: true, dateFin: "2025-10-05" },
  { id: 3, titre: "Faire du sport", description: "30 minutes de course à pied", termine: false, dateFin: "2025-10-07" },
  { id: 4, titre: "Payer la facture d’électricité", description: "Avant le 10 octobre", termine: false, dateFin: "2025-10-10" },
  { id: 5, titre: "Nettoyer la voiture", description: "Laver l’extérieur et passer l’aspirateur", termine: true, dateFin: "2025-10-03" },
  { id: 6, titre: "Réviser le cours de JavaScript", description: "Relire les boucles et fonctions", termine: false, dateFin: "2025-10-08" },
  { id: 7, titre: "Appeler maman", description: "Demander des nouvelles et fixer un repas", termine: false, dateFin: "2025-10-06" },
  { id: 8, titre: "Préparer la présentation", description: "Slides pour la réunion de lundi", termine: true, dateFin: "2025-10-05" },
  { id: 9, titre: "Faire les courses", description: "Lait, œufs, fruits, légumes", termine: false, dateFin: "2025-10-09" },
  { id: 10, titre: "Planifier le week-end", description: "Choisir une destination et réserver", termine: false, dateFin: "2025-10-11" }
];

// QUESTION 1    manipuler le DOM avec JavaScript

// 1. Sélection de l’élément du DOM où insérer les tâches
const listeTodos = document.getElementById("liste-todos");

// 2. Boucle sur chaque tâche pour créer des éléments HTML
todos.forEach(todo => {
  // Créer un conteneur pour chaque tâche
  const div = document.createElement("div");
  div.classList.add("todo");
  div.classList.add(todo.termine ? "termine" : "non-termine");

  // Ajouter le contenu HTML
  div.innerHTML = `
    <h3>${todo.titre}</h3>
    <p>${todo.description}</p>
    <p><strong>À faire avant le :</strong> ${todo.dateFin}</p>
    <p><strong>Status :</strong> ${todo.termine ? "✅ Terminé" : "⏳ À faire"}</p>
  `;

  // Ajouter la tâche dans le DOM
  listeTodos.appendChild(div);
});


// QUESTION 2 parcours le tableau avec forEach

todos.forEach(todo => {
  console.log(`Titre : ${todo.titre}`);
  console.log(`Description : ${todo.description}`);
  console.log(`Date limite : ${todo.dateFin}`);
  console.log(`Statut : ${todo.termine ? "✅ Terminée" : "⏳ En cours"}`);
  console.log('--------------------------');
});


