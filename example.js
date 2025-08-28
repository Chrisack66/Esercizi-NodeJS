const { EventEmitter } = require("node:events"); // EventEmitter è una classe per gestire gli eventi personalizzati 

function createNewsFeed() {
  const emitter = new EventEmitter(); // Creiamo un oggetto chiamato emitter. Questo oggetto permette di emettere (emit) eventi e di ascoltarli (on)

  // Invochiamo un intervallo che mostrerà ogni secondo il messaggio "News: A thing happened in a place." tramite un evento chiamato "newsEvent"
  setInterval(() => {
    emitter.emit("newsEvent", "News: A thing happened in a place.");
  }, 1000);

  // Invochiamo un intervallo che mostrerà ogni 4 secondi il messaggio "Breaking news! A BIG thing happened." tramite un evento chiamato "breakingNews"
  setInterval(() => {
    emitter.emit("breakingNews", "Breaking news! A BIG thing happened.");
  }, 4000);

  // Invochiamo un intervallo che mostrerà ogni 5 secondi il messaggio "News feed connection error" tramite un evento chiamato "error"
  setTimeout(() => {
    emitter.emit("error", new Error("News feed connection error"));
  }, 5000);

  return emitter;
}

const newsFeed = createNewsFeed(); // Creiamo una constante "newsFeed" associandoli la funzione

// Ascoltiamo gli eventi e mostriamoli in output

newsFeed.on("newsEvent", (data) => {
  console.log(data);
});


newsFeed.on("breakingNews", (data) => {
  console.log(data);
});


newsFeed.on("error", (err) => {
  console.error("Errore nel feed:", err.message);
});
