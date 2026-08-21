import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

type Category = 'Starters' | 'Mains' | 'Desserts' | 'Drinks';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  tag?: string;
  image: string;
}

const menu: Record<Category, MenuItem[]> = {
  Starters: [
    {
      name: 'Devilled Fish Bites',
      description: 'Crispy fried fish tossed in a sweet-and-spicy onion-chili glaze.',
      price: 'Rs 1,200',
      tag: 'Signature',
      image: 'https://images.pexels.com/photos/4869334/pexels-photo-4869334.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Coconut Prawn Tempura',
      description: 'Lightly battered prawns with a toasted-coconut crust and lime aioli.',
      price: 'Rs 1,800',
      image: 'https://images.pexels.com/photos/37962050/pexels-photo-37962050.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Fresh Catch Ceviche',
      description: "Day's catch cured in lime, coconut milk, green chili, and curry leaf.",
      price: 'Rs 1,500',
      image: 'https://images.pexels.com/photos/28559509/pexels-photo-28559509.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  Mains: [
    {
      name: 'Sri Lankan Fish Curry',
      description: 'Slow-cooked reef fish in roasted coconut curry, served with red rice.',
      price: 'Rs 2,400',
      tag: 'Chef\'s Pick',
      image: 'https://images.pexels.com/photos/35532834/pexels-photo-35532834.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Grilled Whole Lobster',
      description: 'Char-grilled lobster with garlic butter, lime, and garden salad.',
      price: 'Rs 4,500',
      image: 'https://images.pexels.com/photos/6510297/pexels-photo-6510297.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Prawn & Coconut Rice',
      description: 'Fragrant rice cooked in coconut milk with tiger prawns and spices.',
      price: 'Rs 2,100',
      image: 'https://images.pexels.com/photos/30258612/pexels-photo-30258612.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Seared Scallops & Grilled Fish',
      description: 'Pan-seared scallops with grilled catch of the day and seasonal vegetables.',
      price: 'Rs 3,200',
      image: 'https://images.pexels.com/photos/29075862/pexels-photo-29075862.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  Desserts: [
    {
      name: 'Tropical Fruit Platter',
      description: 'Fresh mango, papaya, pineapple, and dragon fruit with lime honey.',
      price: 'Rs 900',
      image: 'https://images.pexels.com/photos/20848536/pexels-photo-20848536.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Coconut Sago Pudding',
      description: 'Creamy sago with palm sugar syrup and toasted coconut flakes.',
      price: 'Rs 750',
      image: 'https://images.pexels.com/photos/6127222/pexels-photo-6127222.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Berry & Citrus Tart',
      description: 'Buttery tart filled with seasonal berries and a citrus cream.',
      price: 'Rs 950',
      image: 'https://images.pexels.com/photos/12125059/pexels-photo-12125059.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  Drinks: [
    {
      name: 'Coconut Mojito',
      description: 'White rum, fresh mint, lime, and king coconut water over crushed ice.',
      price: 'Rs 1,100',
      tag: 'House Special',
      image: 'https://images.pexels.com/photos/32206893/pexels-photo-32206893.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Sunset Cocktail',
      description: 'Arrack, passion fruit, and grenadine — a sunset in a glass.',
      price: 'Rs 1,250',
      image: 'https://images.pexels.com/photos/2531184/pexels-photo-2531184.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      name: 'Tropical Fruit Punch',
      description: 'Mango, pineapple, and lime with a hint of ginger — non-alcoholic.',
      price: 'Rs 650',
      image: 'https://images.pexels.com/photos/5856354/pexels-photo-5856354.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
};

const categories = Object.keys(menu) as Category[];

export default function MenuSection() {
  const [active, setActive] = useState<Category>('Mains');
  const { ref, visible } = useReveal();
  const items = menu[active];

  return (
    <section id="menu" className="section-padding bg-ocean-950 relative overflow-hidden">
      {/* Decorative wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-coral-400 via-ocean-400 to-coral-400" />

      <div className="container-narrow relative z-10">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center mb-12`}>
          <p className="text-coral-400 font-medium text-sm tracking-[0.2em] uppercase mb-3">Our Menu</p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-4">
            Crafted from the Coast
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            A seasonal menu that changes with the tides. Here's a taste of what awaits.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                active === cat
                  ? 'bg-coral-500 text-white shadow-lg shadow-coral-500/30'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/90'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div
              key={item.name}
              className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-coral-400/40 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.08}s`, opacity: 0, animationFillMode: 'forwards' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-coral-500 text-white text-xs font-medium tracking-wide">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-lg font-semibold text-white">{item.name}</h3>
                  <span className="text-coral-400 font-medium whitespace-nowrap text-sm pt-0.5">{item.price}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/40 text-sm mt-10">
          Menu is seasonal and subject to daily availability. Prices in Sri Lankan Rupees.
        </p>
      </div>
    </section>
  );
}
