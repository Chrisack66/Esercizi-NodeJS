function luckyDraw(player) { // Creiamo una funzione con un nome di un giocatore come parametro
  return new Promise((resolve, reject) => { // Costruiamo la promise
    const win = Boolean(Math.round(Math.random())); // Creiamo una variabile per determinare se il giocatore ha vinto o meno in base ad un valore true o false

    process.nextTick(() => {
      if (win) { 
        resolve(`${player} won a prize in the draw!`); // Se la variabile "win" è vera, mostra come output che il giocatore ha vinto
      } else {
        reject(new Error(`${player} lost the draw.`)); // Se la variabile "win" è falsa, mostra come output che il giocatore ha perso, interrompendo la promise
      }
    });
  });
}

// Creazione delle promise chain

luckyDraw("Joe") // Invochiamo la funzione dichiarata in precendenza dandoli come parametro il nome "Joe"
  .then((result) => {
    console.log(result); // Se Joe vince, mostriamo il messaggio
    return luckyDraw("Caroline"); // Facciamo ritornare la funzione con il nome di Caroline
  })
  .then((result) => {
    console.log(result); // Se Caroline vince, mostriamo il messaggio
    return luckyDraw("Sabrina"); // Facciamo ritornare la funzione con il nome di Sabrina
  })
  .then((result) => {
    console.log(result);  // Se Sabrina vince, mostriamo il messaggio
  })
  .catch((err) => { // Se almeno uno dei 3 non vince, interrompiamo la catena delle promise mostrando il messaggio di errore
    console.error("Errore:", err.message);
  });
