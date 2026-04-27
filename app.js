const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 5000;

// Configurazione EJS e gestione dati POST
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- ESERCIZIO 4: Logging Accessi (Eccellenza) ---
app.use((req, res, next) => {
    const ora = new Date().toLocaleString('it-IT', { 
        day: '2-digit', month: '2-digit', year: 'numeric', 
        hour: '2-digit', minute: '2-digit', second: '2-digit' 
    });
    const logEntry = `${ora} - Path: ${req.path}\n`;
    
    fs.appendFile('Log_Accessi_Path.txt', logEntry, (err) => {
        if (err) console.error("Errore scrittura log");
    });
    next();
});

// --- DATI DI ESEMPIO (Esercizio 3 - Teoria/Pratica API) ---
let games = [
    { id: 1, titolo: "Elden Ring", piattaforma: "PC", completato: true },
    { id: 2, titolo: "Spider-Man 2", piattaforma: "PS5", completato: false }
];

let contatoreAccessiPath = 0;

// --- ROTTE ESERCIZIO 1 (Facile) ---

// Home: Tabella con dati degli esercizi
app.get('/', (req, res) => {
    const infoEsercizi = [
        { nome: "Es 1: Struttura Base", stato: "Fatto" },
        { nome: "Es 2: Form e JSON", stato: "Fatto" },
        { nome: "Es 4: Middleware Log", stato: "Fatto" }
    ];
    res.render('index', { esercizi: infoEsercizi });
});

// News: Modale bloccante
app.get('/news', (req, res) => {
    res.render('news');
});

// Contatore: Incremento e visualizzazione
app.get('/contatore', (req, res) => {
    contatoreAccessiPath++;
    res.send(`<h1>Accesso memorizzato</h1><p>Accessi totali a questo path: ${contatoreAccessiPath}</p>`);
});

// Ricetta: Somma variabili
app.get('/ricetta', (req, res) => {
    const passaggi = [15, 10, 5]; // Esempio numerico
    const totale = passaggi.reduce((acc, val) => acc + val, 0);
    res.send(`<h1>Ricetta Utile</h1><p>Somma dei punti passaggi: ${totale}</p>`);
});

// --- ROTTE ESERCIZIO 2 (Medio) ---

app.get('/RegistraDescrizione', (req, res) => {
    res.render('form');
});

app.post('/registra', (req, res) => {
    const nuovoDato = {
        nickname: req.body.nickname,
        descrizione: req.body.descrizione,
        timestamp: new Date()
    };

    // Lettura e aggiornamento file JSON
    fs.readFile('dati.json', (err, data) => {
        let lista = [];
        if (!err && data.length > 0) lista = JSON.parse(data);
        lista.push(nuovoDato);
        
        fs.writeFile('dati.json', JSON.stringify(lista, null, 2), (err) => {
            if (err) return res.status(500).send("Errore salvataggio");
            res.redirect('/ricetta');
        });
    });
});

// --- ESERCIZIO 3: Operazioni CRUD (API) ---

app.get('/api/games', (req, res) => res.json(games));

app.post('/api/games', (req, res) => {
    const nuovoGioco = { id: Date.now(), ...req.body };
    games.push(nuovoGioco);
    res.status(201).json(nuovoGioco);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));