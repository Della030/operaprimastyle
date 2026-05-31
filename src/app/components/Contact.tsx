import { MapPin, Phone, Clock } from 'lucide-react';

const hours = [
  { day: 'Lunedì', hours: 'Chiuso', dayIndex: 1 },
  { day: 'Martedì', hours: '10:00 – 18:00', dayIndex: 2 },
  { day: 'Mercoledì', hours: '10:00 – 18:00', dayIndex: 3 },
  { day: 'Giovedì', hours: '10:00 – 18:00', dayIndex: 4 },
  { day: 'Venerdì', hours: '10:00 – 18:00', dayIndex: 5 },
  { day: 'Sabato', hours: '10:00 – 18:00', dayIndex: 6 },
  { day: 'Domenica', hours: 'Chiuso', dayIndex: 0 },
];

export function Contact() {
  const today = new Date().getDay();
  return (
    <section id="contatti" className="py-16 sm:py-24 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="hero-title text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Vieni a Trovarci
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
            Siamo a Corbetta e ti aspettiamo per prenderci cura del tuo amico a quattro zampe
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-card rounded-3xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.234567890123!2d8.914793315529252!3d45.45890897910078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786922f0f0f0f0f%3A0x1234567890abcdef!2sVia%20Eugenio%20Villoresi%2C%2020011%20Corbetta%20MI!5e0!3m2!1sit!2sit!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa Opera Prima Style - Via Eugenio Villoresi, Corbetta"
            ></iframe>
          </div>

          <div className="space-y-6">
            <div className="bg-card p-6 rounded-3xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2">Indirizzo</h3>
                  <p className="text-foreground/70">
                    Via Eugenio Villoresi B<br />
                    20011 Corbetta (MI)
                  </p>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Via+Eugenio+Villoresi+B,+20011+Corbetta+MI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:underline mt-2"
                  >
                    Ottieni indicazioni
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-3xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2">Telefono</h3>
                  <a
                    href="tel:3407996839"
                    className="text-lg text-primary hover:underline"
                  >
                    340 799 6839
                  </a>
                  <p className="text-sm text-foreground/60 mt-1">
                    Chiama per prenotare o richiedere informazioni
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-3xl border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-4">Orari di Apertura</h3>
                  <div className="space-y-2">
                    {hours.map((item, index) => {
                      const isToday = item.dayIndex === today;
                      const isOpen = item.hours !== 'Chiuso';
                      return (
                        <div
                          key={index}
                          className={`flex justify-between items-center py-2 border-b border-border last:border-0 ${
                            isToday ? 'bg-primary/10 -mx-2 px-2 rounded-lg' : ''
                          }`}
                        >
                          <span className={isToday ? 'text-primary font-medium' : 'text-foreground/70'}>
                            {item.day} {isToday && `(Oggi ${isOpen ? '- Aperto' : '- Chiuso'})`}
                          </span>
                          <span className={item.hours === 'Chiuso' ? 'text-foreground/40' : isToday ? 'text-primary font-medium' : 'text-foreground'}>
                            {item.hours}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
