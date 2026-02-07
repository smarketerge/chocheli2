import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, TrendingUp, Globe, Users } from 'lucide-react';
import Leadership from '@/components/Leadership';

const AboutPage = () => {
  const { t } = useLanguage();

  const advantages = [
    { icon: Shield, title: 'Operational Excellence', text: { en: 'Rigorous discipline in execution and management.', ka: 'მკაცრი დისციპლინა შესრულებასა და მართვაში.' } },
    { icon: TrendingUp, title: 'Sustainable Growth', text: { en: 'Focus on long-term value creation over short-term wins.', ka: 'ფოკუსირება გრძელვადიანი ღირებულების შექმნაზე.' } },
    { icon: Globe, title: 'Global Standards', text: { en: 'Bringing international best practices to local markets.', ka: 'საერთაშორისო საუკეთესო პრაქტიკის დანერგვა.' } },
    { icon: Users, title: 'Family Values', text: { en: 'Strong governance rooted in trust and integrity.', ka: 'ნდობასა და კეთილსინდისიერებაზე დამყარებული მართვა.' } }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-corporate-blue text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-corporate-yellow opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold heading-font mb-6"
          >
            {t('About the Group')}
          </motion.h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl body-font font-light">
            {t({ 
              en: 'Building the future of Georgian business through 30 years of disciplined execution and strategic vision.',
              ka: 'ქართული ბიზნესის მომავლის შენება 30 წლიანი დისციპლინირებული შესრულებითა და სტრატეგიული ხედვით.'
            })}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-lg text-gray-700 body-font">
            <h2 className="text-3xl font-bold text-corporate-blue heading-font mb-6">
              {t('Who We Are')}
            </h2>
            <p className="mb-6">
              {t({
                en: 'Chocheli Invest Group is a diversified investment holding company with a commanding presence in Georgia\'s most vital economic sectors. Since our inception in the early 1990s, we have evolved from a single brewery into a powerhouse conglomerate spanning manufacturing, retail, distribution, and construction.',
                ka: 'ჩოჩელი ინვესტ გრუპი არის დივერსიფიცირებული საინვესტიციო ჰოლდინგი, რომელიც ფლობს წამყვან პოზიციებს საქართველოს ეკონომიკის უმნიშვნელოვანეს სექტორებში.'
              })}
            </p>
            <p>
              {t({
                en: 'Our philosophy is simple yet powerful: Identify market gaps, partner with the best global minds, and execute with military precision. This approach has allowed us to build companies that are not just market participants, but market leaders.',
                ka: 'ჩვენი ფილოსოფია მარტივია, მაგრამ ძლიერი: ბაზრის საჭიროებების იდენტიფიცირება, გლობალურ ლიდერებთან პარტნიორობა და სიზუსტით შესრულება.'
              })}
            </p>
          </div>
        </div>
      </section>
      
      {/* Leadership Component */}
      <Leadership />

      {/* Advantages Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-corporate-blue heading-font text-center mb-16">
            {t('Execution DNA')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((adv, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-corporate-yellow"
              >
                <adv.icon className="w-12 h-12 text-corporate-blue mb-6" />
                <h3 className="text-xl font-bold mb-3 heading-font">{t(adv.title)}</h3>
                <p className="text-gray-600 body-font">{t(adv.text)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;