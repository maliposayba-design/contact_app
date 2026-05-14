const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const btnadd = document.getElementById("btn-ajout");
const list = document.getElementById("list-contact");
const id_c = document.getElementById("id_contact");
const recherche = document.getElementById("recherche");
const precedent = document.getElementById("precedent");
const suivant = document.getElementById("suivant");
const page = document.getElementById("page");
let pageActuelle = 1;
const contactsParPage = 5;
const regexNom = /^[A-Za-zÀ-ÿ\s]{2,}$/;
const regexTel = /^[0-9]{9}$/;
let tabContacts = [];
tel.addEventListener("keyup", () => {
    if (isNaN(tel.value) == false && tel.value.length == 9 && regexTel.test(tel.value)) {
        tel.style.borderColor = "green";
    }
    else {
        tel.style.borderColor = "red";
    }
})
prenom.addEventListener("keyup", () => {
    if (regexNom.test(prenom.value)) {
        prenom.style.borderColor = "green";
    }
    else {
        prenom.style.borderColor = "red";
    }
});
nom.addEventListener("keyup", () => {
    if (regexNom.test(nom.value)) {
        nom.style.borderColor = "green";
    }
    else {
        nom.style.borderColor = "red";
    }
});
function supprimer(position) {
    if (confirm("voulez vous supprimer ce contact?")) {
        tabContacts.splice(position, 1);
        console.log(tabContacts);
        listerContact();
    }
}
btnadd.onclick = function () {
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert("Tous les champs sont obligatoires")
    }
    else if (!regexNom.test(prenom.value) || !regexNom.test(nom.value) || !regexTel.test(tel.value)) {
        alert("Veuillez remplir correctement les champs");
    }
    else {
        let ct = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            telephone: tel.value.trim(),
        };
        if (id_c.value == "") {
            tabContacts.push(ct);
        }
        else {
            tabContacts[id_c.value] = ct;
            id_c.value = "";
            btnadd.innerText = "ajouter";
            btnadd.classList.remove("btn-warning");
            btnadd.classList.add("btn-success");
        }
        listerContact();
        prenom.value = "";
        nom.value = "";
        tel.value = "";/*  pour vider les champs */
        prenom.style.borderColor = "";
        nom.style.borderColor = "";
        tel.style.borderColor = "";
    }
}
function listerContact() {
    list.innerHTML = ""; /* //initialisation avant d'entrer dans la boucle */
    let texteRecherche = recherche.value.toLowerCase();
    let contactsFiltres = tabContacts.filter(contact => {
    let nomComplet = (contact.prenom + " " + contact.nom).toLowerCase();
     return nomComplet.includes(texteRecherche);
        });
    let debut = (pageActuelle - 1) * contactsParPage;
    let fin = debut + contactsParPage;
    let contactsAffiches = contactsFiltres.slice(debut, fin);
    contactsAffiches.forEach((Element, index) => { /* //ici,element représente chaque contact, on parcourt chaque contact du tableau
          //si on laisse = seulement, les valeurs seront écrasées donc on mette += pour que ça puisse s'incrementer et les valeurs ne seront pas écrasées */
        list.innerHTML += `
         <tr>
             <td>${debut + index + 1}</td>
             <td>${Element.prenom}</td>
             <td>${Element.nom}</td>
             <td>${Element.telephone}</td>
             <td>
             <button class="btn btn-sm btn-outline-warning" onclick="modifier(${tabContacts.indexOf(Element)})">✏️</button>
             <button class="btn btn-sm btn-outline-danger" onclick="supprimer(${tabContacts.indexOf(Element)})">❌</button>
             </td>
         </tr>`;
    });
    page.innerText = pageActuelle;
    precedent.disabled = pageActuelle == 1;
    let nombrePages = Math.ceil(contactsFiltres.length / contactsParPage);
    suivant.disabled = pageActuelle == nombrePages || nombrePages == 0;
}
// la fonction modifier créé dans le button après le onclick ne permet pas vraiment de modifier le contact mais juste de recharger les informations au niveau du formulaire pour pouvoir modifier le contact de là bas
function modifier(position) {
    prenom.value = tabContacts[position].prenom;
    nom.value = tabContacts[position].nom;
    tel.value = tabContacts[position].telephone;
    btnadd.innerText = "mettre à jour";
    id_c.value = position;
    btnadd.classList.remove("btn-success");
    btnadd.classList.add("btn-warning");
}
recherche.addEventListener("keyup", () => {
    pageActuelle = 1;
    listerContact();
});
suivant.onclick = function () {
    let texteRecherche = recherche.value.toLowerCase();
    let contactsFiltres = tabContacts.filter(contact => {
    let nomComplet = (contact.prenom + " " + contact.nom).toLowerCase();
        return nomComplet.includes(texteRecherche);
});
    let nombrePages = Math.ceil(contactsFiltres.length / contactsParPage);
    if (pageActuelle < nombrePages) {
        pageActuelle++;
        listerContact();
    }
}
precedent.onclick = function () {
    if (pageActuelle > 1) {
        pageActuelle--;
        listerContact();
    }
}