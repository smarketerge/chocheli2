
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Calendar, ChevronRight, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient';
import { Skeleton } from '@/components/ui/skeleton';

const NewsPage = () => {
  const { t, language } = useLanguage();
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch Categories
      const { data: cats, error: catError } = await supabase
        .from('news_categories')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      
      if (catError) throw catError;
      setCategories(cats || []);

      // Fetch News
      const { data: newsData, error: newsError } = await supabase
        .from('news')
        .select(`
          *,
          news_categories (name_ka, name_en)
        `)
        .eq('published', true)
        .order('created_at', { ascending: false });
      
      if (newsError) throw newsError;
      
      setNews(newsData || []);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError(t({ en: "Failed to load news. Please try again.", ka: "სიახლეების ჩატვირთვა ვერ მოხერხდა. გთხოვთ ცადოთ თავიდან." }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredNews = news.filter(item => {
    const titleKey = `title_${language}`; // title_en or title_ka
    const matchesSearch = 
      (item[titleKey]?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || item.category_id === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const paginatedNews = filteredNews.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginatedNews.length < filteredNews.length;

  return (
    <>
      <Helmet>
        <title>{t({ en: 'News - Chocheli Investment Group', ka: 'სიახლეები - ჩოჩელი საინვესტიციო ჯგუფი' })}</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        {/* Hero */}
        <div className="bg-corporate-blue text-white py-16 mb-12">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold heading-font mb-4">
              {t({ en: 'News & Updates', ka: 'სიახლეები და განახლებები' })}
            </h1>
            <p className="text-blue-100 max-w-2xl mx-auto text-lg">
              {t({ 
                en: 'Stay informed about our latest projects, investments, and corporate milestones.', 
                ka: 'მიიღეთ ინფორმაცია ჩვენი უახლესი პროექტების, ინვესტიციებისა და კორპორატიული სიახლეების შესახებ.' 
              })}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-6 max-w-7xl">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between bg-white p-4 rounded-xl shadow-sm">
            <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
              <Button 
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
                className={selectedCategory === 'all' ? 'bg-corporate-blue' : ''}
              >
                {t({ en: 'All', ka: 'ყველა' })}
              </Button>
              {categories.map(cat => (
                <Button 
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap ${selectedCategory === cat.id ? 'bg-corporate-blue' : ''}`}
                >
                  {language === 'ka' ? cat.name_ka : cat.name_en}
                </Button>
              ))}
            </div>
            
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input 
                placeholder={t({ en: "Search news...", ka: "ძიება..." })} 
                className="pl-9" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Content */}
          {error ? (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-red-100">
              <p className="text-red-500 mb-4">{error}</p>
              <Button onClick={fetchData} variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" /> {t({ en: 'Retry', ka: 'თავიდან ცდა' })}
              </Button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex flex-col gap-3">
                  <Skeleton className="h-56 rounded-xl w-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          ) : filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedNews.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col"
                >
                  <Link to={`/news/${item.slug}`} className="block overflow-hidden h-56 relative bg-gray-100">
                    <img 
                      src={item.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c'} 
                      alt={language === 'ka' ? item.title_ka : item.title_en}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-corporate-blue uppercase tracking-wider shadow-sm">
                      {item.news_categories ? (language === 'ka' ? item.news_categories.name_ka : item.news_categories.name_en) : 'News'}
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center text-gray-400 text-sm mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(item.created_at).toLocaleDateString(language === 'ka' ? 'ka-GE' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-corporate-blue transition-colors">
                      {language === 'ka' ? item.title_ka : item.title_en}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">
                      {language === 'ka' ? item.excerpt_ka : item.excerpt_en}
                    </p>
                    <Link 
                      to={`/news/${item.slug}`}
                      className="inline-flex items-center text-corporate-blue font-bold text-sm uppercase tracking-wide hover:underline mt-auto"
                    >
                      {t({ en: 'Read More', ka: 'სრულად' })} <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
              <p className="text-gray-500 text-lg">{t({ en: "No news found matching your criteria.", ka: "სიახლეები არ მოიძებნა." })}</p>
            </div>
          )}

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setPage(p => p + 1)}
                className="min-w-[200px]"
              >
                {t({ en: "Load More", ka: "მეტი" })}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NewsPage;
