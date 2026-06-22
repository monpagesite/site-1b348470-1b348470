import React from 'react';
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const { footer } = siteContent;

  const socialIcons = {
    facebook: Facebook,
    instagram: Instagram,
    linkedin: Linkedin,
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-Primary text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* About Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-Accent rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-heading font-semibold">স</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-lg leading-tight">
                  স্বপ্নের বাড়ি
                </span>
                <span className="text-xs text-white/70 leading-tight">রিয়েল এস্টেট</span>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-6">
              {footer.description}
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {footer.social.map((social) => {
                const Icon = socialIcons[social.platform as keyof typeof socialIcons];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 hover:bg-Accent rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label={social.platform}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">
              {footer.quickLinks.title}
            </h3>
            <ul className="space-y-3">
              {footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-white/80 hover:text-Accent transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-Accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">
              {footer.propertyTypes.title}
            </h3>
            <ul className="space-y-3">
              {footer.propertyTypes.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-white/80 hover:text-Accent transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-Accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">
              {footer.contact.title}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${footer.contact.phone.replace(/\s/g, '')}`}
                  className="text-sm text-white/80 hover:text-Accent transition-colors flex items-start gap-3"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{footer.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="text-sm text-white/80 hover:text-Accent transition-colors flex items-start gap-3"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{footer.contact.email}</span>
                </a>
              </li>
              <li className="text-sm text-white/80 flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{footer.contact.address}</span>
              </li>
              <li className="text-sm text-white/80 flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{footer.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>{footer.copyright}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-Accent transition-colors">
                গোপনীয়তা নীতি
              </a>
              <a href="#" className="hover:text-Accent transition-colors">
                শর্তাবলী
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
