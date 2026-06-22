import React, { useState } from 'react';
import { MapPin, Bed, Bath, Maximize, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PropertiesSection: React.FC = () => {
  const { properties } = siteContent;
  const [activeFilter, setActiveFilter] = useState('সব সম্পত্তি');

  const filteredListings =
    activeFilter === 'সব সম্পত্তি'
      ? properties.listings
      : properties.listings.filter((listing) => listing.type === activeFilter);

  return (
    <section id="properties" className="py-16 md:py-24 lg:py-32 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="text-Accent uppercase tracking-wide text-sm font-semibold mb-3">
            {properties.overline}
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-Primary mb-4">
            {properties.heading}
          </h2>
          <p className="text-lg text-Text-muted max-w-2xl mx-auto">
            {properties.subtext}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {properties.filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-Primary text-white shadow-lg'
                  : 'bg-Surface text-Text hover:bg-Primary/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-Border group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {listing.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-Accent text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-md">
                      {listing.badge}
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/95 backdrop-blur-sm text-Primary px-3 py-1.5 rounded-full text-sm font-medium shadow-md">
                    {listing.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl font-semibold text-Primary mb-2 group-hover:text-Accent transition-colors">
                  {listing.title}
                </h3>

                <div className="flex items-center gap-2 text-Text-muted mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{listing.location}</span>
                </div>

                {/* Property Details */}
                {(listing.beds || listing.baths || listing.area) && (
                  <div className="flex flex-wrap items-center gap-4 pb-4 mb-4 border-b border-Border">
                    {listing.beds && (
                      <div className="flex items-center gap-1.5 text-sm text-Text-muted">
                        <Bed className="w-4 h-4" />
                        <span>{listing.beds} বেডরুম</span>
                      </div>
                    )}
                    {listing.baths && (
                      <div className="flex items-center gap-1.5 text-sm text-Text-muted">
                        <Bath className="w-4 h-4" />
                        <span>{listing.baths} বাথরুম</span>
                      </div>
                    )}
                    {listing.area && (
                      <div className="flex items-center gap-1.5 text-sm text-Text-muted">
                        <Maximize className="w-4 h-4" />
                        <span>{listing.area}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-Text-muted mb-1">মূল্য</div>
                    <div className="text-2xl font-heading font-semibold text-Accent">
                      {listing.price}
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-Primary hover:text-Accent transition-colors group-hover:gap-3">
                    <span className="font-medium">বিস্তারিত</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
