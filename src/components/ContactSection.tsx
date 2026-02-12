import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { Instagram, MapPin, Mail } from "lucide-react";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error(t.contact.errorEmpty[lang]);
      return;
    }
    toast.success(t.contact.success[lang]);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-card grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <p className="font-script text-lg text-primary mb-3">{t.contact.label[lang]}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            {t.contact.title[lang]}
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                {t.contact.name[lang]}
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                maxLength={100}
              />
            </div>
            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                {t.contact.email[lang]}
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                maxLength={255}
              />
            </div>
            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                {t.contact.messageLabel[lang]}
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                maxLength={1000}
              />
            </div>
            <button
              type="submit"
              className="border border-foreground/30 text-foreground px-8 py-3 font-sans text-sm tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-all duration-500"
            >
              {t.contact.send[lang]}
            </button>
          </form>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.2} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-sans text-sm text-foreground">Via Giuseppe Mazzini 11</p>
                  <p className="font-sans text-sm text-muted-foreground">{t.contact.addressCity[lang]}</p>
                </div>
              </div>
              <a
                href="https://www.instagram.com/lab.bonci/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <Instagram size={18} strokeWidth={1.2} className="text-primary flex-shrink-0" />
                <span className="font-sans text-sm text-foreground group-hover:text-primary transition-colors">
                  @lab.bonci
                </span>
              </a>
              <div className="flex items-center gap-3">
                <Mail size={18} strokeWidth={1.2} className="text-primary flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">info@labbonci.com</span>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2904.8!2d11.8825!3d43.4633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132b90f1a8c1234%3A0x0!2sVia+Giuseppe+Mazzini+11%2C+Arezzo!5e0!3m2!1sen!2sit!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lab. Bonci location in Arezzo, Italy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
