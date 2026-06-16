function analizzaNumeri() {
    // Apriamo la finestra di dialogo
    let input = prompt("Scrivi qui i tuoi numeri separati da virgole:");

    // Se l'utente clicca su "Annulla", usciamo dalla funzione
    if (input == null) return;

    // 1. Pulizia e conversione
    let arrayNumeri = input
        .replace(/[^0-9,]/g, " ") 
        .split(/[\s,]+/)          
        .filter(x => x !== "")    
        .map(Number);             

    // 2. Controllo di sicurezza
    if (arrayNumeri.length == 0) {
        alert("Input non valido. Per favore inserisci dei numeri.");
        return;
    }

    // 3. Logica di calcolo
    let somma = arrayNumeri.reduce((acc, val) => acc + val, 0);
    console.log(`Somma: ${somma}`);
    let media = somma / arrayNumeri.length;
    console.log(`Media: ${media}`);
    let valoriMinori = arrayNumeri.filter(val => val < media);
    console.log(`Valori minori della media: [${valoriMinori.join(', ')}]`);
    // 4. Output
    alert(`Media: ${media.toFixed(2)}\nValori minori: [${valoriMinori.join(', ')}]`);
}
analizzaNumeri();
