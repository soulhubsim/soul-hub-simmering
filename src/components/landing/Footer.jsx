import { Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center">
        <div>
          <div className="font-display text-2xl font-semibold tracking-tight">
            Soul Hub<span className="text-primary">.</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Praxis- & Beratungshub, Simmeringer Hauptstraße 56/6 – ruhig, professionell, verbunden.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <a href="#lageplan" className="hover:text-foreground">Räume</a>
          <a href="#für-wen" className="hover:text-foreground">Für wen</a>
          <a href="#community" className="hover:text-foreground">Community</a>
          <a href="#ausstattung" className="hover:text-foreground">Ausstattung</a>
          <a href="#preise" className="hover:text-foreground">Preise</a>
          <a href="#standort" className="hover:text-foreground">Standort</a>
          <a href="#kontakt" className="hover:text-foreground">Kontakt</a>
          <Link to="/impressum" className="hover:text-foreground">Impressum</Link>
        </div>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground md:items-end">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Simmeringer Hauptstraße 56/6 · 1110 Wien
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />{" "}
            <a href="mailto:office@soulhubsimmering.at" className="hover:text-foreground">office@soulhubsimmering.at</a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Soul Hub Simmering. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}