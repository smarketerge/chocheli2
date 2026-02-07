
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/customSupabaseClient';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .eq('is_active', true)
          .order('sort_order');
        
        if (error) throw error;

        if (data && data.length > 0) {
          setMenuItems(data);
        } else {
          throw new Error('No menu items found');
        }
      } catch (err) {
        console.warn('Failed to fetch menu items, using fallback:', err.message);
        // Fallback initialization if DB is empty or error occurs
        setMenuItems([
            { label_ka: 'მთავარი', label_en: 'Home', path: '/' },
            { label_ka: 'ჩვენ შესახებ', label_en: 'About Us', path: '/about' },
            { label_ka: 'ისტორია', label_en: 'History', path: '/portfolio' },
            { label_ka: 'ბრენდები', label_en: 'Brands', path: '/industries' },
            { label_ka: 'პროექტები', label_en: 'Projects', path: '/projects' },
            { label_ka: 'სიახლეები', label_en: 'News', path: '/news' },
            { label_ka: 'კონტაქტი', label_en: 'Contact', path: '/contact' }
        ]);
      }
    };
    fetchMenu();
  }, []);

  const handleLanguageSwitch = () => {
    if (location.pathname === '/founder') {
      navigate('/founder-en');
    } else if (location.pathname === '/founder-en') {
      navigate('/founder');
    } else {
      toggleLanguage();
    }
  };

  // Helper to get localized label
  const getLabel = (item) => language === 'ka' ? item.label_ka : item.label_en;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-corporate-blue shadow-lg' : 'bg-corporate-blue/95'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col group relative z-50">
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="flex items-center"
             >
                <img 
                  src="https://i.postimg.cc/BQ9F76vR/chocheli-investment-logo.png" 
                  alt="Chocheli Investment Group" 
                  className="h-10 md:h-12 w-auto object-contain transition-all duration-300"
                />
             </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="relative group px-3 py-2"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Link
                  to={item.path}
                  className={`text-sm heading-font tracking-wide transition-colors flex items-center ${
                    location.pathname === item.path
                      ? 'text-corporate-yellow font-bold' 
                      : 'text-white hover:text-corporate-yellow'
                  }`}
                >
                  {getLabel(item)}
                </Link>
              </div>
            ))}
          </div>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLanguageSwitch}
              className="px-3 py-1 rounded-full border border-white/30 text-white hover:border-corporate-yellow hover:text-corporate-yellow transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center min-w-[3rem]"
            >
              {location.pathname === '/founder' ? 'Eng' : location.pathname === '/founder-en' ? 'ქარ' : (language === 'en' ? 'ქარ' : 'Eng')}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden text-white hover:text-corporate-yellow transition-colors p-1"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
              className="xl:hidden mt-4 bg-corporate-blue-dark/95 rounded-xl overflow-hidden border border-white/10"
            >
              <div className="flex flex-col p-4 space-y-1">
                {menuItems.map((item, index) => (
                  <div key={index} className="border-b border-white/5 last:border-0 pb-2 mb-2 last:pb-0 last:mb-0">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block py-2 heading-font text-sm transition-colors flex-grow ${
                           location.pathname === item.path 
                           ? 'text-corporate-yellow font-bold' 
                           : 'text-white hover:text-corporate-yellow'
                        }`}
                      >
                        {getLabel(item)}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
