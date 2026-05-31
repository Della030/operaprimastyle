import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="font-medium text-foreground text-sm sm:text-base">Opera Prima Style</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Toelettatura Professionale</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-foreground/80 hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('academy')} className="text-foreground/80 hover:text-primary transition-colors">
              Academy
            </button>
            <button onClick={() => scrollToSection('servizi')} className="text-foreground/80 hover:text-primary transition-colors">
              Servizi
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-foreground/80 hover:text-primary transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('recensioni')} className="text-foreground/80 hover:text-primary transition-colors">
              Recensioni
            </button>
            <button onClick={() => scrollToSection('contatti')} className="text-foreground/80 hover:text-primary transition-colors">
              Contatti
            </button>
            <a
              href="tel:3407996839"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              Chiama
            </a>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground/80 hover:text-primary"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('academy')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Academy
            </button>
            <button onClick={() => scrollToSection('servizi')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Servizi
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('recensioni')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Recensioni
            </button>
            <button onClick={() => scrollToSection('contatti')} className="block w-full text-left px-4 py-3 text-foreground/80 hover:text-primary hover:bg-muted rounded-2xl transition-colors">
              Contatti
            </button>
            <a
              href="tel:3407996839"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Chiama Ora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
