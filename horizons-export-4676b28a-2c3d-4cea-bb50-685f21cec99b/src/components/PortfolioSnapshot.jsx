import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useCompanies } from '@/hooks/useCompanies';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, ArrowRight, Layers } from 'lucide-react';

const PortfolioSnapshot = () => {
  const { t, language } = useLanguage();
  const { companies, loading, error, fetchCompanies } = useCompanies();

  if (loading) {
    return (
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
           <Skeleton className="h-12 w-64 mx-auto mb-16" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                 <Skeleton key={i} className="h-96 w-full rounded-xl" />
              ))}
           </div>
        </div>
      </section>
    );
  }

  if (error) {
     return (
        <section className="py-24 bg-slate-50 flex justify-center">
           <div className="text-center max-w-md p-8 bg-white rounded-xl shadow-lg">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800 mb-2">Error Loading Portfolio</h3>
              <Button onClick={() => fetchCompanies()} variant="outline" className="mt-4">
                 Retry Connection
              </Button>
           </div>
        </section>
     );
  }

  // Display top 8 companies
  const featuredCompanies = companies.slice(0, 8);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden relative">
      {/* Background Decorative Blobs for the Section */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-corporate-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-corporate-yellow/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
           <span className="text-corporate-yellow font-bold tracking-widest uppercase text-sm mb-3 block">
              {t('Our Portfolio')}
           </span>
           <h2 className="text-4xl md:text-5xl font-bold text-corporate-blue heading-font">
              {t({ en: 'Group Companies', ka: 'ჯგუფის კომპანიები' })}
           </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {featuredCompanies.map((company, index) => {
             const companyName = language === 'ka' ? company.name_ka : company.name_en;
             const subBrands = company.sub_brands || [];
             const displayLimit = subBrands.length === 4 ? 4 : 3;
             const displaySubBrands = subBrands.slice(0, displayLimit);
             const remainingCount = subBrands.length - displayLimit;

             return (
               <Link key={company.id} to={`/company/${company.id}`} className="group block h-full">
                 <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: index * 0.05 }}
                   whileHover={{ y: -5 }}
                   className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-white/50 h-full flex flex-col hover:shadow-2xl hover:border-corporate-yellow/20 transition-all duration-300 relative overflow-hidden ring-1 ring-slate-900/5"
                 >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-corporate-blue/10 to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-corporate-yellow/5 rounded-full blur-xl group-hover:bg-corporate-yellow/10 group-hover:scale-125 group-hover:rotate-45 transition-all duration-500 pointer-events-none" />
                    
                    {/* Header: Logo */}
                    <div className="h-28 flex items-center justify-center mb-5 p-4 relative z-10 bg-gradient-to-b from-slate-50/80 to-white/80 rounded-lg border border-slate-100/60 shadow-sm group-hover:shadow-md transition-all duration-300">
                       {company.logo_url ? (
                          <img 
                             src={company.logo_url} 
                             alt={companyName} 
                             className="max-h-full max-w-full object-contain filter group-hover:scale-105 transition-transform duration-500 ease-out" 
                          />
                       ) : (
                          <span className="text-3xl font-bold text-slate-300 tracking-tighter">{companyName?.substring(0,2)}</span>
                       )}
                    </div>

                    {/* Content */}
                    <div className="flex-grow flex flex-col z-10 relative">
                       <div className="mb-4">
                           <h3 className="text-lg font-bold text-corporate-blue mb-1.5 group-hover:text-corporate-blue-light transition-colors line-clamp-1 leading-tight">
                              {companyName}
                           </h3>
                           <p className="text-slate-400 text-xs font-medium flex items-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-corporate-yellow" />
                              {t('Founded')}: {company.founded_year || 'N/A'}
                           </p>
                       </div>
                       
                       {/* Sub-Brands Grid */}
                       {subBrands.length > 0 && (
                          <div className="mt-auto pt-3 border-t border-slate-100/60">
                             <div className="flex items-center gap-1.5 mb-2.5">
                                <Layers className="w-3 h-3 text-corporate-blue/50" />
                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                                   {t({ en: 'Brands', ka: 'ბრენდები' })}
                                </span>
                             </div>
                             
                             <div className="grid grid-cols-4 gap-2">
                                {displaySubBrands.map((sb, idx) => {
                                   const sbName = language === 'ka' ? sb.name_ka : sb.name_en;
                                   return (
                                     <motion.div 
                                       key={sb.id}
                                       initial={{ opacity: 0, scale: 0.9 }}
                                       animate={{ opacity: 1, scale: 1 }}
                                       transition={{ delay: 0.1 + (idx * 0.05) }}
                                       className="flex flex-col items-center gap-1 group/sb"
                                     >
                                        <div className="w-9 h-9 rounded-lg bg-white border border-slate-100 shadow-sm flex items-center justify-center p-1 relative overflow-hidden group-hover/sb:shadow-md group-hover/sb:border-corporate-yellow/40 group-hover/sb:scale-105 transition-all duration-300">
                                            {sb.logo_url ? (
                                               <img src={sb.logo_url} alt={sbName} className="w-full h-full object-contain relative z-10" />
                                            ) : (
                                               <span className="text-[7px] font-bold text-slate-300 relative z-10">{sbName?.substring(0,2)}</span>
                                            )}
                                        </div>
                                        <span className="text-[8px] leading-none text-slate-500 font-medium text-center line-clamp-1 w-full overflow-hidden text-ellipsis px-0.5 group-hover/sb:text-corporate-blue transition-colors">
                                           {sbName}
                                        </span>
                                     </motion.div>
                                   );
                                })}
                                
                                {remainingCount > 0 && (
                                   <div className="flex flex-col items-center gap-1">
                                      <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm group-hover:bg-slate-100 group-hover:border-corporate-blue/30 transition-all">
                                         <span className="text-[10px] font-bold text-corporate-blue">+{remainingCount}</span>
                                      </div>
                                      <span className="text-[8px] text-slate-400 font-medium">{t('More')}</span>
                                   </div>
                                )}
                             </div>
                          </div>
                       )}
                    </div>

                    {/* Footer Action */}
                    <div className="mt-4 pt-3 flex justify-between items-center z-10 relative">
                       <span className="text-xs font-bold text-corporate-blue group-hover:text-corporate-blue-light transition-colors">
                          {language === 'ka' ? 'ვრცლად' : 'View Details'}
                       </span>
                       <div className="w-6 h-6 rounded-full bg-corporate-yellow/10 flex items-center justify-center group-hover:bg-corporate-yellow group-hover:text-corporate-blue transition-all duration-300 transform group-hover:translate-x-1">
                          <ArrowRight className="w-3 h-3" />
                       </div>
                    </div>
                 </motion.div>
               </Link>
             );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/portfolio">
            <Button
              className="bg-corporate-blue text-white hover:bg-corporate-blue-light hover:text-white font-bold text-lg px-10 py-6 rounded-full heading-font shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              {t('View Full Portfolio')}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSnapshot;