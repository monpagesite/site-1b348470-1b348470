import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const CTABanner: React.FC = () => {
  const { ctaBanner } = siteContent;

  return (
    <section className="py-16 md:py-24 bg-Primary relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-Accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-Accent rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-6">
          {ctaBanner.heading}
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          {ctaBanner.subtext}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`tel:${ctaBanner.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 bg-Accent hover:bg-Accent/90 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            <span>{ctaBanner.cta}</span>
          </a>

          <a
            href={`tel:${ctaBanner.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-full font-medium text-lg transition-all duration-300"
          >
            <span>{ctaBanner.phone}</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-Accent rounded-full" />
            <span>লুকানো খরচ নেই</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-Accent rounded-full" />
            <span>বিনামূল্যে পরামর্শ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-Accent rounded-full" />
            <span>২৪/৭ সহায়তা</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
