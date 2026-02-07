import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Users, Globe, Layers, AlertCircle, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/customSupabaseClient';
import Layout from '@/components/Layout';
import SubBrandCard from '@/components/SubBrandCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const CompanyDetailPage = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  
  const [company, setCompany] = useState(null);
  const [subBrands, setSubBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch company details
      const { data: companyData, error: companyError } = await supabase
        .from('companies')
        .select('*')
        .eq('id', id)
        .single();

      if (companyError) throw companyError;
      setCompany(companyData);

      // Fetch sub-brands
      const { data: subData, error: subError } = await supabase
        .from('sub_brands')
        .select('*')
        .eq('company_id', id)
        .order('order_position', { ascending: true });

      if (subError) throw subError;
      setSubBrands(subData || []);

    } catch (err) {
      console.error('Error fetching company data:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="bg-slate-50 min-h-screen">
          <div className="h-[50vh] bg-slate-200 animate-pulse" />
          <div className="container mx-auto px-6 -mt-20 relative z-10">
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
               <Skeleton className="w-32 h-32 rounded-full mb-4" />
               <Skeleton className="h-8 w-64 mb-4" />
               <Skeleton className="h-4 w-full mb-2" />
               <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Skeleton className="h-64 rounded-xl" />
               <Skeleton className="h-64 rounded-xl" />
               <Skeleton className="h-64 rounded-xl" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !company) {
    return (
      <Layout>
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-50">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              {language === 'ka' ? 'ინფორმაცია ვერ მოიძებნა' : 'Company Not Found'}
            </h2>
            <p className="text-slate-500 mb-8">
              {language === 'ka' 
                ? 'სამწუხაროდ, კომპანიის მონაცემების ჩატვირთვა ვერ მოხერხდა.' 
                : 'Unable to load company details. Please try again later.'}
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate('/portfolio')} variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('Back')}
              </Button>
              <Button onClick={fetchData} className="bg-corporate-blue hover:bg-corporate-blue-light">
                <RefreshCw className="w-4 h-4 mr-2" />
                {language === 'ka' ? 'ცდა' : 'Retry'}
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const companyName = language === 'ka' ? company.name_ka : company.name_en;
  const companyDesc = language === 'ka' ? company.description_ka : company.description_en;

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen font-sans">
        
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden bg-corporate-blue">
           {/* Background Elements */}
           <div className="absolute inset-0 bg-gradient-to-br from-corporate-blue via-corporate-blue to-slate-900 opacity-90 z-0" />
           <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0" />
           <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-corporate-yellow/20 rounded-full blur-3xl z-0" />
           <div className="absolute top-1/4 right-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl z-0" />

           <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10 pt-20">
              <Link to="/portfolio" className="inline-flex items-center text-white/60 hover:text-corporate-yellow mb-8 transition-colors self-start group">
                 <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                 <span className="font-medium tracking-wide">{t('Back to Portfolio')}</span>
              </Link>

              <div className="flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-12">
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-40 h-40 md:w-56 md:h-56 bg-white rounded-3xl shadow-2xl p-6 flex items-center justify-center shrink-0 border-4 border-white/10 backdrop-blur-sm"
                 >
                    {company.logo_url ? (
                       <img src={company.logo_url} alt={companyName} className="w-full h-full object-contain" />
                    ) : (
                       <span className="text-4xl font-bold text-corporate-blue">{companyName?.charAt(0)}</span>
                    )}
                 </motion.div>

                 <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center md:text-left text-white max-w-3xl"
                 >
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                       <span className="bg-corporate-yellow text-corporate-blue px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                          {company.industry}
                       </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-md leading-tight">
                       {companyName}
                    </h1>
                    
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-white/80 font-light text-lg">
                       {company.founded_year && (
                          <div className="flex items-center gap-2">
                             <Calendar className="w-5 h-5 text-corporate-yellow" />
                             <span>{t('Founded')}: <strong className="text-white">{company.founded_year}</strong></span>
                          </div>
                       )}
                       {company.website && (
                          <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-corporate-yellow transition-colors">
                             <Globe className="w-5 h-5 text-corporate-yellow" />
                             <span className="underline decoration-white/30 hover:decoration-corporate-yellow">{company.website.replace(/^https?:\/\//, '')}</span>
                          </a>
                       )}
                    </div>
                 </motion.div>
              </div>
           </div>
        </section>

        {/* Content Section */}
        <div className="container mx-auto px-6 py-16 -mt-12 relative z-20">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Left: About Company */}
              <div className="lg:col-span-2 space-y-12">
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100"
                 >
                    <h2 className="text-2xl font-bold text-corporate-blue mb-6 flex items-center gap-3">
                       <div className="w-1.5 h-8 bg-corporate-yellow rounded-full" />
                       {language === 'ka' ? 'კომპანიის შესახებ' : 'About Company'}
                    </h2>
                    <div className="prose prose-lg text-slate-600 max-w-none leading-relaxed whitespace-pre-wrap">
                       {companyDesc}
                    </div>
                 </motion.div>

                 {/* Sub-Brands Section */}
                 <div>
                    <div className="flex items-center justify-between mb-8 px-2">
                       <h2 className="text-2xl font-bold text-corporate-blue flex items-center gap-3">
                          <Layers className="w-6 h-6 text-corporate-yellow" />
                          {language === 'ka' ? 'ბრენდები და მიმართულებები' : 'Sub-Brands & Subsidiaries'}
                       </h2>
                       <span className="bg-corporate-blue/10 text-corporate-blue px-3 py-1 rounded-full text-sm font-bold">
                          {subBrands.length}
                       </span>
                    </div>

                    {subBrands.length > 0 ? (
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {subBrands.map((brand, idx) => (
                             <SubBrandCard key={brand.id} subBrand={brand} index={idx} />
                          ))}
                       </div>
                    ) : (
                       <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
                          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                          <p className="text-slate-500 font-medium">
                             {language === 'ka' 
                                ? 'ამ კომპანიისთვის ქვებრენდები არ არის დამატებული.' 
                                : 'No sub-brands listed for this company.'}
                          </p>
                       </div>
                    )}
                 </div>
              </div>

              {/* Right: Sidebar Info */}
              <div className="space-y-8">
                 <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="bg-corporate-blue rounded-2xl p-8 text-white shadow-xl relative overflow-hidden"
                 >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl" />
                    
                    <h3 className="text-xl font-bold mb-6 relative z-10 border-b border-white/10 pb-4">
                       {t('Key Facts')}
                    </h3>
                    
                    <ul className="space-y-6 relative z-10">
                       <li className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                             <Calendar className="w-5 h-5 text-corporate-yellow" />
                          </div>
                          <div>
                             <span className="text-white/50 text-xs uppercase tracking-wider block mb-1">{t('Founded')}</span>
                             <span className="text-lg font-bold">{company.founded_year || 'N/A'}</span>
                          </div>
                       </li>
                       <li className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                             <Users className="w-5 h-5 text-corporate-yellow" />
                          </div>
                          <div>
                             <span className="text-white/50 text-xs uppercase tracking-wider block mb-1">{t('Employees')}</span>
                             <span className="text-lg font-bold">{company.employees_count ? `${company.employees_count}+` : 'N/A'}</span>
                          </div>
                       </li>
                    </ul>
                 </motion.div>
              </div>
           </div>
        </div>

      </div>
    </Layout>
  );
};

export default CompanyDetailPage;