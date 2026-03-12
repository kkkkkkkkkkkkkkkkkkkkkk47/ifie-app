import { useEffect, useRef, useState } from "react";

function App() {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(
    new Set(),
  );
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = sectionRefs.current.indexOf(
            entry.target as HTMLElement,
          );
          if (entry.isIntersecting && index !== -1) {
            setVisibleSections((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: "-50px 0px" },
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
      {/* Page 1: Cover - Birthday Edition */}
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
          <div
            className={`transition-all duration-1000 ${isVisible(0) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="editorial-caption mb-8">A Birthday Celebration</p>
          </div>

          <h1
            className={`font-display text-7xl md:text-9xl lg:text-[12rem] text-white leading-none mb-6 transition-all duration-1000 delay-200 ${isVisible(0) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Nineteen
          </h1>

          <div
            className={`editorial-line w-24 mx-auto mb-8 transition-all duration-1000 delay-500 ${isVisible(0) ? "opacity-100" : "opacity-0"}`}
          />

          <p
            className={`font-body text-xl md:text-2xl text-gray-300 italic mb-4 transition-all duration-1000 delay-700 ${isVisible(0) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Jessica Udochukwu
          </p>

          <p
            className={`editorial-caption text-purple-editorial transition-all duration-1000 delay-900 ${isVisible(0) ? "opacity-100" : "opacity-0"}`}
          >
            March 13, 2026
          </p>
        </div>

        {/* Corner Details */}
        <div className="absolute bottom-8 left-8">
          <p className="editorial-caption text-gray-500">Vol. I</p>
        </div>
        <div className="absolute bottom-8 right-8">
          <p className="editorial-caption text-gray-500">Moonlight Edition</p>
        </div>
      </section>

      {/* Page 2: Birthday Blessing */}
      <section ref={setRef(1)} className="min-h-screen grid lg:grid-cols-2">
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
            <p
              className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(1) ? "opacity-100" : "opacity-0"}`}
            >
              01 — A PRAYER
            </p>

            <h2
              className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(1) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              May This Year
              <br />
              Bring You
            </h2>

            <div
              className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(1) ? "opacity-100" : "opacity-0"}`}
            />

            <p
              className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-400 ${isVisible(1) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              The peace you give to others. The strength you show when life gets
              heavy. The joy that lights up your face and makes everyone around
              you feel at home.
            </p>

            <p
              className={`font-body text-lg text-gray-400 leading-relaxed transition-all duration-1000 delay-500 ${isVisible(1) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              May your nineteenth year be filled with moments that make you
              laugh until your stomach hurts (hopefully not too much 😩),
              achievements that make you proud of how far you've come, and love
              so much love, surrounding you every single day, my darlingggg 💕
            </p>
          </div>
        </div>
      </section>

      {/* Page 3: Full Bleed - Who She Is */}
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
          <p
            className={`editorial-caption mb-12 text-purple-editorial transition-all duration-1000 ${isVisible(2) ? "opacity-100" : "opacity-0"}`}
          >
            WHAT I SEE IN YOU
          </p>

          <blockquote
            className={`font-display text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-12 transition-all duration-1000 delay-200 ${isVisible(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            "I come with
            <span className="text-purple-editorial italic">
              good vibes only.
            </span>
            "
          </blockquote>

          <p
            className={`font-body text-lg text-gray-400 leading-relaxed mb-8 transition-all duration-1000 delay-400 ${isVisible(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            And you do. You bring light into every conversation, every moment,
            across my whole day. Your energy is contagious. Your kindness is
            genuine and you always find a way to make my heart melt.
          </p>

          <p
            className={`font-body text-lg text-gray-300 leading-relaxed transition-all duration-1000 delay-500 ${isVisible(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            At nineteen, you already know who you are. You know what you want.
            You know how to make me feel seen. You're a priceless treasure, and
            that's worth celebrating.
          </p>
        </div>
      </section>

      {/* Page 4: Wishes for the Year */}
      <section ref={setRef(3)} className="min-h-screen grid lg:grid-cols-2">
        {/* Left: Content */}
        <div className="flex items-center justify-center p-8 lg:p-16 order-2 lg:order-1">
          <div className="max-w-lg">
            <p
              className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(3) ? "opacity-100" : "opacity-0"}`}
            >
              02 — WISHES
            </p>

            <h2
              className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              For Your
              <br />
              Nineteenth Year
            </h2>

            <div
              className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(3) ? "opacity-100" : "opacity-0"}`}
            />

            <div className="space-y-6">
              <p
                className={`font-body text-lg text-gray-300 leading-relaxed transition-all duration-1000 delay-400 ${isVisible(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <span className="text-purple-editorial">Success</span> in
                everything you set your mind to. Your drive is unmatched (until
                you met me of course 😁) may it take you places beyond your
                wildest dreams.
              </p>

              <p
                className={`font-body text-lg text-gray-400 leading-relaxed transition-all duration-1000 delay-500 ${isVisible(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <span className="text-purple-editorial">Health</span> —
                physical, emotional, mental. May you always have the strength to
                keep going, even on the hard days.
              </p>

              <p
                className={`font-body text-lg text-gray-300 leading-relaxed transition-all duration-1000 delay-600 ${isVisible(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <span className="text-purple-editorial">
                  Joy in the little things
                </span>{" "}
                — good food, laughter you don't have to hold back (especially
                when you're with meeee), quiet moments of peace (and of course
                playlists to go with it 🤭)
              </p>

              <p
                className={`font-body text-lg text-gray-300 leading-relaxed transition-all duration-1000 delay-600 ${isVisible(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <span className="text-purple-editorial">Love</span> that
                surrounds you, lifts you, and reminds you how deeply you are
                cherished.
              </p>
            </div>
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

      {/* Page 5: Her Strength */}
      <section
        ref={setRef(4)}
        className="min-h-screen relative flex items-center justify-center py-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black" />

        <div className="relative z-10 max-w-5xl mx-auto px-8">
          <div className="text-center mb-16">
            <p
              className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(4) ? "opacity-100" : "opacity-0"}`}
            >
              03 — YOUR STRENGTH
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 delay-200 ${isVisible(4) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <img
                src="/media/206649.jpg"
                alt="Us Together"
                className="w-full aspect-[4/5] object-cover image-editorial"
              />
              <p className="editorial-caption mt-4 text-gray-500">
                The light you carry
              </p>
            </div>

            <div>
              <h3
                className={`font-display text-3xl md:text-4xl text-white mb-8 transition-all duration-1000 delay-300 ${isVisible(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                "We'll get through it"
              </h3>

              <div
                className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-400 ${isVisible(4) ? "opacity-100" : "opacity-0"}`}
              />

              <p
                className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-500 ${isVisible(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                That's what you said. And that's who you are — someone who faces
                challenges head-on, who doesn't back down, who believes that
                together, anything is possible.
              </p>

              <p
                className={`font-body text-lg text-gray-400 leading-relaxed mb-6 transition-all duration-1000 delay-600 ${isVisible(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                Your resilience inspires me. Your optimism lifts me. Your belief
                in us gives me courage I didn't know I had.
              </p>

              <p
                className={`font-body text-purple-editorial italic text-lg transition-all duration-1000 delay-700 ${isVisible(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                May this year reward every bit of that strength tenfold.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 6: Her Words */}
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
          <p
            className={`editorial-caption mb-12 text-center text-purple-editorial transition-all duration-1000 ${isVisible(5) ? "opacity-100" : "opacity-0"}`}
          >
            WORDS YOU'VE GIFTED ME
          </p>

          <div className="space-y-12">
            <div
              className={`transition-all duration-1000 delay-200 ${isVisible(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <p className="font-display text-2xl md:text-3xl text-white italic mb-4">
                "You talking to me doesn't make things heavy, it makes them
                real. I don't want you shrinking yourself just to keep things
                light."
              </p>
            </div>

            <div
              className={`editorial-line w-full transition-all duration-1000 delay-400 ${isVisible(5) ? "opacity-100" : "opacity-0"}`}
            />

            <div
              className={`transition-all duration-1000 delay-500 ${isVisible(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <p className="font-display text-2xl md:text-3xl text-white italic mb-4">
                "The real you is exactly what I'm intrigued by… so don't hold
                back."
              </p>
            </div>

            <div
              className={`editorial-line w-full transition-all duration-1000 delay-700 ${isVisible(5) ? "opacity-100" : "opacity-0"}`}
            />

            <div
              className={`transition-all duration-1000 delay-800 ${isVisible(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <p className="font-display text-2xl md:text-3xl text-purple-editorial italic">
                "You're safe with me, okay?"
              </p>
            </div>
          </div>

          <p
            className={`font-body text-gray-400 text-center mt-12 transition-all duration-1000 delay-900 ${isVisible(5) ? "opacity-100" : "opacity-0"}`}
          >
            These are the gifts you've given me. Now it's my turn to give back.
          </p>
        </div>
      </section>

      {/* Page 7: The Future */}
      <section ref={setRef(6)} className="min-h-screen grid lg:grid-cols-2">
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
            <p
              className={`editorial-number mb-6 transition-all duration-1000 ${isVisible(6) ? "opacity-100" : "opacity-0"}`}
            >
              04 — WHAT LIES AHEAD
            </p>

            <h2
              className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(6) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              "We'll Conquer
              <br />
              The World Together"
            </h2>

            <div
              className={`editorial-line mb-8 w-16 transition-all duration-1000 delay-300 ${isVisible(6) ? "opacity-100" : "opacity-0"}`}
            />

            <p
              className={`font-body text-lg text-gray-300 leading-relaxed mb-6 transition-all duration-1000 delay-400 ${isVisible(6) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              That's what you said. And I believe it. Nineteen is just the
              beginning of everything you're going to become, everything we're
              going to build, everywhere we're going to go.
            </p>

            <p
              className={`font-body text-lg text-gray-400 leading-relaxed mb-6 transition-all duration-1000 delay-500 ${isVisible(6) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              Step by step. Day by day. Year by year. Your potential is
              limitless. Your future is bright.
            </p>

            <p
              className={`font-body text-purple-editorial italic text-lg transition-all duration-1000 delay-600 ${isVisible(6) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              "Your spot is safe. Step by step, remember?"
            </p>
          </div>
        </div>
      </section>

      {/* Page 8: Final Blessing */}
      <section
        ref={setRef(7)}
        className="min-h-screen relative flex items-center justify-center py-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/5 to-black" />

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <p
            className={`editorial-caption mb-12 text-purple-editorial transition-all duration-1000 ${isVisible(7) ? "opacity-100" : "opacity-0"}`}
          >
            A FINAL BLESSING
          </p>

          <div
            className={`transition-all duration-1000 delay-200 ${isVisible(7) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="font-display text-3xl md:text-5xl text-white leading-tight mb-12">
              "May your nineteenth year be everything
              <span className="text-purple-editorial italic">
                you've dreamed of
              </span>
              "
            </p>
          </div>

          <div
            className={`editorial-line w-24 mx-auto mb-12 transition-all duration-1000 delay-400 ${isVisible(7) ? "opacity-100" : "opacity-0"}`}
          />

          <div
            className={`transition-all duration-1000 delay-500 ${isVisible(7) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="font-body text-xl text-gray-300 leading-relaxed mb-8">
              And more. May it surprise you in the best ways. May it challenge
              you to grow. May it remind you, every single day, how deeply you
              are loved.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-700 ${isVisible(7) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="font-body text-lg text-gray-400 leading-relaxed mb-4">
              Buy yourself all the chocolates. You deserve every sweetness life
              has to offer.
            </p>
            <p className="font-display text-2xl text-purple-editorial italic">
              Happy Birthday, my Moonlight.
            </p>
          </div>
        </div>
      </section>

      {/* Page 9: Closing */}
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
          <p
            className={`editorial-caption mb-8 text-purple-editorial transition-all duration-1000 ${isVisible(8) ? "opacity-100" : "opacity-0"}`}
          >
            WITH LOVE
          </p>

          <h2
            className={`font-display text-5xl md:text-7xl lg:text-8xl text-white mb-8 transition-all duration-1000 delay-200 ${isVisible(8) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Ifie
          </h2>

          <div
            className={`editorial-line w-32 mx-auto mb-8 transition-all duration-1000 delay-400 ${isVisible(8) ? "opacity-100" : "opacity-0"}`}
          />

          <div
            className={`transition-all duration-1000 delay-500 ${isVisible(8) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          ></div>

          <div
            className={`mt-16 transition-all duration-1000 delay-700 ${isVisible(8) ? "opacity-100" : "opacity-0"}`}
          >
            <p className="editorial-caption text-gray-600">March 13, 2026</p>
            <p className="editorial-caption text-gray-600 mt-2">
              For Jessica, on her nineteenth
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
