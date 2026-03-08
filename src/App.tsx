import { useEffect, useRef, useState } from 'react';

function App() {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = sectionRefs.current.indexOf(entry.target as HTMLElement);
          if (entry.isIntersecting && index !== -1) {
            setVisibleSections((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '-50px 0px' }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const setRef = (index: number) => (el: HTMLElement | null) => {
    sectionRefs.current[index] = el;
  };

  const isVisible = (index: number) => visibleSections.has(index);

  return (
    <div className="bg-black min-h-screen">
      {/* Page 1: Cover - Editorial */}
      <section 
        ref={setRef(0)}
        className="min-h-screen relative flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/media/191810.jpg" 
            alt="Moonlight" 
            className="w-full h-full object-cover opacity-40 image-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>

        {/* Editorial Content */}
        <div className="relative z-10 text-center px-8 max-w-4xl">
          <div className={`transition-all duration-1000 ${isVisible(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="editorial-caption mb-8">A Love Story</p>
          </div>
          
          <h1 className={`font-display text-7xl md:text-9xl lg:text-[12rem] text-white leading-none mb-6 transition-all duration-1000 delay-200 ${isVisible(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Moonlight
          </h1>
          
          <div className={`editorial-line w-24 mx-auto mb-8 transition-all duration-1000 delay-500 ${isVisible(0) ? 'opacity-100' : 'opacity-0'}`} />
          
          <p className={`font-body text-xl md:text-2xl text-gray-300 italic mb-4 transition-all duration-1000 delay-700 ${isVisible(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Jessica Udochukwu
          </p>
          
          <p className={`editorial-caption text-purple-editorial transition-all duration-1000 delay-900 ${isVisible(0) ? 'opacity-100' : 'opacity-0'}`}>
            Nineteen on the Thirteenth of March
          </p>
        </div>

        {/* Corner Details */}
        <div className="absolute bottom-8 left-8">
          <p className="editorial-caption text-gray-500">Vol. I</p>
        </div>
        <div className="absolute bottom-8 right-8">
          <p className="editorial-caption text-gray-500">2026</p>
        </div>
      </section>

      {/* Page 2: The Beginning - Split Layout */}
      <section 
        ref={setRef(1)}
        className="min-h-screen grid lg:grid-cols-2"
      >
        {/* Left: Image */}
        <div className="relative h-[50vh] lg:h-auto">
          <img 
            src="/media/204571.jpg" 
            alt="Jessica" 
            className="w-full h-full object-cover image-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 lg:block hidden" />
        </div>

        {/* Right: Content */}
        <div className="flex items-center justify-center p-8 lg:p-16">
          <div className="max-w-lg">
            <p className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(1) ? 'opacity-100' : 'opacity-0'}`}>
              01 — THE BEGINNING
            </p>
            
            <h2 className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "You actually did<br />make my day"
            </h2>
            
            <div className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(1) ? 'opacity-100' : 'opacity-0'}`} />
            
            <p className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-400 ${isVisible(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              I won't lie — I was really happy when you said I made your day. 
              It still feels surreal that you had me text you here.
            </p>
            
            <p className={`font-body text-lg text-gray-400 leading-relaxed transition-all duration-1000 delay-500 ${isVisible(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              From that first "Heyyyyyyyyy" to discovering we're connected 
              in ways we never imagined. Small world, you said. Crazy, I replied.
            </p>
          </div>
        </div>
      </section>

      {/* Page 3: Full Bleed Quote */}
      <section 
        ref={setRef(2)}
        className="min-h-screen relative flex items-center justify-center"
      >
        <div className="absolute inset-0">
          <video 
            src="/media/185043.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <p className={`editorial-caption mb-12 text-purple-editorial transition-all duration-1000 ${isVisible(2) ? 'opacity-100' : 'opacity-0'}`}>
            HER WORDS
          </p>
          
          <blockquote className={`font-display text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-12 transition-all duration-1000 delay-200 ${isVisible(2) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            "You talking to me doesn't make things heavy, 
            <span className="text-purple-editorial italic"> it makes them real.</span>"
          </blockquote>
          
          <p className={`font-body text-gray-400 text-lg transition-all duration-1000 delay-400 ${isVisible(2) ? 'opacity-100' : 'opacity-0'}`}>
            — Moonlight
          </p>
        </div>
      </section>

      {/* Page 4: Locking In */}
      <section 
        ref={setRef(3)}
        className="min-h-screen grid lg:grid-cols-2"
      >
        {/* Left: Content */}
        <div className="flex items-center justify-center p-8 lg:p-16 order-2 lg:order-1">
          <div className="max-w-lg">
            <p className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(3) ? 'opacity-100' : 'opacity-0'}`}>
              02 — INTENTION
            </p>
            
            <h2 className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "I really want<br />to lock in with you"
            </h2>
            
            <div className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(3) ? 'opacity-100' : 'opacity-0'}`} />
            
            <p className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-400 ${isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              The first time the thought came, I brushed it off as cheesy. 
              But as we kept talking — I don't know when this became serious to me.
            </p>
            
            <p className={`font-body text-lg text-gray-400 leading-relaxed mb-6 transition-all duration-1000 delay-500 ${isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              I'm serious about you. I'm not a child anymore. 
              I know what's good for me and I know that's you.
            </p>

            <p className={`font-body text-purple-editorial italic text-lg transition-all duration-1000 delay-600 ${isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "Actions matter more to me. Consistency and honesty."
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative h-[50vh] lg:h-auto order-1 lg:order-2">
          <img 
            src="/media/207140.jpg" 
            alt="Us" 
            className="w-full h-full object-cover image-editorial object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/50 lg:block hidden" />
        </div>
      </section>

      {/* Page 5: The Connection */}
      <section 
        ref={setRef(4)}
        className="min-h-screen relative flex items-center justify-center py-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-8">
          <div className="text-center mb-16">
            <p className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(4) ? 'opacity-100' : 'opacity-0'}`}>
              03 — THE DISCOVERY
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 delay-200 ${isVisible(4) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <img 
                src="/media/206649.jpg" 
                alt="Us Together" 
                className="w-full aspect-[4/5] object-cover image-editorial"
              />
              <p className="editorial-caption mt-4 text-gray-500">The moment everything changed</p>
            </div>

            <div>
              <h3 className={`font-display text-3xl md:text-4xl text-white mb-8 transition-all duration-1000 delay-300 ${isVisible(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "This is crazyyy"
              </h3>
              
              <div className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-400 ${isVisible(4) ? 'opacity-100' : 'opacity-0'}`} />
              
              <p className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-500 ${isVisible(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Finding out your uncle is Kingsley. That we're connected through 
                family we never knew we shared. The world is impossibly small.
              </p>
              
              <p className={`font-body text-lg text-gray-400 leading-relaxed mb-6 transition-all duration-1000 delay-600 ${isVisible(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "It makes things easier for me," I said. And I meant it. 
                Because somehow, the universe was already writing our story.
              </p>

              <p className={`font-body text-purple-editorial italic text-lg transition-all duration-1000 delay-700 ${isVisible(4) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "We're not related. Me and you."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 6: Her Words About You */}
      <section 
        ref={setRef(5)}
        className="min-h-screen relative flex items-center justify-center"
      >
        <div className="absolute inset-0">
          <video 
            src="/media/206414.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8">
          <p className={`editorial-caption mb-12 text-center text-purple-editorial transition-all duration-1000 ${isVisible(5) ? 'opacity-100' : 'opacity-0'}`}>
            WHAT SHE SEES IN YOU
          </p>

          <div className="space-y-12">
            <div className={`transition-all duration-1000 delay-200 ${isVisible(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="font-display text-2xl md:text-3xl text-white italic mb-4">
                "I like how ambitious you are. It's really cute how you have plans 
                and know what you want to accomplish. That kind of drive is attractive."
              </p>
            </div>

            <div className={`editorial-line w-full transition-all duration-1000 delay-400 ${isVisible(5) ? 'opacity-100' : 'opacity-0'}`} />

            <div className={`transition-all duration-1000 delay-500 ${isVisible(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="font-display text-2xl md:text-3xl text-white italic mb-4">
                "That sounds exhausting... so many setbacks would have broken a lot of people, 
                but you kept going. I'm genuinely proud of you."
              </p>
            </div>

            <div className={`editorial-line w-full transition-all duration-1000 delay-700 ${isVisible(5) ? 'opacity-100' : 'opacity-0'}`} />

            <div className={`transition-all duration-1000 delay-800 ${isVisible(5) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="font-display text-2xl md:text-3xl text-purple-editorial italic">
                "As long as I'm here and you keep up the good work, 
                you'll definitely get reactions like this."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 7: Future Husband */}
      <section 
        ref={setRef(6)}
        className="min-h-screen grid lg:grid-cols-2"
      >
        {/* Left: Image */}
        <div className="relative h-[50vh] lg:h-auto">
          <img 
            src="/media/191810.jpg" 
            alt="Moonlight" 
            className="w-full h-full object-cover image-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 lg:block hidden" />
        </div>

        {/* Right: Content */}
        <div className="flex items-center justify-center p-8 lg:p-16">
          <div className="max-w-lg">
            <p className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(6) ? 'opacity-100' : 'opacity-0'}`}>
              04 — THE PROMISE
            </p>
            
            <h2 className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(6) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "Your spot is safe"
            </h2>
            
            <div className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(6) ? 'opacity-100' : 'opacity-0'}`} />
            
            <p className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-400 ${isVisible(6) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "Don't worry, future husband… your spot is safe. 
              Step by step, remember?"
            </p>
            
            <p className={`font-body text-lg text-gray-400 leading-relaxed mb-6 transition-all duration-1000 delay-500 ${isVisible(6) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "I like intentional energy. Let's just keep doing this one step at a time."
            </p>

            <p className={`font-body text-purple-editorial italic text-lg transition-all duration-1000 delay-600 ${isVisible(6) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              "We'll conquer the world together."
            </p>
          </div>
        </div>
      </section>

      {/* Page 8: Safety */}
      <section 
        ref={setRef(7)}
        className="min-h-screen relative flex items-center justify-center py-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/5 to-black" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <p className={`editorial-caption mb-12 text-purple-editorial transition-all duration-1000 ${isVisible(7) ? 'opacity-100' : 'opacity-0'}`}>
            THE VOW
          </p>

          <div className={`transition-all duration-1000 delay-200 ${isVisible(7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-display text-3xl md:text-5xl text-white leading-tight mb-12">
              "I wouldn't just disappear like that, 
              <span className="text-purple-editorial italic">I promise.</span>"
            </p>
          </div>

          <div className={`editorial-line w-24 mx-auto mb-12 transition-all duration-1000 delay-400 ${isVisible(7) ? 'opacity-100' : 'opacity-0'}`} />

          <div className={`transition-all duration-1000 delay-500 ${isVisible(7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-body text-xl text-gray-300 leading-relaxed mb-8">
              "The real you is exactly what I'm intrigued by… 
              so don't hold back."
            </p>
          </div>

          <div className={`transition-all duration-1000 delay-700 ${isVisible(7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-display text-2xl md:text-3xl text-purple-editorial italic">
              "You're safe with me, okay?"
            </p>
          </div>
        </div>
      </section>

      {/* Page 9: Final - Birthday */}
      <section 
        ref={setRef(8)}
        className="min-h-screen relative flex items-center justify-center"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-500/30 rounded-full animate-subtle-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
          <p className={`editorial-caption mb-8 text-purple-editorial transition-all duration-1000 ${isVisible(8) ? 'opacity-100' : 'opacity-0'}`}>
            HAPPY BIRTHDAY
          </p>

          <h2 className={`font-display text-5xl md:text-7xl lg:text-8xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(8) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Nineteen
          </h2>

          <div className={`editorial-line w-32 mx-auto mb-8 transition-all duration-1000 delay-400 ${isVisible(8) ? 'opacity-100' : 'opacity-0'}`} />

          <p className={`font-body text-xl text-gray-300 leading-relaxed mb-8 transition-all duration-1000 delay-500 ${isVisible(8) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Distance means so little when someone means so much.
            Buy yourself lots of chocolates, my love. 
            You deserve all the sweetness in the world.
          </p>

          <div className={`transition-all duration-1000 delay-700 ${isVisible(8) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-body text-lg text-gray-400 italic mb-12">
              "How wouldn't I be your peace? 
              <span className="text-purple-editorial">I come with good vibes only.</span>"
            </p>
          </div>

          <div className={`transition-all duration-1000 delay-900 ${isVisible(8) ? 'opacity-100' : 'opacity-0'}`}>
            <p className="editorial-caption text-gray-500 mb-4">With love,</p>
            <p className="font-display text-3xl text-white">Ifie</p>
          </div>

          <div className={`mt-16 transition-all duration-1000 delay-1000 ${isVisible(8) ? 'opacity-100' : 'opacity-0'}`}>
            <p className="editorial-caption text-gray-600">
              March 13, 2026
            </p>
          </div>
        </div>

        {/* Corner Details */}
        <div className="absolute bottom-8 left-8">
          <p className="editorial-caption text-gray-600">To Moonlight</p>
        </div>
        <div className="absolute bottom-8 right-8">
          <p className="editorial-caption text-gray-600">Forever & Always</p>
        </div>
      </section>
    </div>
  );
}

export default App;
