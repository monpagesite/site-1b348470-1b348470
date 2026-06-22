import React, { useEffect, useRef } from 'react';
import { Phone, ArrowRight, Home, Award, Shield } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const trustIcons = {
    home: Home,
    award: Award,
    shield: Shield,
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative pt-32 pb-16 md:pt-40 md:pb-24 lg:pb-32 bg-Background overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(135deg, rgba(26,58,82,0.03) 0%, transparent 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            {/* Badge */}
            <div data-reveal style={{ animationDelay: '0s' }}>
              <span className="bg-Primary/10 text-Primary px-4 py-2 rounded-full text-sm font-medium inline-block mb-6">
                {hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              style={{ animationDelay: '0.1s' }}
              className="font-heading text-4xl md:text-5xl lg:text-7xl font-semibold text-Primary leading-[1.1] tracking-tight mb-6"
            >
              {hero.headline.part1}
              <span className="text-Accent">{hero.headline.highlight}</span>
              {hero.headline.part2}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              style={{ animationDelay: '0.2s' }}
              className="text-lg md:text-xl text-Text-muted leading-relaxed mb-8 max-w-xl"
            >
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              style={{ animationDelay: '0.3s' }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <a
                href="tel:+8801XXXXXXXX"
                className="flex items-center justify-center gap-2 bg-Accent hover:bg-Accent/90 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>{hero.ctaPrimary}</span>
              </a>
              <button
                onClick={() => handleScrollTo('#properties')}
                className="flex items-center justify-center gap-2 border-2 border-Primary text-Primary hover:bg-Primary hover:text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300"
              >
                <span>{hero.ctaSecondary}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Trust Indicators */}
            <div
              data-reveal
              style={{ animationDelay: '0.4s' }}
              className="flex flex-wrap gap-6 pt-6 border-t border-Border"
            >
              {hero.trustItems.map((item, index) => {
                const Icon = trustIcons[item.icon as keyof typeof trustIcons];
                return (
                  <div key={index} className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-Accent" />
                    <span className="text-sm text-Text-muted font-medium">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div
            data-reveal
            style={{ animationDelay: '0.5s' }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white floating-animation">
                <img
                  src={hero.images.main}
                  alt="আধুনিক আবাসিক সম্পত্তি"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Secondary Image - Offset */}
              <div className="absolute -bottom-8 -right-8 z-20 w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white floating-animation-delayed">
                <img
                  src={hero.images.secondary}
                  alt="সুখী পরিবার"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Decorative Element */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-Accent/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-Primary/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
