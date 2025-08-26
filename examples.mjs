import { writeFile } from "node:fs"; //fs sta per "file system". è una libreria che permette di creare, leggere, eliminare file, cartelle eccetera

const fileName = "example.txt"; // Creiamo un file chiamandolo "example.txt"
const fileContent = "Hello world"; //Dentro il file example, scriviamo "Hello world"

// Invochiamo il medoto writeFile per scrivere il contenuto all'interno del file
// Diamo come parametri il nome e il contenuto del file
writeFile(fileName, fileContent, (err) => {
  if (err) { // Se nel caso ci sono stati errori, catturiamo gli errori e mostriamoli sulla console
    console.error("Errore durante la scrittura del file:", err);
    return;
  }
  console.log(`Il file "${fileName}" è stato creato con successo!`); // Mostriamo un messaggio di conferma della creazione del file
});
