/* is this working? */
console.log('💙 all clear');

/* collect data */
const listEl = document.getElementById('list');
let apiRandoMail = "https://flynn.boolean.careers/exercises/api/random/mail";
let email;
const generatedEmails = [];

/* Attraverso l'apposita API di Boolean (https://flynn.boolean.careers/exercises/api/random/mail) */

/* genero 10 indirizzi email */
for (let i = 0; i < 10; i++) {getAndPrintARandoEmail(apiRandoMail)};

console.log(generatedEmails.length);//attenzione a non bloccare tutto con sincrono

function getAndPrintARandoEmail(apiRandoMail) {
  
  /* Recupero/Chiamo l'API */
  fetch(apiRandoMail)
  
  /* attivo la conversione in .json per permettere la comunicazione app-server */
  .then(response => response.json())
  
  /* recupero i dati */
  .then(data => {
    //console.log(data);
    email = data.response;
    //console.log(email);
  
  /* salvo email in un array (per non perdere i dati) */
  generatedEmails.push(email);
  //console.log(generatedEmails);
  
  /* stampo l'email in una lista (in pagina) */
  listEl.insertAdjacentHTML("afterbegin", `
    <li>${email}</li>
    `);
  })  
}


/* Bonus */
/* Abbellire con CSS o Bootstrap */
/* Inserire un bottone che al click faccia il fetch altre 10 mail (sostituendo le altre) */