import aboutImage from "@/assets/about.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="py-24 md:py-32 grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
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

          <div>
            <p className="font-script text-lg text-primary mb-3">{t.about.label[lang]}</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
              {t.about.title1[lang]}<br />{t.about.title2[lang]}
            </h2>
            <div className="section-divider mb-8 !mx-0" />
            <div className="space-y-5 font-sans text-muted-foreground leading-relaxed">
              <p>{t.about.p1[lang]}</p>
              <p>{t.about.p2[lang]}</p>
              <p>{t.about.p3[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
