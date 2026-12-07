/**
 * Single Source of Truth für Stammdaten, NAP und Preise.
 * Alles mit "TODO:" sind offene Daten von Alexis – nie erfinden.
 * Liste aller offenen Punkte: grep -rn "TODO:" src
 */

export const isTodo = (value: string) => value.startsWith('TODO:');

export const site = {
  // TODO: Mit Alexis klären: "Alexis Szappanos" oder "Alexis Szappanos de Varad"
  name: 'Alexis Szappanos',
  // Gleich wie der Name im Google-Unternehmensprofil (laut Marvin, 06.12.2026)
  brand: 'Alexis Szappanos Golf',
  jobTitle: 'Golf Professional',

  // Kontaktdaten laut Marvin (06.12.2026), Mobilnummer gilt auch für WhatsApp
  phone: '+49 179 7570630',
  /** Nur Ziffern mit Ländercode, z. B. 49621…, für https://wa.me/ */
  whatsapp: '491797570630',
  email: 'alexis.szappanos@gmail.com',
  // Google-Unternehmensprofil, angelegt laut Marvin am 06.12.2026 (Name dort: "Alexis Szappanos Golf", Kategorie Golflehrer)
  googleProfile: 'https://share.google/ekVk4Qox2dXCxrJiw',

  // Für Impressum und Datenschutz: ladungsfähige Anschrift des Inhabers (nicht der Golfclub, falls Alexis dort nicht erreichbar ist)
  legalAddress: {
    street: 'TODO: Straße und Hausnummer',
    city: 'TODO: PLZ und Ort',
  },
  /**
   * USt-IdNr. (Format DE123456789), nur wenn vorhanden. Bei Kleinunternehmerregelung (§ 19 UStG): 'Kleinunternehmer'.
   * Ohne USt-IdNr. leer lassen (''), dann entfällt der Abschnitt. Die Steuernummer gehört NICHT ins Impressum.
   */
  vatId: 'DE304906152', // laut Marvin, 06.12.2026

  // Unterrichtsort laut Marvin (22.11.2026), Adresse laut Club
  location: {
    name: 'Golfclub Mannheim-Viernheim 1930 e.V.',
    shortName: 'Golfclub Mannheim-Viernheim',
    street: 'Alte Mannheimer Straße 5',
    zip: '68519',
    locality: 'Viernheim',
    city: '68519 Viernheim',
  },
  // Indoor-Training laut Marvin (06.12.2026)
  // TODO: Adressen der Indoor-Anlagen ergänzen
  indoorLocations: [
    { name: 'The Golfloft Bensheim', city: 'Bensheim' },
    { name: 'Indoor Golf Weinheim', city: 'Weinheim' },
  ],
  areaServed: ['Mannheim', 'Heidelberg', 'Ludwigshafen', 'Viernheim', 'Weinheim', 'Bensheim'],

  // Preise inkl. MwSt. (Angabe Marvin, 22.11.2026; Einzelstunde 105 € laut Marvin, 06.12.2026)
  prices: {
    einzelstunde: '105',
    /** 60 Min. für 2 Personen, jede weitere Person +5 € */
    gruppeZweiPersonen: '100',
    gruppeJedeWeitere: '5',
    intensivkurs: 'Auf Anfrage',
    golfreise: 'Auf Anfrage',
  },

  /** Max. Schüler pro Trainer in Gruppen (laut Marvin, 06.12.2026: maximal 8 pro Stunde) */
  maxGroupRatio: '8',
  // Lizenzen laut Marvin (06.12.2026)
  licenses: ['DOSB B-Trainer', 'Stack and Tilt Network Instructor'],
  /** App für die Videoanalyse; Schüler sehen ihre Videos privat zu Hause */
  analysisApp: 'OnForm',
  // Golfreisen gibt es noch nicht, alles auf Anfrage. Sobald es Reisen gibt:
  // TODO: Reiseziele, Termine, Preise und Reiseveranstalter ergänzen (Pauschalreise, §§ 651a ff. BGB)

  // Nur echte Google-Bewertungen, mit Einwilligung. Noch keine vorhanden (Stand 22.11.2026):
  // Solange die Liste leer ist, blendet die Startseite den Bereich "Stimmen" aus.
  // TODO: Bewertungen eintragen, sobald es welche gibt, z. B.
  // googleRating: { stars: '5,0', count: '12' },
  // testimonials: [{ quote: '…', author: 'Vorname N.' }],
  googleRating: null as { stars: string; count: string } | null,
  testimonials: [] as { quote: string; author: string }[],
};

export const routes = {
  home: '/',
  einzelunterricht: '/einzelunterricht-golf-mannheim/',
  gruppenunterricht: '/golf-gruppenunterricht-mannheim/',
  intensivkurs: '/golf-intensivkurs/',
  golfreisen: '/golfreisen-mit-golflehrer/',
  heidelberg: '/golftrainer-heidelberg/',
  preise: '/preise/',
  ueberMich: '/ueber-mich/',
  impressum: '/impressum/',
  datenschutz: '/datenschutz/',
} as const;

/** Solange die Nummer fehlt, führen Anruf und WhatsApp zum Kontaktbereich. */
export const telHref = isTodo(site.phone) ? '/#kontakt' : `tel:${site.phone.replace(/[^+\d]/g, '')}`;
export const whatsappHref = isTodo(site.whatsapp) ? '/#kontakt' : `https://wa.me/${site.whatsapp}`;
export const mailHref = isTodo(site.email) ? '/#kontakt' : `mailto:${site.email}`;
