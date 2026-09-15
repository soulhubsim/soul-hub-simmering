import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="kontakt" className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-border bg-card p-8 shadow-sm md:p-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Kontakt</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Lern uns kennen – wir melden uns.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Erzähl uns kurz, was du brauchst – Einzelraum, fixen Praxisplatz
            oder Interesse an der Community – und wir vereinbaren einen
            Termin für eine Führung.
          </p>

          {sent ? (
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-primary/10 p-5 text-primary">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <p className="font-medium">
                Danke! Deine Anfrage ist eingegangen – wir melden uns in Kürze bei dir.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <Input id="name" required placeholder="Dein Name" className="rounded-xl bg-background" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">E-Mail</label>
                  <Input id="email" type="email" required placeholder="du@beispiel.at" className="rounded-xl bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="msg" className="text-sm font-medium">Nachricht</label>
                <Textarea
                  id="msg"
                  required
                  rows={4}
                  placeholder="Womit beschäftigst du dich? Wann würdest du vorbeikommen?"
                  className="rounded-xl bg-background"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                Anfrage senden <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}