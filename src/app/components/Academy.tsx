import { GraduationCap, Users, Award, Sparkles } from 'lucide-react';
import img5 from '../../imports/image-11.png';

export function Academy() {
  return (
    <section id="academy" className="py-16 sm:py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-full mb-4 animate-pulse shadow-lg">
            <span className="text-base font-semibold uppercase tracking-wide">GRANDE NOVITÀ</span>
          </div>
          <h2 className="hero-title text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Grooming Academy
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
            Trasforma la tua passione per i cani in un vero lavoro
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-br from-accent/30 to-primary/30 rounded-[3rem] blur-3xl"></div>
            <div className="relative bg-card rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src={img5}
                alt="Formazione pratica alla Grooming Academy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Da Opera Prima Style nasce la nuova <strong className="text-primary">Grooming Academy</strong>,
              un percorso dedicato a chi sogna di diventare toelettatore professionista.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-card p-6 rounded-3xl border border-border hover:border-primary/50 transition-colors">
                <Users className="w-8 h-8 text-primary mb-3" />
                <h3 className="mb-2">Massimo 2 persone per volta</h3>
                <p className="text-sm text-foreground/70">Formazione personalizzata e attenta</p>
              </div>
              <div className="bg-card p-6 rounded-3xl border border-border hover:border-primary/50 transition-colors">
                <Award className="w-8 h-8 text-primary mb-3" />
                <h3 className="mb-2">Professionisti</h3>
                <p className="text-sm text-foreground/70">Seguiti da esperti del settore</p>
              </div>
              <div className="bg-card p-6 rounded-3xl border border-border hover:border-primary/50 transition-colors">
                <GraduationCap className="w-8 h-8 text-primary mb-3" />
                <h3 className="mb-2">Teoria e Pratica</h3>
                <p className="text-sm text-foreground/70">Esperienza reale sui cani</p>
              </div>
              <div className="bg-card p-6 rounded-3xl border border-border hover:border-primary/50 transition-colors">
                <Sparkles className="w-8 h-8 text-primary mb-3" />
                <h3 className="mb-2">Asian Style</h3>
                <p className="text-sm text-foreground/70">Tecniche moderne avanzate</p>
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-3xl border border-primary/20">
              <h4 className="text-primary mb-4">Cosa imparerai:</h4>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Lavaggio e asciugatura professionale</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Utilizzo corretto degli strumenti</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Taglio a forbice e tecniche asian style</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Gestione del cane e cura completa del manto</span>
                </li>
              </ul>
            </div>

            <a
              href="tel:3407996839"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full hover:opacity-90 transition-all hover:scale-105"
            >
              Richiedi Informazioni
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
