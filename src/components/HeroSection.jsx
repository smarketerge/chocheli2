import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Star } from 'lucide-react';

const HeroSection = () => {
  const { t, language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#0F172A] overflow-hidden py-20">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24"
        >
          
          {/* LEFT COLUMN: Text Content */}
          <div className="flex-1 w-full lg:max-w-2xl text-center lg:text-left">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-400 text-sm font-semibold tracking-wide mb-8 backdrop-blur-sm">
               <Star size={14} fill="currentColor" />
               <span>{language === 'ka' ? '30+ წლიანი გამოცდილება' : '30+ Years of Excellence'}</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-bold text-white heading-font mb-6 leading-[1.1] tracking-tight">
              {language === 'ka' ? 'ისტორიის' : 'Building'} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200">
                 {language === 'ka' ? 'მშენებლობა' : 'History.'}
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                 {language === 'ka' ? 'მასშტაბური ხედვით' : 'Created at Scale.'}
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-400 body-font mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
               {t({
                 en: 'A premier Georgian family-owned investment group with a proven track record in manufacturing, retail, and distribution.',
                 ka: 'წამყვანი ქართული საოჯახო საინვესტიციო ჯგუფი დადასტურებული ისტორიით წარმოებაში, ვაჭრობასა და დისტრიბუციაში.'
               })}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
               <div className="h-1 w-24 bg-gradient-to-r from-amber-500 to-transparent rounded-full"></div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Logo Image */}
          <motion.div 
            variants={itemVariants} 
            className="flex-1 w-full max-w-lg lg:max-w-xl relative group perspective-1000"
          >
             {/* Background Glow */}
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl transform -rotate-6 scale-95 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
             
             {/* Image Container */}
             <motion.div 
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none"></div>
                
                <img 
                   src="https://i.postimg.cc/Z5xzM8Sj/chocheli-group.jpg" 
                   alt="Chocheli Group Logo" 
                   className="w-full h-auto object-contain rounded-lg shadow-lg relative z-10"
                />

                {/* Glass sheen effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out pointer-events-none"></div>
             </motion.div>

             {/* Floating decorative elements */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute -top-6 -right-6 w-20 h-20 bg-amber-500/10 rounded-full blur-xl border border-amber-500/20 hidden md:block"
             />
             <motion.div 
               animate={{ y: [0, 15, 0] }}
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
               className="absolute -bottom-8 -left-8 w-24 h-24 bg-blue-500/10 rounded-full blur-xl border border-blue-500/20 hidden md:block"
             />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;