import { ChevronDown, Star, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/12446345/pexels-photo-12446345.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Tropical beach sunset with palm trees"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/60 via-ocean-950/40 to-ocean-950/80" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-ocean-950/70 to-ocean-950" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in">
          <MapPin size={14} className="text-coral-400" />
          <span className="text-sm text-white/90 font-medium tracking-wide">South Coast · Sri Lanka</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-semibold leading-[1.05] mb-6 animate-fade-in-up">
          Where the Ocean
          <br />
          Meets Your Plate
        </h1>

        <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          Beachfront dining on the golden shores of Sri Lanka's south coast.
          Fresh-caught seafood, tropical flavours, and sunsets you can taste.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <a href="#reserve" className="btn-primary">
            Book Your Table
          </a>
          <a href="#menu" className="btn-outline">
            Explore the Menu
          </a>
        </div>

        <div className="flex items-center justify-center gap-1 mt-10 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="text-coral-400 fill-coral-400" />
          ))}
          <span className="text-white/70 text-sm ml-2 ml-3">Loved by 2,000+ guests</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
