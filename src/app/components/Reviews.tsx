import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Calogero Bordonaro',
    rating: 5,
    text: 'La Sig.ra Angela è una toelettatrice seria, competente e scrupolosa. Ho portato da lei i miei cagnolini dopo esperienze negative in altri saloni e mi sono trovato benissimo.',
  },
  {
    name: 'Christian Peri',
    rating: 5,
    text: 'È più di un anno che porto il mio barboncino da Angela. Professionalità e passione per il suo lavoro sono all\'ordine del giorno. Sicuramente la migliore!',
  },
];

export function Reviews() {
  return (
    <section id="recensioni" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="hero-title text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Cosa Dicono i Nostri Clienti
          </h2>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto mb-4">
            La soddisfazione dei nostri clienti è la nostra priorità
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
            <span className="text-primary">⭐ 4.3 / 5 su Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-card p-6 sm:p-8 rounded-3xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-6 text-lg">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-foreground">{review.name}</p>
                  <p className="text-sm text-foreground/60">Cliente verificato</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://search.google.com/local/reviews?placeid=ChIJEQAAAJKQhkcRbQAAAJKQhkc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            Leggi tutte le 36 recensioni su Google
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
