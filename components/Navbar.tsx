
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Initiatives', path: '/initiatives' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative w-11 h-11 flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-600 rounded-xl transform rotate-6 group-hover:rotate-12 transition-transform shadow-lg"></div>
              <div className="absolute inset-0 bg-orange-500 rounded-xl transform -rotate-3 group-hover:-rotate-6 transition-transform opacity-80"></div>
              <span className="relative text-white font-black text-xl tracking-tighter">UO</span>
            </div>
            <span className={`text-2xl font-bold font-serif tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              Unnati<span className="text-orange-600">Odisha</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors hover:text-indigo-600 ${
                  location.pathname === link.path ? 'text-indigo-600' : 'text-slate-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/donate"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-indigo-200 shadow-lg hover:bg-indigo-700 transition-all flex items-center space-x-2 active:scale-95 hover:shadow-indigo-300"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Donate Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 p-2 hover:bg-slate-100 rounded-md transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 border-t">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/donate"
            onClick={() => setIsOpen(false)}
            className="w-full mt-4 bg-indigo-600 text-white px-6 py-4 rounded-xl text-center font-bold flex items-center justify-center space-x-2"
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>Support Our Mission</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
