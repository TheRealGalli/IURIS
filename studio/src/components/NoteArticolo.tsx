// Le note restano separate dal testo ufficiale, anche quando si riscarica l’atto da Normattiva.
type Nota = { fonte: string; url: string; testo: string };
const corte = (numero: string, anno: string, testo: string): Nota => ({
  fonte: `Corte cost. n. ${numero}/${anno}`,
  url: `https://www.cortecostituzionale.it/scheda-pronuncia/${anno}/${numero}`,
  testo,
});
const note: Record<string, Nota[]> = {
  'cpa:44': [
    corte('132', '2018', 'Al comma 3 la sanatoria per costituzione della parte intimata opera senza la riserva sui diritti acquisiti prima della comparizione.'),
    corte('148', '2021', 'Al comma 4, se la notifica è nulla e il destinatario non si costituisce, il giudice fissa un termine per rinnovarla anche quando l’errore è imputabile al notificante.'),
  ],
  'codice-procedura-civile:7': [
    {
      fonte: "D.lgs. n. 149/2022",
      url: "https://www.gazzettaufficiale.it/do/gazzetta/downloadPdf?dataPubblicazioneGazzetta=20221017&edizione=0&estensione=pdf&numeroGazzetta=243&numeroSupplemento=38&progressivo=0&tipoSerie=SG&tipoSupplemento=SO#page=75",
      testo: "I limiti per i beni mobili e i danni da circolazione sono rispettivamente 10.000 e 25.000 euro. Per il condominio il n. 2 riguarda la misura e le modalità d’uso dei servizi. Al n. 3 si legge «normale tollerabilità».",
    },
    {
      fonte: "Art. 5 d.l. n. 100/2026",
      url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.versione=1&art.idGruppo=1&art.flagTipoArticolo=0&art.codiceRedazionale=26A04115&art.idArticolo=5&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=2026-08-08&art.progressivo=0#art",
      testo: "L’ampliamento delle competenze del giudice di pace è rinviato al 31 ottobre 2027. Fino ad allora non si applicano l’estensione all’intera materia condominiale, i nn. da 3-ter a 3-undecies e le nuove regole sulle cause immobiliari fino a 30.000 euro e sul cumulo di domande.",
    },
  ],
  'codice-procedura-civile:82': [
    {
      fonte: "Art. 13 d.l. n. 212/2011",
      url: "https://www.gazzettaufficiale.it/eli/gu/2012/02/20/42/sg/pdf#page=84",
      testo: "Davanti al giudice di pace la parte può difendersi personalmente senza autorizzazione nelle cause fino a 1.100 euro. Oltre questa soglia il giudice può autorizzarla con decreto, tenuto conto della natura e dell’entità della causa.",
    },
  ],
  'codice-procedura-civile:113': [
    {
      fonte: "Art. 5 d.l. n. 100/2026",
      url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.versione=1&art.idGruppo=1&art.flagTipoArticolo=0&art.codiceRedazionale=26A04115&art.idArticolo=5&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=2026-08-08&art.progressivo=0#art",
      testo: "La soglia per la decisione secondo equità del giudice di pace è di 1.100 euro, con l’eccezione dei contratti conclusi secondo l’art. 1342 c.c. Il passaggio a 2.500 euro è rinviato al 31 ottobre 2027.",
    },
    corte('206', '2004', "Anche quando decide secondo equità, il giudice di pace deve rispettare i principi informatori della materia."),
  ],
  'codice-procedura-civile:132': [
    {
      fonte: "Legge n. 69/2009",
      url: "https://www.gazzettaufficiale.it/eli/gu/2009/06/19/140/so/95/sg/pdf#page=132",
      testo: "La sentenza è pronunciata in nome del popolo italiano e reca l’intestazione «Repubblica italiana».",
    },
  ],
  'codice-procedura-civile:238': [
    corte('334', '1996', "La parte presta ancora il giuramento decisorio. Nell’ammonimento del giudice sono eliminate le parole «religiosa e» e nella formula del giuramento le parole «davanti a Dio e agli uomini»."),
  ],
  'codice-procedura-civile:247': [
    corte('248', '1974', "La Corte costituzionale ha dichiarato illegittimo l’intero articolo. Il solo legame familiare con una parte non impedisce di testimoniare. Resta l’incapacità per interesse nella causa prevista dall’art. 246 c.p.c."),
  ],
  'codice-procedura-civile:248': [
    corte('139', '1975', "La Corte costituzionale ha dichiarato illegittimo l’intero articolo. Anche chi ha meno di quattordici anni può essere sentito come testimone senza che occorrano particolari circostanze."),
  ],
  'codice-procedura-civile:251': [
    corte('149', '1995', "Prima della deposizione, il giudice ricorda al testimone l’obbligo di verità e le conseguenze penali di falsità e reticenze. Il testimone si impegna a dire tutta la verità con una dichiarazione di responsabilità, senza prestare giuramento."),
  ],
  'codice-procedura-civile:292': [
    corte('317', '1989', "Se una scrittura privata non era indicata negli atti già notificati al contumace, occorre notificargli personalmente anche il verbale in cui si dà atto della sua produzione."),
  ],
  'codice-civile:2738': [
    corte('105', '1996', "Il giudice civile può accertare il reato di falso giuramento ai soli fini del risarcimento anche quando la sentenza penale irrevocabile di assoluzione non ha efficacia di giudicato nei confronti del danneggiato."),
  ],
  'codice-procedura-civile:297': [
    {
      fonte: 'Art. 297 c.p.c. in Gazzetta Ufficiale',
      url: 'https://www.gazzettaufficiale.it/eli/gu/2009/06/19/140/so/95/sg/pdf#page=133',
      testo: 'Il rinvio alla fine del primo comma è all’art. 295 c.p.c. sulla sospensione necessaria.',
    },
    corte('34', '1970', 'Il termine per chiedere la nuova udienza decorre dalla conoscenza della cessazione della causa di sospensione.'),
  ],
  'codice-procedura-civile:305': [
    corte('139', '1967', 'Nei casi dell’art. 301 il termine per proseguire o riassumere il processo non decorre automaticamente dalla data dell’interruzione.'),
    corte('159', '1971', 'Nei casi degli artt. 299 e 300, terzo comma, il termine decorre da quando le parti hanno avuto conoscenza dell’interruzione.'),
  ],
  'codice-procedura-civile:650': [
    corte('120', '1976', 'Il primo comma ammette l’opposizione tardiva anche quando l’intimato conosceva il decreto ma un caso fortuito o la forza maggiore gli ha impedito di opporsi in tempo.'),
  ],
  'codice-procedura-penale:51': [{
    fonte: 'Legge n. 234/2026',
    url: 'https://www.gazzettaufficiale.it/eli/gu/2026/12/21/296/sg/pdf#page=29',
    testo: 'Dal 22 dicembre 2026 il comma 3-bis comprende anche il delitto dell’art. 603-bis c.p. e il comma 3-quinquies comprende anche l’art. 629, terzo comma, primo periodo, c.p.',
  }],
  'codice-procedura-penale:335': [{
    fonte: 'Decreto del Ministero della giustizia del 22 aprile 2026',
    url: 'https://www.giustizia.it/giustizia/page/it/provvedimento_ministeriale_selezionato?contentId=SDC1503287',
    testo: 'Il capoverso che inizia con «Tuttavia» è il comma 1-bis.1. Riguarda il registro delle annotazioni preliminari.',
  }],
  'codice-procedura-penale:453': [{
    fonte: 'Gazzetta Ufficiale del 25 luglio 2008',
    url: 'https://www.gazzettaufficiale.it/eli/gu/2008/07/25/173/sg/pdf#page=60',
    testo: 'Nel primo comma sono rimaste affiancate due versioni. La formula «può chiedere» è superata. Alle condizioni previste il pubblico ministero chiede il giudizio immediato, salvo grave pregiudizio per le indagini.',
  }],
  'codice-procedura-penale:382-bis': [{
    fonte: 'Legge n. 234/2026',
    url: 'https://www.gazzettaufficiale.it/eli/gu/2026/12/21/296/sg/pdf#page=29',
    testo: 'Dal 22 dicembre 2026 l’elenco del comma 1.1 include anche gli artt. 419, 420, 420-bis e 635, terzo e settimo comma, c.p.',
  }],
  'codice-procedura-penale:281': [
    corte('109', '1994', 'Il comma 2-bis è stato dichiarato incostituzionale. Applicare un’altra misura coercitiva non comporta automaticamente il divieto di espatrio.'),
  ],
  'codice-procedura-penale:600': [
    corte('353', '1994', 'Al comma 3, per sospendere l’esecuzione della condanna al pagamento della provvisionale bastano gravi motivi. Non occorre il rischio di un danno grave e irreparabile.'),
  ],
  'l-146-1990:12': [{
    fonte: 'Art. 23, comma 1, lett. i), d.l. n. 201/2011',
    url: 'https://www.gazzettaufficiale.it/eli/gu/2012/05/21/117/sg/pdf#page=96',
    testo: 'La Commissione di garanzia è passata da nove a cinque componenti, compreso il presidente.',
  }],
  'l-604-1966:8': [
    corte('174', '2026', 'La maggiorazione del massimo dell’indennità in base all’anzianità può applicarsi anche se il datore di lavoro occupa fino a quindici dipendenti.'),
  ],
  'dlgs-23-2015:2': [
    corte('22', '2024', 'Al comma 1 è caduta la parola «espressamente». La reintegrazione si applica anche ai licenziamenti affetti da nullità implicita.'),
  ],
  'dlgs-23-2015:3': [
    corte('194', '2018', 'Al comma 1 è caduto il calcolo automatico di due mensilità per anno di servizio. Il giudice determina l’indennità entro i limiti di legge.'),
    corte('128', '2024', 'Il comma 2 vale anche per il licenziamento per motivo oggettivo quando in giudizio si dimostra direttamente che il fatto materiale addotto dal datore non sussiste. La possibilità di ricollocare il lavoratore resta fuori da questa verifica.'),
  ],
  'dlgs-23-2015:4': [
    corte('150', '2020', 'Per i vizi formali e procedurali è caduto il calcolo automatico di una mensilità per anno di servizio.'),
  ],
  'dlgs-23-2015:9': [
    corte('118', '2025', 'Per i piccoli datori di lavoro resta il dimezzamento degli importi previsto dal comma 1. È caduto il tetto di sei mensilità.'),
  ],
};

export default function NoteArticolo({ raccolta, numero, breve }: { raccolta?: string; numero: string; breve?: boolean }) {
  const voci = raccolta && note[`${raccolta}:${numero}`];
  if (!voci) return null;
  if (breve) return <div className="small" style={{ marginBottom: 6 }}>
    <b>{voci.map((v) => v.fonte).join(' · ')}</b>. Apri l’articolo per leggere gli effetti sul testo.
  </div>;
  return <aside className="norme-avviso" aria-label="Aggiornamenti sul testo">
    {voci.map(({ fonte, url, testo }) => <div key={fonte}>
      <a href={url} target="_blank" rel="noopener noreferrer">{fonte}</a> · {testo}
    </div>)}
  </aside>;
}
