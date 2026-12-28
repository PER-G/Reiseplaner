/* ============================================================
   Reiseführer Paris · Ein verlängertes Wochenende (Tag 1–4)
   Drei Generationen unterwegs – im entspannten Tempo
   ============================================================ */

/* Ausgangspunkt: Ankunftsbahnhof Gare de l'Est (Hotel noch offen) */
const BASES = {
  gare: { name: "Gare de l'Est", hint: "an der Gare de l'Est", mapsName: "Gare de l'Est, Paris", lat: 48.8768, lng: 2.3590 },
};

/* Kinderwagen- und Treppenhinweise */
const STROLLER = {
  yes:     { label: "Kinderwagen ok",    emoji: "🛒", cls: "stroller-yes" },
  careful: { label: "Pflaster/Steigung", emoji: "⚠",  cls: "stroller-careful" },
  no:      { label: "Treppen – Trage",   emoji: "🤱", cls: "stroller-no" },
};

/* Generisches SVG-Bild für Essen & Trinken */
const FOOD_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f3e7ec"/>
        <stop offset="1" stop-color="#d9bccb"/>
      </linearGradient>
    </defs>
    <rect width="320" height="200" fill="url(#g)"/>
    <g transform="translate(160 100)" fill="none" stroke="#6b2d52" stroke-width="3" stroke-linecap="round">
      <circle r="42" fill="#fdf8fa"/>
      <circle r="30" stroke-width="2"/>
      <path d="M -55 0 L -42 0 M -50 -10 L -50 10 M -47 -10 L -47 10 M -44 -10 L -44 10"/>
      <path d="M 55 0 L 42 0 M 49 -10 Q 60 -5 60 10"/>
    </g>
    <text x="160" y="170" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="20" fill="#6b2d52">Bon appétit</text>
  </svg>`);

/* Bilder (Wikimedia Commons) */
const W = "https://upload.wikimedia.org/wikipedia/commons/";
const IMG = {
  saintechapelle: W + "7/70/Sainte_Chapelle_-_Upper_level_1.jpg",
  notredame: W + "thumb/f/f7/Notre-Dame_de_Paris%2C_4_October_2017.jpg/1280px-Notre-Dame_de_Paris%2C_4_October_2017.jpg",
  ilestlouis: W + "thumb/4/4b/Le_quai_de_B%C3%A9thune_dans_l%27%C3%AEle_St_Louis%2C_le_pont_de_la_Tournelle_et_la_Seine.jpg/1280px-Le_quai_de_B%C3%A9thune_dans_l%27%C3%AEle_St_Louis%2C_le_pont_de_la_Tournelle_et_la_Seine.jpg",
  vertgalant: W + "thumb/2/28/Le_Vert_galant.jpg/1280px-Le_Vert_galant.jpg",
  bateau: W + "1/1f/Bateau_mouche_jnl_4.jpg",
  pontneuf: W + "e/e4/Pont_Neuf_Paris.jpg",
  louvre: W + "thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/1280px-Louvre_Museum_Wikimedia_Commons.jpg",
  tuileries: W + "thumb/4/43/Crowd_in_the_Jardin_des_Tuileries%2C_Paris_July_2014.jpg/1280px-Crowd_in_the_Jardin_des_Tuileries%2C_Paris_July_2014.jpg",
  seerosen: W + "thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/1280px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
  concorde: W + "thumb/f/fa/Place_de_la_Concorde_from_the_Eiffel_Tower%2C_Paris_April_2011.jpg/1280px-Place_de_la_Concorde_from_the_Eiffel_Tower%2C_Paris_April_2011.jpg",
  champs: W + "thumb/6/6d/Avenue_des_Champs-%C3%89lys%C3%A9es_July_24%2C_2009_N1.jpg/1280px-Avenue_des_Champs-%C3%89lys%C3%A9es_July_24%2C_2009_N1.jpg",
  arc: W + "thumb/7/79/Arc_de_Triomphe%2C_Paris_21_October_2010.jpg/1280px-Arc_de_Triomphe%2C_Paris_21_October_2010.jpg",
  trocadero: W + "thumb/8/89/Trocadero_2016_%284%29.jpg/1280px-Trocadero_2016_%284%29.jpg",
  eiffel: W + "thumb/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg/1280px-Tour_Eiffel_Wikimedia_Commons.jpg",
  champdemars: W + "thumb/2/29/MG-Paris-Champ_de_Mars.jpg/1280px-MG-Paris-Champ_de_Mars.jpg",
  invalides: W + "thumb/1/12/H%C3%B4tel_des_Invalides_from_the_Eiffel_Tower%2C_23_July_2009.jpg/1280px-H%C3%B4tel_des_Invalides_from_the_Eiffel_Tower%2C_23_July_2009.jpg",
  alexandre: W + "thumb/a/a9/Pont_Alexandre_III_depuis_pont_de_la_Concorde_Paris.jpg/1280px-Pont_Alexandre_III_depuis_pont_de_la_Concorde_Paris.jpg",
  orsay: W + "thumb/7/7c/Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg/1280px-Mus%C3%A9e_d%27Orsay%2C_North-West_view%2C_Paris_7e_140402.jpg",
  stgermain: W + "thumb/3/39/Abbaye_de_Saint-Germain-des-Pr%C3%A9s_140131_1.jpg/1280px-Abbaye_de_Saint-Germain-des-Pr%C3%A9s_140131_1.jpg",
  sacrecoeur: W + "b/bf/Sacre-coeur-paris.jpg",
  tertre: W + "thumb/2/24/Place_du_Tertre%2C_Paris_2010.jpg/1280px-Place_du_Tertre%2C_Paris_2010.jpg",
  abreuvoir: W + "thumb/5/5b/4_Rue_de_l%27Abreuvoir%2C_Paris_19_September_2019.jpg/1280px-4_Rue_de_l%27Abreuvoir%2C_Paris_19_September_2019.jpg",
  lafayette: W + "thumb/5/5f/Cupola_of_Galeries_Lafayette_Haussmann_Paris_003.jpg/1280px-Cupola_of_Galeries_Lafayette_Haussmann_Paris_003.jpg",
  garnier: W + "d/dc/Paris_Opera_full_frontal_architecture%2C_May_2009.jpg",
};

/* ============================================================
   TAGE
   Felder je Station: name, mapsName, desc, image, lat, lng,
     stroller, transit, viewpoint, time, badges, ticketUrl, inRoute
   Je Tag: base (Schlüssel aus BASES), route { fromBase, mode }
   ============================================================ */
const ZONES = [
  /* ---------------------------------------------------------- */
  {
    id: "tag1",
    tag: "Tag 1 · Ankunft",
    title: "Île de la Cité & Abendfahrt auf der Seine",
    summary: "Ankommen, Koffer abstellen und mitten ins alte Paris: Sainte-Chapelle, Notre-Dame, ein Eis auf der Île Saint-Louis – und zum Abschluss eine Stunde mit dem Boot über die Seine.",
    walkFromHotel: "Metro 4 oder Bus ab Gare de l'Est, dann alles zu Fuß",
    image: IMG.notredame,
    base: "gare",
    noteLabel: "🚆 Anreise &amp; Ankommen",
    transportNote: "Der <strong>TGV/ICE ab Stuttgart</strong> fährt ohne Umsteigen in gut drei Stunden zur <strong>Gare de l'Est</strong>. Mit Zug gegen Mittag bleibt ein entspannter Nachmittag. Zuerst die Koffer ins Hotel, dann auf die Île de la Cité: Die <strong>Metro 4</strong> fährt ab Gare de l'Est direkt bis <em>Cité</em> (ca. 15 Min.) – die Station hat allerdings viele Stufen. Mit Kinderwagen oder müden Beinen ist ein <strong>Taxi</strong> (ca. 15 Min.) oder der <strong>Bus 38</strong> bis <em>Châtelet</em> bequemer. Auf der Insel ist dann alles eben und zu Fuß erreichbar. Die Bootsfahrt startet direkt an der Inselspitze – am schönsten zum Sonnenuntergang.",
    route: { fromBase: true, mode: "transit" },
    sights: [
      {
        name: "Sainte-Chapelle",
        mapsName: "Sainte-Chapelle, 10 Boulevard du Palais, Paris",
        desc: "Die gotische Palastkapelle ist innen fast nur aus Glas: 15 Fenster, jedes rund 15 Meter hoch. Bei Sonne der schönste Raum von Paris. In die Oberkapelle führt eine enge Wendeltreppe – den Kinderwagen unten lassen.",
        image: IMG.saintechapelle,
        lat: 48.8554, lng: 2.3450,
        stroller: "no",
        time: "ca. 14:30",
        transit: "Metro 4 Cité",
        badges: ["Zeitfenster-Ticket", "Wendeltreppe", "Unter 18 frei"],
        ticketUrl: "https://www.sainte-chapelle.fr/en/",
      },
      {
        name: "Notre-Dame de Paris",
        mapsName: "Cathédrale Notre-Dame de Paris",
        desc: "Seit Dezember 2024 nach dem Brand wieder geöffnet – innen so hell wie seit Jahrhunderten nicht. Der Eintritt ist frei. Mit einem kostenlosen Zeitfenster, das man einige Tage vorher online reserviert, spart ihr die Schlange. Ebenerdig zugänglich.",
        image: IMG.notredame,
        lat: 48.8530, lng: 2.3499,
        stroller: "yes",
        time: "ca. 15:30",
        badges: ["Eintritt frei", "Gratis-Zeitfenster reservieren", "Ebenerdig"],
        ticketUrl: "https://www.notredamedeparis.fr/en/",
      },
      {
        name: "Île Saint-Louis",
        mapsName: "Île Saint-Louis, Paris",
        desc: "Über eine kleine Fußgängerbrücke geht es auf die ruhige Nachbarinsel: Stadthäuser aus dem 17. Jahrhundert, kleine Läden und das berühmteste Eis der Stadt bei Berthillon. Ein Spaziergang am Quai mit Blick auf die Rückseite von Notre-Dame.",
        image: IMG.ilestlouis,
        lat: 48.8516, lng: 2.3564,
        stroller: "yes",
        viewpoint: true,
        time: "ca. 16:30",
        badges: ["Eis bei Berthillon", "Ruhig", "Kostenlos"],
      },
      {
        name: "Pont Neuf & Square du Vert-Galant",
        mapsName: "Square du Vert-Galant, Paris",
        desc: "Die älteste Brücke von Paris (1607) und darunter der kleine Park an der Spitze der Île de la Cité – fast auf Höhe des Wassers, mit Bänken und Blick flussabwärts. Ein schöner Platz zum Ausruhen vor der Bootsfahrt. Zum Park führen Treppen.",
        image: IMG.vertgalant,
        lat: 48.8576, lng: 2.3401,
        stroller: "careful",
        viewpoint: true,
        time: "ca. 18:00",
        badges: ["Bänke am Wasser", "Treppe zum Park", "Kostenlos"],
      },
      {
        name: "Seine-Bootsfahrt",
        mapsName: "Vedettes du Pont Neuf, Square du Vert-Galant, Paris",
        desc: "Eine Stunde auf der Seine vorbei an Louvre, Orsay, Eiffelturm und Notre-Dame – im Sitzen, ohne Laufen, und doch sieht man fast alles. Die <strong>Vedettes du Pont Neuf</strong> legen direkt am Square du Vert-Galant ab. Am schönsten in der Abendsonne.",
        image: IMG.bateau,
        lat: 48.8578, lng: 2.3397,
        stroller: "careful",
        time: "ca. 19:00 · 1 Std.",
        badges: ["Ideal für Oma & Opa", "Abendlicht", "Kinder unter 4 frei"],
        ticketUrl: "https://www.vedettesdupontneuf.com/en/",
        inRoute: false,
      },
    ],
    restaurants: [
      {
        name: "Berthillon",
        mapsName: "Berthillon, 29-31 Rue Saint-Louis en l'Île, Paris",
        desc: "Familien-Eismacherei seit 1954 auf der Île Saint-Louis. Sorbets aus frischen Früchten, Karamell mit gesalzener Butter. Montags und dienstags geschlossen – dann verkaufen Cafés ringsum Berthillon-Eis.",
        lat: 48.8517, lng: 2.3567,
        price: "3–8 € / Kugeln",
        badges: ["Institution", "Mo & Di zu"],
      },
      {
        name: "Breizh Café (Odéon)",
        mapsName: "Breizh Café Odéon, Paris",
        desc: "Bretonische Galettes aus Buchweizenmehl – von Natur aus glutenfrei – und süße Crêpes. Unkompliziert, schnell und für alle Generationen etwas dabei. Am Abend reservieren.",
        lat: 48.8516, lng: 2.3389,
        price: "12–20 € / Galette",
        badges: ["Glutenfrei möglich", "Buchweizen-Galettes", "Reservieren"],
      },
      {
        name: "Le Procope",
        mapsName: "Le Procope, 13 Rue de l'Ancienne Comédie, Paris",
        desc: "Das älteste Café von Paris (1686) – hier saßen Voltaire, Rousseau und Benjamin Franklin. Heute ein klassisches Restaurant mit Coq au vin und Zwiebelsuppe zwischen alten Spiegeln. Gut für ein festliches erstes Abendessen.",
        lat: 48.8530, lng: 2.3388,
        price: "20–35 € / Hauptgericht",
        badges: ["Seit 1686", "Französische Klassiker", "Reservieren"],
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    id: "tag2",
    tag: "Tag 2 · Kunst & Prachtachse",
    title: "Louvre, Tuilerien & Champs-Élysées",
    summary: "Morgens in den Louvre zur Mona Lisa, mittags Pause in den Tuilerien, nachmittags Monets Seerosen – und dann die große Achse entlang bis zum Arc de Triomphe.",
    walkFromHotel: "Metro 1/7 bis Palais Royal, danach zu Fuß oder Bus 73",
    image: IMG.louvre,
    base: "gare",
    transportNote: "<strong>Achtung: Der Louvre und die Orangerie haben dienstags geschlossen</strong> – diesen Tag also nicht auf einen Dienstag legen. Ab Gare de l'Est fährt die <strong>Metro 7</strong> direkt bis <em>Palais Royal–Musée du Louvre</em>. Für den Louvre ein <strong>Zeitfenster-Ticket</strong> vorab buchen und den Eingang unter der Pyramide oder am Carrousel nehmen. Danach ist alles eine gerade Linie: Tuilerien → Concorde → Champs-Élysées → Arc de Triomphe, rund 4 km eben. Wer nicht die ganze Strecke laufen möchte: Der <strong>Bus 73</strong> fährt von der Concorde die Champs-Élysées hinauf (niederflurig, mit Rampe).",
    route: { fromBase: false, mode: "walking" },
    sights: [
      {
        name: "Louvre",
        mapsName: "Musée du Louvre, Paris",
        desc: "Das größte Kunstmuseum der Welt: Mona Lisa, Venus von Milo, Nike von Samothrake. Nehmt euch zwei bis drei Stunden und ein paar Höhepunkte vor statt alles. Aufzüge gibt es, Kinderwagen sind erlaubt; Sitzbänke findet ihr in fast jedem Saal.",
        image: IMG.louvre,
        lat: 48.8606, lng: 2.3376,
        stroller: "yes",
        time: "ab 09:00",
        transit: "Metro 1/7 Palais Royal",
        badges: ["Zeitfenster vorab buchen", "Dienstags zu", "Unter 18 frei", "Aufzüge"],
        ticketUrl: "https://www.louvre.fr/en/visit",
      },
      {
        name: "Jardin des Tuileries",
        mapsName: "Jardin des Tuileries, Paris",
        desc: "Der Schlossgarten zwischen Louvre und Concorde: Wasserbecken mit den typischen grünen Stühlen, Statuen, Karussell und Spielplatz. Die richtige Mittagspause nach dem Museum. Die Wege sind aus Kies.",
        image: IMG.tuileries,
        lat: 48.8635, lng: 2.3265,
        stroller: "careful",
        time: "ca. 12:30",
        badges: ["Stühle am Wasser", "Spielplatz", "Kies"],
      },
      {
        name: "Musée de l'Orangerie",
        mapsName: "Musée de l'Orangerie, Jardin des Tuileries, Paris",
        desc: "Ein kleines Museum am Ende der Tuilerien mit einem großen Erlebnis: Monets <strong>Seerosen</strong> rundum an den Wänden zweier ovaler Säle, im Tageslicht von oben. In einer Stunde gut zu schaffen – ein ruhiger Gegenpol zum Louvre. Optional, wenn alle noch Lust haben.",
        image: IMG.seerosen,
        lat: 48.8638, lng: 2.3226,
        stroller: "yes",
        time: "ca. 14:00 · optional",
        badges: ["Monets Seerosen", "Dienstags zu", "Ca. 1 Std."],
        ticketUrl: "https://www.musee-orangerie.fr/en",
      },
      {
        name: "Place de la Concorde",
        mapsName: "Place de la Concorde, Paris",
        desc: "Der größte Platz von Paris mit dem über 3.000 Jahre alten Obelisken aus Luxor und zwei Prunkbrunnen. Hier stand während der Revolution die Guillotine. Ringsum viel Verkehr – an den Ampeln queren.",
        image: IMG.concorde,
        lat: 48.8656, lng: 2.3212,
        stroller: "yes",
        time: "ca. 15:15",
        badges: ["Kostenlos", "Viel Verkehr"],
      },
      {
        name: "Champs-Élysées",
        mapsName: "Avenue des Champs-Élysées, Paris",
        desc: "Die berühmte Prachtstraße steigt auf 1,9 Kilometern sanft zum Arc de Triomphe an. Breite Gehwege, Cafés und Läden. Der Bus 73 fährt parallel, falls die Beine müde werden.",
        image: IMG.champs,
        lat: 48.8698, lng: 2.3078,
        stroller: "yes",
        time: "ca. 15:45",
        transit: "Bus 73 als Abkürzung",
        badges: ["Breite Gehwege", "Leicht bergauf"],
      },
      {
        name: "Arc de Triomphe",
        mapsName: "Arc de Triomphe, Paris",
        desc: "Napoleons Triumphbogen über dem Grab des Unbekannten Soldaten. Zugang nur durch die Unterführung, niemals über den Kreisverkehr. Auf die Dachterrasse führen 284 Stufen; wer nicht steigen möchte, genießt den Blick die Champs-Élysées hinunter von unten.",
        image: IMG.arc,
        lat: 48.8738, lng: 2.2950,
        stroller: "no",
        viewpoint: true,
        time: "ca. 17:00",
        transit: "Metro 1 Charles de Gaulle–Étoile",
        badges: ["Oben: 284 Stufen", "Unterführung nutzen", "Flamme 18:30 Uhr"],
        ticketUrl: "https://www.paris-arc-de-triomphe.fr/en/",
      },
    ],
    restaurants: [
      {
        name: "Angelina",
        mapsName: "Angelina, 226 Rue de Rivoli, Paris",
        desc: "Salon de thé von 1903 unter den Arkaden der Rue de Rivoli, berühmt für die dicke heiße Schokolade und den Mont-Blanc-Kuchen. Belle-Époque-Ambiente – genau richtig für eine Kaffeepause mit Oma und Opa.",
        lat: 48.8651, lng: 2.3285,
        price: "10–20 € / Gedeck",
        badges: ["Seit 1903", "Oft Schlange"],
      },
      {
        name: "Café Marly",
        mapsName: "Café Marly, 93 Rue de Rivoli, Paris",
        desc: "Unter den Arkaden des Louvre mit Blick auf die Glaspyramide. Gehoben, aber die Lage ist einmalig – auch nur für einen Kaffee nach dem Museum.",
        lat: 48.8617, lng: 2.3355,
        price: "18–32 € / Gericht",
        badges: ["Blick auf die Pyramide"],
      },
      {
        name: "Cojean",
        mapsName: "Cojean, Rue de Rivoli, Paris",
        desc: "Pariser Kette für leichte, frische Küche: Suppen, Salate, Bowls und Säfte. Allergene sind gekennzeichnet, es gibt glutenfreie Gerichte. Schnell und unkompliziert zum Mitnehmen in die Tuilerien.",
        lat: 48.8640, lng: 2.3330,
        price: "9–15 € / Gericht",
        badges: ["Gesund", "Glutenfrei möglich", "Zum Mitnehmen"],
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    id: "tag3",
    tag: "Tag 3 · Eiffelturm & Seine-Ufer",
    title: "Eiffelturm, Invalides, Orsay & Saint-Germain",
    summary: "Der große Turm-Tag: Morgens der berühmte Blick vom Trocadéro, dann hinauf auf den Eiffelturm, Picknick auf dem Marsfeld – und am Nachmittag die Impressionisten im Musée d'Orsay.",
    walkFromHotel: "Metro 6/9 bis Trocadéro, dann zu Fuß oder Batobus",
    image: IMG.eiffel,
    base: "gare",
    transportNote: "<strong>Achtung: Das Musée d'Orsay hat montags geschlossen.</strong> Zum Trocadéro mit der <strong>Metro</strong> (ab Gare de l'Est Linie 4 und dann 9, ca. 30 Min.) oder mit dem Taxi. Von dort ist alles ein Spaziergang am linken Seineufer, rund 5 km mit vielen Pausen. Bequeme Alternative: Das <strong>Batobus</strong>-Schiff (Hop-on-Hop-off, Tagesticket) hält am Eiffelturm, am Musée d'Orsay und in Saint-Germain – so wird der Weg zur zweiten Bootsfahrt. <strong>Eiffelturm-Tickets</strong> gibt es rund 60 Tage im Voraus und sie sind schnell weg.",
    route: { fromBase: false, mode: "walking" },
    sights: [
      {
        name: "Trocadéro",
        mapsName: "Place du Trocadéro, Paris",
        desc: "Von der Terrasse des Palais de Chaillot habt ihr den berühmtesten Blick auf den Eiffelturm – das Familienfoto der Reise. Morgens ist es hier noch ruhig.",
        image: IMG.trocadero,
        lat: 48.8619, lng: 2.2886,
        stroller: "yes",
        viewpoint: true,
        time: "ca. 09:30",
        transit: "Metro 6/9 Trocadéro",
        badges: ["Bester Turm-Blick", "Familienfoto", "Kostenlos"],
      },
      {
        name: "Eiffelturm",
        mapsName: "Tour Eiffel, Paris",
        desc: "Das Wahrzeichen von Paris. Aufzüge fahren bis zur 2. Etage und weiter zur Spitze – niemand muss Treppen steigen. Der Kinderwagen darf bis zur 2. Etage mit. Tickets mit Uhrzeit unbedingt vorab buchen.",
        image: IMG.eiffel,
        lat: 48.8584, lng: 2.2945,
        stroller: "careful",
        viewpoint: true,
        time: "ca. 10:30",
        badges: ["Tickets vorab!", "Aufzug bis zur Spitze", "Unter 4 frei"],
        ticketUrl: "https://www.toureiffel.paris/en/rates-opening-times",
      },
      {
        name: "Champ de Mars",
        mapsName: "Champ de Mars, Paris",
        desc: "Die große Rasenfläche zu Füßen des Turms – hier picknicken die Pariser. Im Frühling blühen rund um den Turm die Zierkirschen. Ebene Wege, Bänke und Spielplätze am Rand.",
        image: IMG.champdemars,
        lat: 48.8556, lng: 2.2986,
        stroller: "yes",
        time: "ca. 12:30",
        badges: ["Picknick", "Spielplätze", "Kostenlos"],
      },
      {
        name: "Les Invalides",
        mapsName: "Hôtel des Invalides, Paris",
        desc: "Ludwig XIV. ließ den Komplex für Kriegsveteranen bauen; unter der goldenen Kuppel liegt Napoleon begraben. Von außen über die große Esplanade ein eindrucksvoller Anblick, innen das Armeemuseum.",
        image: IMG.invalides,
        lat: 48.8550, lng: 2.3125,
        stroller: "yes",
        time: "ca. 14:00",
        transit: "Metro 8 Invalides",
        badges: ["Napoleons Grab", "Außen kostenlos", "Unter 18 frei"],
        ticketUrl: "https://www.musee-armee.fr/en/",
      },
      {
        name: "Pont Alexandre III",
        mapsName: "Pont Alexandre III, Paris",
        desc: "Die prächtigste Brücke von Paris mit goldenen Flügelpferden und Jugendstil-Laternen, gebaut zur Weltausstellung 1900. Von der Mitte reicht der Blick zum Eiffelturm, zum Grand Palais und zu den Invalides.",
        image: IMG.alexandre,
        lat: 48.8639, lng: 2.3136,
        stroller: "yes",
        viewpoint: true,
        time: "ca. 14:45",
        badges: ["Fotospot", "Kostenlos"],
      },
      {
        name: "Musée d'Orsay",
        mapsName: "Musée d'Orsay, Paris",
        desc: "Die Impressionisten in einem prachtvollen alten Bahnhof: Monet, Renoir, Degas, Van Gogh. Übersichtlicher als der Louvre und mit Aufzügen gut zugänglich. Hinter der großen Uhr im 5. Stock gibt es ein Café mit Blick über die Seine bis Montmartre.",
        image: IMG.orsay,
        lat: 48.8600, lng: 2.3266,
        stroller: "yes",
        time: "ca. 15:30–17:30",
        transit: "RER C Musée d'Orsay",
        badges: ["Impressionisten", "Montags zu", "Unter 18 frei", "Aufzüge"],
        ticketUrl: "https://www.musee-orsay.fr/en/visit/admission-and-opening-times",
      },
      {
        name: "Saint-Germain-des-Prés",
        mapsName: "Église de Saint-Germain-des-Prés, Paris",
        desc: "Die älteste Kirche von Paris und das Viertel der Literatencafés, Buchläden und Galerien. Zum Tagesausklang ein Glas auf der Terrasse des Café de Flore oder der Deux Magots – Pariser Lebensart pur.",
        image: IMG.stgermain,
        lat: 48.8539, lng: 2.3338,
        stroller: "yes",
        time: "ab 18:00",
        transit: "Metro 4 Saint-Germain-des-Prés",
        badges: ["Literatencafés", "Kirche frei"],
      },
    ],
    restaurants: [
      {
        name: "Rue Cler",
        mapsName: "Rue Cler, Paris",
        desc: "Fußgängerstraße mit Käse-, Obst- und Feinkostläden, Bäckern und Cafés – zehn Minuten vom Eiffelturm. Hier stellt ihr euch das Picknick fürs Marsfeld zusammen.",
        lat: 48.8560, lng: 2.3060,
        price: "5–15 € / Picknick",
        badges: ["Picknick einkaufen", "Montags teils zu"],
      },
      {
        name: "Copains",
        mapsName: "Copains boulangerie sans gluten, Paris 6e",
        desc: "Komplett glutenfreie Bäckerei in Saint-Germain: Brot, Croissants, Kuchen und Kekse ohne Kontaminationsrisiko. Gut für ein Croissant, das wirklich alle essen können.",
        lat: 48.8524, lng: 2.3350,
        price: "3–8 € / Stück",
        badges: ["Glutenfrei", "100 % GF-Betrieb"],
      },
      {
        name: "Café de Flore",
        mapsName: "Café de Flore, 172 Boulevard Saint-Germain, Paris",
        desc: "Das legendäre Café, in dem Sartre und Simone de Beauvoir schrieben. Nicht günstig, aber ein Stück Pariser Geschichte – nebenan die ebenso berühmten Deux Magots.",
        lat: 48.8541, lng: 2.3326,
        price: "8–25 € / Gedeck",
        badges: ["Institution", "Terrasse"],
      },
    ],
  },

  /* ---------------------------------------------------------- */
  {
    id: "tag4",
    tag: "Tag 4 · Montmartre & Abschied",
    title: "Montmartre, Galeries Lafayette & Heimreise",
    summary: "Mit der Standseilbahn hinauf zur Sacré-Cœur und dem schönsten Blick über Paris, durch das alte Künstlerdorf – und zum Abschied über die Dächer von der Terrasse der Galeries Lafayette.",
    walkFromHotel: "Metro 2 bis Anvers, Standseilbahn hinauf",
    image: IMG.sacrecoeur,
    base: "gare",
    noteLabel: "🚆 Montmartre &amp; Heimreise",
    transportNote: "Die <strong>Metro 2</strong> (ab <em>La Chapelle</em> bei der Gare du Nord bzw. Gare de l'Est) bringt euch nach <em>Anvers</em>. Von dort fährt die <strong>Standseilbahn (Funiculaire)</strong> mit einem normalen Metro-Ticket hinauf und erspart 222 Stufen. Montmartre ist steil und hat Kopfsteinpflaster – gutes Schuhwerk und Pausen einplanen. Mittags mit der Metro oder dem Taxi zu den Galeries Lafayette (ca. 15 Min.). Zur <strong>Gare de l'Est</strong> sind es von dort rund 15 Minuten mit dem Taxi; für den Zug lieber eine Stunde Puffer einplanen.",
    route: { fromBase: true, mode: "transit" },
    sights: [
      {
        name: "Sacré-Cœur",
        mapsName: "Basilique du Sacré-Cœur de Montmartre, Paris",
        desc: "Die weiße Basilika auf dem höchsten Hügel der Stadt. Von der Treppe davor liegt euch ganz Paris zu Füßen. Der Eintritt ist frei, innen ebenerdig. Morgens ist es noch ruhig.",
        image: IMG.sacrecoeur,
        lat: 48.8867, lng: 2.3431,
        stroller: "careful",
        viewpoint: true,
        time: "ca. 09:30",
        transit: "Metro 2 Anvers + Funiculaire",
        badges: ["Eintritt frei", "Standseilbahn statt Stufen"],
        ticketUrl: "https://www.sacre-coeur-montmartre.com/english/",
      },
      {
        name: "Place du Tertre",
        mapsName: "Place du Tertre, Paris",
        desc: "Der alte Dorfplatz von Montmartre voller Porträtmaler und Cafés – hier arbeiteten einst Picasso und Utrillo. Ein Porträt von Oma und Opa wäre ein schönes Andenken; den Preis vorher vereinbaren.",
        image: IMG.tertre,
        lat: 48.8865, lng: 2.3407,
        stroller: "careful",
        time: "ca. 10:15",
        badges: ["Porträtmaler", "Kopfsteinpflaster"],
      },
      {
        name: "Rue de l'Abreuvoir & La Maison Rose",
        mapsName: "La Maison Rose, 2 Rue de l'Abreuvoir, Paris",
        desc: "Das rosafarbene Eckhaus, das Utrillo gemalt hat, und die stille Gasse dahinter – das Montmartre der Postkarten. Ein paar Schritte weiter liegt der kleine Weinberg Clos Montmartre.",
        image: IMG.abreuvoir,
        lat: 48.8875, lng: 2.3393,
        stroller: "careful",
        time: "ca. 11:00",
        badges: ["Fotomotiv", "Steil & Pflaster"],
      },
      {
        name: "Galeries Lafayette – Kuppel & Dachterrasse",
        mapsName: "Galeries Lafayette Haussmann, Paris",
        desc: "Unter der Jugendstil-Glaskuppel von 1912 einkaufen oder einfach staunen – und dann mit dem Aufzug auf die kostenlose Dachterrasse mit Rundblick über Oper, Eiffelturm und Sacré-Cœur. Ein würdiger Abschied.",
        image: IMG.lafayette,
        lat: 48.8738, lng: 2.3320,
        stroller: "yes",
        viewpoint: true,
        time: "ca. 12:30",
        transit: "Metro 7/9 Chaussée d'Antin",
        badges: ["Dachterrasse kostenlos", "Aufzüge", "Toiletten"],
      },
      {
        name: "Palais Garnier",
        mapsName: "Palais Garnier, Paris",
        desc: "Das prunkvolle Opernhaus direkt gegenüber. Die Fassade lohnt sich immer; wer noch Zeit hat, besichtigt den goldenen Saal und die große Treppe – das „Phantom der Oper“ lässt grüßen.",
        image: IMG.garnier,
        lat: 48.8720, lng: 2.3316,
        stroller: "yes",
        time: "ca. 13:30 · optional",
        badges: ["Außen jederzeit", "Innen mit Ticket"],
        ticketUrl: "https://www.operadeparis.fr/en/visits/palais-garnier",
      },
    ],
    restaurants: [
      {
        name: "Le Grenier à Pain (Abbesses)",
        mapsName: "Le Grenier à Pain Abbesses, Paris",
        desc: "Mehrfach ausgezeichnete Bäckerei am Fuß von Montmartre – Baguette, Croissants und Tartes. Ideal für Proviant für die Heimreise.",
        lat: 48.8845, lng: 2.3380,
        price: "2–8 € / Stück",
        badges: ["Preisgekrönt", "Proviant"],
      },
      {
        name: "Café des Deux Moulins",
        mapsName: "Café des Deux Moulins, 15 Rue Lepic, Paris",
        desc: "Das Café aus dem Film „Die fabelhafte Welt der Amélie“ – einfache Bistroküche und ein schönes letztes Frühstück in Montmartre.",
        lat: 48.8845, lng: 2.3350,
        price: "10–18 € / Gericht",
        badges: ["Amélie-Kulisse"],
      },
      {
        name: "Crêperie in Montmartre",
        mapsName: "crêperie Montmartre Paris",
        desc: "Herzhafte Galettes aus Buchweizen sind von Natur aus glutenfrei. In Montmartre gibt es mehrere Crêperien – kurz nachfragen, ob auf getrennten Platten gebacken wird.",
        lat: 48.8860, lng: 2.3390,
        price: "10–16 € / Galette",
        badges: ["Glutenfrei möglich", "Nach Kontamination fragen"],
      },
    ],
  },
];

/* ============================================================
   WISSENSWERTES – Schlüssel = Name der Station
   ============================================================ */
const FACTS = {
  "Sainte-Chapelle": {
    text: "König Ludwig IX. ließ die Kapelle 1242–1248 bauen, um die Dornenkrone Christi aufzubewahren, die er für eine enorme Summe erworben hatte. Die Fenster zeigen über 1.100 Szenen aus der Bibel – von der Schöpfung bis zur Ankunft der Reliquien in Paris. Rund zwei Drittel des Glases sind noch original aus dem 13. Jahrhundert.",
    url: "https://de.wikipedia.org/wiki/Sainte-Chapelle_(Paris)",
  },
  "Notre-Dame de Paris": {
    text: "Der Bau begann 1163 und dauerte fast 200 Jahre. Am 15. April 2019 zerstörte ein Brand den Dachstuhl und den Vierungsturm. In nur fünfeinhalb Jahren wurde die Kathedrale originalgetreu wiederaufgebaut und im Dezember 2024 neu eröffnet. Vor dem Portal markiert eine Bronzeplakette den „Point zéro“ – von hier aus werden alle Straßenentfernungen in Frankreich gemessen.",
    url: "https://de.wikipedia.org/wiki/Kathedrale_Notre-Dame_de_Paris",
  },
  "Île Saint-Louis": {
    text: "Bis ins 17. Jahrhundert bestand die Insel aus zwei unbebauten Weideinseln. Ab 1614 wurden sie verbunden und planmäßig mit eleganten Stadthäusern bebaut – deshalb wirkt die Insel bis heute so einheitlich. Die Familie Berthillon verkauft hier seit 1954 ihr Eis, das viele für das beste der Stadt halten.",
    url: "https://de.wikipedia.org/wiki/%C3%8Ele_Saint-Louis",
  },
  "Pont Neuf & Square du Vert-Galant": {
    text: "Trotz ihres Namens („Neue Brücke“) ist der Pont Neuf die älteste erhaltene Brücke von Paris, 1607 eröffnet. Sie war die erste ohne Häuser darauf und mit Gehwegen. Der Park heißt nach dem Spitznamen von König Heinrich IV. – „Vert Galant“, der ewig junge Verehrer –, dessen Reiterstandbild oben auf der Brücke steht.",
    url: "https://de.wikipedia.org/wiki/Pont_Neuf",
  },
  "Seine-Bootsfahrt": {
    text: "Die Seine fließt auf 13 Kilometern durch Paris, und 37 Brücken überspannen sie. Die Ufer zwischen dem Pont de Sully und dem Pont d'Iéna gehören seit 1991 zum UNESCO-Welterbe – vom Boot aus seht ihr fast alle großen Sehenswürdigkeiten der Stadt, ohne einen Schritt zu laufen.",
    url: "https://de.wikipedia.org/wiki/Paris,_Ufer_der_Seine",
  },
  "Louvre": {
    text: "Der Louvre war zuerst eine Festung (um 1190), dann über Jahrhunderte Königsschloss. 1793 wurde er während der Revolution als öffentliches Museum eröffnet. Die Glaspyramide von I. M. Pei kam 1989 dazu und war anfangs heftig umstritten. Die Mona Lisa ist mit 77 × 53 Zentimetern kleiner, als die meisten erwarten.",
    url: "https://de.wikipedia.org/wiki/Louvre",
  },
  "Jardin des Tuileries": {
    text: "Katharina von Medici ließ den Garten 1564 vor ihrem neuen Tuilerienschloss anlegen. Hundert Jahre später gestaltete André Le Nôtre, der Gärtner von Versailles, ihn im barocken Stil um. Das Schloss selbst brannte 1871 während der Pariser Kommune ab – geblieben ist der Garten.",
    url: "https://de.wikipedia.org/wiki/Jardin_des_Tuileries",
  },
  "Musée de l'Orangerie": {
    text: "Das Gebäude wurde 1852 als Winterquartier für die Orangenbäumchen der Tuilerien errichtet. Claude Monet schenkte Frankreich nach dem Ersten Weltkrieg seine großen Seerosen-Bilder als Friedenssymbol. Er bestimmte selbst, wie sie in den ovalen Sälen hängen sollten – eröffnet wurden sie 1927, wenige Monate nach seinem Tod.",
    url: "https://de.wikipedia.org/wiki/Mus%C3%A9e_de_l%E2%80%99Orangerie",
  },
  "Place de la Concorde": {
    text: "Der Obelisk stammt aus dem Tempel von Luxor und ist rund 3.300 Jahre alt. Ägypten schenkte ihn Frankreich; die Überfahrt und Aufstellung dauerten Jahre, 1836 stand er. Auf demselben Platz wurden während der Revolution König Ludwig XVI. und Marie-Antoinette hingerichtet.",
    url: "https://de.wikipedia.org/wiki/Place_de_la_Concorde",
  },
  "Champs-Élysées": {
    text: "Der Name bedeutet „Elysische Felder“ – das Paradies der griechischen Mythologie. Die Avenue ist 1,9 Kilometer lang und rund 70 Meter breit. Hier endet jedes Jahr die Tour de France, und am 14. Juli zieht die große Militärparade zum Nationalfeiertag hinunter.",
    url: "https://de.wikipedia.org/wiki/Avenue_des_Champs-%C3%89lys%C3%A9es",
  },
  "Arc de Triomphe": {
    text: "Napoleon gab den Bogen 1806 nach der Schlacht bei Austerlitz in Auftrag, fertig wurde er erst 1836 – lange nach seinem Sturz. Er ist 50 Meter hoch. Seit 1921 liegt darunter das Grab des Unbekannten Soldaten; jeden Abend um 18:30 Uhr wird die Flamme feierlich neu entzündet.",
    url: "https://de.wikipedia.org/wiki/Arc_de_Triomphe_de_l%E2%80%99%C3%89toile",
  },
  "Trocadéro": {
    text: "Das heutige Palais de Chaillot mit seinen zwei geschwungenen Flügeln entstand für die Weltausstellung 1937. Zwischen den Flügeln liegt die Terrasse, von der aus der Eiffelturm in voller Größe über der Seine steht. In den Gebäuden sind unter anderem ein Architekturmuseum und das Marinemuseum untergebracht.",
    url: "https://de.wikipedia.org/wiki/Palais_de_Chaillot",
  },
  "Eiffelturm": {
    text: "Gustave Eiffels Turm wurde für die Weltausstellung 1889 gebaut und sollte nach 20 Jahren wieder abgerissen werden. Gerettet hat ihn seine Nutzung als Funkturm. Er besteht aus rund 18.000 Eisenteilen und 2,5 Millionen Nieten und wird etwa alle sieben Jahre neu gestrichen – mit rund 60 Tonnen Farbe.",
    url: "https://de.wikipedia.org/wiki/Eiffelturm",
  },
  "Champ de Mars": {
    text: "Das „Marsfeld“ war ursprünglich der Exerzierplatz der Militärschule École Militaire am anderen Ende. 1790 feierten hier Hunderttausende das erste Föderationsfest zum Jahrestag des Sturms auf die Bastille. Später fanden auf dem Gelände mehrere Weltausstellungen statt – eine davon brachte den Eiffelturm.",
    url: "https://de.wikipedia.org/wiki/Champ_de_Mars",
  },
  "Les Invalides": {
    text: "Ludwig XIV. ließ den Invalidendom ab 1670 als Heim für verwundete und alte Soldaten bauen – bis zu 4.000 lebten hier. Die vergoldete Kuppel ist über 100 Meter hoch. Seit 1840 ruhen hier die Gebeine Napoleons, der in einem Sarkophag aus rotem Quarzit unter der Kuppel liegt.",
    url: "https://de.wikipedia.org/wiki/H%C3%B4tel_des_Invalides",
  },
  "Pont Alexandre III": {
    text: "Die Brücke wurde für die Weltausstellung 1900 gebaut und ist nach dem russischen Zaren Alexander III. benannt – als Zeichen der französisch-russischen Freundschaft. Den Grundstein legte 1896 sein Sohn, Zar Nikolaus II. Der stählerne Bogen überspannt die Seine in einem einzigen flachen Schwung, damit der Blick auf die Invalides frei bleibt.",
    url: "https://de.wikipedia.org/wiki/Pont_Alexandre_III",
  },
  "Musée d'Orsay": {
    text: "Das Museum ist ein ehemaliger Bahnhof: Die Gare d'Orsay wurde zur Weltausstellung 1900 eröffnet, doch ihre Bahnsteige waren bald zu kurz für moderne Züge. Statt ihn abzureißen, baute man ihn zum Museum um, das 1986 eröffnete. Die großen Bahnhofsuhren sind erhalten – durch eine davon schaut man vom Café aus auf Paris.",
    url: "https://de.wikipedia.org/wiki/Mus%C3%A9e_d%E2%80%99Orsay",
  },
  "Saint-Germain-des-Prés": {
    text: "Die Kirche gehörte zu einer mächtigen Benediktinerabtei; ihr Turm stammt aus der Zeit um das Jahr 1000 und ist damit einer der ältesten von Paris. Nach dem Zweiten Weltkrieg wurde das Viertel zum Treffpunkt der Existenzialisten: Jean-Paul Sartre und Simone de Beauvoir schrieben im Café de Flore, Jazzkeller prägten die Nächte.",
    url: "https://de.wikipedia.org/wiki/Saint-Germain-des-Pr%C3%A9s_(Kirche)",
  },
  "Sacré-Cœur": {
    text: "Die Basilika wurde ab 1875 gebaut und 1919 geweiht. Ihr Stein, ein Travertin aus Château-Landon, sondert bei Regen Kalk ab – deshalb bleibt sie ohne Putzen so strahlend weiß. Im Turm hängt die „Savoyarde“, mit rund 19 Tonnen eine der schwersten Glocken Frankreichs.",
    url: "https://de.wikipedia.org/wiki/Sacr%C3%A9-C%C5%93ur_de_Montmartre",
  },
  "Place du Tertre": {
    text: "Montmartre war bis 1860 ein eigenes Dorf vor den Toren von Paris, mit Weinbergen und Windmühlen. Wegen der günstigen Mieten zogen um 1900 viele Künstler hierher – Picasso malte in der nahen Ateliergemeinschaft „Bateau-Lavoir“ eines der ersten kubistischen Bilder. Die Maler auf dem Platz brauchen heute eine Lizenz der Stadt.",
    url: "https://de.wikipedia.org/wiki/Place_du_Tertre",
  },
  "Rue de l'Abreuvoir & La Maison Rose": {
    text: "Die Gasse heißt nach der alten Pferdetränke (abreuvoir), zu der sie früher hinabführte. Das rosa Haus wurde durch Maurice Utrillos Gemälde berühmt. Ganz in der Nähe liegt der Clos Montmartre, einer der letzten Weinberge von Paris – jedes Jahr im Oktober feiert das Viertel dort sein Weinlesefest.",
    url: "https://de.wikipedia.org/wiki/Montmartre",
  },
  "Galeries Lafayette – Kuppel & Dachterrasse": {
    text: "Das Kaufhaus entstand 1893 aus einem kleinen Kurzwarenladen. Die farbige Glaskuppel von 1912 ist 43 Meter hoch und im neobyzantinischen Stil gestaltet. Jedes Jahr zu Weihnachten hängt darunter ein riesiger geschmückter Baum.",
    url: "https://de.wikipedia.org/wiki/Galeries_Lafayette",
  },
  "Palais Garnier": {
    text: "Der junge Architekt Charles Garnier gewann den Wettbewerb für die neue Oper; 1875 wurde sie eröffnet. Unter dem Gebäude liegt tatsächlich ein Wasserbecken – es inspirierte Gaston Leroux zum „Phantom der Oper“. Das farbenfrohe Deckengemälde im Saal schuf Marc Chagall 1964.",
    url: "https://de.wikipedia.org/wiki/Palais_Garnier",
  },
};

/* ============================================================
   Google-Maps-Helfer
   ============================================================ */
function mapsPlaceUrl(item) {
  const q = encodeURIComponent(item.mapsName || item.name);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function routeUrl(zone) {
  const cfg = zone.route || { fromBase: false, mode: "walking" };
  const stops = zone.sights.filter((s) => s.inRoute !== false && s.lat);
  if (!stops.length) return null;
  const base = zone.base ? BASES[zone.base] : null;
  const points = cfg.fromBase && base ? [base, ...stops] : stops;
  if (points.length < 2) return null;

  const origin = `${points[0].lat},${points[0].lng}`;
  const last = points[points.length - 1];
  const destination = `${last.lat},${last.lng}`;
  const waypoints = points.slice(1, -1).map((s) => `${s.lat},${s.lng}`).join("|");

  const mode = ["transit", "driving"].includes(cfg.mode) ? cfg.mode : "walking";
  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
  return url;
}

/* ============================================================
   Rendering
   ============================================================ */
function renderCard(item, type) {
  const tpl = document.getElementById("card-template");
  const node = tpl.content.firstElementChild.cloneNode(true);
  const wrap = node.querySelector(".card-image-wrap");
  const img = node.querySelector(".card-image");

  if (type === "sight" && item.illu && !item.image) {
    // Illustration statt Foto (Bereiche an Bord)
    const illu = document.createElement("div");
    illu.className = "card-illu";
    illu.style.background = `linear-gradient(135deg, ${item.illu.from}, ${item.illu.to})`;
    illu.innerHTML = `<span class="illu-emoji">${item.illu.emoji}</span><span class="illu-label">${item.illu.label}</span>`;
    wrap.replaceWith(illu);
  } else if (type === "restaurant") {
    img.src = FOOD_SVG;
    img.dataset.fallback = "true";
    img.alt = "";
  } else {
    img.src = item.image || FOOD_SVG;
    img.alt = item.name;
    img.onerror = () => { img.src = FOOD_SVG; img.dataset.fallback = "true"; };
  }

  node.querySelector(".card-title").textContent = item.name;
  node.querySelector(".card-type").textContent =
    item.onboard ? "An Bord" : type === "restaurant" ? "Essen" : "Sehenswürdigkeit";
  node.querySelector(".card-desc").innerHTML = item.desc;

  const badgesEl = node.querySelector(".card-badges");
  const add = (cls, text) => {
    const b = document.createElement("span");
    b.className = "badge " + cls;
    b.textContent = text;
    badgesEl.appendChild(b);
  };

  if (type === "restaurant") {
    if (item.price) add("price", item.price);
  } else if (item.stroller) {
    const s = STROLLER[item.stroller];
    add(s.cls, `${s.emoji} ${s.label}`);
  }
  if (type === "sight" && item.time) add("time", `🕘 ${item.time}`);
  if (type === "sight" && item.viewpoint) add("view", "🔭 Aussichtspunkt");
  if (type === "sight" && item.transit) add("transit", `🚊 ${item.transit}`);
  (item.badges || []).forEach((b) => add("tip", b));

  const link = node.querySelector(".card-link");
  if (item.mapsName) {
    link.href = mapsPlaceUrl(item);
  } else {
    link.remove();
  }

  const facts = type === "sight" ? FACTS[item.name] : null;
  const anchor = node.querySelector(".card-link");
  const insert = (el) => (anchor ? anchor.parentNode.insertBefore(el, anchor) : node.querySelector(".card-body").appendChild(el));

  if (facts) {
    const det = document.createElement("details");
    det.className = "facts";
    det.innerHTML =
      '<summary><span class="facts-icon">💡</span><span class="facts-title">Wissenswertes</span><span class="facts-chevron">▾</span></summary>';
    const body = document.createElement("div");
    body.className = "facts-body";
    if (facts.image) {
      const fi = document.createElement("img");
      fi.className = "facts-image";
      fi.src = facts.image;
      fi.alt = item.name;
      fi.loading = "lazy";
      fi.onerror = () => fi.remove();
      body.appendChild(fi);
    }
    const p = document.createElement("p");
    p.className = "facts-text";
    p.textContent = facts.text;
    body.appendChild(p);
    if (facts.url) {
      const a = document.createElement("a");
      a.className = "facts-link";
      a.href = facts.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = "<span>📖</span><span>Mehr dazu nachlesen</span>";
      body.appendChild(a);
    }
    det.appendChild(body);
    insert(det);
  }

  if (type === "sight" && item.ticketUrl) {
    const t = document.createElement("a");
    t.className = "card-ticket";
    t.href = item.ticketUrl;
    t.target = "_blank";
    t.rel = "noopener";
    t.innerHTML = `<span>🎟️</span><span>Tickets / Infos (offiziell)</span>`;
    insert(t);
  }

  return node;
}

function renderZone(zone) {
  const tpl = document.getElementById("zone-template");
  const node = tpl.content.firstElementChild.cloneNode(true);
  node.dataset.zone = zone.id;

  node.querySelector(".zone-image").src = zone.image;
  node.querySelector(".zone-image").alt = zone.title;
  node.querySelector(".zone-tag").textContent = zone.tag;
  node.querySelector(".zone-title").textContent = zone.title;
  node.querySelector(".zone-summary").textContent = zone.summary;

  const onboardDay = zone.sights.every((s) => s.onboard);
  node.querySelector(".zone-stats").innerHTML = `
    <span>${zone.sights.length}</span>&nbsp;${onboardDay ? "Programmpunkte" : "Stationen"} ·
    <span>${zone.restaurants.length}</span>&nbsp;Essen
    <br><span style="color:#6a5361; font-weight:400;">${zone.walkFromHotel}</span>
  `;
  node.querySelector(".zone-section h4").textContent = onboardDay ? "Stationen" : "Stationen";

  const sightsEl = node.querySelector(".cards.sights");
  zone.sights.forEach((s) => sightsEl.appendChild(renderCard(s, "sight")));

  const restEl = node.querySelector(".cards.restaurants");
  zone.restaurants.forEach((r) => restEl.appendChild(renderCard(r, "restaurant")));

  const restSection = restEl.parentElement;
  const restHeader = restSection.querySelector("h4");
  restEl.classList.add("is-hidden");
  restSection.classList.add("collapsible", "is-collapsed");
  restHeader.innerHTML = `
    <span>Essen &amp; Trinken <span class="section-count">(${zone.restaurants.length})</span></span>
    <span class="section-icon">▾</span>
  `;
  restHeader.setAttribute("role", "button");
  restHeader.setAttribute("tabindex", "0");
  const toggleRest = (e) => {
    if (e) e.preventDefault();
    const collapsed = restSection.classList.toggle("is-collapsed");
    restEl.classList.toggle("is-hidden", collapsed);
  };
  restHeader.addEventListener("click", toggleRest);
  restHeader.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleRest(); }
  });

  if (zone.transportNote) {
    const note = document.createElement("p");
    note.style.cssText = "background:#f7eef3;border:1px solid #e3c9d7;border-radius:12px;padding:0.8rem 1rem;font-size:0.9rem;color:#6b2d52;margin:0 0 1.4rem;";
    note.innerHTML = `<strong>${zone.noteLabel || "🚊 Anreise &amp; Verkehr"}:</strong> ${zone.transportNote}`;
    node.querySelector(".zone-body").prepend(note);
  }

  const actions = node.querySelector(".zone-actions");
  const url = zone.noRoute ? null : routeUrl(zone);
  if (!url) {
    actions.remove();
  } else {
    const routeBtn = node.querySelector(".route-btn");
    routeBtn.href = url;
    const mode = (zone.route && zone.route.mode) || "walking";
    const base = zone.base ? BASES[zone.base] : null;
    const fromBase = zone.route && zone.route.fromBase && base;
    const icon = routeBtn.querySelector("span:first-child");
    const label = routeBtn.querySelector("span:last-child");
    const hint = node.querySelector(".route-hint");
    if (mode === "transit") {
      icon.textContent = "🚊";
      label.innerHTML = "Route mit Bahn&nbsp;&amp; Bus in Google&nbsp;Maps";
      hint.textContent = fromBase
        ? `Startet ${base.hint} und verbindet die Stationen mit Bahn, Bus und Fußwegen.`
        : "Verbindet die Stationen der Reihe nach mit Bahn, Bus und Fußwegen.";
    } else if (mode === "driving") {
      icon.textContent = "🚕";
      label.innerHTML = "Taxi-Route in Google&nbsp;Maps";
      hint.textContent = `Zeigt die Fahrt mit dem Taxi.`;
    } else {
      icon.textContent = "🚶";
      label.innerHTML = "Als Spaziergang in Google&nbsp;Maps";
      hint.textContent = fromBase
        ? `Startet ${base.hint} und läuft die Stationen der Reihe nach ab.`
        : "Läuft die Stationen der Reihe nach ab, alles zu Fuß.";
    }
  }

  const toggle = node.querySelector(".zone-toggle");
  const body = node.querySelector(".zone-body");
  toggle.addEventListener("click", () => {
    const open = node.classList.toggle("is-open");
    body.hidden = !open;
    if (open) requestAnimationFrame(() => node.scrollIntoView({ behavior: "smooth", block: "start" }));
  });

  return node;
}

function init() {
  const root = document.getElementById("zones");
  ZONES.forEach((z) => root.appendChild(renderZone(z)));
  const link = document.getElementById("hotel-link");
  if (link) link.href = mapsPlaceUrl(BASES.gare);
}

document.addEventListener("DOMContentLoaded", init);
