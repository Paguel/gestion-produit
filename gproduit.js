let produits = [];

const form = document.getElementById('gestion-produit');
const liste = document.getElementById('resultat');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let nom = document.getElementById('name').value;
    let prix = parseInt(document.getElementById('prix').value);

    produits.push({ nom, prix });
    Afficherresultat();
    form.reset();
});

function Afficherresultat() {
    liste.innerHTML = ''; // vider avant de recréer

    produits.forEach((produit, index) => {
        const li = document.createElement('li');
        li.innerHTML = `${produit.nom} - ${produit.prix} FC 
            <button data-index="${index}" class="supprimer bg-blue-300 rounded p-2 hover:bg-green-400 text-white">Supprimer</button>`;
        liste.appendChild(li);
    });
}

// écoute le clic sur la liste
liste.addEventListener('click', (e) => {
    if (e.target.classList.contains('supprimer')) {
        const index = e.target.getAttribute('data-index');
        produits.splice(index, 1);
        Afficherresultat();
    }
});