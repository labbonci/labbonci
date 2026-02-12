import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Leaf, Heart, MapPin } from "lucide-react";

const pillars = [
  {
    icon: Leaf,
    title: "Slow Fashion",
    text: "We reject fast fashion. Every piece is crafted by hand over days, not hours — honoring the time and care each garment deserves.",
  },
  {
    icon: Heart,
    title: "Reuse, Don't Waste",
    text: "Instead of creating from virgin materials, we find beauty in what already exists. Discarded fabrics become the foundation of something new.",
  },
  {
    icon: MapPin,
    title: "Made in Arezzo",
    text: "Every piece is conceived and handmade in our Arezzo atelier. Local craft, global consciousness.",
  },
];

const SustainabilitySection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="sustainability" className="py-24 md:py-32 bg-primary text-primary-foreground grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-script text-lg text-primary-foreground/70 mb-3">Our Promise</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            Fashion with a Conscience
          </h2>
          <div className="w-[60px] h-px bg-primary-foreground/30 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {pillars.map((p, i) => (
            <div key={i} className="text-center">
              <p.icon size={28} strokeWidth={1.2} className="mx-auto mb-5 text-primary-foreground/70" />
              <h3 className="font-serif text-xl mb-3">{p.title}</h3>
              <p className="font-sans text-sm text-primary-foreground/75 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
