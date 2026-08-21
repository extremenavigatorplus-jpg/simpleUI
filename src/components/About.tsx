import { useReveal } from '@/hooks/useReveal';
import { Leaf, Fish, Sun } from 'lucide-react';

const features = [
  {
    icon: Fish,
    title: 'Ocean-Fresh Seafood',
    text: 'Caught each morning by local fishermen and on your plate by noon.',
  },
  {
    icon: Leaf,
    title: 'Authentic Sri Lankan Flavours',
    text: 'Traditional recipes with coconut, spices, and tropical produce.',
  },
  {
    icon: Sun,
    title: 'Unbeatable Sunset Views',
    text: 'Dine with your toes in the sand as the sun dips into the Indian Ocean.',
  },
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section-padding bg-ocean-950 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-ocean-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-coral-500/10 blur-3xl" />
      <div className="container-narrow relative z-10">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image side */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 ring-1 ring-white/15">
                <img
                  src="https://images.pexels.com/photos/18058186/pexels-photo-18058186.jpeg?auto=compress&cs=tinysrgb&w=940"
                  alt="Beachfront restaurant terrace at twilight"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-ocean-950 hidden sm:block">
                <img
                  src="https://images.pexels.com/photos/38974633/pexels-photo-38974633.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Fresh fish at a Sri Lankan market"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-5 -left-5 bg-coral-500 text-white rounded-2xl px-6 py-4 shadow-xl">
                <p className="font-display text-3xl font-semibold leading-none">15+</p>
                <p className="text-xs mt-1 text-white/85">Years on the shore</p>
              </div>
            </div>

            {/* Text side */}
            <div>
              <p className="text-coral-400 font-medium text-sm tracking-[0.2em] uppercase mb-3">Our Story</p>
              <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-6 leading-tight">
                A Taste of Paradise, Rooted in Tradition
              </h2>
              <p className="text-white/70 leading-relaxed mb-5">
                Coral Reef began as a humble beachside kitchen, grilling the morning's
                catch over open coconuts for passing travellers. Today, we're a beloved
                destination on Sri Lanka's south coast — but our soul hasn't changed.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                Every dish celebrates the bounty of the Indian Ocean and the spice
                gardens of the south. We work with local fishermen, farmers, and
                growers to bring you food that's honest, vibrant, and unmistakably
                Sri Lankan.
              </p>

              <div className="space-y-5">
                {features.map((f) => (
                  <div key={f.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-ocean-300 backdrop-blur-md">
                      <f.icon size={22} strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white mb-0.5">{f.title}</h3>
                      <p className="text-white/55 text-sm leading-relaxed">{f.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
