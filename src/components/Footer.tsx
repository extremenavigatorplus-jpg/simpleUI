import { Waves, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ocean-950 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-coral-500 text-white">
                <Waves size={20} strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-semibold text-white tracking-wide">Coral Reef</span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Beachfront dining on Sri Lanka's south coast. Fresh seafood, tropical cocktails,
              and unforgettable sunsets since 2010.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2.5">
              <li><a href="#about" className="text-white/50 hover:text-coral-400 transition-colors text-sm">About Us</a></li>
              <li><a href="#menu" className="text-white/50 hover:text-coral-400 transition-colors text-sm">Our Menu</a></li>
              <li><a href="#gallery" className="text-white/50 hover:text-coral-400 transition-colors text-sm">Gallery</a></li>
              <li><a href="#reserve" className="text-white/50 hover:text-coral-400 transition-colors text-sm">Reservations</a></li>
              <li><a href="#contact" className="text-white/50 hover:text-coral-400 transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              <a href="#" aria-label="Instagram" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-coral-500 hover:text-white transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-coral-500 hover:text-white transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-coral-500 hover:text-white transition-all duration-300">
                <Twitter size={20} />
              </a>
            </div>
            <p className="text-white/50 text-sm">Beach Road, Mirissa · South Coast, Sri Lanka</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Coral Reef Restaurant. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">Crafted with love on the Indian Ocean.</p>
        </div>
      </div>
    </footer>
  );
}
