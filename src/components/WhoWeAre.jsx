import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';

const WhoWeAre = () => {
  const { t, language } = useLanguage();
  const [content, setContent] = useState(null);
  
  // Default content fallback (if DB is empty or loading fails)
  const defaultContent = {
    title_en: 'Who We Are',
    title_ka: 'ჩვენს შესახებ',
    description_en: 'Chocheli Invest Group is a Georgian family-owned investment group with over three decades of proven execution in building and scaling businesses across diverse industries.',
    description_ka: 'ჩოჩელი ინვესტ გრუპი არის ქართული საოჯახო საინვესტიციო ჯგუფი, რომელსაც აქვს სამი ათეული წლის დადასტურებული გამოცდილება ბიზნესების აშენებასა და განვითარებაში.',
    content_en: 'Founded on principles of operational excellence and strategic vision, we have established ourselves as a leading force in manufacturing, retail, and distribution. Our portfolio encompasses thirteen successfully built and scaled companies.',
    content_ka: 'დაფუძნებული ოპერაციული ბრწყინვალებისა და სტრატეგიული ხედვის პრინციპებზე, ჩვენ დავმკვიდრდით წამყვან ძალად წარმოებაში, საცალო ვაჭრობასა და დისტრიბუციაში.'
  };

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data, error } = await supabase
          .from('who_we_are_content')
          .select('*')
          .single();
          
        if (data && !error) {
          setContent(data);
        }
      } catch (err) {
        console.error('Error loading Who We Are content:', err);
      }
    };
    
    fetchContent();
  }, []);

  // Use DB content if available, otherwise default
  const display = content || defaultContent;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
         <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="lg:w-1/2"
            >
               <h2 className="text-4xl md:text-5xl font-bold text-corporate-blue heading-font mb-8 relative inline-block">
                  {language === 'ka' ? display.title_ka : display.title_en}
                  <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-corporate-yellow"></span>
               </h2>
               
               <div className="space-y-6 text-lg text-gray-700 body-font leading-relaxed text-justify">
                  <p>
                    {language === 'ka' ? display.description_ka : display.description_en}
                  </p>
                  <p>
                    {language === 'ka' ? display.content_ka : display.content_en}
                  </p>
               </div>

               <Link to="/about" className="inline-flex items-center mt-8 text-corporate-blue font-bold hover:text-corporate-yellow transition-colors heading-font">
                  {t('Read More')} <ArrowRight className="ml-2 w-5 h-5" />
               </Link>
            </motion.div>

            {/* Visual Content */}
            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="lg:w-1/2 relative"
            >
               <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-corporate-blue/20 mix-blend-overlay z-10"></div>
                  <img 
                    src="https://i.postimg.cc/J4LDJGR0/A45CD3DA-B895-4DF5-906E-E09B253D7668.jpg" 
                     alt="Group Operations" 
                     className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  />
               </div>
               {/* Decorative Element */}
               <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-corporate-yellow rounded-full z-0 opacity-50 blur-xl"></div>
               <div className="absolute -top-6 -left-6 w-32 h-32 bg-corporate-blue rounded-full z-0 opacity-30 blur-xl"></div>
            </motion.div>

         </div>
      </div>
    </section>
  );
};

export default WhoWeAre;