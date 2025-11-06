// let table = [];
// const gallery = document.getElementById('gallery');

// const fetchAPI = async () => {
// try{
//     const apiResponse = await fetch ('https://thesimpsonsapi.com/api/characters');
//     if(!apiResponse.ok)throw new Error("HTTP" + res.status);
//     const data = await apiResponse.json();
//     console.log(data, "horreur")
// }
// catch (e) {
//     console.error(e)
// }
// }

// fetchAPI();

//   // recuperation des données ds le tableau



let table = [];
const gallery = document.getElementById('gallery');

const fetchAPI = async () => {
  try {
    const apiResponse = await fetch('https://thesimpsonsapi.com/api/characters');
    if (!apiResponse.ok) throw new Error("HTTP " + apiResponse.status);

    const data = await apiResponse.json();
    console.log(data, "données récupérées");
    console.log("Is data array?", Array.isArray(data));

    // Exemple si data.results existe et contient le tableau
    if (data.results) {
      table = data.results;
    } else {
      // Sinon on suppose que data est déjà un tableau
      table = data;
    }



    
    // recuperation des données ds le tableau
    // Afficher les 20 premiers personnages

    const first20 = table.slice(0, 20);

    gallery.innerHTML = first20.map(p => `
      <div class="card">
        <img src="https://cdn.thesimpsonsapi.com/200${p.portrait_path}" alt="Portrait de ${p.name}" />
        <div class="name">${p.name}</div>
        <div class="info">Âge : ${p.age}</div>
        <div class="info">Date de naissance : ${p.birthdate}</div>
        <div class="info">Sexe : ${p.gender}</div>
        <div class="info">Profession : ${p.occupation}</div>
        <div class="info">Phrase célèbre : "${p.phrases[0] || ''}"</div>
      </div>
    `).join('');

  } catch (e) {
    console.error(e);
    gallery.textContent = "Erreur lors du chargement des données.";
  }
};

fetchAPI();
