import heroImage from "@/assets/hero.jpg";

const HeroSection = () => {
  const scrollToCollection = () => {
    document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Lab. Bonci atelier with vintage fabrics and sewing machine in warm natural light"
          className="w-full h-full object-cover vintage-image"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="font-script text-lg md:text-xl text-cream/80 mb-4 animate-fade-in-slow">
          Lab. Bonci — Arezzo, Italy
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-cream leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          Reborn from Fabric
        </h1>
        <p className="font-sans text-base md:text-lg text-cream/85 mb-10 tracking-wide animate-fade-in" style={{ animationDelay: "0.6s" }}>
          Timeless pieces reimagined in Arezzo
        </p>
        <button
          onClick={scrollToCollection}
          className="animate-fade-in inline-block border border-cream/60 text-cream px-8 py-3 font-sans text-sm tracking-[0.2em] uppercase hover:bg-cream/10 transition-all duration-500"
          style={{ animationDelay: "0.9s" }}
        >
          Explore the Collection
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in" style={{ animationDelay: "1.5s" }}>
        <div className="w-px h-12 bg-cream/40 mx-auto mb-2" />
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-cream/50">Scroll</p>
      </div>
    </section>
  );
};

export default HeroSection;
