import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const FounderHighlight = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-corporate-blue heading-font text-center mb-16"
        >
          {t('Founder')}
        </motion.h2>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-6xl mx-auto">
           <div className="grid grid-cols-1 lg:grid-cols-2">
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-96 lg:h-auto"
              >
                <img
                  src="https://i.postimg.cc/NjShFTxL/506854830-10013410878742299-1013126184738099367-n.jpg"
                  alt="Tsezar Chocheli"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-corporate-blue/80 to-transparent lg:hidden"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-10 lg:p-16 flex flex-col justify-center"
              >
                <h3 className="text-3xl lg:text-4xl font-bold text-corporate-blue heading-font mb-6">
                  {language === 'ka' ? 'ცეზარ ჩოჩელი' : 'Tsezar Chocheli'}
                </h3>
                <div className="space-y-6 text-lg text-gray-600 body-font leading-relaxed mb-8">
                  <p>
                    {t({
                      en: 'Tsezar Chocheli is the visionary founder of Chocheli Invest Group, bringing over three decades of entrepreneurial excellence and strategic execution to the Georgian business landscape.',
                      ka: 'ცეზარ ჩოჩელი არის ჩოჩელი ინვესტ გრუპის ხედვადი დამფუძნებელი, რომელიც მოაქვს სამი ათეული წლის მეწარმეობრივი ბრწყინვალება და სტრატეგიული შესრულება ქართულ ბიზნეს ლანდშაფტზე.'
                    })}
                  </p>
                  <p>
                    {t({
                      en: 'Under his leadership, the group has built and scaled thirteen successful companies across manufacturing, retail, and distribution sectors, establishing itself as the #1 retail group in Georgia.',
                      ka: 'მისი ხელმძღვანელობის ქვეშ, ჯგუფმა ააშენა და განავითარა ცამეტი წარმატებული კომპანია წარმოების, საცალო ვაჭრობისა და დისტრიბუციის სექტორებში.'
                    })}
                  </p>
                </div>
                
                <Link to="/founder">
                  <Button
                    className="bg-corporate-yellow text-corporate-blue hover:bg-corporate-yellow/80 font-bold text-lg px-8 py-6 rounded-xl heading-font self-start shadow-md hover:shadow-lg"
                  >
                    {t("View Founder's Story")}
                  </Button>
                </Link>
              </motion.div>

           </div>
        </div>
      </div>
    </section>
  );
};

export default FounderHighlight;