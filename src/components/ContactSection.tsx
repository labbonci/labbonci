import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Instagram, MapPin, Mail } from "lucide-react";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.project.trim()) {
      alert("Per favore compila tutti i campi.");
      return;
    }

    const message = `
Ciao Agnese 🌿

Ti scrivo dal sito Lab. Bonci.

Nome: ${form.name}
Email: ${form.email}

Progetto:
${form.project}
    `;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/393278653874?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-card grain-overlay">
      <div
        ref={ref}
        className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Contattami
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Nome
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                maxLength={100}
              />
            </div>

            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                maxLength={255}
              />
            </div>

            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Raccontaci del tuo progetto
              </label>
              <textarea
                value={form.project}
                onChange={(e) =>
                  setForm({ ...form, project: e.target.value })
                }
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                maxLength={1000}
              />
            </div>

            <button
              type="submit"
              className="border border-foreground/30 text-foreground px-8 py-3 font-sans text-sm tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-all duration-500"
            >
              Invia Messaggio
            </button>
          </form>

          {/* INFO LATO DESTRO */}
          <div className="space-y-8">
            <div className="space-y-4">

              {/* ADDRESS */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  strokeWidth={1.2}
                  className="text-primary mt-1"
                />
                <div>
                  <p className="font-sans text-sm text-foreground">
                    Via Giuseppe Mazzini, 11a
                  </p>
                  <p className="font-sans text-sm text-muted-foreground">
                    52100 Arezzo AR, Italy
                  </p>
                </div>
              </div>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/lab.bonci/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <Instagram
                  size={18}
                  strokeWidth={1.2}
                  className="text-primary"
                />
                <span className="font-sans text-sm text-foreground group-hover:text-primary transition-colors">
                  @lab.bonci
                </span>
              </a>

              {/* EMAIL */}
              <a
                href="mailto:Agnese.bonci9@gmail.com"
                className="flex items-center gap-3 group"
              >
                <Mail
                  size={18}
                  strokeWidth={1.2}
                  className="text-primary"
                />
                <span className="font-sans text-sm text-foreground group-hover:text-primary transition-colors">
                  Agnese.bonci9@gmail.com
                </span>
              </a>

              {/* TELEFONO */}
              <a
                href="tel:+393278653874"
                className="flex items-center gap-3 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-primary flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h2a2 2 0 012 2v0a2 2 0 01-2 2H5a2 2 0 01-2-2v0zM3 9a16 16 0 0018 0M3 9v3a2 2 0 002 2h0a2 2 0 002-2V9M3 9h4"
                  />
                </svg>
                <span className="font-sans text-sm text-foreground group-hover:text-primary transition-colors">
                  +39 327 865 3874
                </span>
              </a>

            </div>

            {/* MAP */}
            <div className="aspect-[4/3] overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps?q=Via+Giuseppe+Mazzini,+11a,+52100+Arezzo+AR&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Lab. Bonci location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;