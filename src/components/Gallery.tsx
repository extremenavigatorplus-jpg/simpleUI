import { useReveal } from '@/hooks/useReveal';

const images = [
  {
    src: 'https://images.pexels.com/photos/4975823/pexels-photo-4975823.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Outdoor seaside dining at sunset',
    span: 'lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/2531185/pexels-photo-2531185.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Tropical cocktails with garnishes',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/11374421/pexels-photo-11374421.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Grilled seafood platter',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/38149974/pexels-photo-38149974.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Seaside cafe with ocean views',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/3320497/pexels-photo-3320497.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Cocktails on the beach at sunset',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/31767815/pexels-photo-31767815.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Rooftop terrace with ocean view at sunset',
    span: 'lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/14537699/pexels-photo-14537699.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Shrimp curry with fresh mint',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/8755072/pexels-photo-8755072.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Fresh tropical fruit platter',
    span: '',
  },
];

export default function Gallery() {
  const { ref, visible } = useReveal();

  return (
    <section id="gallery" className="section-padding bg-ocean-950 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-ocean-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-coral-500/10 blur-3xl" />
      <div className="container-narrow relative z-10">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} text-center mb-12`}>
          <p className="text-coral-400 font-medium text-sm tracking-[0.2em] uppercase mb-3">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-4">
            Moments by the Sea
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            From golden-hour dinners to vibrant plates — a glimpse of life at Coral Reef.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl overflow-hidden shadow-xl shadow-black/20 ring-1 ring-white/15 cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ocean-950/0 group-hover:bg-ocean-950/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
