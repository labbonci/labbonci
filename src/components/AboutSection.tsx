import aboutImage from "@/assets/about.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 md:py-32 grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={aboutImage}
                alt="Artisan hands carefully stitching vintage fabric pieces together"
                className="w-full h-full object-cover vintage-image"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-primary/30" />
          </div>

          {/* Text */}
          <div>
            <p className="font-script text-lg text-primary mb-3">The Story</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
              Where Memory<br />Becomes Identity
            </h2>
            <div className="section-divider mb-8 !mx-0" />
            <div className="space-y-5 font-sans text-muted-foreground leading-relaxed">
              <p>
                In the heart of Arezzo, Agnese Bonci breathes new life into forgotten textiles. 
                Each vintage garment carries a story — a whispered memory woven into its fibers — 
                and Agnese listens.
              </p>
              <p>
                Through the art of textile collage, she transforms discarded fabrics into 
                one-of-a-kind pieces that honor the past while embracing the present. 
                Every stitch is intentional, every layer a conversation between what was 
                and what could be.
              </p>
              <p>
                Lab. Bonci is more than a fashion label. It's a philosophy of care — 
                a belief that beauty doesn't need to be created from nothing, 
                but can be discovered in what already exists.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
