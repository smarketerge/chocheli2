import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCompanies } from '@/hooks/useCompanies';
import BrandCard from '@/components/BrandCard';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const IndustriesPage = () => {
  const { language } = useLanguage();
  // Using useCompanies as requested to display the main entities (Companies)
  // These are already sorted by order_position from the hook
  const { companies, loading, error, fetchCompanies } = useCompanies();

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen py-16 md:py-24 overflow-x-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a3a52] heading-font mb-6">
              {language === 'ka' ? 'ბიზნეს მიმართულებები' : 'Business Industries'}
            </h1>
            <div className="h-1.5 w-24 bg-[#F4C430] mx-auto rounded-full mb-8"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl body-font leading-relaxed">
              {language === 'ka' 
                ? 'ჩვენი ჯგუფი აერთიანებს სხვადასხვა ინდუსტრიის ლიდერ კომპანიებს, რომლებიც ქმნიან ხარისხის სტანდარტს.'
                : 'Our group unites leading companies across various industries that set the standard for quality.'}
            </p>
          </motion.div>

          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
               {[1,2,3,4,5,6,7,8].map(i => (
                 <Skeleton key={i} className="h-[400px] rounded-xl bg-white shadow-sm" />
               ))}
             </div>
          ) : error ? (
             <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-sm border border-red-100 text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Failed to load content</h3>
                <p className="text-gray-500 mb-6">There was a problem fetching the data. Please try again.</p>
                <Button onClick={fetchCompanies} variant="outline" className="gap-2">
                   <RefreshCcw className="w-4 h-4" /> Retry
                </Button>
             </div>
          ) : (
            <>
              {/* Grid Layout - Companies are already sorted by order_position by the useCompanies hook */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {companies.map((company, index) => {
                  // Adapt company to match BrandCard interface
                  const adaptedBrand = {
                    id: company.id,
                    name_ka: company.name_ka,
                    name_en: company.name_en,
                    logo_url: company.logo_url,
                    sub_brands: company.sub_brands || [], // Use sub_brands from the company object
                    founding_year: company.founded_year
                  };

                  return (
                    <BrandCard key={company.id} brand={adaptedBrand} index={index} />
                  );
                })}
              </div>
              
              <div className="mt-20 text-center">
                <p className="text-slate-400 text-sm">
                  {language === 'ka' ? `სულ ${companies.length} კომპანია` : `Total ${companies.length} companies`}
                </p>
              </div>

              {!loading && companies.length === 0 && (
                <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow-sm border border-gray-100">
                   No companies found.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default IndustriesPage;