import React from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteContent;

  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 bg-Surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-Accent uppercase tracking-wide text-sm font-semibold mb-3">
            {testimonials.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {testimonials.heading}
          </h2>
          <p className="text-lg text-Text-muted max-w-2xl mx-auto">
            {testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-Border group hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-Accent/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Quote className="w-6 h-6 text-Accent" />
                </div>

                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-Accent text-Accent" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-Text-muted leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-Border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-Accent/20"
                />
                <div>
                  <div className="font-semibold text-Primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-Text-muted">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-Primary/5 px-8 py-4 rounded-full border border-Primary/20">
            <div className="flex -space-x-2">
              {testimonials.items.slice(0, 4).map((testimonial, index) => (
                <img
                  key={index}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold text-Primary">১০০০+ সন্তুষ্ট পরিবার</div>
              <div className="text-sm text-Text-muted">আমাদের সেবা নিয়েছেন</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
