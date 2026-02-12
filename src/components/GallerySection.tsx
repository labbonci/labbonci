import { useScrollReveal } from "@/hooks/useScrollReveal";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery4 from "@/assets/gallery4.jpg";

const images = [
  { src: gallery1, alt: "Upcycled vintage jacket with textile collage patches", caption: "Patchwork Field Jacket" },
  { src: gallery2, alt: "Flat lay of vintage textile scraps and tools", caption: "Material Selection" },
  { src: gallery3, alt: "Close-up of hand-stitched textile collage on denim", caption: "Stitch Detail" },
  { src: gallery4, alt: "Vintage Italian street in Arezzo with textile scarf", caption: "Arezzo Inspirations" },
];

const GallerySection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="gallery" className="py-24 md:py-32 grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-script text-lg text-primary mb-3">The Collection</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Each Piece Tells a Story
          </h2>
          <div className="section-divider" />
        </div>

        {/* Editorial grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group overflow-hidden relative ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div className={`${i === 0 ? "aspect-square" : "aspect-[3/4]"} overflow-hidden`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover vintage-image group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-all duration-500 flex items-end">
                <p className="font-sans text-sm tracking-widest uppercase text-cream/0 group-hover:text-cream/90 transition-all duration-500 p-4">
                  {img.caption}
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
