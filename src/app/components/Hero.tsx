import img1 from '../../imports/image-12.png';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-block bg-accent/30 text-primary px-4 py-2 rounded-full">
              <span className="text-sm">Toelettatura Professionale</span>
            </div>

            <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
              Il benessere e la bellezza del tuo cane,{' '}
              <span className="text-primary">prima di tutto</span>
            </h1>

            <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
              Professionalità, passione e amore per gli animali in un ambiente sicuro e accogliente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:3407996839"
                className="flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full hover:opacity-90 transition-all hover:scale-105"
              >
                Chiama Ora
              </a>
              <button
                onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-3 bg-secondary text-secondary-foreground px-8 py-4 rounded-full hover:bg-accent transition-colors"
              >
                Come Arrivare
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl text-primary mb-2">500+</div>
                <div className="text-sm text-foreground/60">Clienti Felici</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl text-primary mb-2">10+</div>
                <div className="text-sm text-foreground/60">Anni Esperienza</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl text-primary mb-2">4.3</div>
                <div className="text-sm text-foreground/60">⭐ Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[3rem] blur-3xl"></div>
            <div className="relative bg-card rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src={img1}
                alt="Barboncino toelettato presso Opera Prima Style"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
