import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            Soul Hub<span className="text-primary">.</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Impressum</p>
        <h1 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
          Impressum &amp; rechtliche Hinweise
        </h1>

        <div className="mt-10 space-y-10 text-foreground">
          <section>
            <h2 className="font-body text-2xl font-semibold">Diensteanbieter:in</h2>
            <address className="mt-4 not-italic leading-relaxed text-muted-foreground">
              Gernot &bdquo;Geko Richter&ldquo; Klopcic<br />
              Simmeringer Hauptstraße 56/6<br />
              1110 Wien<br />
              Österreich
            </address>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Kontakt</h2>
            <div className="mt-4 space-y-1 leading-relaxed text-muted-foreground">
              <div>E-Mail: <a href="mailto:office@soulhubsimmering.at" className="text-primary underline-offset-4 hover:underline">office@soulhubsimmering.at</a></div>
              <div>Telefon: <a href="tel:+436604367530" className="text-primary underline-offset-4 hover:underline">+43 660 436 75 30</a></div>
            </div>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Unternehmensgegenstand</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Vermietung von Praxis-, Behandlungs- und Beratungsräumen sowie
              Veranstaltungsräumen in Wien. Sofern vorhanden: UID-Nummer und
              Firmenbuchnummer bitte ergänzen.
            </p>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Verantwortlich für den Inhalt</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Gernot &bdquo;Geko Richter&ldquo; Klopcic, Anschrift wie oben angegeben.
            </p>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Haftung für Inhalte</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Als Diensteanbieter:in sind wir gemäß § 5 Abs. 1 ECG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte
              oder gespeicherte fremde Informationen zu überwachen oder nach
              Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
              hinweisen.
            </p>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Haftung für Links</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Unser Angebot enthält Links zu externen Websites Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter:in oder
              Betreiber:in der Seiten verantwortlich. Eine permanente
              inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
            </p>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Urheberrecht</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Die durch die Seitenbetreiber:in erstellten Inhalte und Werke
              unterliegen dem österreichischen Urheberrecht. Beiträge Dritter
              sind als solche gekennzeichnet. Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
              Urheberrechts bedürfen der schriftlichen Zustimmung der
              jeweiligen Autor:in bzw. Ersteller:in.
            </p>
          </section>

          <section>
            <h2 className="font-body text-2xl font-semibold">Streitbeilegung</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="ml-1 text-primary underline-offset-4 hover:underline">ec.europa.eu/consumers/odr</a>.
              Wir sind nicht verpflichtet und nicht bereit, an
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>

        <div className="mt-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
        </div>
      </main>
    </div>
  );
}