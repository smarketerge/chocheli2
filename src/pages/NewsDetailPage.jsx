
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/customSupabaseClient';
import { ArrowLeft, Calendar, Clock, RefreshCw } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

const NewsDetailPage = () => {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const [article, setArticle] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const { data, error: fetchError } = await supabase
          .from('news')
          .select('*, news_categories(name_ka, name_en)')
          .eq('slug', slug)
          .single(); // Removed .eq('published', true) to allow preview if we want, but usually public should see only published. 
                     // For now, let's strictly show published unless we add admin preview logic later.
                     
        if (fetchError) throw fetchError;
        if (!data || !data.published) throw new Error("Article not found");

        setArticle(data);

        // Fetch related
        const { data: related } = await supabase
          .from('news')
          .select('id, title_ka, title_en, slug, created_at, image_url')
          .eq('published', true)
          .eq('category_id', data.category_id)
          .neq('id', data.id)
          .limit(3);
        
        setRelatedNews(related || []);
      } catch (err) {
        console.error("Error fetching article:", err);
        setError(t({ en: "Failed to load article.", ka: "სტატიის ჩატვირთვა ვერ მოხერხდა." }));
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-32 max-w-4xl">
         <Skeleton className="h-96 w-full rounded-2xl mb-8" />
         <Skeleton className="h-12 w-3/4 mb-4" />
         <Skeleton className="h-4 w-full mb-2" />
         <Skeleton className="h-4 w-full mb-2" />
         <Skeleton className="h-4 w-2/3 mb-2" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-900">{t({ en: 'Article Not Found', ka: 'სტატია არ მოიძებნა' })}</h2>
        <p className="text-gray-500">{error}</p>
        <Button onClick={() => navigate('/news')}>{t({ en: 'Back to News', ka: 'სიახლეებზე დაბრუნება' })}</Button>
      </div>
    );
  }

  const title = language === 'ka' ? article.title_ka : article.title_en;
  const content = language === 'ka' ? article.content_ka : article.content_en;
  const categoryName = article.news_categories ? (language === 'ka' ? article.news_categories.name_ka : article.news_categories.name_en) : '';

  // Calculate estimated reading time
  const wordCount = (content || '').split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200); // ~200 words per minute

  return (
    <>
      <Helmet>
        <title>{title} - Chocheli Investment Group</title>
      </Helmet>

      <div className="min-h-screen bg-white pt-24 pb-20">
        <article className="container mx-auto px-6 max-w-4xl">
          <nav className="flex items-center text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
             <Link to="/" className="hover:text-corporate-blue transition-colors">Home</Link>
             <span className="mx-2">/</span>
             <Link to="/news" className="hover:text-corporate-blue transition-colors">{t({ en: 'News', ka: 'სიახლეები' })}</Link>
             <span className="mx-2">/</span>
             <span className="text-gray-900 font-medium truncate">{title}</span>
          </nav>

          <header className="mb-10">
            {categoryName && (
               <span className="inline-block bg-blue-50 text-corporate-blue text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                  {categoryName}
               </span>
            )}
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 heading-font mb-6 leading-tight">
              {title}
            </h1>
            <div className="flex items-center text-gray-500 text-sm gap-6 border-b border-gray-100 pb-8">
               <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(article.created_at).toLocaleDateString(language === 'ka' ? 'ka-GE' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
               </div>
               <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {readTime} {t({ en: 'min read', ka: 'წთ საკითხავი' })}
               </div>
            </div>
          </header>

          {article.image_url && (
            <div className="rounded-2xl overflow-hidden shadow-lg mb-10 bg-gray-100">
               <img src={article.image_url} alt={title} className="w-full h-auto object-cover max-h-[600px]" />
            </div>
          )}

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-16 whitespace-pre-wrap">
             {content}
          </div>

          <div className="flex justify-center mb-16">
             <Button variant="outline" onClick={() => navigate('/news')} className="gap-2">
                <ArrowLeft className="w-4 h-4" /> {t({ en: 'Back to News', ka: 'სიახლეებზე დაბრუნება' })}
             </Button>
          </div>

          {/* Related News */}
          {relatedNews.length > 0 && (
             <div className="border-t border-gray-100 pt-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">{t({ en: 'Related News', ka: 'მსგავსი სიახლეები' })}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {relatedNews.map(item => (
                      <Link key={item.id} to={`/news/${item.slug}`} className="group block">
                         <div className="h-48 rounded-lg overflow-hidden mb-4 bg-gray-100">
                            <img 
                              src={item.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c'} 
                              alt="" 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                         </div>
                         <h4 className="font-bold text-gray-900 group-hover:text-corporate-blue transition-colors line-clamp-2">
                            {language === 'ka' ? item.title_ka : item.title_en}
                         </h4>
                         <p className="text-xs text-gray-500 mt-2">
                            {new Date(item.created_at).toLocaleDateString(language === 'ka' ? 'ka-GE' : 'en-US')}
                         </p>
                      </Link>
                   ))}
                </div>
             </div>
          )}
        </article>
      </div>
    </>
  );
};

export default NewsDetailPage;
