import { Instagram } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-serif text-lg text-foreground">Lab. Bonci</p>
          <p className="font-sans text-xs text-muted-foreground mt-1">
            Sustainable fashion — Arezzo, Italy
          </p>
        </div>

        <a
          href="https://www.instagram.com/lab.bonci/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Follow Lab. Bonci on Instagram"
        >
          <Instagram size={20} strokeWidth={1.2} />
        </a>

        <p className="font-sans text-xs text-muted-foreground">
          © {new Date().getFullYear()} Lab. Bonci. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
