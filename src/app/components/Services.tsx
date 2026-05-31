import { Sparkles, Bath, Ear, Scissors, Scissors as ScissorsIcon } from 'lucide-react';
import img2 from '../../imports/image-8.png';

const services = [
  {
    icon: Sparkles,
    title: 'Toelettatura Completa',
    description: 'Trattamenti completi per l\'igiene e la bellezza del cane',
  },
  {
    icon: Bath,
    title: 'Lavaggio e Asciugatura',
    description: 'Prodotti professionali e asciugatura delicata adatta ad ogni tipo di pelo',
  },
  {
    icon: Ear,
    title: 'Pulizia Orecchie',
    description: 'Igiene accurata per il benessere del cane',
  },
  {
    icon: Scissors,
    title: 'Taglio Unghie',
    description: 'Cura e sicurezza durante il trattamento',
  },
  {
    icon: ScissorsIcon,
    title: 'Pulizia Denti',
    description: 'Servizio dedicato all\'igiene orale del cane',
  },
  {
    icon: Sparkles,
    title: 'Taglio Asian Style',
    description: 'Tecnica moderna e raffinata per uno stile elegante e curato',
  },
];

export function Services() {
  return (
    <section id="servizi" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="hero-title text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            I Nostri Servizi
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
            Professionalità, passione e attenzione ai dettagli per il benessere del tuo amico a quattro zampe
          </p>
        </div>

        <div className="mb-12 lg:mb-16">
          <div className="relative bg-card rounded-[3rem] overflow-hidden shadow-xl">
            <img
              src={img2}
              alt="Servizi di toelettatura professionale"
              className="w-full h-64 sm:h-96 lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12 text-white">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl mb-2">
                Ogni cane merita la migliore cura
              </h3>
              <p className="text-lg sm:text-xl opacity-90">
                Seguito con delicatezza, pazienza e tecniche personalizzate
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-card p-6 sm:p-8 rounded-3xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
