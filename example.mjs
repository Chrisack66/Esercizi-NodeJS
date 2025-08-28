function luckyDraw(player) {
  return new Promise((resolve, reject) => {
    const win = Boolean(Math.round(Math.random()));

    process.nextTick(() => {
      if (win) {
        resolve(`${player} won a prize in the draw!`);
      } else {
        reject(new Error(`${player} lost the draw.`));
      }
    });
  });
}

// Funzione asincrona per gestire i risultati
async function getResults() {
  try {
    // Aspettiamo il risultato di Tina
    const tinaResult = await luckyDraw("Tina");
    console.log(tinaResult);

    // Aspettiamo il risultato di Jorge
    const jorgeResult = await luckyDraw("Jorge");
    console.log(jorgeResult);

    // Aspettiamo il risultato di Julien
    const julienResult = await luckyDraw("Julien");
    console.log(julienResult);

  } catch (err) {
    // Se uno dei tre perde, catturiamo l'errore e lo stampiamo
    console.error("Errore:", err.message);
  }
}

// Avviamo la funzione
getResults();
