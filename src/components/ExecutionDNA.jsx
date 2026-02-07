import React from 'react';
import { motion } from 'framer-motion';
import { Factory, TrendingUp, Award, Shield, HeartHandshake as Handshake, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ExecutionDNA = () => {
  const { t } = useLanguage();

  const capabilities = [
    {
      icon: Factory,
      title: { en: 'Greenfield Build-Outs', ka: 'ახალი საწარმოების აშენება' },
      description: { en: 'Factory & logistics infrastructure from ground up', ka: 'საწარმოო და ლოგისტიკური ინფრასტრუქტურა ნულიდან' }
    },
    {
      icon: TrendingUp,
      title: { en: 'Nationwide Rollout', ka: 'ქვეყნის მასშტაბით გაფართოება' },
      description: { en: 'Proven capability to scale operations nationally', ka: 'დადასტურებული შესაძლებლობა ოპერაციების მასშტაბირებისთვის' }
    },
    {
      icon: Award,
      title: { en: 'Global Competition', ka: 'გლობალური კონკურენცია' },
      description: { en: 'Successfully competing with international incumbents', ka: 'წარმატებული კონკურენცია საერთაშორისო ლიდერებთან' }
    },
    {
      icon: Shield,
      title: { en: 'Brand Control', ka: 'ბრენდის კონტროლი' },
      description: { en: 'Building and maintaining customer trust & brand equity', ka: 'მომხმარებელთა ნდობისა და ბრენდის აშენება' }
    },
    {
      icon: Handshake,
      title: { en: '30+ Years of Partnerships', ka: '30+ წლიანი პარტნიორობა' },
      description: { en: 'Long-standing relationships with international brands', ka: 'ხანგრძლივი ურთიერთობები საერთაშორისო ბრენდებთან' }
    },
    {
      icon: Zap,
      title: { en: 'Operational Excellence', ka: 'ოპერაციული ბრწყინვალება' },
      description: { en: 'Strong governance & stakeholder alignment', ka: 'ძლიერი მართვა და დაინტერესებულ მხარეთა თანხმობა' }
    }
  ];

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
          {t('Core Execution Principles')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, translateY: -5 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all border-l-4 border-corporate-yellow"
              >
                <div className="flex items-center mb-6">
                   <div className="flex items-center justify-center w-14 h-14 bg-corporate-blue/5 rounded-lg mr-4 text-corporate-blue">
                     <Icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-lg font-bold text-corporate-blue heading-font leading-tight">
                     {t(capability.title)}
                   </h3>
                </div>
                <p className="text-gray-600 body-font leading-relaxed">
                  {t(capability.description)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExecutionDNA;