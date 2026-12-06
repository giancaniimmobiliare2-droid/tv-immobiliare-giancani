(function() {
  'use strict';

  // ═══════════════════════════════════════════════════════════════════════════
  // 🔁 NUCLEO CONDIVISO UNICO — DIRETTA VENDITORI (16:9 ORIZZONTALE & 9:16 VERTICALE)
  // Ogni modifica a mappamondo portali, saluto orario, documenti, servizi, voce o
  // interazione si riflette istantaneamente su venditori.html e venditoriVistaVerticale.html.
  // ═══════════════════════════════════════════════════════════════════════════
  const VIEW_CFG = Object.assign({
    variant: 'landscape',
    facingX: 84,
    armSwingScale: 0.75,
    elbowBendScale: 1.05
  }, window.VENDITORI_VIEW_CONFIG || {});

  // ═══════════════════════════════════════════════════════════════════════════
  // 🌍 RETE MONDIALE PORTALI IMMOBILIARI (DA RETE_PORTALI_MONDIALI_GIANCANI.md)
  // ═══════════════════════════════════════════════════════════════════════════
  const WORLD_PORTALS_FALLBACK = [{"iso_numeric":"380","iso_a3":"ITA","name_it":"Italia","flag":"🇮🇹","region":"italia","coords":[12.5674,41.8719],"color":"#10b981","portals":[{"name":"Immobiliare Giancani (Sito Ufficiale)","url":"https://www.immobiliaregiancani.it","type":"Sito Ufficiale & Feed XML","status":"Attivo"},{"name":"OffroCasa.com","url":"https://www.offrocasa.com","type":"Portale Nazionale (Feed XML)","status":"Attivo"},{"name":"BancaDelleCase.it","url":"https://www.bancadellecase.it","type":"Portale Nazionale (Feed XML)","status":"Attivo"},{"name":"Caasa.it","url":"https://www.caasa.it","type":"Motore Immobiliare (Sitemap XML)","status":"Attivo"},{"name":"Globimmo Italia","url":"https://www.globimmo.net/it/agency/1171176/","type":"Portale Europeo (Profilo Approvato)","status":"Attivo"}]},{"iso_numeric":"724","iso_a3":"ESP","name_it":"Spagna","flag":"🇪🇸","region":"europa","coords":[-3.7492,40.4637],"color":"#f59e0b","portals":[{"name":"PropertyList.es — Vetrina Ufficiale Immobiliare Giancani","url":"https://immobiliare-giancani.estate-agency.co","type":"Network MLS Spagna (Feed Kyero XML)","status":"Attivo"},{"name":"FreeMLS.es","url":"https://www.freemls.es/members/","type":"Rete Agenzie Spagna","status":"Attivo"},{"name":"ArKadia España","url":"https://www.arkadia.com/es-es/","type":"Portale Internazionale Spagna","status":"Attivo"}]},{"iso_numeric":"528","iso_a3":"NLD","name_it":"Paesi Bassi (Europa)","flag":"🇳🇱","region":"europa","coords":[5.2913,52.1326],"color":"#06b6d4","portals":[{"name":"Onora Capital — I Miei Immobili","url":"https://onoracapital.com/seller/listings","type":"Marketplace Internazionale (KYB Approvato)","status":"Attivo"}]},{"iso_numeric":"840","iso_a3":"USA","name_it":"Stati Uniti & Globale","flag":"🇺🇸","region":"mondo","coords":[-98.5795,39.8283],"color":"#8b5cf6","portals":[{"name":"Listanza Global","url":"https://www.listanza.com","type":"Portale Internazionale (Account Attivo)","status":"Attivo"}]},{"iso_numeric":"620","iso_a3":"PRT","name_it":"Portogallo","flag":"🇵🇹","region":"europa","coords":[-8.2245,39.3999],"color":"#ef4444","portals":[{"name":"Agentiz Portugal","url":"https://agentiz.pt/pt/u/wd5m","type":"Portale Immobiliare Portogallo (Feed XML)","status":"Attivo"},{"name":"CasaCerta.pt (Partner CRM)","url":"https://casacerta.pt/adsmanager/api-parceiros","type":"Portale Portogallo (API Partner)","status":"In Valutazione"},{"name":"Waa2 Portugal","url":"https://www.waa2.pt/","type":"Aggregatore Portogallo (Richiesta XML Inviata)","status":"Attivo"}]},{"iso_numeric":"250","iso_a3":"FRA","name_it":"Francia","flag":"🇫🇷","region":"europa","coords":[2.2137,46.2276],"color":"#3b82f6","portals":[{"name":"Agentiz France","url":"https://agentiz.fr/fr/u/wd5m","type":"Portale Immobiliare Francia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"276","iso_a3":"DEU","name_it":"Germania","flag":"🇩🇪","region":"europa","coords":[10.4515,51.1657],"color":"#eab308","portals":[{"name":"Agentiz Deutschland","url":"https://agentiz.de/de/u/wd5m","type":"Portale Immobiliare Germania (Feed XML in Revisione)","status":"In Revisione"},{"name":"blueHOMES (Auslandsimmobilien)","url":"https://www.bluehomes.com/","type":"Portale Germania Immobili all'Estero (Partnerbox Attiva)","status":"Attivo"}]},{"iso_numeric":"826","iso_a3":"GBR","name_it":"Regno Unito","flag":"🇬🇧","region":"europa","coords":[-3.436,55.3781],"color":"#ec4899","portals":[{"name":"Agentiz UK","url":"https://agentiz.co.uk/en/u/wd5m","type":"Portale Immobiliare Regno Unito (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"756","iso_a3":"CHE","name_it":"Svizzera","flag":"🇨🇭","region":"europa","coords":[8.2275,46.8182],"color":"#14b8a6","portals":[{"name":"Agentiz Svizzera","url":"https://agentiz.ch/de/u/wd5m","type":"Portale Immobiliare Svizzera (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"156","iso_a3":"CHN","name_it":"Cina","flag":"🇨🇳","region":"mondo","coords":[104.1954,35.8617],"color":"#dc2626","portals":[{"name":"Agentiz China (中文)","url":"https://cn.agentiz.com/zh/u/wd5m","type":"Rete Internazionale Agentiz Cina (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"040","iso_a3":"AUT","name_it":"Austria","flag":"🇦🇹","region":"europa","coords":[14.5501,47.5162],"color":"#e11d48","portals":[{"name":"Agentiz Österreich","url":"https://at.agentiz.com/de/u/wd5m","type":"Rete Internazionale Agentiz Austria (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"056","iso_a3":"BEL","name_it":"Belgio","flag":"🇧🇪","region":"europa","coords":[4.4699,50.5039],"color":"#d97706","portals":[{"name":"Agentiz Belgique / België","url":"https://be.agentiz.com/fr/u/wd5m","type":"Rete Internazionale Agentiz Belgio (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"616","iso_a3":"POL","name_it":"Polonia","flag":"🇵🇱","region":"europa","coords":[19.1451,51.9194],"color":"#f43f5e","portals":[{"name":"Agentiz Polska","url":"https://pl.agentiz.com/pl/u/wd5m","type":"Rete Internazionale Agentiz Polonia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"300","iso_a3":"GRC","name_it":"Grecia","flag":"🇬🇷","region":"europa","coords":[21.8243,39.0742],"color":"#0284c7","portals":[{"name":"Agentiz Greece","url":"https://gr.agentiz.com/en/u/wd5m","type":"Rete Internazionale Agentiz Grecia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"372","iso_a3":"IRL","name_it":"Irlanda","flag":"🇮🇪","region":"europa","coords":[-8.2439,53.4129],"color":"#16a34a","portals":[{"name":"Agentiz Ireland","url":"https://ie.agentiz.com/en/u/wd5m","type":"Rete Internazionale Agentiz Irlanda (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"752","iso_a3":"SWE","name_it":"Svezia","flag":"🇸🇪","region":"europa","coords":[18.6435,60.1282],"color":"#2563eb","portals":[{"name":"Agentiz Sverige","url":"https://se.agentiz.com/en/u/wd5m","type":"Rete Internazionale Agentiz Svezia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"208","iso_a3":"DNK","name_it":"Danimarca","flag":"🇩🇰","region":"europa","coords":[9.5018,56.2639],"color":"#be123c","portals":[{"name":"Agentiz Danmark","url":"https://dk.agentiz.com/da/u/wd5m","type":"Rete Internazionale Agentiz Danimarca (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"124","iso_a3":"CAN","name_it":"Canada","flag":"🇨🇦","region":"mondo","coords":[-106.3468,56.1304],"color":"#b91c1c","portals":[{"name":"Agentiz Canada","url":"https://ca.agentiz.com/en/u/wd5m","type":"Rete Internazionale Agentiz Canada (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"036","iso_a3":"AUS","name_it":"Australia","flag":"🇦🇺","region":"mondo","coords":[133.7751,-25.2744],"color":"#0d9488","portals":[{"name":"Agentiz Australia","url":"https://au.agentiz.com/en/u/wd5m","type":"Rete Internazionale Agentiz Australia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"784","iso_a3":"ARE","name_it":"Emirati Arabi Uniti","flag":"🇦🇪","region":"mondo","coords":[53.8478,23.4241],"color":"#ca8a04","portals":[{"name":"Agentiz UAE","url":"https://ae.agentiz.com/ar/u/wd5m","type":"Rete Internazionale Agentiz Dubai/UAE (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"076","iso_a3":"BRA","name_it":"Brasile","flag":"🇧🇷","region":"mondo","coords":[-51.9253,-14.235],"color":"#15803d","portals":[{"name":"Agentiz Brasil","url":"https://br.agentiz.com/pt/u/wd5m","type":"Rete Internazionale Agentiz Brasile (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"643","iso_a3":"RUS","name_it":"Russia","flag":"🇷🇺","region":"mondo","coords":[105.3188,61.524],"color":"#ef4444","portals":[{"name":"Agentiz (Lingua Russa)","url":"https://www.agentiz.com/ru/overview","type":"Rete Internazionale Agentiz (Lingua Russa)","status":"In Revisione"},{"name":"Globimmo (Lingua Russa)","url":"https://www.globimmo.net/ru/","type":"Portale Europeo (Lingua Russa)","status":"Attivo"},{"name":"ArKadia (Lingua Russa)","url":"https://www.arkadia.com/ru-ru/","type":"Portale Internazionale (Lingua Russa)","status":"Attivo"}]},{"iso_numeric":"578","iso_a3":"NOR","name_it":"Norvegia","flag":"🇳🇴","region":"europa","coords":[8.4689,60.472],"color":"#1d4ed8","portals":[{"name":"Agentiz Norge","url":"https://no.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Norvegia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"246","iso_a3":"FIN","name_it":"Finlandia","flag":"🇫🇮","region":"europa","coords":[25.7482,61.9241],"color":"#0284c7","portals":[{"name":"Agentiz Finland","url":"https://fi.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Finlandia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"203","iso_a3":"CZE","name_it":"Repubblica Ceca","flag":"🇨🇿","region":"europa","coords":[15.473,49.8175],"color":"#0ea5e9","portals":[{"name":"Agentiz Česko","url":"https://cz.agentiz.com/cs/u/wd5m","type":"Rete Europea Agentiz Repubblica Ceca (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"348","iso_a3":"HUN","name_it":"Ungheria","flag":"🇭🇺","region":"europa","coords":[19.5033,47.1625],"color":"#16a34a","portals":[{"name":"Agentiz Magyarország","url":"https://hu.agentiz.com/hu/u/wd5m","type":"Rete Europea Agentiz Ungheria (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"642","iso_a3":"ROU","name_it":"Romania","flag":"🇷🇴","region":"europa","coords":[24.9668,45.9432],"color":"#eab308","portals":[{"name":"Agentiz România","url":"https://ro.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Romania (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"100","iso_a3":"BGR","name_it":"Bulgaria","flag":"🇧🇬","region":"europa","coords":[25.4858,42.7339],"color":"#059669","portals":[{"name":"Agentiz Bulgaria","url":"https://bg.agentiz.com/bg/u/wd5m","type":"Rete Europea Agentiz Bulgaria (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"191","iso_a3":"HRV","name_it":"Croazia","flag":"🇭🇷","region":"europa","coords":[15.2,45.1],"color":"#dc2626","portals":[{"name":"Agentiz Hrvatska","url":"https://hr.agentiz.com/hr/u/wd5m","type":"Rete Europea Agentiz Croazia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"703","iso_a3":"SVK","name_it":"Slovacchia","flag":"🇸🇰","region":"europa","coords":[19.699,48.669],"color":"#2563eb","portals":[{"name":"Agentiz Slovensko","url":"https://sk.agentiz.com/sk/u/wd5m","type":"Rete Europea Agentiz Slovacchia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"470","iso_a3":"MLT","name_it":"Malta","flag":"🇲🇹","region":"europa","coords":[14.3754,35.9375],"color":"#e11d48","portals":[{"name":"Agentiz Malta","url":"https://mt.agentiz.com/mt/u/wd5m","type":"Rete Europea Agentiz Malta (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"196","iso_a3":"CYP","name_it":"Cipro","flag":"🇨🇾","region":"europa","coords":[33.4299,35.1264],"color":"#f97316","portals":[{"name":"Agentiz Cyprus","url":"https://cy.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Cipro (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"442","iso_a3":"LUX","name_it":"Lussemburgo","flag":"🇱🇺","region":"europa","coords":[6.1296,49.8153],"color":"#06b6d4","portals":[{"name":"Agentiz Luxembourg","url":"https://lu.agentiz.com/fr/u/wd5m","type":"Rete Europea Agentiz Lussemburgo (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"705","iso_a3":"SVN","name_it":"Slovenia","flag":"🇸🇮","region":"europa","coords":[14.9955,46.1512],"color":"#10b981","portals":[{"name":"Agentiz Slovenija","url":"https://si.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Slovenia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"233","iso_a3":"EST","name_it":"Estonia","flag":"🇪🇪","region":"europa","coords":[25.0136,58.5953],"color":"#3b82f6","portals":[{"name":"Agentiz Estonia","url":"https://ee.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Estonia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"428","iso_a3":"LVA","name_it":"Lettonia","flag":"🇱🇻","region":"europa","coords":[24.6032,56.8796],"color":"#9333ea","portals":[{"name":"Agentiz Latvia","url":"https://lv.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Lettonia (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"440","iso_a3":"LTU","name_it":"Lituania","flag":"🇱🇹","region":"europa","coords":[23.8813,55.1694],"color":"#f59e0b","portals":[{"name":"Agentiz Lithuania","url":"https://lt.agentiz.com/en/u/wd5m","type":"Rete Europea Agentiz Lituania (Feed XML in Revisione)","status":"In Revisione"}]},{"iso_numeric":"792","iso_a3":"TUR","name_it":"Turchia","flag":"🇹🇷","region":"mondo","coords":[35.2433,38.9637],"color":"#e11d48","portals":[{"name":"Agentiz Türkiye","url":"https://tr.agentiz.com/tr/u/wd5m","type":"Rete Internazionale Agentiz Turchia (Feed XML in Revisione)","status":"In Revisione"}]}];
  let worldCountries = WORLD_PORTALS_FALLBACK.slice();

  function getWorldNetworkStats() {
    let portalsCount = 0;
    worldCountries.forEach(c => { portalsCount += (c.portals ? c.portals.length : 0); });
    return { countriesCount: worldCountries.length, portalsCount };
  }

  const NET_STATS_INIT = getWorldNetworkStats();

  // ═══════════════════════════════════════════════════════════════════════════
  // 📚 CATALOGO COMPLETO DOCUMENTI VENDITA + SOTTO-DOCUMENTI PER REALIZZARLI
  // ═══════════════════════════════════════════════════════════════════════════
  const DOCUMENTI_VENDITA = [
    {
      chip: '1. Atto Provenienza',
      kicker: '📑 DOCUMENTO 1 DI 7 • TITOLARITÀ LEGALE',
      title: 'Atto di Provenienza (Rogito, Successione o Donazione)',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'Certifica chi è il legittimo proprietario dell’immobile, come ne è entrato in possesso e se esistono vincoli, servitù o diritti di terzi da rispettare fino al rogito notarile.',
      col2Title: '🛠️ Documenti necessari per reperirlo o regolarizzarlo',
      col2Text: 'Se non trovi la copia cartacea, la recuperiamo presso lo Studio Notarile o l’Archivio Notarile. In caso di eredità serve la Dichiarazione di Successione registrata e l’accettazione tacita.',
      tags: ['Estremi Notaio e Data Atto', 'Dichiarazione di Successione', 'Voltura Catastale', 'Codice Fiscale Proprietari'],
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_1_atto.png',
      audioKey: 'doc_0',
      pose: 'welcome_open',
      speech: 'Benvenuti cari proprietari! Il primo documento fondamentale per mettere in vendita il vostro immobile è l’Atto di Provenienza, cioè il rogito notarile, la successione o la donazione. Serve a dimostrare con certezza la piena proprietà. Se lo avete smarrito, bastano documento d’identità ed estremi catastali per richiederne copia autentica in Archivio Notarile o in Conservatoria — Immobiliare Giancani'
    },
    {
      chip: '2. Planimetria & Visura',
      kicker: '📐 DOCUMENTO 2 DI 7 • CATASTO E SUPERFICIE',
      title: 'Visura Storica e Planimetria Catastale Ufficiale',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'Indica foglio, particella, subalterno, rendita catastale, consistenza in metri quadri e disposizione grafica dei vani. Al rogito il venditore deve dichiarare che la planimetria corrisponde allo stato reale.',
      col2Title: '🛠️ Documenti necessari per richiederla o aggiornarla',
      col2Text: 'Per estrarre la planimetria rasterizzata dal Catasto occorrono delega firmata e documento del proprietario. Se i tramezzi interni sono cambiati, un tecnico redige l’aggiornamento DOCFA.',
      tags: ['Delega Firmata Proprietario', 'Carta d’Identità e Codice Fiscale', 'Rilievo Metri Quadri Reali', 'Pratica DOCFA se variata'],
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_2_catasto.png',
      audioKey: 'doc_1',
      pose: 'explain_points',
      speech: 'Il secondo pilastro è composto da Visura Storica e Planimetria Catastale. Servono a verificare i dati fiscali, la superficie in metri quadri e l’esatta distribuzione interna delle stanze. Per ottenerle subito dal portale telematico bastano una semplice delega e il vostro documento d’identità — Immobiliare Giancani'
    },
    {
      chip: '3. Conformità Urbanistica',
      kicker: '🏛️ DOCUMENTO 3 DI 7 • REGOLARITÀ EDILIZIA & AGIBILITÀ',
      title: 'Titoli Edilizi, Conformità Urbanistica e Agibilità',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'È la garanzia più importante: dimostra che il fabbricato è stato costruito o ristrutturato con regolare Licenza, Concessione Edilizia, Permesso di Costruire, CILA, SCIA o Concessione in Sanatoria.',
      col2Title: '🛠️ Documenti necessari per realizzarla',
      col2Text: 'Occorre fare un Accesso agli Atti presso l’Ufficio Tecnico del Comune tramite delega a un tecnico abilitato, confrontando il progetto depositato con i metri quadri e i prospetti attuali.',
      tags: ['Delega Accesso Atti Comune', 'Precedenti Licenze / Sanatorie', 'Certificato di Agibilità / SCA', 'Relazione Tecnica Integrata'],
      img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_3_urbanistica.png',
      audioKey: 'doc_2',
      pose: 'present_left',
      speech: 'Terzo documento decisivo: la Conformità Urbanistica ed Edilizia insieme al Certificato di Agibilità. Serve a garantire all’acquirente e alla banca erogatrice del mutuo l’assenza di abusi edilizi. Per realizzarla richiediamo l’accesso agli atti in Comune con delega del proprietario e rilievo tecnico accurato — Immobiliare Giancani'
    },
    {
      chip: '4. Attestato APE',
      kicker: '⚡ DOCUMENTO 4 DI 7 • EFFICIENZA ENERGETICA OBBLIGATORIA',
      title: 'APE — Attestato di Prestazione Energetica',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'È obbligatorio per legge sin dal primo giorno di pubblicazione degli annunci immobiliari e va allegato all’atto notarile di compravendita, indicando la classe energetica dalla A4 alla G.',
      col2Title: '🛠️ Documenti necessari per realizzarlo',
      col2Text: 'Per redigere un nuovo APE valido 10 anni il tecnico certificatore necessita di planimetria catastale, visura, anno di costruzione, dati degli infissi e soprattutto del Libretto Impianto della caldaia.',
      tags: ['Libretto Caldaia / Climatizzatori', 'Controllo Fumi Aggiornato', 'Planimetria e Visura Catastale', 'Sopralluogo Certificatore'],
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_4_ape.png',
      audioKey: 'doc_3',
      pose: 'gesturing',
      speech: 'Quarto documento: l’Attestato di Prestazione Energetica, detto APE. È obbligatorio sia per promuovere correttamente l’annuncio sia per firmare dal notaio. Per farlo realizzare rapidamente dal nostro tecnico convenzionato servono visura, planimetria catastale e il libretto dell’impianto termico o caldaia — Immobiliare Giancani'
    },
    {
      chip: '5. Stato Civile & Identità',
      kicker: '🪪 DOCUMENTO 5 DI 7 • DATI PERSONALI E FIRME',
      title: 'Documenti d’Identità, Codice Fiscale e Regime Patrimoniale',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'Permette di individuare tutti gli aventi diritto alla firma (comunione o separazione dei beni, comproprietari o coeredi), evitando blocchi dell’ultimo minuto davanti al notaio.',
      col2Title: '🛠️ Documenti necessari per completarli',
      col2Text: 'Servono Carta d’Identità in corso di validità, Tessera Sanitaria e, per chi è coniugato o separato, l’Estratto per Riassunto dell’Atto di Matrimonio o il Certificato di Stato Libero.',
      tags: ['Carta d’Identità Valida', 'Tessera Sanitaria / C.F.', 'Estratto Atto di Matrimonio', 'Eventuale Sentenza Separazione'],
      img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_5_identita.png',
      audioKey: 'doc_4',
      pose: 'confident_close',
      speech: 'Quinto punto: i documenti anagrafici e di stato civile di tutti i proprietari. Servono a verificare se l’immobile rientra in comunione o separazione dei beni. Basta richiedere in Comune o tramite SPID l’estratto per riassunto dell’atto di matrimonio o il certificato di stato libero — Immobiliare Giancani'
    },
    {
      chip: '6. Mutui & Condominio',
      kicker: '🏦 DOCUMENTO 6 DI 7 • GARANZIA LIBERTÀ DA PESI',
      title: 'Situazione Ipotecaria, Estinzione Mutuo e Liberatoria Condominiale',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'Tutela venditore e acquirente dimostrando l’assenza di pignoramenti, ipoteche non note e arretrati condominiali ordinari o straordinari prima della consegna delle chiavi.',
      col2Title: '🛠️ Documenti necessari per ottenerli',
      col2Text: 'Effettuiamo una Visura Ipotecaria aggiornata; se c’è un mutuo residuo chiediamo alla banca il Conteggio Estintivo; se in condominio chiediamo all’Amministratore l’Attestazione Spese Pagate.',
      tags: ['Ispezione Ipotecaria Conservatoria', 'Conteggio Estintivo Banca', 'Liberatoria Amministratore', 'Regolamento Condominiale'],
      img: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_6_mutuo_condominio.png',
      audioKey: 'doc_5',
      pose: 'explain_points',
      speech: 'Sesto passaggio: verifica ipotecaria e condominiale. Anche se sulla casa c’è ancora un mutuo in corso si può vendere tranquillamente estinguendolo contestualmente al rogito: basta richiedere alla vostra banca il conteggio estintivo e all’amministratore la liberatoria delle spese condominiali — Immobiliare Giancani'
    },
    {
      chip: '7. Incarico & Stima',
      kicker: '🤝 DOCUMENTO 7 DI 7 • PARTENZA UFFICIALE SUL MERCATO',
      title: 'Incarico di Vendita Trasparente e Fascicolo Casa Sicura',
      col1Title: '🎯 A cosa serve nella vendita',
      col1Text: 'Raccoglie l’intero fascicolo verificato in un passaporto dell’immobile chiaro e trasparente, definendo prezzo concordato, durata, piano marketing e zero sorprese.',
      col2Title: '🛠️ Documenti necessari per attivarlo subito',
      col2Text: 'Una volta raccolti i documenti principali (o firmato il mandato per farli reperire da noi), sottoscriviamo l’incarico, il modulo privacy e antiriciclaggio per lanciare subito la promozione.',
      tags: ['Valutazione Reale in Metri Quadri', 'Modulo Antiriciclaggio', 'Piano Marketing Multicanale', 'Consegna Chiavi Opzionale'],
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop',
      docPreview: 'docs_venditori/doc_7_incarico.png',
      audioKey: 'doc_6',
      pose: 'arms_raised',
      speech: 'Settimo e ultimo passo: il Fascicolo Casa Sicura con l’Incarico di Vendita trasparente. Con tutti i documenti controllati in anticipo, il vostro immobile diventa immediatamente mutabile, sicuro e veloce da vendere al miglior prezzo di mercato — Immobiliare Giancani'
    }
  ];

  // ═══════════════════════════════════════════════════════════════════════════
  // 👋 SALUTO DINAMICO IN BASE ALL'ORARIO (BUONGIORNO / BUON POMERIGGIO / BUONASERA)
  // ═══════════════════════════════════════════════════════════════════════════
  function getDynamicGreetingInfo(dateObj) {
    const d = dateObj || new Date();
    const h = d.getHours();
    const st = getWorldNetworkStats();
    let saluto = 'Buonasera';
    let icon = '🌙';
    let audioKey = 'greeting_evening';
    if (h >= 5 && h < 13) {
      saluto = 'Buongiorno';
      icon = '☀️';
      audioKey = 'greeting_morning';
    } else if (h >= 13 && h < 18) {
      saluto = 'Buon pomeriggio';
      icon = '🌤️';
      audioKey = 'greeting_afternoon';
    }
    return {
      saluto: saluto,
      icon: icon,
      audioKey: audioKey,
      kicker: icon + ' ' + saluto.toUpperCase() + ' DA IMMOBILIARE GIANCANI • FAVARA (AG)',
      headline: icon + ' ' + saluto + '! Sono Antonio Giancani. Mappamondo, Droni & Innovazione per la tua casa!',
      speech: saluto + '! Sono Antonio Giancani, titolare dell’Agenzia Immobiliare Giancani di Corso Vittorio Veneto 151 a Favara! Come vedi sul nostro schermo, presentiamo il tuo immobile nei portali immobiliari di tutto il mondo usando tutte le migliori innovazioni tecnologiche: riprese aeree con droni in alta definizione, Virtual Tour a trecentosessanta gradi, rete internet e progetto XML in ' + st.countriesCount + ' Paesi e ' + st.portalsCount + ' portali mondiali, cinque canali social, Diretta TV ventiquattro ore su ventiquattro e UniCredit RE Services, valorizzando ogni singolo metro quadro! Cosa vuoi scoprire subito: tutti i servizi e innovazioni o i documenti per vendere? — Immobiliare Giancani',
      bg: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop'
    };
  }

  const PORTALI_IMMOBILIARI_LISTA = {
    italiani: ['Immobiliare Giancani (www.immobiliaregiancani.it)', 'OffroCasa.com', 'BancaDelleCase.it', 'Caasa.it', 'Globimmo Italia', 'UniCredit RE Services (www.unicreditres.it)'],
    europei: ['PropertyList.es', 'FreeMLS.es', 'ArKadia España', 'Onora Capital (Paesi Bassi)', 'blueHOMES (Germania)', 'Agentiz (Francia, Germania, UK, Portogallo, Svizzera, Austria, Belgio, Polonia, Grecia, Irlanda, Svezia, Danimarca, Norvegia, Finlandia, Cechia, Ungheria, Romania, Bulgaria, Croazia, Slovacchia, Malta, Cipro, Lussemburgo, Slovenia, Estonia, Lettonia, Lituania)'],
    mondiali: ['Listanza Global (USA & Mondo)', 'Waa2 & CasaCerta (Portogallo)', 'Agentiz UAE (Dubai)', 'Agentiz USA/Canada/Brasile/Australia/Cina/Turchia/Russia', 'Globimmo & ArKadia (Internazionale)']
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 🏆 CATALOGO COMPLETO SERVIZI IMMOBILIARE GIANCANI + UNICREDIT RE SERVICES
  // ═══════════════════════════════════════════════════════════════════════════
  const SERVIZI_GIANCANI = [
    {
      chip: '1. Check, Visita & Stima',
      kicker: '🏆 SERVIZIO 1 DI 7 • VALUTAZIONE, DOCUMENTI & INCARICO',
      title: 'Controllo Documenti, Visita Fisica, Stima Reale e Incarico',
      col1Title: '💎 Cosa facciamo per voi fin dal primo giorno',
      col1Text: 'Eseguiamo il controllo completo della documentazione riguardante l’immobile in vendita, effettuiamo la visita fisica sul posto, elaboriamo la valutazione e stima verbale basata sui metri quadri reali e vi assistiamo nella stipula dell’incarico di vendita.',
      col2Title: '🚀 Il vantaggio concreto per te venditore',
      col2Text: 'Parti sul mercato con prezzo giusto, documentazione già verificata e un incarico chiaro senza alcuna sorpresa fino al rogito.',
      tags: ['Controllo Documentazione Immobile', 'Visita Fisica in Casa', 'Valutazione & Stima Verbale', 'Assistenza Stipula Incarico'],
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_0',
      pose: 'welcome_open',
      speech: 'Ecco cosa facciamo per voi fin dal primo incontro! Controlliamo tutta la documentazione riguardante il vostro immobile, effettuiamo la visita fisica a casa, formuliamo la valutazione e stima verbale precisa sui metri quadri reali e vi assistiamo nella stipula dell’incarico di vendita — Immobiliare Giancani'
    },
    {
      chip: '2. Foto, Droni & Tour 360°',
      kicker: '🏆 SERVIZIO 2 DI 7 • DRONI 4K, FOTO & TOUR VIRTUALE 360°',
      title: 'Riprese con Droni, Fotografie Esclusive, Virtual Tour 360° e Cartello',
      col1Title: '💎 Cosa facciamo per voi e il vostro immobile',
      col1Text: 'Realizziamo riprese aeree con droni, fotografie dedicate ad uso esclusivo della vendita e il Virtual Tour interattivo a 360 gradi per valorizzare l’immobile e tutti i suoi metri quadri esterni ed interni. Se consentito dal Venditore, affiggiamo anche il cartello vendesi.',
      col2Title: '🚀 Il vantaggio concreto per te venditore',
      col2Text: 'Gli acquirenti sorvolano la proprietà grazie alle riprese con drone ed esplorano ogni stanza in 360 gradi da casa propria 24 ore su 24, arrivando alla visita fisica già convinti.',
      tags: ['Riprese Aeree Droni 4K', 'Fotografie Uso Esclusivo', 'Virtual Tour a 360 Gradi', 'Affissione Cartello (se consentito)'],
      img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_1',
      pose: 'present_left',
      speech: 'Secondo servizio ad alta tecnologia: riprese aeree con droni in alta definizione, scatti fotografici professionali dedicati ad uso esclusivo della vendita e Virtual Tour interattivo a trecentosessanta gradi per valorizzare ogni metro quadro interno ed esterno — Immobiliare Giancani'
    },
    {
      chip: '3. Sito & Tutti i Social',
      kicker: '🏆 SERVIZIO 3 DI 7 • PRESENZA DIGITALE MULTICANALE',
      title: 'Pubblicazione su Sito Ufficiale, 5 Canali Social e TV 24H',
      col1Title: '💎 Cosa facciamo per voi sul web e sui social',
      col1Text: 'Pubblichiamo immediatamente il vostro immobile sul nostro sito ufficiale www.immobiliaregiancani.it, nelle Dirette TV Interattive e su tutti i nostri 5 canali social ufficiali: Facebook, Telegram, TikTok, YouTube e Instagram.',
      col2Title: '🚀 Il vantaggio concreto per te venditore',
      col2Text: 'Raggiungiamo migliaia di potenziali acquirenti locali e fuori sede ogni giorno tramite Storie, Reels, dirette live e canali dedicati.',
      tags: ['www.immobiliaregiancani.it', 'Facebook & Instagram', 'TikTok & YouTube', 'Canale Telegram & Diretta TV'],
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_2',
      pose: 'arms_raised',
      speech: 'Terzo punto fondamentale: cosa facciamo per promuovere al massimo la vostra casa! Pubblichiamo sul sito ufficiale immobiliaregiancani.it e su tutti i nostri social: Facebook, Telegram, TikTok, YouTube e Instagram, oltre alla nostra Diretta TV H24 — Immobiliare Giancani'
    },
    {
      chip: '4. Portali Italia, Europa & Mondo',
      kicker: '🌍 SERVIZIO 4 DI 7 • ' + NET_STATS_INIT.countriesCount + ' PAESI • ' + NET_STATS_INIT.portalsCount + ' PORTALI ATTIVI',
      title: 'Presentiamo il tuo Immobile su ' + NET_STATS_INIT.portalsCount + ' Portali in ' + NET_STATS_INIT.countriesCount + ' Paesi nel Mondo',
      col1Title: '💎 Cosa facciamo per voi oltre ogni confine (Italia, Europa, Mondo)',
      col1Text: 'Grazie ai nostri Feed XML automatici (Kyero v3, Trovit, Listanza, Caasa Sitemap), il tuo immobile viene pubblicato in ' + NET_STATS_INIT.countriesCount + ' Paesi e ' + NET_STATS_INIT.portalsCount + ' portali: OffroCasa, BancaDelleCase, Caasa.it, Globimmo in Italia; PropertyList.es, FreeMLS e ArKadia in Spagna; Onora Capital in Europa; blueHOMES in Germania; Listanza Global negli USA e rete Agentiz in Europa, Dubai, Cina, Canada, Brasile e Australia.',
      col2Title: '🚀 Esplora subito l’intera Rete Mondiale Interattiva',
      col2Text: 'Ogni scheda mostra i metri quadri completi, foto HD e link diretto verso www.immobiliaregiancani.it. Tocca il pulsante qui sotto per sfogliare dal vivo tutti i ' + NET_STATS_INIT.portalsCount + ' portali Paese per Paese o aprire la Mappa 3D!',
      tags: ['38 Paesi Attivi nel Mondo', '49 Portali Italia • Europa • Mondo', 'Feed XML Kyero • Trovit • Caasa', 'OffroCasa • PropertyList • Onora • blueHOMES'],
      openPortalsModalCta: true,
      img: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_3',
      pose: 'explain_points',
      speech: 'Quarto servizio esclusivo: presentiamo il tuo immobile nei portali immobiliari di tutto il mondo! Siamo attivi in ben trentotto Paesi su quarantanove portali tra Italia, Spagna, Francia, Germania, Regno Unito, Svizzera, Paesi Bassi, Stati Uniti, Emirati Arabi, Cina, Brasile e Australia tramite feed XML ufficiali — Immobiliare Giancani'
    },
    {
      chip: '5. UniCredit RE Services',
      kicker: '🏆 SERVIZIO 5 DI 7 • PARTNERSHIP NAZIONALE UNICREDIT',
      title: 'Servizi Aggiuntivi in Collaborazione con UniCredit RE Services',
      col1Title: '💎 Forza congiunta Immobiliare Giancani + UniCredit RE Services',
      col1Text: 'Grazie alla collaborazione con UniCredit RE Services offriamo reperibilità fisica in tutta Italia tramite i consulenti e le filiali UniCredit RE Services e UniCredit, pubblicazione su www.unicreditres.it e sui relativi portali immobiliari.',
      col2Title: '🚀 Marketing avanzato sui social con cookie commerciali',
      col2Text: 'Attiviamo inoltre la pubblicazione sui social tramite cookie commerciali mirati verso utenti che cercano attivamente immobili con caratteristiche affini ai tuoi metri quadri.',
      tags: ['Filiali UniCredit & RE Services Italia', 'www.unicreditres.it', 'Portali Partner UniCredit', 'Social tramite Cookie Commerciali'],
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_4',
      pose: 'confident_close',
      speech: 'Quinto pilastro esclusivo: i servizi aggiuntivi in collaborazione con UniCredit RE Services! Avrete reperibilità fisica in tutta Italia tramite i consulenti e le filiali UniCredit RE Services e UniCredit, pubblicazione sul sito ufficialissimo unicreditres.it, sui relativi portali immobiliari e sui social tramite cookie commerciali — Immobiliare Giancani'
    },
    {
      chip: '6. Visite, Sede & Report',
      kicker: '🏆 SERVIZIO 6 DI 7 • REPERIBILITÀ TOTALE & TRASPARENZA',
      title: 'Accompagnamento, Report Visite e Presenza Costante in Sede',
      col1Title: '💎 Cosa facciamo ogni settimana per tenerti informato',
      col1Text: 'Curiamo l’accompagnamento e le informazioni utili ai possibili acquirenti presso la sede ed oltre. Realizziamo un Report immobiliare personalizzato con il conteggio esatto delle visualizzazioni online e delle visite fisiche effettuate.',
      col2Title: '🚀 Reperibilità fisica e telefonica garantita',
      col2Text: 'Siamo sempre reperibili in orari d’ufficio nella sede di Corso Vittorio Veneto 151 a Favara e al numero Tel. 320 166 7156.',
      tags: ['Report Visualizzazioni & Visite', 'Accompagnamento Acquirenti', 'Sede Corso Vittorio Veneto 151 Favara', 'Tel. 320 166 7156'],
      img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_5',
      pose: 'gesturing',
      speech: 'Sesto impegno verso ogni venditore: accompagniamo personalmente e forniamo tutte le informazioni utili ai possibili acquirenti in sede ed oltre, vi consegniamo un report immobiliare personalizzato con visualizzazioni e visite fisiche, e siamo sempre reperibili in Corso Vittorio Veneto 151 a Favara o al numero 3201667156 — Immobiliare Giancani'
    },
    {
      chip: '7. Trattativa fino al Rogito',
      kicker: '🏆 SERVIZIO 7 DI 7 • TUTELA CONTRATTUALE COMPLETA',
      title: 'Aggiornamento Trattative, Proposte d’Acquisto e Rogito Notarile',
      col1Title: '💎 Cosa facciamo nella fase più delicata della vendita',
      col1Text: 'Garantiamo aggiornamento costante appena ci sono acquirenti e durante ogni eventuale trattativa in corso, curiamo la sottoscrizione delle proposte d’acquisto e vi assicuriamo assistenza completa dalla stipula dell’incarico fino al Rogito Notarile.',
      col2Title: '🚀 Serenità assoluta fino alla consegna chiavi',
      col2Text: 'Coordiniamo perizie, note bancarie, geometra e notaio affinché incassiate il saldo in totale sicurezza giuridica.',
      tags: ['Aggiornamento Costante Trattative', 'Sottoscrizione Proposte d’Acquisto', 'Assistenza Fino al Rogito Notarile'],
      img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop',
      audioKey: 'srv_6',
      pose: 'confident_close',
      speech: 'Settimo e decisivo servizio: aggiornamento costante in presenza di acquirenti e durante tutte le trattative in corso, sottoscrizione delle proposte d’acquisto e assistenza completa dalla stipula dell’incarico fino alla firma del Rogito Notarile — Immobiliare Giancani'
    }
  ];

  let currentMode = 'benvenuto'; // 'benvenuto' | 'documenti' | 'servizi' | 'checklist'
  let currentIdx = 0;
  let audioMuted = false;
  let isSpeaking = false;
  let speakGen = 0;
  let autoAdvanceTimer = null;
  const isStaticHost = !!(window.location && (
    window.location.protocol === 'file:' ||
    window.location.hostname.indexOf('github.io') !== -1 ||
    window.location.hostname.indexOf('pages.dev') !== -1
  ));
  let cloudTtsFailed = isStaticHost;
  let sellerAudioUnlocked = false;
  const masterAudio = new Audio();
  masterAudio.preload = 'auto';
  masterAudio.setAttribute('playsinline', '');
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  const checkedDocs = {};

  // Stato Mappamondo 3D & Bandierine
  let globeState = {
    initialized: false,
    spotlightIdx: 0,
    spotlightTimer: null,
    selectedRegion: 'all',
    focusIso: null,
    redrawFn: null
  };

  function applyDynamicGreetingToDom() {
    const g = getDynamicGreetingInfo();
    const kickerEl = document.getElementById('welcome-greeting-kicker');
    const headEl = document.getElementById('welcome-greeting-headline');
    if (kickerEl) kickerEl.textContent = g.kicker;
    if (headEl) headEl.textContent = g.headline;
    return g;
  }

  let pendingBlockedClip = null;
  let audioWatchdog = null;

  function showSellerUnlockPill(show) {
    const pill = document.getElementById('seller-audio-unlock-pill');
    if (pill) pill.classList.toggle('visible', !!show && !audioMuted);
  }

  function unlockSellerMasterAudio() {
    if (sellerAudioUnlocked) return;
    sellerAudioUnlocked = true;
    showSellerUnlockPill(false);
    try {
      if (window.speechSynthesis) window.speechSynthesis.resume();
    } catch(e) {}
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎙️ MOTORE VOCALE ISTANTANEO (< 50MS CON MP3 NEURALI PRE-CARICATI)
  // ═══════════════════════════════════════════════════════════════════════════
  function stopSellerVoice() {
    speakGen++;
    pendingBlockedClip = null;
    if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
    try {
      masterAudio.onended = null;
      masterAudio.onerror = null;
      masterAudio.onplay = null;
      masterAudio.pause();
    } catch(e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e) {}
    isSpeaking = false;
  }

  function resumeBlockedVoiceSync() {
    if (audioMuted) return false;
    unlockSellerMasterAudio();
    if (pendingBlockedClip && masterAudio.src && pendingBlockedClip.audioKey && masterAudio.src.indexOf(pendingBlockedClip.audioKey + '.mp3') !== -1) {
      const clip = pendingBlockedClip;
      pendingBlockedClip = null;
      const myGen = speakGen;
      if (window._sellerRenderer && clip.pose) {
        window._sellerRenderer.setPose(clip.pose, 0.52);
      }
      masterAudio.onplay = function() {
        if (myGen !== speakGen) return;
        isSpeaking = true;
        sellerAudioUnlocked = true;
        showSellerUnlockPill(false);
      };
      masterAudio.onended = function() {
        if (myGen !== speakGen) return;
        isSpeaking = false;
        if (typeof clip.onDone === 'function') clip.onDone();
      };
      masterAudio.onerror = function() {
        if (myGen !== speakGen) return;
        isSpeaking = false;
        speakSellerText(clip.text, clip.pose, clip.onDone, null);
      };
      try {
        masterAudio.currentTime = 0;
      } catch(e) {}
      isSpeaking = true;
      const pr = masterAudio.play();
      if (pr && typeof pr.catch === 'function') {
        pr.catch(function() {
          isSpeaking = false;
          if (!playSellerWebSpeechFallback(clip.text, myGen, clip.onDone)) {
            speakSellerText(clip.text, clip.pose, clip.onDone, null);
          }
        });
      }
      return true;
    }
    return false;
  }

  function splitSellerSpeech(clean) {
    const rawSentences = (clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean]).map(s => s.trim()).filter(Boolean);
    const chunks = [];
    rawSentences.forEach(s => {
      if (s.length <= 165) {
        chunks.push(s);
        return;
      }
      let rem = s;
      while (rem.length > 165) {
        let cut = rem.lastIndexOf(',', 160);
        if (cut < 50) cut = rem.lastIndexOf(' ', 160);
        if (cut < 35) cut = 160;
        chunks.push(rem.slice(0, cut + 1).trim());
        rem = rem.slice(cut + 1).trim();
      }
      if (rem) chunks.push(rem);
    });
    return chunks.length ? chunks : [clean];
  }

  function pickBestItalianVoice() {
    if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const itVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('it'));
    if (!itVoices.length) return null;
    return itVoices.find(v => /giuseppe|cosimo|diego|luca|adriano|male/i.test(v.name))
      || itVoices.find(v => /google italiano|microsoft/i.test(v.name))
      || itVoices[0];
  }

  function playSellerWebSpeechFallback(text, myGen, onDone) {
    if (myGen !== speakGen || audioMuted || !window.speechSynthesis) {
      if (myGen === speakGen) { isSpeaking = false; if (typeof onDone === 'function') onDone(); }
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'it-IT';
      u.rate = 0.98;
      u.pitch = 0.94;
      const v = pickBestItalianVoice();
      if (v) u.voice = v;
      u.onstart = function() {
        if (myGen === speakGen) isSpeaking = true;
      };
      u.onend = function() {
        if (myGen !== speakGen) return;
        isSpeaking = false;
        if (typeof onDone === 'function') onDone();
      };
      u.onerror = function() {
        if (myGen !== speakGen) return;
        isSpeaking = false;
        if (typeof onDone === 'function') setTimeout(onDone, 6000);
      };
      isSpeaking = true;
      window.speechSynthesis.speak(u);
      return true;
    } catch(e) {
      return false;
    }
  }

  function speakSellerText(rawText, preferredPose, onDone, audioKey) {
    stopSellerVoice();
    const myGen = speakGen;

    let clean = String(rawText || '').replace(/(\d+)\s*(?:mq|m²|m2)\b/gi, '$1 metri quadri');
    if (!clean.includes('Immobiliare Giancani')) {
      clean += ' — Immobiliare Giancani';
    }
    const subEl = document.getElementById('seller-speech-subtitle');
    if (subEl) subEl.textContent = clean;

    if (window._sellerRenderer && preferredPose) {
      window._sellerRenderer.setPose(preferredPose, 0.52);
    }

    if (audioMuted) {
      if (typeof onDone === 'function') setTimeout(onDone, 12000);
      return;
    }

    function finishSpeech() {
      if (myGen !== speakGen) return;
      if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
      isSpeaking = false;
      if (typeof onDone === 'function') onDone();
    }

    // 1. PRIORITÀ ASSOLUTA: File MP3 locale neurale Giuseppe (< 20ms, zero attese esterne!)
    if (audioKey) {
      const localUrl = 'venditori_audio/' + audioKey + '.mp3';
      let handled = false;
      const failLocal = function(errObj) {
        if (handled || myGen !== speakGen) return;
        handled = true;
        if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
        masterAudio.onended = null;
        masterAudio.onerror = null;
        masterAudio.onplay = null;
        if (errObj && errObj.name === 'NotAllowedError') {
          // Lascia localUrl pre-caricato pronto in RAM così al primo clic parte all'istante!
          isSpeaking = false;
          sellerAudioUnlocked = false;
          pendingBlockedClip = { text: clean, pose: preferredPose, onDone: onDone, audioKey: audioKey };
          showSellerUnlockPill(true);
          return;
        }
        // Fallback immediato dinamico senza ritardi
        speakSellerText(clean, preferredPose, onDone, null);
      };

      masterAudio.onplay = function() {
        if (myGen !== speakGen) { try { masterAudio.pause(); } catch(e){} return; }
        if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
        pendingBlockedClip = null;
        isSpeaking = true;
        sellerAudioUnlocked = true;
        showSellerUnlockPill(false);
      };
      masterAudio.onended = function() {
        if (!handled && myGen === speakGen) finishSpeech();
      };
      masterAudio.onerror = function() { failLocal(null); };
      masterAudio.src = localUrl;
      masterAudio.load();
      audioWatchdog = setTimeout(function() {
        if (!isSpeaking && !pendingBlockedClip && myGen === speakGen) failLocal(null);
      }, 1800);
      const pLocal = masterAudio.play();
      if (pLocal && typeof pLocal.catch === 'function') pLocal.catch(failLocal);
      return;
    }

    // 2. Fallback dinamico veloce (< 1.1s max watchdog -> WebSpeech istantaneo!) per domande libere in chat
    const sentences = splitSellerSpeech(clean);
    let sIdx = 0;

    function playDynamicNext() {
      if (myGen !== speakGen || audioMuted || sIdx >= sentences.length) {
        finishSpeech();
        return;
      }
      const curIdx = sIdx++;
      const seg = sentences[curIdx];
      const gUrl = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=it&q=' + encodeURIComponent(seg.substring(0, 175));
      let errHandled = false;

      function onDynFail(errObj) {
        if (errHandled || myGen !== speakGen) return;
        errHandled = true;
        if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
        masterAudio.onended = null;
        masterAudio.onerror = null;
        try { masterAudio.pause(); } catch(e) {}
        if (errObj && errObj.name === 'NotAllowedError') {
          isSpeaking = false;
          sellerAudioUnlocked = false;
          pendingBlockedClip = { text: clean, pose: preferredPose, onDone: onDone, audioKey: null };
          showSellerUnlockPill(true);
          return;
        }
        const remaining = sentences.slice(curIdx).join(' ');
        if (!playSellerWebSpeechFallback(remaining, myGen, onDone)) {
          finishSpeech();
        }
      }

      masterAudio.onplay = function() {
        if (myGen !== speakGen) { try { masterAudio.pause(); } catch(e){} return; }
        if (audioWatchdog) { clearTimeout(audioWatchdog); audioWatchdog = null; }
        isSpeaking = true;
        sellerAudioUnlocked = true;
        showSellerUnlockPill(false);
      };
      masterAudio.onended = function() {
        if (!errHandled && myGen === speakGen) playDynamicNext();
      };
      masterAudio.onerror = function() { onDynFail(null); };
      masterAudio.src = gUrl;
      audioWatchdog = setTimeout(function() {
        if (!isSpeaking && !pendingBlockedClip && myGen === speakGen) onDynFail(null);
      }, 1100);
      const p = masterAudio.play();
      if (p && typeof p.catch === 'function') p.catch(onDynFail);
    }

    playDynamicNext();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 🌍 MAPPAMONDO 3D ROTANTE CON BANDIERINE AGENZIA (MEZZO SCHERMO BENVENUTO)
  // ═══════════════════════════════════════════════════════════════════════════
  function updateSpotlightBanner(countryObj) {
    const spotEl = document.getElementById('world-live-spotlight');
    if (!spotEl || !countryObj) return;
    const portalNames = (countryObj.portals || []).map(p => p.name.split('—')[0].trim()).slice(0, 3).join(' • ');
    const moreTxt = (countryObj.portals || []).length > 3 ? (' (+' + (countryObj.portals.length - 3) + ')') : '';
    spotEl.innerHTML =
      '<span class="spot-flag">' + countryObj.flag + '</span>' +
      '<span class="spot-text"><strong>' + countryObj.name_it + '</strong> (' + countryObj.portals.length + ' ' + (countryObj.portals.length === 1 ? 'portale' : 'portali') + '): ' + portalNames + moreTxt + '</span>';
  }

  function refreshWorldStats() {
    const st = getWorldNetworkStats();
    const cEl = document.getElementById('world-stats-countries');
    const pEl = document.getElementById('world-stats-portals');
    if (cEl) cEl.textContent = String(st.countriesCount);
    if (pEl) pEl.textContent = String(st.portalsCount);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ✨ EFFETTI PARTICOLARI: GLOBO, DRONI IN VOLO, RETE INTERNET & INNOVAZIONI 60 FPS
  // ═══════════════════════════════════════════════════════════════════════════
  let worldFxBurst = 0;

  const AGENCY_INNOVATIONS = [
    { id: 'droni',   icon: '🚁', label: 'Droni 4K FPV',            audioKey: 'innov_0', action: 'service', idx: 1, msg: 'Con i nostri droni cinematografici mostriamo dall’alto il tuo immobile, terrazze, giardino e contesto panoramico per catturare subito l’attenzione degli acquirenti — Immobiliare Giancani' },
    { id: 'portali', icon: '🌐', label: 'Progetto XML 49 Portali', audioKey: 'innov_1', action: 'portals', idx: 3, msg: 'La nostra rete internet con progetto XML pubblica in tempo reale il tuo immobile su quarantanove portali in trentotto Paesi tra Italia, Europa, America, Emirati e Asia — Immobiliare Giancani' },
    { id: 'tour360', icon: '📸', label: 'Virtual Tour 360°',       audioKey: 'innov_2', action: 'service', idx: 1, msg: 'Grazie al Virtual Tour a trecentosessanta gradi gli acquirenti visitano ogni ambiente stanza per stanza da tutto il mondo ventiquattro ore su ventiquattro — Immobiliare Giancani' },
    { id: 'tv24',    icon: '📡', label: 'Diretta TV Live 24H',     audioKey: 'innov_3', action: 'service', idx: 2, msg: 'La tua casa entra nella nostra Diretta Televisiva Interattiva 24 ore su 24 su YouTube, Facebook e smartphone con avatar parlante e schede live — Immobiliare Giancani' },
    { id: 'social',  icon: '📱', label: '5 Social & Reels',        audioKey: 'innov_4', action: 'service', idx: 2, msg: 'Diffondiamo video verticali e storie dedicate su Facebook, Instagram, TikTok, YouTube Shorts e Telegram per massimizzare contatti rapidi e mirati — Immobiliare Giancani' },
    { id: 'unicred', icon: '🏦', label: 'UniCredit RE Services',   audioKey: 'innov_5', action: 'service', idx: 4, msg: 'In collaborazione con UniCredit RE Services attiviamo filiali fisiche in tutta Italia e campagne social con cookie commerciali su acquirenti in target — Immobiliare Giancani' }
  ];
  let activeInnovIdx = 0;

  function renderInnovationsBar() {
    const bar = document.getElementById('world-innovations-bar');
    if (!bar) return;
    bar.innerHTML = AGENCY_INNOVATIONS.map((inn, i) =>
      `<button type="button" class="innov-pill ${i === activeInnovIdx ? 'active' : ''}" onclick="triggerAgencyInnovation(${i})">` +
      `<span>${inn.icon}</span><span>${inn.label}</span></button>`
    ).join('');
  }

  window.triggerAgencyInnovation = function(idx) {
    const inn = AGENCY_INNOVATIONS[idx % AGENCY_INNOVATIONS.length];
    if (!inn) return;
    activeInnovIdx = idx % AGENCY_INNOVATIONS.length;
    worldFxBurst = 1;
    renderInnovationsBar();
    unlockSellerMasterAudio();
    if (inn.action === 'portals') {
      window.openPortalsModal('all');
      speakSellerText(inn.msg, 'explain_points', null, inn.audioKey);
    } else {
      window.switchSellerTab('servizi', false);
      window.selectSellerTopic(inn.idx, true);
      speakSellerText(inn.msg, 'arms_raised', null, inn.audioKey);
    }
  };

  function drawDroneSprite(ctx, x, y, scale, t, flipX, beamColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX ? -scale : scale, scale);

    // Fascio laser / ripresa telecamera verso il globo
    const beamGrad = ctx.createLinearGradient(0, 4, -22, 46);
    beamGrad.addColorStop(0, beamColor || 'rgba(56, 189, 248, 0.36)');
    beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(-26, 46);
    ctx.lineTo(14, 48);
    ctx.closePath();
    ctx.fill();

    // Bracci del drone
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-17, -4);
    ctx.lineTo(17, -4);
    ctx.stroke();

    // Corpo centrale aerodinamico + camera gimbal
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(-8, -6, 16, 7, 3);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(2, 3, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(2.8, 3, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // Eliche rotanti con scia luminosa
    [-16, 16].forEach((rx, idx) => {
      const spinW = 6 + Math.abs(Math.sin(t * 28 + idx)) * 9;
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.92)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(rx - spinW, -8);
      ctx.lineTo(rx + spinW, -8);
      ctx.stroke();

      // LED di volo lampeggiante
      ctx.fillStyle = (Math.sin(t * 9 + idx * 3) > 0) ? '#34d399' : '#f43f5e';
      ctx.beginPath();
      ctx.arc(rx, -4.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function initWorldFxCanvas() {
    const canvas = document.getElementById('world-fx-canvas');
    const holder = canvas ? canvas.parentElement : null;
    if (!canvas || !holder || canvas._fxRunning) return;
    canvas._fxRunning = true;
    const ctx = canvas.getContext('2d');

    const stars = Array.from({ length: 58 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radiusScale: 0.72 + Math.random() * 0.68,
      speed: (0.0018 + Math.random() * 0.0032) * (i % 2 === 0 ? 1 : -1),
      size: 1.1 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      gold: i % 3 !== 0
    }));

    let burstRadius = 0;
    let burstAlpha = 0;
    let lastTs = 0;

    function resize() {
      const w = Math.max(240, holder.clientWidth || 380);
      const h = Math.max(200, holder.clientHeight || 360);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    resize();
    window.addEventListener('resize', resize);

    function drawOrbitRing(cx, cy, rx, ry, tiltRad, t, phaseOffset, colorHex, glowRgba) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltRad);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = glowRgba;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = -t * 28 * (phaseOffset > 0 ? 1 : -1);
      ctx.stroke();
      ctx.setLineDash([]);

      const ang = t * 1.15 + phaseOffset;
      for (let tail = 8; tail >= 0; tail--) {
        const a = ang - tail * 0.085;
        const px = Math.cos(a) * rx;
        const py = Math.sin(a) * ry;
        const alpha = (1 - tail / 9) * 0.92;
        const rad = tail === 0 ? 4.2 : Math.max(1.0, 3.4 - tail * 0.32);
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fillStyle = tail === 0 ? '#ffffff' : colorHex;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function frame(ts) {
      if (document.body.classList.contains('mode-welcome')) {
        resize();
        const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
        lastTs = ts;
        const t = ts * 0.001;
        const w = canvas.width;
        const h = canvas.height;
        let cx = w / 2;
        let cy = h / 2;
        let globePixelRadius = Math.min(w, h) * 0.42;
        const svgEl = document.getElementById('world-globe-svg');
        if (svgEl) {
          const hRect = holder.getBoundingClientRect();
          const sRect = svgEl.getBoundingClientRect();
          if (sRect.width > 40 && sRect.height > 40) {
            cx = (sRect.left - hRect.left) + sRect.width / 2;
            cy = (sRect.top - hRect.top) + sRect.height / 2;
            globePixelRadius = Math.min(sRect.width, sRect.height) * 0.445;
          }
        }
        const baseR = globePixelRadius;

        ctx.clearRect(0, 0, w, h);

        // 1. Aurora circolare pulsante attorno alla Terra
        const pulse = 1 + Math.sin(t * 2.1) * 0.04;
        const aura = ctx.createRadialGradient(cx, cy, baseR * 0.55, cx, cy, baseR * 1.42 * pulse);
        aura.addColorStop(0, 'rgba(56, 189, 248, 0.0)');
        aura.addColorStop(0.68, 'rgba(14, 165, 233, 0.26)');
        aura.addColorStop(0.84, 'rgba(250, 204, 21, 0.18)');
        aura.addColorStop(1, 'rgba(4, 8, 20, 0.0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 1.45 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // 2. Due anelli orbitali inclinati (Rete Internet & Satelliti) con comete luminose
        drawOrbitRing(cx, cy, baseR * 1.18, baseR * 0.36, -0.34, t, 0, '#facc15', 'rgba(250, 204, 21, 0.46)');
        drawOrbitRing(cx, cy, baseR * 1.24, baseR * 0.34, 0.38, -t * 0.85, 2.2, '#38bdf8', 'rgba(56, 189, 248, 0.42)');

        // 3. Particelle dorate e ciano scintillanti
        stars.forEach(st => {
          st.angle += st.speed;
          const dist = baseR * st.radiusScale + Math.sin(t * 1.4 + st.phase) * 8;
          const sx = cx + Math.cos(st.angle) * dist * 1.16;
          const sy = cy + Math.sin(st.angle) * dist * 0.96;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.6 + st.phase));
          ctx.beginPath();
          ctx.arc(sx, sy, st.size, 0, Math.PI * 2);
          ctx.fillStyle = st.gold ? `rgba(253, 224, 71, ${tw.toFixed(2)})` : `rgba(125, 211, 252, ${tw.toFixed(2)})`;
          ctx.fill();
        });

        // 4. Droni 4K in volo dinamico sopra e attorno al mappamondo
        const d1x = cx + Math.sin(t * 0.85) * baseR * 0.92;
        const d1y = cy - baseR * 0.84 + Math.cos(t * 1.7) * 12;
        drawDroneSprite(ctx, d1x, d1y, Math.max(1.05, baseR / 118), t, Math.cos(t * 0.85) < 0, 'rgba(56, 189, 248, 0.44)');

        const d2x = cx - Math.sin(t * 0.65 + 1.3) * baseR * 0.96;
        const d2y = cy + baseR * 0.68 + Math.sin(t * 1.5) * 10;
        drawDroneSprite(ctx, d2x, d2y, Math.max(0.95, baseR / 128), t + 1.4, Math.cos(t * 0.65 + 1.3) > 0, 'rgba(250, 204, 21, 0.40)');

        // 5. Onda d'urto radar al cambio Paese / Innovazione
        if (worldFxBurst > 0) {
          burstRadius = baseR * 0.25;
          burstAlpha = 0.85;
          worldFxBurst = 0;
        }
        if (burstAlpha > 0.01) {
          burstRadius += dt * baseR * 1.65;
          burstAlpha *= Math.pow(0.18, dt);
          ctx.beginPath();
          ctx.arc(cx, cy, burstRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(250, 204, 21, ${burstAlpha.toFixed(2)})`;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function initWorldGlobe(retryCount) {
    initWorldFxCanvas();
    renderInnovationsBar();
    const svgNode = document.getElementById('world-globe-svg');
    if (!svgNode || globeState.initialized) return;
    if (typeof window.d3 === 'undefined') {
      if ((retryCount || 0) < 40) setTimeout(function() { initWorldGlobe((retryCount || 0) + 1); }, 120);
      return;
    }
    globeState.initialized = true;
    refreshWorldStats();

    const d3 = window.d3;
    const svg = d3.select(svgNode);
    svg.selectAll('*').remove();

    const width = 560;
    const height = 500;
    svg.attr('viewBox', '0 0 ' + width + ' ' + height);

    let rotation = [-12, -32, 0];
    const baseScale = 224;
    let currentScale = baseScale;
    let isDragging = false;
    let manualPauseUntil = 0;

    const ortho = d3.geoOrthographic()
      .scale(currentScale)
      .translate([width / 2, height / 2])
      .rotate(rotation)
      .clipAngle(90);

    const defs = svg.append('defs');

    // Gradiente oceano luminoso tridimensionale
    const oceanGrad = defs.append('radialGradient')
      .attr('id', 'giancaniOceanGrad')
      .attr('cx', '38%')
      .attr('cy', '34%');
    oceanGrad.append('stop').attr('offset', '0%').attr('stop-color', '#7dd3fc');
    oceanGrad.append('stop').attr('offset', '48%').attr('stop-color', '#0ea5e9');
    oceanGrad.append('stop').attr('offset', '85%').attr('stop-color', '#0369a1');
    oceanGrad.append('stop').attr('offset', '100%').attr('stop-color', '#082f49');

    // Halo dorato attorno al globo
    const haloGrad = defs.append('radialGradient')
      .attr('id', 'giancaniGlobeHalo')
      .attr('cx', '50%')
      .attr('cy', '50%');
    haloGrad.append('stop').attr('offset', '72%').attr('stop-color', 'rgba(56, 189, 248, 0.28)');
    haloGrad.append('stop').attr('offset', '100%').attr('stop-color', 'rgba(56, 189, 248, 0)');

    const flagClip = defs.append('clipPath').attr('id', 'giancaniFlagLogoClip');
    flagClip.append('rect')
      .attr('x', 2)
      .attr('y', -18)
      .attr('width', 18)
      .attr('height', 11)
      .attr('rx', 2);

    // Unica immagine logo condivisa per tutte le 38 bandierine (60 FPS leggeri!)
    defs.append('image')
      .attr('id', 'giancani-shared-flag-logo')
      .attr('href', 'logo_giancani.png')
      .attr('x', 2)
      .attr('y', -18)
      .attr('width', 18)
      .attr('height', 11)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    const rootG = svg.append('g');
    rootG.append('circle')
      .attr('cx', width / 2)
      .attr('cy', height / 2)
      .attr('r', baseScale + 22)
      .attr('fill', 'url(#giancaniGlobeHalo)');

    const spherePath = rootG.append('path')
      .datum({ type: 'Sphere' })
      .attr('fill', 'url(#giancaniOceanGrad)')
      .attr('stroke', 'rgba(253, 224, 71, 0.72)')
      .attr('stroke-width', 1.8);

    const gratPath = rootG.append('path')
      .datum(d3.geoGraticule10())
      .attr('fill', 'none')
      .attr('stroke', 'rgba(255, 255, 255, 0.16)')
      .attr('stroke-width', 0.65);

    const countriesLayer = rootG.append('g').attr('class', 'globe-countries-layer');
    const arcsLayer = rootG.append('g').attr('class', 'globe-arcs-layer');
    const flagsLayer = rootG.append('g').attr('class', 'globe-flags-layer');

    const byIsoNum = {};
    worldCountries.forEach(c => {
      byIsoNum[String(c.iso_numeric)] = c;
      byIsoNum[String(Number(c.iso_numeric))] = c;
    });

    const italyOrigin = [13.6589, 37.3175];
    const arcsData = worldCountries
      .filter(c => c.iso_a3 !== 'ITA')
      .map(c => ({ type: 'LineString', coordinates: [italyOrigin, c.coords], country: c }));

    const arcPaths = arcsLayer.selectAll('path.globe-flight-arc')
      .data(arcsData)
      .enter()
      .append('path')
      .attr('class', 'globe-flight-arc');

    // Bandierine dell'Agenzia Immobiliare Giancani su ogni Paese attivo
    const flagPins = flagsLayer.selectAll('g.agency-flag-pin')
      .data(worldCountries)
      .enter()
      .append('g')
      .attr('class', 'agency-flag-pin')
      .style('cursor', 'pointer')
      .style('--flag-delay', function(_, i) { return ((i % 7) * 0.28).toFixed(2) + 's'; })
      .on('click', function(event, d) {
        event.stopPropagation();
        manualPauseUntil = Date.now() + 8000;
        focusGlobeOnCountry(d);
        window.openPortalsModal(d.region, d.iso_a3);
      });

    flagPins.append('circle')
      .attr('class', 'globe-pulse-ring')
      .attr('r', 5.5)
      .attr('cx', 0)
      .attr('cy', 0);

    flagPins.append('circle')
      .attr('r', 2.4)
      .attr('cx', 0)
      .attr('cy', 0)
      .attr('fill', '#facc15')
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 0.7);

    // Asta bandiera dorata
    flagPins.append('line')
      .attr('x1', 0)
      .attr('y1', 0)
      .attr('x2', 0)
      .attr('y2', -19.5)
      .attr('stroke', '#fef08a')
      .attr('stroke-width', 1.55)
      .attr('stroke-linecap', 'round');

    // Drappo sventolante bianco & oro con logo Immobiliare Giancani
    flagPins.append('path')
      .attr('class', 'flag-cloth')
      .attr('d', 'M 0,-19.5 L 21,-19.5 Q 22.5,-13.5 20.5,-6.5 L 0,-6.5 Z')
      .attr('fill', '#ffffff')
      .attr('stroke', '#f59e0b')
      .attr('stroke-width', 1.25);

    flagPins.append('use')
      .attr('href', '#giancani-shared-flag-logo')
      .attr('clip-path', 'url(#giancaniFlagLogoClip)');

    let countryPolygons = null;

    function applyTopojsonData(worldData) {
      if (!worldData || typeof window.topojson === 'undefined') return;
      const features = window.topojson.feature(worldData, worldData.objects.countries).features;
      countryPolygons = countriesLayer.selectAll('path.globe-country')
        .data(features)
        .enter()
        .append('path')
        .attr('class', function(d) {
          const idKey = String(d.id || '').padStart(3, '0');
          return (byIsoNum[idKey] || byIsoNum[String(d.id)]) ? 'globe-country globe-country-active' : 'globe-country globe-country-land';
        })
        .attr('fill', function(d) {
          const idKey = String(d.id || '').padStart(3, '0');
          const cfgC = byIsoNum[idKey] || byIsoNum[String(d.id)];
          return cfgC ? cfgC.color : 'rgba(241, 245, 249, 0.86)';
        })
        .on('click', function(event, d) {
          const idKey = String(d.id || '').padStart(3, '0');
          const cfgC = byIsoNum[idKey] || byIsoNum[String(d.id)];
          if (cfgC) {
            manualPauseUntil = Date.now() + 8000;
            focusGlobeOnCountry(cfgC);
            window.openPortalsModal(cfgC.region, cfgC.iso_a3);
          }
        });
      redraw();
    }

    function redraw() {
      const pathGen = d3.geoPath().projection(ortho);
      spherePath.attr('d', pathGen);
      gratPath.attr('d', pathGen);
      if (countryPolygons) countryPolygons.attr('d', pathGen);
      arcPaths.attr('d', pathGen);

      const spotCountry = worldCountries[globeState.spotlightIdx % worldCountries.length];
      flagPins.each(function(d) {
        const pt = ortho(d.coords);
        let visible = Boolean(pt);
        if (visible) {
          const dist = d3.geoDistance(d.coords, [-rotation[0], -rotation[1]]);
          visible = dist < (Math.PI / 2 - 0.04);
        }
        const isSpot = spotCountry && d.iso_a3 === spotCountry.iso_a3;
        const sc = isSpot ? 1.32 : (d.iso_a3 === 'ITA' ? 1.18 : 0.88);
        const sel = d3.select(this);
        sel.classed('is-spotlight', !!isSpot);
        sel.style('display', visible ? null : 'none')
          .attr('transform', visible ? ('translate(' + pt[0].toFixed(1) + ',' + pt[1].toFixed(1) + ') scale(' + sc + ')') : null);
        if (isSpot && visible) sel.raise();
      });
    }

    function focusGlobeOnCountry(countryObj) {
      if (!countryObj) return;
      const foundIdx = worldCountries.findIndex(c => c.iso_a3 === countryObj.iso_a3);
      if (foundIdx >= 0) globeState.spotlightIdx = foundIdx;
      updateSpotlightBanner(countryObj);
      const targetRot = [-countryObj.coords[0], Math.max(-55, Math.min(55, -countryObj.coords[1] + 6)), 0];
      d3.transition().duration(780).tween('rotateGlobe', function() {
        const interp = d3.interpolate(rotation, targetRot);
        return function(t) {
          rotation = interp(t);
          ortho.rotate(rotation);
          redraw();
        };
      });
    }

    globeState.redrawFn = redraw;
    globeState.focusFn = focusGlobeOnCountry;

    const dragBehavior = d3.drag()
      .on('start', function() { isDragging = true; manualPauseUntil = Date.now() + 7000; })
      .on('drag', function(event) {
        rotation[0] += event.dx * 0.42;
        rotation[1] = Math.max(-68, Math.min(68, rotation[1] - event.dy * 0.42));
        ortho.rotate(rotation);
        redraw();
      })
      .on('end', function() { isDragging = false; });

    svg.call(dragBehavior);

    if (window.WORLD_COUNTRIES_110M) {
      applyTopojsonData(window.WORLD_COUNTRIES_110M);
    } else if (window.location.protocol !== 'file:') {
      fetch('./world_countries_110m.json')
        .then(r => r.json())
        .then(applyTopojsonData)
        .catch(function() {});
    }

    // Caricamento opzionale aggiornamenti live da portali_mondiali_config.json (solo HTTP)
    if (window.location.protocol !== 'file:') {
      fetch('./portali_mondiali_config.json?t=' + Date.now())
        .then(r => r.ok ? r.json() : null)
        .then(remoteCfg => {
          if (remoteCfg && Array.isArray(remoteCfg.countries) && remoteCfg.countries.length >= 10) {
            // Aggiorna contatori senza perdere flag emoji e regione
            worldCountries = remoteCfg.countries.map(rc => {
              const existing = WORLD_PORTALS_FALLBACK.find(x => x.iso_a3 === rc.iso_a3) || {};
              return Object.assign({}, existing, rc);
            });
            refreshWorldStats();
          }
        })
        .catch(function() {});
    }

    updateSpotlightBanner(worldCountries[0]);
    redraw();

    // Rotazione continua leggera a ~28 FPS quando la schermata Benvenuto è visibile
    let lastDraw = 0;
    d3.timer(function(elapsed) {
      if (!document.body.classList.contains('mode-welcome')) return;
      if (isDragging || Date.now() < manualPauseUntil) return;
      if (elapsed - lastDraw < 34) return;
      lastDraw = elapsed;
      rotation[0] = (rotation[0] + 0.36) % 360;
      ortho.rotate(rotation);
      redraw();
    });

    // Cicla automaticamente il Paese in evidenza ogni 2.8 secondi
    if (globeState.spotlightTimer) clearInterval(globeState.spotlightTimer);
    globeState.spotlightTimer = setInterval(function() {
      if (!document.body.classList.contains('mode-welcome')) return;
      if (Date.now() < manualPauseUntil) return;
      globeState.spotlightIdx = (globeState.spotlightIdx + 1) % worldCountries.length;
      activeInnovIdx = (activeInnovIdx + 1) % AGENCY_INNOVATIONS.length;
      renderInnovationsBar();
      worldFxBurst = 1;
      updateSpotlightBanner(worldCountries[globeState.spotlightIdx]);
      redraw();
    }, 2800);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 🗂️ ESPLORA RETE MONDIALE (TUTTI I 38 PAESI E 49 PORTALI)
  // ═══════════════════════════════════════════════════════════════════════════
  function renderPortalsModalGrid(regionFilter, focusIso) {
    globeState.selectedRegion = regionFilter || 'all';
    globeState.focusIso = focusIso || null;

    const tabsEl = document.getElementById('world-portals-region-tabs');
    const gridEl = document.getElementById('world-portals-modal-grid');
    const subEl  = document.getElementById('world-portals-modal-subtitle');
    if (!gridEl) return;

    const st = getWorldNetworkStats();
    if (subEl) {
      subEl.textContent = st.countriesCount + ' Paesi collegati • ' + st.portalsCount + ' Portali immobiliari tra Italia, Europa e Mondo — Immobiliare Giancani';
    }

    if (tabsEl) {
      const regs = [
        { id: 'all', label: '🌍 Tutti (' + st.countriesCount + ')' },
        { id: 'italia', label: '🇮🇹 Italia' },
        { id: 'europa', label: '🇪🇺 Europa' },
        { id: 'mondo', label: '🌐 Mondo & USA/Dubai' }
      ];
      tabsEl.innerHTML = regs.map(r =>
        `<button type="button" class="wp-filter-btn ${globeState.selectedRegion === r.id ? 'active' : ''}" onclick="filterWorldPortals('${r.id}')">${r.label}</button>`
      ).join('');
    }

    const list = worldCountries.filter(c => globeState.selectedRegion === 'all' || c.region === globeState.selectedRegion);
    gridEl.innerHTML = list.map(c => {
      const isFocus = focusIso && c.iso_a3 === focusIso;
      const portalsHtml = (c.portals || []).map(p =>
        `<div class="wp-portal-row">
          <div>
            <div class="wp-portal-name">${p.name}</div>
            <div class="wp-portal-meta">${p.type} • <span class="wp-status ${p.status === 'Attivo' ? 'ok' : 'rev'}">${p.status}</span></div>
          </div>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="wp-portal-go">Apri →</a>
        </div>`
      ).join('');
      return `<div class="wp-country-card ${isFocus ? 'highlighted' : ''}" id="wp-card-${c.iso_a3}">
        <div class="wp-country-head" style="border-left:4px solid ${c.color};">
          <span>${c.flag} ${c.name_it}</span>
          <span class="wp-count-badge">${c.portals.length} ${c.portals.length === 1 ? 'portale' : 'portali'}</span>
        </div>
        ${portalsHtml}
      </div>`;
    }).join('');

    if (focusIso) {
      setTimeout(function() {
        const target = document.getElementById('wp-card-' + focusIso);
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 80);
    }
  }

  window.filterWorldPortals = function(region) {
    renderPortalsModalGrid(region, null);
  };

  window.openPortalsModal = function(regionFilter, focusIso) {
    const modal = document.getElementById('world-portals-modal');
    if (!modal) return;
    renderPortalsModalGrid(regionFilter || 'all', focusIso || null);
    modal.classList.add('visible');

    if (focusIso) {
      const found = worldCountries.find(c => c.iso_a3 === focusIso);
      if (found) {
        const pList = found.portals.map(p => p.name.split('—')[0].trim()).slice(0, 3).join(', ');
        speakSellerText(
          'In ' + found.name_it + ' presentiamo il tuo immobile su ' + found.portals.length +
          (found.portals.length === 1 ? ' portale' : ' portali') + ': ' + pList +
          '. Ogni metro quadro della tua casa viaggia senza confini — Immobiliare Giancani',
          'present_left'
        );
      }
    }
  };

  window.closePortalsModal = function() {
    const modal = document.getElementById('world-portals-modal');
    if (modal) modal.classList.remove('visible');
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎬 RENDERING SCHEDE, CHECKLIST E INTERAZIONE LIVE
  // ═══════════════════════════════════════════════════════════════════════════
  function getActiveList() {
    return currentMode === 'servizi' ? SERVIZI_GIANCANI : DOCUMENTI_VENDITA;
  }

  function renderTopicChips() {
    const strip = document.getElementById('seller-topic-strip');
    if (!strip) return;
    if (currentMode === 'checklist') {
      strip.innerHTML = '';
      return;
    }
    const list = getActiveList();
    strip.innerHTML = list.map((item, i) =>
      `<button type="button" class="topic-chip ${i === currentIdx ? 'active' : ''}" onclick="selectSellerTopic(${i}, true)">${item.chip}</button>`
    ).join('');
    if (VIEW_CFG.variant === 'vertical') {
      const act = strip.querySelector('.topic-chip.active');
      if (act && typeof act.scrollIntoView === 'function') {
        try { act.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch(e) {}
      }
    }
  }

  function renderChecklist() {
    const grid = document.getElementById('chk-items-grid');
    const title = document.getElementById('chk-score-title');
    if (!grid || !title) return;
    let count = 0;
    grid.innerHTML = DOCUMENTI_VENDITA.map((doc, i) => {
      const isOn = !!checkedDocs[i];
      if (isOn) count++;
      return `<div class="chk-item ${isOn ? 'checked' : ''}" onclick="toggleDocCheck(${i})">
        <span class="chk-badge">${isOn ? '✓' : ''}</span>
        <span>${doc.chip.replace(/^\d+\.\s*/, '')}</span>
      </div>`;
    }).join('');
    const pct = Math.round((count / DOCUMENTI_VENDITA.length) * 100);
    title.textContent = `Fascicolo Vendita al ${pct}% (${count} su ${DOCUMENTI_VENDITA.length} documenti già pronti)`;
  }

  window.toggleDocCheck = function(idx) {
    checkedDocs[idx] = !checkedDocs[idx];
    renderChecklist();
    const readyCount = Object.values(checkedDocs).filter(Boolean).length;
    const rem = DOCUMENTI_VENDITA.length - readyCount;
    let msg;
    if (rem === 0) {
      msg = 'Complimenti! Hai tutti e sette i documenti pronti: possiamo valutare subito i metri quadri della tua casa e metterla in vendita oggi stesso al 3201667156 — Immobiliare Giancani';
    } else {
      msg = `Hai già ${readyCount} documenti pronti su sette! Per gli altri ${rem} documenti mancanti non preoccuparti: ci occupiamo noi in agenzia di recuperarli in Catasto, Comune o tramite tecnico convenzionato — Immobiliare Giancani`;
    }
    speakSellerText(msg, rem === 0 ? 'arms_raised' : 'confident_close', null, rem === 0 ? 'chk_all_done' : null);
  };

  window.selectSellerTopic = function(idx, manualClick) {
    if (autoAdvanceTimer) { clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
    if (currentMode === 'benvenuto' || currentMode === 'checklist') currentMode = 'documenti';
    document.body.classList.remove('mode-welcome');
    ['benvenuto', 'documenti', 'servizi', 'checklist'].forEach(m => {
      const b = document.getElementById('tab-btn-' + m);
      if (b) b.classList.toggle('active', m === currentMode);
    });

    const list = getActiveList();
    if (idx < 0) idx = list.length - 1;
    if (idx >= list.length) idx = 0;
    currentIdx = idx;

    const welEl = document.getElementById('seller-welcome-stage');
    const stdEl = document.getElementById('standard-topic-content');
    const chkEl = document.getElementById('checklist-content');
    if (welEl) welEl.classList.remove('visible');
    if (stdEl) stdEl.style.display = 'flex';
    if (chkEl) chkEl.classList.remove('visible');
    renderTopicChips();

    const item = list[idx];
    document.getElementById('card-kicker').textContent = item.kicker;
    document.getElementById('card-title').textContent = item.title;
    document.getElementById('col1-label').textContent = item.col1Title;
    document.getElementById('col1-text').textContent = item.col1Text;
    document.getElementById('col2-label').textContent = item.col2Title;
    document.getElementById('col2-text').textContent = item.col2Text;

    let tagsHtml = (item.tags || []).map(t => `<span class="subdoc-tag">✓ ${t}</span>`).join('');
    if (item.openPortalsModalCta) {
      const st = getWorldNetworkStats();
      tagsHtml += `<button type="button" class="subdoc-cta-pill" onclick="openPortalsModal('all')">🌍 Apri Elenco ${st.portalsCount} Portali in ${st.countriesCount} Paesi →</button>`;
    }
    document.getElementById('subdoc-tags').innerHTML = tagsHtml;

    const detailGrid = document.getElementById('doc-detail-grid');
    const prevCard = document.getElementById('doc-preview-card');
    const prevImg = document.getElementById('doc-preview-img');
    if (detailGrid && prevCard && prevImg) {
      if (item.docPreview) {
        detailGrid.classList.add('with-preview');
        prevCard.style.display = 'flex';
        prevImg.src = item.docPreview;
        prevImg.alt = item.title + ' — fac-simile senza dati sensibili';
      } else {
        detailGrid.classList.remove('with-preview');
        prevCard.style.display = 'none';
      }
    }

    const panel = document.getElementById('seller-card-view');
    if (panel && VIEW_CFG.variant === 'vertical') {
      panel.scrollTop = 0;
    }

    const bg = document.getElementById('seller-bg-img');
    if (bg && item.img) {
      bg.classList.remove('pan-active');
      bg.src = item.img;
      void bg.offsetWidth;
      bg.classList.add('pan-active');
    }

    const startedAt = Date.now();
    speakSellerText(item.speech, item.pose, function() {
      if (!manualClick && currentMode !== 'checklist') {
        const waitLeft = Math.max(3000, 15000 - (Date.now() - startedAt));
        autoAdvanceTimer = setTimeout(function() {
          if (currentIdx + 1 >= list.length) {
            const nextTab = currentMode === 'documenti' ? 'servizi' : 'documenti';
            window.switchSellerTab(nextTab, true);
          } else {
            window.selectSellerTopic(currentIdx + 1, false);
          }
        }, waitLeft);
      }
    }, item.audioKey);
  };

  window.switchSellerTab = function(mode, fromAutoLoop) {
    if (autoAdvanceTimer) { clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
    currentMode = mode;
    ['benvenuto', 'documenti', 'servizi', 'checklist'].forEach(m => {
      const b = document.getElementById('tab-btn-' + m);
      if (b) b.classList.toggle('active', m === mode);
    });
    document.body.classList.toggle('mode-welcome', mode === 'benvenuto');

    const welEl = document.getElementById('seller-welcome-stage');
    const stdEl = document.getElementById('standard-topic-content');
    const chkEl = document.getElementById('checklist-content');

    if (mode === 'benvenuto') {
      const g = applyDynamicGreetingToDom();
      document.getElementById('seller-topic-strip').innerHTML = '';
      if (stdEl) stdEl.style.display = 'none';
      if (chkEl) chkEl.classList.remove('visible');
      if (welEl) welEl.classList.add('visible');
      const bg = document.getElementById('seller-bg-img');
      if (bg && g.bg) {
        bg.classList.remove('pan-active');
        bg.src = g.bg;
        void bg.offsetWidth;
        bg.classList.add('pan-active');
      }
      initWorldGlobe();
      speakSellerText(g.speech, 'welcome_open', null, g.audioKey);
    } else if (mode === 'checklist') {
      document.getElementById('seller-topic-strip').innerHTML = '';
      if (welEl) welEl.classList.remove('visible');
      if (stdEl) stdEl.style.display = 'none';
      if (chkEl) chkEl.classList.add('visible');
      renderChecklist();
      speakSellerText('Ecco la nostra Checklist Interattiva per i proprietari! Tocca i documenti che hai già a casa e scopri subito come ti aiutiamo a completare gratuitamente l’analisi del fascicolo — Immobiliare Giancani', 'explain_points', null, 'chk_intro');
    } else {
      if (welEl) welEl.classList.remove('visible');
      currentIdx = 0;
      window.selectSellerTopic(0, !fromAutoLoop ? false : false);
    }
  };

  window.chooseSellerPath = function(targetMode) {
    unlockSellerMasterAudio();
    if (targetMode === 'portali') {
      window.switchSellerTab('servizi', false);
      window.selectSellerTopic(3, true);
      return;
    }
    window.switchSellerTab(targetMode === 'servizi' ? 'servizi' : (targetMode === 'checklist' ? 'checklist' : 'documenti'), false);
  };

  window.stepSellerTopic = function(delta) {
    if (currentMode === 'benvenuto' || currentMode === 'checklist') {
      window.switchSellerTab(currentMode === 'benvenuto' ? 'servizi' : 'documenti');
      return;
    }
    window.selectSellerTopic(currentIdx + delta, true);
  };

  window.nextTopicOnAvatarClick = function() {
    if (currentMode === 'benvenuto') {
      window.chooseSellerPath('servizi');
      return;
    }
    window.stepSellerTopic(1);
  };

  window.apriZoomDocumento = function() {
    const box = document.getElementById('doc-lightbox');
    const zoomImg = document.getElementById('doc-lightbox-img');
    const prevImg = document.getElementById('doc-preview-img');
    if (box && zoomImg && prevImg && prevImg.src) {
      zoomImg.src = prevImg.src;
      zoomImg.alt = prevImg.alt || 'Fac-simile documento senza dati sensibili';
      box.classList.add('visible');
    }
  };

  window.chiudiZoomDocumento = function() {
    const box = document.getElementById('doc-lightbox');
    if (box) box.classList.remove('visible');
  };

  window.sbloccaVoceVenditori = function() {
    audioMuted = false;
    const btn = document.getElementById('seller-audio-btn');
    if (btn) { btn.textContent = '🔊 VOCE ATTIVA'; btn.classList.remove('muted'); }
    if (resumeBlockedVoiceSync()) return;
    unlockSellerMasterAudio();
    if (currentMode === 'benvenuto') {
      const g = getDynamicGreetingInfo();
      speakSellerText(g.speech, 'welcome_open', null, g.audioKey);
    } else if (currentMode === 'checklist') {
      speakSellerText('Ecco la nostra Checklist Interattiva per i proprietari! Tocca i documenti che hai già a casa e scopri subito come ti aiutiamo a completare gratuitamente l’analisi del fascicolo — Immobiliare Giancani', 'explain_points', null, 'chk_intro');
    } else {
      window.selectSellerTopic(currentIdx, true);
    }
  };

  window.toggleSellerAudio = function() {
    audioMuted = !audioMuted;
    const btn = document.getElementById('seller-audio-btn');
    if (audioMuted) {
      stopSellerVoice();
      showSellerUnlockPill(false);
      if (btn) { btn.textContent = '🔇 MUTO'; btn.classList.add('muted'); }
    } else {
      unlockSellerMasterAudio();
      if (btn) { btn.textContent = '🔊 VOCE ATTIVA'; btn.classList.remove('muted'); }
      if (currentMode === 'benvenuto') {
        const g = getDynamicGreetingInfo();
        speakSellerText(g.speech, 'welcome_open', null, g.audioKey);
      } else if (currentMode === 'checklist') {
        speakSellerText('Ecco la nostra Checklist Interattiva per i proprietari! Tocca i documenti che hai già a casa e scopri subito come ti aiutiamo a completare gratuitamente l’analisi del fascicolo — Immobiliare Giancani', 'explain_points', null, 'chk_intro');
      } else {
        window.selectSellerTopic(currentIdx, false);
      }
    }
  };

  window.askSellerAdvisor = function() {
    const inp = document.getElementById('seller-question-input');
    if (!inp) return;
    const qRaw = inp.value.trim();
    if (!qRaw) return;
    inp.value = '';
    const q = qRaw.toLowerCase();

    if (q.includes('ape') || q.includes('energet') || q.includes('caldai')) {
      currentMode = 'documenti';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'documenti'));
      window.selectSellerTopic(3, true);
      speakSellerText('Ottima domanda! Per realizzare l’Attestato di Prestazione Energetica APE servono visura, planimetria catastale e il libretto della caldaia o climatizzatori con controllo fumi: se non hai un tecnico, lo facciamo redigere rapidamente noi — Immobiliare Giancani', 'explain_points');
    } else if (q.includes('planimetr') || q.includes('catast') || q.includes('visur') || q.includes('metri')) {
      currentMode = 'documenti';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'documenti'));
      window.selectSellerTopic(1, true);
      speakSellerText('Per ottenere la Planimetria e la Visura Catastale aggiornata con i metri quadri bastano il tuo documento d’identità e una delega in agenzia: la scarichiamo direttamente noi e verifichiamo che coincida con lo stato dei luoghi — Immobiliare Giancani', 'present_left');
    } else if (q.includes('succession') || q.includes('eredit') || q.includes('atto') || q.includes('rogit') || q.includes('donazion')) {
      currentMode = 'documenti';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'documenti'));
      window.selectSellerTopic(0, true);
      speakSellerText('Se l’immobile proviene da eredità o smarrimento dell’atto, ti assistiamo nel reperire copia dell’atto notarile o della dichiarazione di successione con relativa voltura e trascrizione dell’accettazione tacita al rogito — Immobiliare Giancani', 'confident_close');
    } else if (q.includes('urbanist') || q.includes('abus') || q.includes('verand') || q.includes('sanator') || q.includes('agibilit') || q.includes('comune')) {
      currentMode = 'documenti';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'documenti'));
      window.selectSellerTopic(2, true);
      speakSellerText('In caso di dubbi urbanistici o piccole difformità interne, tramite accesso agli atti in Comune verifichiamo licenze, concessioni o sanatorie e valutiamo subito con il tecnico la pratica CILA o SCIA prima di andare sul mercato — Immobiliare Giancani', 'explain_points');
    } else if (q.includes('mutu') || q.includes('ipotec') || q.includes('condomin') || q.includes('spese')) {
      currentMode = 'documenti';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'documenti'));
      window.selectSellerTopic(5, true);
      speakSellerText('Puoi vendere casa anche con un mutuo ancora attivo! Chiediamo il conteggio estintivo alla tua banca per estinguerlo contestualmente dal notaio, insieme alla liberatoria spese dell’amministratore di condominio — Immobiliare Giancani', 'welcome_open');
    } else if (q.includes('valut') || q.includes('stima') || q.includes('quanto vale') || q.includes('prezz')) {
      currentMode = 'servizi';
      ['documenti', 'servizi', 'checklist'].forEach(m => document.getElementById('tab-btn-' + m)?.classList.toggle('active', m === 'servizi'));
      window.selectSellerTopic(0, true);
      speakSellerText('Effettuiamo un sopralluogo gratuito per stimare con precisione i metri quadri e il più alto valore reale di mercato del tuo immobile a Favara e provincia. Chiamaci al 3201667156 — Immobiliare Giancani', 'arms_raised');
    } else if (q.includes('unicredit') || q.includes('re service') || q.includes('unicreditres') || q.includes('subito') || q.includes('cookie')) {
      currentMode = 'servizi';
      window.selectSellerTopic(4, true);
    } else if (q.includes('portali') || q.includes('europ') || q.includes('mond') || q.includes('estero') || q.includes('spagna') || q.includes('germania') || q.includes('dubai') || q.includes('america') || q.includes('francia')) {
      currentMode = 'servizi';
      window.selectSellerTopic(3, true);
      window.openPortalsModal('all');
    } else if (q.includes('tour') || q.includes('360') || q.includes('foto') || q.includes('cartell')) {
      currentMode = 'servizi';
      window.selectSellerTopic(1, true);
    } else if (q.includes('report') || q.includes('sede') || q.includes('telefon') || q.includes('orari')) {
      currentMode = 'servizi';
      window.selectSellerTopic(5, true);
    } else if (q.includes('chi siete') || q.includes('ciao') || q.includes('benvenut') || q.includes('mappamondo')) {
      window.switchSellerTab('benvenuto');
    } else if (q.includes('serviz') || q.includes('agenzi') || q.includes('cosa fate') || q.includes('pubblic')) {
      window.switchSellerTab('servizi');
    } else {
      speakSellerText('Grazie per la tua domanda! In Agenzia Immobiliare Giancani controlliamo preventivamente tutti i documenti della tua casa, presentiamo l’immobile su quarantanove portali in trentotto Paesi nel mondo e seguiamo acquirenti qualificati fino al rogito. Chiamaci al 3201667156 — Immobiliare Giancani', 'welcome_open');
    }
  };

  window.VENDITORI_SHARED_CORE = {
    version: '2026.12.06-instant-voice-xml-v6',
    variant: VIEW_CFG.variant,
    documentCount: DOCUMENTI_VENDITA.length,
    serviceCount: SERVIZI_GIANCANI.length,
    worldCountriesCount: worldCountries.length,
    worldPortalsCount: NET_STATS_INIT.portalsCount,
    portaliStruttura: PORTALI_IMMOBILIARI_LISTA
  };

  function unlockOnInteraction(ev) {
    const wasUnlocked = sellerAudioUnlocked;
    const isControlClick = !!(ev && ev.target && ev.target.closest && ev.target.closest('#seller-audio-btn, .topic-chip, .nav-round-btn, .mode-tab-btn, #seller-audio-unlock-pill, .welcome-choice-card, #btn-open-portals-explorer, #world-live-spotlight, .agency-flag-pin, .subdoc-cta-pill, .wp-filter-btn, .wp-close-btn, .innov-pill'));
    if (!isControlClick && pendingBlockedClip && resumeBlockedVoiceSync()) return;
    unlockSellerMasterAudio();
    if (!wasUnlocked && !isControlClick && !isSpeaking && !audioMuted) {
      if (currentMode === 'benvenuto') {
        const g = getDynamicGreetingInfo();
        speakSellerText(g.speech, 'welcome_open', null, g.audioKey);
      } else if (currentMode !== 'checklist') {
        window.selectSellerTopic(currentIdx, false);
      }
    }
  }
  document.addEventListener('click', unlockOnInteraction, { capture: true, passive: true });
  document.addEventListener('touchstart', unlockOnInteraction, { capture: true, passive: true });

  // Rotazione morbida dei temi chiari e vivaci ogni 14 secondi
  const TEMI = ['blu', 'verde', 'turchese', 'oro', 'porpora', 'tramonto', 'rosso'];
  let tIdx = 0;
  setInterval(function() {
    tIdx = (tIdx + 1) % TEMI.length;
    TEMI.forEach(t => document.body.classList.remove('tema-' + t));
    document.body.classList.add('tema-' + TEMI[tIdx]);
  }, 14000);

  // ═══════════════════════════════════════════════════════════════════════════
  // 🕴️ INIZIALIZZAZIONE AVATAR ANTONIO A FIGURA INTERA CON 8 POSE COORDINATE
  // ═══════════════════════════════════════════════════════════════════════════
  function initSellerAvatar(retryCount) {
    if (typeof AntonioFluidRenderer === 'undefined') {
      if ((retryCount || 0) < 60) setTimeout(function() { initSellerAvatar((retryCount || 0) + 1); }, 100);
      return;
    }
    const canvas = document.getElementById('seller-antonio-canvas');
    if (!canvas) return;
    const renderer = new AntonioFluidRenderer(canvas, { width: 768, height: 1376 });
    renderer.setArmSwingScale(VIEW_CFG.armSwingScale);
    renderer.setElbowBendScale(VIEW_CFG.elbowBendScale);
    renderer.updateFacingFromStageX(VIEW_CFG.facingX);

    const suit = (typeof window.calcolaColoreAbitoDiretta === 'function') ? window.calcolaColoreAbitoDiretta() : 'navy';
    ['standing', 'walking', 'arms_raised', 'gesturing'].forEach(function(pose) {
      const url = (typeof window.getAssetAntonioGiancani === 'function')
        ? window.getAssetAntonioGiancani(pose, suit)
        : ('assets/antonio_' + pose + '_' + suit + '.webp');
      renderer.loadPoseSource(pose, url);
    });

    let lastTs = 0;
    let lastPoseCycle = 0;
    let wasSpk = false;

    function tickSeller(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      if (isSpeaking && !wasSpk) {
        lastPoseCycle = ts;
        renderer.setPose('welcome_open', 1.35);
      } else if (!isSpeaking && wasSpk) {
        renderer.setPose('neutral_poise', 1.45);
      } else if (isSpeaking && (ts - lastPoseCycle > 3600)) {
        lastPoseCycle = ts;
        if (typeof renderer.nextExpressivePose === 'function') {
          renderer.nextExpressivePose();
        }
      }
      wasSpk = isSpeaking;

      const t = ts * 0.001;
      renderer.setBehavioralState({
        isSpeaking: isSpeaking,
        speechEnergy: isSpeaking ? 0.80 : 0.08,
        mouthOpen: isSpeaking ? Math.max(0.08, Math.min(0.88, 0.42 + Math.sin(t * 14.2) * 0.34 + Math.sin(t * 22.5) * 0.18)) : 0,
        mouthWidth: isSpeaking ? (0.95 + Math.sin(t * 7.4) * 0.10) : 1.0,
        isWalking: false,
        walkPhase: 0
      });
      renderer.update(dt);
      renderer.render();
      requestAnimationFrame(tickSeller);
    }

    requestAnimationFrame(tickSeller);
    window._sellerRenderer = renderer;
  }

  function bootSellerBroadcast() {
    try { if (window.speechSynthesis) window.speechSynthesis.getVoices(); } catch(e) {}
    initSellerAvatar();
    renderChecklist();
    window.switchSellerTab('benvenuto', false);
    setTimeout(function() {
      ['doc_0.mp3', 'srv_0.mp3', 'innov_0.mp3'].forEach(function(fn) {
        try { fetch('venditori_audio/' + fn, { cache: 'force-cache' }).catch(function(){}); } catch(e) {}
      });
    }, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSellerBroadcast);
  } else {
    bootSellerBroadcast();
  }
})();
