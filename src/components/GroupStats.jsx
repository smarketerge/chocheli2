import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Map, Globe2 } from 'lucide-react';

const GroupStats = () => {
  const { t } = useLanguage();

  const stats = [
    {
      number: '30+',
      label: 'Years of Experience'
    },
    {
      number: '13',
      label: 'Companies in Portfolio'
    },
    {
      number: '#1',
      label: 'Retail Leader in Georgia'
    },
    {
      icon: Map,
      label: 'Diverse Industries'
    },
    {
      icon: Globe2,
      label: 'Global Partnerships'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 -mt-10 relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => {
             const Icon = stat.icon;
             return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center flex flex-col items-center justify-center border-b-4 border-corporate-yellow h-48 group"
                >
                  {Icon ? (
                    <div className="mb-4 text-corporate-blue group-hover:scale-110 transition-transform">
                      <Icon size={48} strokeWidth={1.5} />
                    </div>
                  ) : (
                    <div className="text-5xl font-bold text-corporate-blue heading-font mb-2 group-hover:scale-110 transition-transform">
                      {stat.number}
                    </div>
                  )}
                  <div className="text-sm md:text-base text-gray-600 body-font font-bold uppercase tracking-wide">
                    {t(stat.label)}
                  </div>
                </motion.div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default GroupStats;