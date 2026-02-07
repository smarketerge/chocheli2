
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { 
  Newspaper, 
  FolderTree, 
  Menu as MenuIcon, 
  Plus, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  FileText,
  ArrowRight,
  Building2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, loading }) => (
  <Card className="border-l-4 shadow-sm hover:shadow-md transition-shadow" style={{ borderLeftColor: color }}>
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          {loading ? (
            <Skeleton className="h-8 w-16" />
          ) : (
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          )}
        </div>
        <div className={`p-3 rounded-full bg-opacity-10`} style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-6 h-6" style={{ color: color }} />
        </div>
      </div>
    </CardContent>
  </Card>
);

const ActivityItem = ({ icon: Icon, title, time, type }) => (
  <div className="flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors border-b last:border-0">
    <div className={`p-2 rounded-lg shrink-0 ${
      type === 'news' ? 'bg-blue-100 text-blue-600' :
      type === 'category' ? 'bg-purple-100 text-purple-600' :
      'bg-orange-100 text-orange-600'
    }`}>
      <Icon size={16} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-slate-900 truncate">{title}</p>
      <p className="text-xs text-slate-500 flex items-center mt-1">
        <Clock size={12} className="mr-1" /> {time}
      </p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalNews: 0,
    publishedNews: 0,
    draftNews: 0,
    totalCategories: 0,
    totalMenuItems: 0,
    totalCompanies: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        // Fetch News Stats
        const { data: newsData, error: newsError } = await supabase
          .from('news')
          .select('id, published, title_en, created_at, updated_at')
          .order('updated_at', { ascending: false });
        
        if (newsError) throw newsError;

        // Fetch Categories Stats
        const { count: catCount } = await supabase
          .from('news_categories')
          .select('*', { count: 'exact', head: true });

        // Fetch Menu Stats
        const { count: menuCount } = await supabase
          .from('menu_items')
          .select('*', { count: 'exact', head: true });

        // Fetch Companies Stats
        const { count: compCount } = await supabase
          .from('companies')
          .select('*', { count: 'exact', head: true });

        setStats({
          totalNews: newsData.length,
          publishedNews: newsData.filter(n => n.published).length,
          draftNews: newsData.filter(n => !n.published).length,
          totalCategories: catCount || 0,
          totalMenuItems: menuCount || 0,
          totalCompanies: compCount || 0
        });

        // Fake recent activity from news updates for now
        const activity = newsData.slice(0, 5).map(item => ({
          id: item.id,
          title: `Updated article: "${item.title_en}"`,
          time: new Date(item.updated_at).toLocaleDateString(),
          type: 'news'
        }));
        setRecentActivity(activity);

      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your content and system status.</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-4 py-2 rounded-full border shadow-sm">
           {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6"
      >
        <motion.div variants={item}>
          <StatCard title="Total News" value={stats.totalNews} icon={FileText} color="#3b82f6" loading={loading} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Published" value={stats.publishedNews} icon={CheckCircle2} color="#22c55e" loading={loading} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Drafts" value={stats.draftNews} icon={Clock} color="#f59e0b" loading={loading} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Categories" value={stats.totalCategories} icon={FolderTree} color="#8b5cf6" loading={loading} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Companies" value={stats.totalCompanies} icon={Building2} color="#0ea5e9" loading={loading} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard title="Menu Items" value={stats.totalMenuItems} icon={MenuIcon} color="#ec4899" loading={loading} />
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader className="border-b bg-slate-50/50">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-6 space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : recentActivity.length > 0 ? (
              <div className="divide-y">
                {recentActivity.map((activity) => (
                  <ActivityItem 
                    key={activity.id}
                    icon={Newspaper}
                    title={activity.title}
                    time={activity.time}
                    type={activity.type}
                  />
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500">No recent activity</div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader className="border-b bg-slate-50/50">
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <Button asChild className="w-full justify-between bg-blue-600 hover:bg-blue-700 h-12">
              <Link to="/admin/news">
                <span className="flex items-center gap-2"><Plus size={18} /> Create Article</span>
                <ArrowRight size={18} className="opacity-70" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-between h-12 border-slate-200 hover:bg-slate-50">
              <Link to="/admin/companies">
                <span className="flex items-center gap-2"><Building2 size={18} /> Add Company</span>
                <ArrowRight size={18} className="opacity-70" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-between h-12 border-slate-200 hover:bg-slate-50">
              <Link to="/admin/menu">
                <span className="flex items-center gap-2"><MenuIcon size={18} /> Add Menu Item</span>
                <ArrowRight size={18} className="opacity-70" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
