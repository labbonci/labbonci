import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import gallery1 from "@/assets/1.jpeg";
import gallery2 from "@/assets/2.jpeg";
import gallery3 from "@/assets/3.jpeg";
import gallery4 from "@/assets/4.jpeg";
import gallery5 from "@/assets/5.jpeg";
import gallery6 from "@/assets/6.jpeg";
import gallery7 from "@/assets/7.jpeg";
import gallery8 from "@/assets/8.jpeg";

const imageSrcs = [
  gallery1, gallery2, gallery3, gallery4,
  gallery5, gallery6, gallery7, gallery8,
];

const alts = [
  "Upcycled vintage jacket with textile collage patches",
  "Flat lay of vintage textile scraps and tools",
  "Close-up of hand-stitched textile collage on denim",
  "Vintage Italian street in Arezzo with textile scarf",
  "Vintage fabric detail on jacket",
  "Hand-embroidered textile collage",
  "Textile scraps layout",
  "Old Italian street textures",
];

const GallerySection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { lang, t } = useLanguage();

  // 8 captions sicure
  const captions = [
    { en: "Patchwork Field Jacket", it: "Giacca Patchwork" },
    { en: "Material Selection", it: "Selezione Materiali" },
    { en: "Stitch Detail", it: "Dettaglio Cuciture" },
    { en: "Arezzo Inspirations", it: "Ispirazioni da Arezzo" },
    { en: "Vintage Fabric Detail", it: "Dettaglio Tessuto Vintage" },
    { en: "Hand Embroidered Collage", it: "Collage Ricamato a Mano" },
    { en: "Textile Scrap Layout", it: "Disposizione Tessuti" },
    { en: "Old Italian Street Textures", it: "Texture Strade Italiane" },
  ];

  return (
    <section id="gallery" className="py-24 md:py-32 grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-script text-lg text-primary mb-3">
            {t.gallery.label?.[lang] || ""}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            {t.gallery.title?.[lang] || ""}
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto">
          {imageSrcs.map((src, i) => (
            <div
              key={i}
              className={`group overflow-hidden relative ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div
                className={`${i === 0 ? "aspect-square" : "aspect-[3/4]"} overflow-hidden`}
              >
                <img
                  src={src}
                  alt={alts[i] || ""}
                  className="w-full h-full object-cover vintage-image group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-all duration-500 flex items-end">
                <p className="font-sans text-sm tracking-widest uppercase text-cream/0 group-hover:text-cream/90 transition-all duration-500 p-4">
                  {captions?.[i]?.[lang] || ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;