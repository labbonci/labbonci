import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "it";

const translations = {
  // Navbar
  nav: {
    about: { en: "About", it: "Chi Siamo" },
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
    label: { en: "The Story", it: "La Storia" },
    title1: { en: "Where Memory", it: "Dove la Memoria" },
    title2: { en: "Becomes Identity", it: "Diventa Identità" },
    p1: {
      en: "In the heart of Arezzo, Agnese Bonci breathes new life into forgotten textiles. Each vintage garment carries a story — a whispered memory woven into its fibers — and Agnese listens.",
      it: "Nel cuore di Arezzo, Agnese Bonci dà nuova vita a tessuti dimenticati. Ogni capo vintage porta con sé una storia — un ricordo sussurrato intrecciato nelle sue fibre — e Agnese ascolta.",
    },
    p2: {
      en: "Through the art of textile collage, she transforms discarded fabrics into one-of-a-kind pieces that honor the past while embracing the present. Every stitch is intentional, every layer a conversation between what was and what could be.",
      it: "Attraverso l'arte del collage tessile, trasforma tessuti scartati in pezzi unici che onorano il passato abbracciando il presente. Ogni punto è intenzionale, ogni strato una conversazione tra ciò che era e ciò che potrebbe essere.",
    },
    p3: {
      en: "Lab. Bonci is more than a fashion label. It's a philosophy of care — a belief that beauty doesn't need to be created from nothing, but can be discovered in what already exists.",
      it: "Lab. Bonci è più di un marchio di moda. È una filosofia di cura — la convinzione che la bellezza non debba essere creata dal nulla, ma possa essere scoperta in ciò che già esiste.",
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
        title: { en: "Upcycling", it: "Upcycling" },
        subtitle: { en: "Vintage Garments", it: "Capi Vintage" },
        description: {
          en: "Your beloved but worn garments transformed with new life through expert reworking, patching, and creative reconstruction.",
          it: "I tuoi capi amati ma consumati trasformati con nuova vita attraverso rilavorazione esperta, rammendo e ricostruzione creativa.",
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
    label: { en: "Our Promise", it: "La Nostra Promessa" },
    title: { en: "Fashion with a Conscience", it: "Moda con Coscienza" },
    pillars: [
      {
        title: { en: "Slow Fashion", it: "Slow Fashion" },
        text: {
          en: "We reject fast fashion. Every piece is crafted by hand over days, not hours — honoring the time and care each garment deserves.",
          it: "Rifiutiamo il fast fashion. Ogni pezzo è realizzato a mano in giorni, non ore — onorando il tempo e la cura che ogni capo merita.",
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
    label: { en: "Get in Touch", it: "Contattaci" },
    title: { en: "Commission a Piece", it: "Commissiona un Pezzo" },
    name: { en: "Name", it: "Nome" },
    email: { en: "Email", it: "Email" },
    messageLabel: { en: "Tell us about your project", it: "Raccontaci del tuo progetto" },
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
