// Dati di partenza vuoti: servono solo se il database è vuoto e si sceglie di partire da zero.
// I dati veri del Repub stanno nel database (Firebase), non qui.
window.DATI_INIZIALI = {
  versione: 1,
  versioneRicette: 2,
  // i lavori fatti una volta sola sui dati vecchi: per un database nuovo non servono
  migrazioneServizi: true, puliziaFatta: true, magazzinoSoloInventario: true, correzioneOmaggi: true, correzioneVino: true, scortePulite: true, ivaFoglioTolta: true, nomiDaFattura: true, casseFrutteria: true, gruppiLisci: true, gruppiLisci2: true, riordino1: true, riordino2: true, riordino3: true, ginTonic1: true, listinoZonz1: true, soglieRicerca1: true, listinoZonz2: true, dopoVenduto1: true, dopoVenduto2: true, puliziaArrotondati1: true, sistemaConfezioni1: true,
  impostazioni: {
    ivaVendita: 10,
    soglie: { drink: 4, premium: 3.5, panino: 3.5, fritto: 3.5, combo: 3.5, dolce: 3.5 },
    metodoPrezzo: 'ultimo',
    sogliaAumento: 3,
    olio: { spesaAnnua: 0, grammiFritti: 0, dettaglio: [] },
    chiaveClaude: '',
    modelloClaude: 'claude-sonnet-5-5'
  },
  periodiVendita: [],
  fornitori: [], prodotti: [], ricette: [], fatture: [], conte: [], eventi: [], ignorati: []
};
