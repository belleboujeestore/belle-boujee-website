import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--ivory)]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1763336016192-c7b62602e993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjB3b21hbiUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODA5MDcxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Elegant woman embodying Belle Boujee aesthetic"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-6xl md:text-8xl mb-6 tracking-wide" style={{ fontFamily: 'var(--font-serif)' }}>
            Belle Boujee
          </h1>
          <p className="text-xl md:text-2xl mb-4 font-light tracking-widest uppercase" style={{ fontFamily: 'var(--font-sans)' }}>
            For The Boujee Belle In You
          </p>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-light opacity-90 leading-relaxed">
            Where confidence meets elegance. Discover a world of beauty, fashion, and lifestyle curated for the modern woman who knows her worth.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--ivory)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
                A New Era of Elegance
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-[var(--black)]/80" style={{ fontFamily: 'var(--font-sans)' }}>
                <p>
                  Belle Boujee is more than a brand—it's a celebration of the modern woman who embraces her femininity with confidence and grace.
                </p>
                <p>
                  We believe that true beauty radiates from within, enhanced by the artistry of self-expression. Our curated world of beauty, fashion, and lifestyle is designed for women who understand that luxury is not just about what you wear, but how you carry yourself.
                </p>
                <p>
                  Join us in redefining elegance for a new generation—where sophistication meets authenticity, and every woman is empowered to be unapologetically herself.
                </p>
              </div>
            </div>
            <div className="relative h-[600px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764265923632-b2126ec0dedc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBiZWF1dHklMjB3b21hbiUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODA5MDcxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Portrait of confident woman"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--champagne)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Our World
            </h2>
            <p className="text-xl text-[var(--black)]/70 max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-sans)' }}>
              Three pillars that define the Belle Boujee lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Beauty */}
            <div className="group">
              <div className="relative h-[500px] mb-6 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWF1dHklMjBwcm9kdWN0cyUyMGNvc21ldGljcyUyMG5ldXRyYWx8ZW58MXx8fHwxNzgwOTA3MTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Luxury beauty products"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Beauty</h3>
              <p className="text-[var(--black)]/70 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                Discover the art of enhancement. From skincare rituals to makeup mastery, we celebrate beauty in all its forms—authentic, radiant, and uniquely yours.
              </p>
            </div>

            {/* Fashion */}
            <div className="group">
              <div className="relative h-[500px] mb-6 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMGZlbWluaW5lJTIwYWVzdGhldGljfGVufDF8fHx8MTc4MDkwNzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Minimalist fashion aesthetic"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Fashion</h3>
              <p className="text-[var(--black)]/70 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                Style that speaks volumes. Curated looks that blend timeless elegance with contemporary edge, empowering you to express your most confident self.
              </p>
            </div>

            {/* Lifestyle */}
            <div className="group">
              <div className="relative h-[500px] mb-6 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1705944601076-ffa84903c6cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbGlmZXN0eWxlJTIwY2hhbXBhZ25lJTIwYWVzdGhldGljfGVufDF8fHx8MTc4MDkwNzE3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Elegant lifestyle aesthetic"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Lifestyle</h3>
              <p className="text-[var(--black)]/70 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                Elevate every moment. From self-care Sunday to conquering Monday, embrace a lifestyle that honors ambition, wellness, and the art of living beautifully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--soft-beige)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] md:order-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1767786500967-7915154bed41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBiZWF1dHklMjB3b21hbiUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODA5MDcxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Community of confident women"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:order-2">
              <h2 className="text-5xl md:text-6xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
                Join The Movement
              </h2>
              <div className="space-y-6 text-lg leading-relaxed text-[var(--black)]/80" style={{ fontFamily: 'var(--font-sans)' }}>
                <p>
                  Belle Boujee is more than a destination—it's a community of women who inspire, uplift, and empower one another.
                </p>
                <p>
                  Connect with like-minded belles who share your passion for beauty, fashion, and authentic self-expression. Share your journey, discover new perspectives, and celebrate the confidence that comes from being unapologetically you.
                </p>
                <p className="text-xl" style={{ fontFamily: 'var(--font-serif)' }}>
                  Because every woman deserves to feel beautiful, powerful, and extraordinary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Gallery Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--ivory)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              The Belle Edit
            </h2>
            <p className="text-xl text-[var(--black)]/70" style={{ fontFamily: 'var(--font-sans)' }}>
              Your daily dose of inspiration
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762122944695-4ee7032b7c9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBiZWF1dHklMjB3b21hbiUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODA5MDcxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fashion inspiration"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1621341103818-01dada8c6ef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMGZlbWluaW5lJTIwYWVzdGhldGljfGVufDF8fHx8MTc4MDkwNzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Lifestyle aesthetic"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1598528738936-c50861cc75a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBiZWF1dHklMjBwcm9kdWN0cyUyMGNvc21ldGljcyUyMG5ldXRyYWx8ZW58MXx8fHwxNzgwOTA3MTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Beauty essentials"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1579171931975-97962e46be2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMGZlbWluaW5lJTIwYWVzdGhldGljfGVufDF8fHx8MTc4MDkwNzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Style details"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon / Newsletter Section */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-[var(--black)] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
            Something Extraordinary Is Coming
          </h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
            Be the first to experience the Belle Boujee world. Exclusive access, curated content, and insider perks await.
          </p>

          <form className="max-w-md mx-auto mb-8">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-[var(--black)] hover:bg-[var(--champagne)] transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Join Waitlist
              </button>
            </div>
          </form>

          <p className="text-sm opacity-70" style={{ fontFamily: 'var(--font-sans)' }}>
            Join over 10,000 women ready to embrace their boujee belle era
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 md:px-12 lg:px-24 bg-[var(--ivory)] border-t border-[var(--black)]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Belle Boujee
              </h3>
              <p className="text-sm text-[var(--black)]/60 mb-6" style={{ fontFamily: 'var(--font-sans)' }}>
                For The Boujee Belle In You
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-[var(--black)] hover:text-[var(--black)]/60 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-[var(--black)] hover:text-[var(--black)]/60 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-[var(--black)] hover:text-[var(--black)]/60 transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-[var(--black)] hover:text-[var(--black)]/60 transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Explore
              </h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Beauty</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Fashion</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Lifestyle</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Community</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Connect
              </h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">About Us</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Contact</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Press</a></li>
                <li><a href="#" className="text-[var(--black)]/70 hover:text-[var(--black)] transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[var(--black)]/10 text-center">
            <p className="text-sm text-[var(--black)]/50" style={{ fontFamily: 'var(--font-sans)' }}>
              © 2026 Belle Boujee. All rights reserved. Designed with love for the modern woman.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
