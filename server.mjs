import { createServer } from "node:http";  // Importiamo il modulo "createServer" da node

// Creiamo il server che acceterà una funzione di callback con parametri "req" e "res"
// La funzione di callback verrà eseguita ogni volta che arriverà una richiesta dal browser
const server = createServer ((req, res) => {
    console.log("Richiesta ricevuta"); // Mostriamo sul terminale che il server ha ricevuto una richiesta

    res.statusCode = 200; // Impostiamo la risposta del server con "200 OK" (il codice 200 sta a indicare che la richiesta è andata a buon fine)

    res.setHeader("Content-Type", "text/html") // Indica che il contenuto della richiesta sarà di tipo HTML

    res.end("<html><body><h1>Questa pagina ospita un server con node.js</h1></body></html>") // Con res.end scriviamo quello che dovrà restituire come risposta il server
})

server.listen(3000, () => { // Indichiamo che il server deve stare in ascolto sulla porta 3000
    console.log("Il server è attivo su http://localhost:3000")
});