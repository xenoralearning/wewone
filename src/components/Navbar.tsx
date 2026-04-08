import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const primaryNavItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Designs', path: '/designs' },
  { name: 'Custom Orders', path: '/custom-orders' },
  { name: 'Contact', path: '/contact' },
];

const secondaryNavItems = [
  { name: 'Makeup', path: '/makeup' },
  { name: 'Gift Studio', path: '/gift-studio' },
  { name: 'Courses', path: '/courses' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOthersOpen, setIsOthersOpen] = useState(false);
  const [isMobileOthersOpen, setIsMobileOthersOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const shouldShowSolid = !isHome || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileOthersOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12',
        shouldShowSolid ? 'bg-white shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0 mr-8">
          <span className={cn(
            "text-xl sm:text-2xl md:text-3xl font-serif tracking-widest uppercase transition-colors duration-300",
            shouldShowSolid ? "text-brand-text" : "text-white"
          )}>
            We Won <span className="text-primary">Designs</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 ml-auto">
          {primaryNavItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "text-[13px] uppercase tracking-widest font-medium transition-all duration-300 relative group py-2",
                !isHome 
                  ? "text-primary hover:text-highlight" 
                  : (isScrolled ? "text-brand-text hover:text-primary" : "text-white hover:text-primary"),
                location.pathname === item.path && (isHome ? "text-primary" : "text-highlight underline underline-offset-8")
              )}
            >
              {item.name}
              {isHome && (
                <span className={cn(
                  "absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                  location.pathname === item.path && "w-full"
                )} />
              )}
            </Link>
          ))}

          {/* Others Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setIsOthersOpen(true)}
            onMouseLeave={() => setIsOthersOpen(false)}
          >
            <button
              className={cn(
                "flex items-center gap-1 text-[13px] uppercase tracking-widest font-medium transition-all duration-300 py-2",
                !isHome 
                  ? "text-primary hover:text-highlight" 
                  : (isScrolled ? "text-brand-text hover:text-primary" : "text-white hover:text-primary")
              )}
            >
              Others
              <ChevronDown size={14} className={cn("transition-transform duration-300", isOthersOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {isOthersOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-1 w-48 bg-white shadow-xl border border-secondary/50 rounded-lg overflow-hidden py-2"
                >
                  {secondaryNavItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block px-6 py-3 text-[12px] uppercase tracking-widest font-medium text-brand-text hover:bg-secondary/30 hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "p-2 transition-colors duration-300",
              shouldShowSolid ? "text-brand-text" : "text-white"
            )}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden flex flex-col overflow-hidden"
          >
            <div className="flex flex-col items-center py-8 gap-6">
              {primaryNavItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "text-lg uppercase tracking-widest font-medium text-brand-text hover:text-primary",
                    location.pathname === item.path && "text-primary"
                  )}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Others Accordion */}
              <div className="w-full flex flex-col items-center">
                <button
                  onClick={() => setIsMobileOthersOpen(!isMobileOthersOpen)}
                  className="flex items-center gap-2 text-lg uppercase tracking-widest font-medium text-brand-text hover:text-primary"
                >
                  Others
                  <ChevronDown size={20} className={cn("transition-transform duration-300", isMobileOthersOpen && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {isMobileOthersOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col items-center gap-4 mt-4 w-full bg-secondary/10 py-4"
                    >
                      {secondaryNavItems.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="text-base uppercase tracking-widest font-medium text-gray-500 hover:text-primary"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
