import React from 'react';
import { Search, FileText, Home, Banknote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ServicesSection: React.FC = () => {
  const { services } = siteContent;

  const iconMap = {
    search: Search,
    'file-text': FileText,
    home: Home,
    banknote: Banknote,
  };

  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-Surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-Accent uppercase tracking-wide text-sm font-semibold mb-3">
            {services.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {services.heading}
          </h2>
          <p className="text-lg text-Text-muted max-w-2xl mx-auto">
            {services.subtext}
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  !isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl border border-Border group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-Primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-Accent/10 rounded-2xl mb-6">
                    <Icon className="w-8 h-8 text-Accent" />
                  </div>

                  <h3 className="font-heading text-3xl md:text-4xl font-semibold text-Primary mb-4">
                    {service.title}
                  </h3>

                  <p className="text-lg text-Text-muted leading-relaxed">
                    {service.description}
                  </p>

                  <button className="mt-6 inline-flex items-center gap-2 text-Accent hover:text-Accent/80 font-medium transition-colors group">
                    <span>আরও জানুন</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
