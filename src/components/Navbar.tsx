import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const navKeys = [
  { key: "about" as const, href: "#about" },
  { key: "services" as const, href: "#services" },
  { key: "collection" as const, href: "#gallery" },
  { key: "sustainability" as const, href: "#sustainability" },
  { key: "contact" as const, href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-foreground">
          Lab. Bonci
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navKeys.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="font-sans text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {t.nav[link.key][lang]}
            </button>
          ))}

          {/* Language switcher */}
          <button
            onClick={() => setLang(lang === "en" ? "it" : "en")}
            className="font-sans text-xs tracking-widest uppercase border border-border/60 px-3 py-1.5 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
            aria-label="Switch language"
          >
            {lang === "en" ? "IT" : "EN"}
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "it" : "en")}
            className="font-sans text-xs tracking-widest uppercase border border-border/60 px-2 py-1 text-muted-foreground"
            aria-label="Switch language"
          >
            {lang === "en" ? "IT" : "EN"}
          </button>
          <button
            className="text-foreground"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navKeys.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleClick(link.href)}
                  className="font-sans text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t.nav[link.key][lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
