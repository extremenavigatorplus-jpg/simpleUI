import { useReveal } from '@/hooks/useReveal';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const { ref, visible } = useReveal();

  return (
    <section id="contact" className="section-padding bg-ocean-950">
      <div className="container-narrow">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center mb-12`}>
          <p className="text-coral-400 font-medium text-sm tracking-[0.2em] uppercase mb-3">Find Us</p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-4">
            Come Visit Coral Reef
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            We're right on the beach in Mirissa, on Sri Lanka's beautiful south coast.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-2xl min-h-[380px]">
            <iframe
              title="Coral Reef Restaurant location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.4605%2C5.9265%2C80.4905%2C5.9465&layer=mapnik&marker=5.9365%2C80.4755"
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
            />
          </div>

          {/* Contact details */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-center space-y-7">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-coral-500/20 flex items-center justify-center text-coral-400">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">Location</h3>
                <p className="text-white/60 leading-relaxed">
                  Beach Road, Mirissa<br />
                  South Coast, Sri Lanka
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-coral-500/20 flex items-center justify-center text-coral-400">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">Phone</h3>
                <a href="tel:+94771234567" className="text-white/60 hover:text-white transition-colors">
                  +94 77 123 4567
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-coral-500/20 flex items-center justify-center text-coral-400">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">Email</h3>
                <a href="mailto:hello@coralreef.lk" className="text-white/60 hover:text-white transition-colors">
                  hello@coralreef.lk
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-coral-500/20 flex items-center justify-center text-coral-400">
                <Clock size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">Opening Hours</h3>
                <p className="text-white/60 leading-relaxed">
                  Monday – Sunday<br />
                  Lunch: 11:30 AM – 2:30 PM<br />
                  Dinner: 6:00 PM – 10:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
