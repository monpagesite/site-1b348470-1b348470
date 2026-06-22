import React from 'react';
import { Phone, Search, FileCheck, Key } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ProcessSection: React.FC = () => {
  const { process } = siteContent;

  const iconMap = {
    phone: Phone,
    search: Search,
    'file-check': FileCheck,
    key: Key,
  };

  return (
    <section id="process" className="py-16 md:py-24 lg:py-32 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-Accent uppercase tracking-wide text-sm font-semibold mb-3">
            {process.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {process.heading}
          </h2>
          <p className="text-lg text-Text-muted max-w-2xl mx-auto">
            {process.subtext}
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop Only */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-Border" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {process.steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];

              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-Border group hover:-translate-y-2 h-full">
                    {/* Icon Circle */}
                    <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 bg-Accent rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Step Number */}
                    <div className="font-heading text-6xl font-bold text-Primary/10 absolute top-4 right-4">
                      {step.number}
                    </div>

                    {/* Content */}
                    <h3 className="font-heading text-xl md:text-2xl font-semibold text-Primary mb-3 relative z-10">
                      {step.title}
                    </h3>

                    <p className="text-Text-muted leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile Connection Arrow */}
                  {index < process.steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <svg
                        className="w-6 h-6 text-Accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-Text-muted mb-6">
            আপনার যাত্রা শুরু করতে প্রস্তুত?
          </p>
          <a
            href="tel:+8801XXXXXXXX"
            className="inline-flex items-center gap-2 bg-Accent hover:bg-Accent/90 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            <span>বিনামূল্যে পরামর্শ নিন</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
