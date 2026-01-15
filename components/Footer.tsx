
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-indigo-500 rounded-lg transform rotate-6"></div>
                <span className="relative text-white font-black text-sm">UO</span>
              </div>
              <span className="text-xl font-bold text-white font-serif tracking-tight">
                Unnati<span className="text-indigo-400">Odisha</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering marginalized communities in Odisha through sustainable development, education, and healthcare initiatives. Together, we build a brighter tomorrow.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors text-white group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors">Who We Are</Link></li>
              <li><Link to="/initiatives" className="hover:text-indigo-400 transition-colors">Our Projects</Link></li>
              <li><Link to="/about#contact" className="hover:text-indigo-400 transition-colors">Get Involved</Link></li>
              <li><Link to="/donate" className="hover:text-indigo-400 transition-colors">Donation FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Initiatives</h3>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Education First</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Rural Healthcare</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Women Leadership</li>
              <li className="hover:text-indigo-400 transition-colors cursor-pointer">Clean Water Project</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <span>Sector 1, Bhubaneswar, Odisha, 751001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <span>hello@unnataodisha.org</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© 2024 Unnati Odisha Foundation. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Tax Exemption Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
