import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Scissors, Recycle, Sparkles } from "lucide-react";

const icons = [Scissors, Recycle, Sparkles];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="py-24 md:py-32 bg-card grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-script text-lg text-primary mb-3">{t.services.label[lang]}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            {t.services.title[lang]}
          </h2>
          <div className="section-divider mb-6" />
          <p className="font-sans text-muted-foreground">{t.services.subtitle[lang]}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {t.services.items.map((service, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="text-center p-8 border border-border/60 bg-background/50 hover:border-primary/30 transition-all duration-500 group"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <Icon
                  size={28}
                  strokeWidth={1.2}
                  className="mx-auto mb-6 text-primary group-hover:text-secondary transition-colors duration-500"
                />
                <h3 className="font-serif text-xl mb-1 text-foreground">{service.title[lang]}</h3>
                <p className="font-script text-sm text-primary mb-4">{service.subtitle[lang]}</p>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {service.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
