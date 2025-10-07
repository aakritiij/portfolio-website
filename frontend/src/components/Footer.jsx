import React from 'react';
import { Shield, Mail, Linkedin, Github, Heart } from 'lucide-react';
import { profileData } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: profileData.linkedin,
      label: 'LinkedIn'
    },
    {
      icon: Github,
      href: '#',
      label: 'GitHub'
    },
    {
      icon: Mail,
      href: `mailto:${profileData.email}`,
      label: 'Email'
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">Aakriti Jaketia</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              Information Security student passionate about building safer digital systems and defending organizations against evolving cybersecurity threats.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 bg-slate-800/50 rounded-lg border border-slate-700 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Get In Touch</h4>
            <div className="space-y-3">
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Email</p>
                <a 
                  href={`mailto:${profileData.email}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {profileData.email}
                </a>
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Location</p>
                <p className="text-slate-400 text-sm">{profileData.location}</p>
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Phone</p>
                <a 
                  href={`tel:${profileData.phone}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {profileData.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center text-slate-500 text-sm mb-4 md:mb-0">
            <span>© {currentYear} Aakriti Jaketia. Made with </span>
            <Heart className="h-4 w-4 text-red-400 mx-1" />
            <span>for cybersecurity excellence.</span>
          </div>
          
          <div className="flex items-center space-x-6 text-slate-500 text-sm">
            <button className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-blue-400 transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;