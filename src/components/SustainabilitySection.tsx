import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { Leaf, Heart, MapPin } from "lucide-react";

const icons = [Leaf, Heart, MapPin];

const SustainabilitySection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { lang, t } = useLanguage();

  return (
    <section id="sustainability" className="py-24 md:py-32 bg-primary text-primary-foreground grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-script text-lg text-primary-foreground/70 mb-3">{t.sustainability.label[lang]}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            {t.sustainability.title[lang]}
          </h2>
          <div className="w-[60px] h-px bg-primary-foreground/30 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {t.sustainability.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <div key={i} className="text-center">
                <Icon size={28} strokeWidth={1.2} className="mx-auto mb-5 text-primary-foreground/70" />
                <h3 className="font-serif text-xl mb-3">{p.title[lang]}</h3>
                <p className="font-sans text-sm text-primary-foreground/75 leading-relaxed">{p.text[lang]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
