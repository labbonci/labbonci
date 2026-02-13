import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "it";

const translations = {
  // Navbar
  nav: {
    about: { en: "About", it: "Chi Sono" },
    services: { en: "Services", it: "Servizi" },
    collection: { en: "Collection", it: "Collezione" },
    sustainability: { en: "Sustainability", it: "Sostenibilità" },
    contact: { en: "Contact", it: "Contatti" },
  },
  // Hero
  hero: {
    subtitle: { en: "Lab. Bonci — Arezzo, Italy", it: "Lab. Bonci — Arezzo, Italia" },
    title: { en: "Reborn from Fabric", it: "Rinascere dal Tessuto" },
    tagline: { en: "Timeless pieces reimagined in Arezzo", it: "Pezzi senza tempo reimmaginati ad Arezzo" },
    cta: { en: "Explore the Collection", it: "Scopri la Collezione" },
    scroll: { en: "Scroll", it: "Scorri" },
  },
// About
about: {
  label: { en: "Welcome", it: "Benvenuti" },
  title1: { en: "Lab. Bonci", it: "Lab. Bonci" },
  title2: {
    en: "Creative Recycling in the heart of Arezzo",
    it: "Riciclo creativo nel cuore di Arezzo",
  },

  p1: {
    en: "You can find me at Via Mazzini 11, in a small workshop in the historic center of Arezzo where old fabrics are brought back to life.",
    it: "Mi trovi in via Mazzini 11, in un piccolo laboratorio nel centro di Arezzo dove le vecchie stoffe tornano a nuova vita.",
  },

  p2: {
    en: "My name is Agnese and my mission is to transform what is forgotten into something extraordinary.",
    it: "Mi chiamo Agnese e la mia missione è trasformare ciò che è dimenticato in qualcosa di straordinario.",
  },

 p3: {
   en:"I firmly believe that beauty doesn't have to come from new materials, but can be reborn. In my workshop, I specialize in creative textile recycling: selecting reclaimed fabrics and transforming them by hand into contemporary clothing and accessories.",
   it: "Credo fermamente che la bellezza non debba necessariamente nascere da materiali nuovi, ma che possa essere rigenerata. Nel mio laboratorio mi occupo di riciclo creativo tessile: seleziono tessuti di recupero e li trasformo a mano in capi d’abbigliamento e accessori contemporanei.",
  },
},
  // Services
  services: {
    label: { en: "What We Do", it: "Cosa Facciamo" },
    title: { en: "Crafted with Intention", it: "Creato con Intenzione" },
    subtitle: { en: "Every piece begins with a conversation and ends with a story.", it: "Ogni pezzo inizia con una conversazione e finisce con una storia." },
    items: [
      {
        title: { en: "Textile Collage", it: "Collage Tessile" },
        subtitle: { en: "On Commission", it: "Su Commissione" },
        description: {
          en: "Custom textile collage pieces crafted from vintage fabrics, designed in collaboration with you to create something truly personal.",
          it: "Pezzi di collage tessile su misura realizzati con tessuti vintage, progettati in collaborazione con te per creare qualcosa di veramente personale.",
        },
      },
      {
        title: { en: "Local craftsmanship", it: "Artigianato Locale" },
        subtitle: { en: "Km 0", it: "Km 0" },
        description: {
          en: "Every piece is conceived and handmade in our Arezzo atelier. Local craft, global consciousness.",
          it:"Tutto ciò che vedi è disegnato e cucito da me, qui ad Arezzo, con la cura e l'attenzione che solo il fatto a mano sa dare"
        },
      },
      {
        title: { en: "Custom Pieces", it: "Pezzi Unici" },
        subtitle: { en: "One-of-a-Kind", it: "Irripetibili" },
        description: {
          en: "Entirely unique handmade garments created from carefully curated vintage textiles, each piece an unrepeatable work of art.",
          it: "Capi interamente unici fatti a mano con tessuti vintage accuratamente selezionati, ogni pezzo un'opera d'arte irripetibile.",
        },
      },
    ],
  },
  // Gallery
  gallery: {
    label: { en: "The Collection", it: "La Collezione" },
    title: { en: "Each Piece Tells a Story", it: "Ogni Pezzo Racconta una Storia" },
    captions: [
      { en: "Patchwork Field Jacket", it: "Giacca Patchwork" },
      { en: "Material Selection", it: "Selezione Materiali" },
      { en: "Stitch Detail", it: "Dettaglio Cuciture" },
      { en: "Arezzo Inspirations", it: "Ispirazioni da Arezzo" },
    ],
  },
  // Sustainability
  sustainability: {
    label: { en: "Our Promise", it: "La mia Promessa" },
    title: { en: "Fashion with a Conscience", it: "Moda con Coscienza" },
    pillars: [
      {
        title: { en: "Slow Fashion", it: "Slow Fashion" },
        text: {
          en: "We reject fast fashion. Every piece is crafted by hand — honoring the time and care each garment deserves.",
          it: "Rifiutiamo il fast fashion. Ogni pezzo è realizzato a mano — onorando il tempo e la cura che ogni capo merita.",
        },
      },
      {
        title: { en: "Reuse, Don't Waste", it: "Riusa, Non Sprecare" },
        text: {
          en: "Instead of creating from virgin materials, we find beauty in what already exists. Discarded fabrics become the foundation of something new.",
          it: "Invece di creare da materiali vergini, troviamo bellezza in ciò che già esiste. Tessuti scartati diventano la base di qualcosa di nuovo.",
        },
      },
      {
        title: { en: "Made in Arezzo", it: "Fatto ad Arezzo" },
        text: {
          en: "Every piece is conceived and handmade in our Arezzo atelier. Local craft, global consciousness.",
          it: "Ogni pezzo è concepito e realizzato a mano nel nostro atelier di Arezzo. Artigianato locale, coscienza globale.",
        },
      },
    ],
  },
  // Contact
  contact: {
    label: { en: "Get in Touch", it: "Contattami" },
    title: { en: "Commission a Piece", it: "Commissiona un Pezzo" },
    name: { en: "Name", it: "Nome" },
    email: { en: "Email", it: "Email" },
    messageLabel: { en: "Tell us about your project", it: "Raccontami del tuo progetto" },
    send: { en: "Send Message", it: "Invia Messaggio" },
    errorEmpty: { en: "Please fill in all fields.", it: "Per favore compila tutti i campi." },
    success: { en: "Thank you! We'll be in touch soon.", it: "Grazie! Ti contatteremo presto." },
    addressCity: { en: "Arezzo, Italy", it: "Arezzo, Italia" },
  },
  // Footer
  footer: {
    tagline: { en: "Sustainable fashion — Arezzo, Italy", it: "Moda sostenibile — Arezzo, Italia" },
    rights: { en: "All rights reserved.", it: "Tutti i diritti riservati." },
  },
} as const;

type Translations = typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("it");

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
