import React from 'react';
import { CheckCircle, Calendar, Smile, Headphones } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const TrustSection: React.FC = () => {
  const { trust } = siteContent;

  const iconMap = {
    'check-circle': CheckCircle,
    calendar: Calendar,
    smile: Smile,
    headphones: Headphones,
  };

  return (
    <section className="bg-Surface py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {trust.stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <div key={index} className="text-center">
                <Icon className="w-8 h-8 text-Primary mx-auto mb-3" />
                <div className="text-4xl md:text-5xl font-heading font-semibold text-Accent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-Text-muted font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="h-px bg-Border" />
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
