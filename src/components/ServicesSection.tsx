import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Scissors, Recycle, Sparkles } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Textile Collage",
    subtitle: "On Commission",
    description:
      "Custom textile collage pieces crafted from vintage fabrics, designed in collaboration with you to create something truly personal.",
  },
  {
    icon: Recycle,
    title: "Upcycling",
    subtitle: "Vintage Garments",
    description:
      "Your beloved but worn garments transformed with new life through expert reworking, patching, and creative reconstruction.",
  },
  {
    icon: Sparkles,
    title: "Custom Pieces",
    subtitle: "One-of-a-Kind",
    description:
      "Entirely unique handmade garments created from carefully curated vintage textiles, each piece an unrepeatable work of art.",
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-24 md:py-32 bg-card grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-script text-lg text-primary mb-3">What We Do</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Crafted with Intention
          </h2>
          <div className="section-divider mb-6" />
          <p className="font-sans text-muted-foreground">
            Every piece begins with a conversation and ends with a story.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="text-center p-8 border border-border/60 bg-background/50 hover:border-primary/30 transition-all duration-500 group"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <service.icon
                size={28}
                strokeWidth={1.2}
                className="mx-auto mb-6 text-primary group-hover:text-secondary transition-colors duration-500"
              />
              <h3 className="font-serif text-xl mb-1 text-foreground">{service.title}</h3>
              <p className="font-script text-sm text-primary mb-4">{service.subtitle}</p>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
