import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`border-b border-brand-orange fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-white'
    }`}>
      <div className="custom_container">
        <div className="flex justify-between items-center py-1">
          {/* <div className="flex items-center space-x-2" data-cursor-hover>
            <Code2 className={`h-8 w-8 transition-colors ${isScrolled ? 'text-blue-600' : 'text-brand-coral'}`} />
            <span className={`text-xl font-bold transition-colors ${isScrolled ? 'text-gray-900' : 'text-brand-coral'}`}>
              TechFlow
            </span>
          </div> */}
          <div className="w-20">
             <img src='/images/logo/logo-black.png' className='w-full h-full object-cover'/>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`transition-colors hover:text-brand-orange ${
                  isScrolled ? 'text-gray-700' : 'text-brand-coral'
                }`}
                data-cursor-hover
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div
            className={`md:hidden p-2 outline-none focus:outline-none ${isScrolled ? 'text-gray-900' : 'text-brand-coral'}`}
            onClick={() => setIsOpen(!isOpen)}
            // data-cursor-hover
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block transition-colors hover:text-brand-orange ${
                  isScrolled ? 'text-gray-700' : 'text-brand-coral'
                }`}
                onClick={() => setIsOpen(false)}
                data-cursor-hover
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;