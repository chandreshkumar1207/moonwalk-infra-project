import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import ConsultationModal from './ConsultationModal';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    {
      name: 'Capabilities',
      href: '/capabilities',
      dropdown: [
        { name: 'EPC Construction', href: '/capabilities#epc' },
        { name: 'PEB & Steel Engineering', href: '/capabilities#peb' },
        { name: 'Structural Fabrication', href: '/capabilities#fabrication' },
        { name: 'Integrated Turnkey', href: '/capabilities#turnkey' }
      ]
    },
    { name: 'Projects', href: '/projects' },
    { name: 'Industries', href: '/industries' },
    { name: 'Global Operations', href: '/global-operations' },
    { name: 'Investors', href: '/investors' },
    { name: 'Contact', href: '/contact' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 bg-white/95 backdrop-blur-md border-b border-slate-100 ${
        scrolled ? 'py-3 shadow-lg' : 'py-5 shadow-sm'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/logo.svg"
              alt="Moonwalk Infra"
              className="h-10 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.href.startsWith('/#') ? (
                  <a 
                    href={link.href}
                    className="text-[10px] xl:text-xs font-bold text-slate-600 hover:text-primary transition-colors tracking-widest uppercase flex items-center gap-1"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} className={`transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                  </a>
                ) : (
                  <Link 
                    to={link.href}
                    className={`text-[10px] xl:text-xs font-bold transition-colors tracking-widest uppercase flex items-center gap-1 ${
                      isActive(link.href) ? 'text-primary' : 'text-slate-600 hover:text-primary'
                    }`}
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} className={`transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
                  </Link>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-4 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden py-4"
                    >
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="block px-6 py-3 text-[11px] font-bold text-slate-600 hover:text-primary hover:bg-slate-50 transition-all uppercase tracking-widest"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-white px-5 xl:px-8 py-3 rounded-xl text-[10px] xl:text-xs font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 uppercase tracking-widest shrink-0"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-slate-800 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <div key={link.name} className="space-y-4">
                    {link.href.startsWith('/#') ? (
                      <a 
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-bold text-slate-800 uppercase tracking-widest flex justify-between items-center"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link 
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-sm font-bold uppercase tracking-widest ${
                          isActive(link.href) ? 'text-primary' : 'text-slate-800'
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                    
                    {link.dropdown && (
                      <div className="pl-4 space-y-3 border-l-2 border-slate-100">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-xs font-bold text-slate-500 uppercase tracking-widest"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-widest text-center mt-4"
                >
                  Request Consultation
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-100 pt-16 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-8">
              <img
                src="/logo.svg"
                alt="Moonwalk Infra"
                className="h-12 w-auto object-contain opacity-80"
              />
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-sm">
              Moonwalk Infraprojects Pvt. Ltd. is an ISO 9001 and RDSO-approved
              manufacturer of pre-engineered buildings and structural steel,
              serving infrastructure, industrial and institutional projects since 2012.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Capabilities', href: '/capabilities' },
                { name: 'Projects', href: '/projects' },
                { name: 'Industries', href: '/industries' },
                { name: 'Global Operations', href: '/global-operations' },
                { name: 'Investors', href: '/investors' },
                { name: 'Certifications', href: '/#certifications' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href} 
                    className="text-slate-500 hover:text-primary text-sm transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-8">Office &amp; Plant</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-primary shrink-0" size={18} />
                <p className="text-slate-500 text-sm leading-relaxed">
                  Kila No. 19/2, Village Patauda,<br />
                  Tehsil &amp; Dist. Jhajjar,<br />
                  Haryana – 124108
                </p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-primary shrink-0" size={18} />
                <a href="tel:+919891057773" className="text-slate-500 hover:text-primary text-sm font-bold transition-colors">+91 98910 57773</a>
              </div>
              <div className="flex gap-4">
                <Mail className="text-primary shrink-0" size={18} />
                <a href="mailto:moonwalk@moonwalkinfra.com" className="text-slate-500 hover:text-primary text-sm font-bold transition-colors break-all">moonwalk@moonwalkinfra.com</a>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">3,15,000 sq. ft. facility · 36,000 MT annual capacity</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-8">Find Us</h4>
            <div className="rounded-2xl overflow-hidden h-64 border border-slate-200 shadow-sm">
              <iframe
                title="Moonwalk Infraprojects Pvt. LTD. — Patauda, Haryana location map"
                src="https://www.google.com/maps?q=Moonwalk+Infraprojects+Pvt.+LTD.,+Patauda,+Haryana+124108&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs font-medium">
            © {new Date().getFullYear()} Moonwalk Infraprojects Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy" className="text-slate-400 hover:text-primary text-xs font-medium transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-slate-400 hover:text-primary text-xs font-medium transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
