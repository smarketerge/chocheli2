import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Lock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { toast } = useToast();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(password);
    if (success) {
      toast({
        title: language === 'ka' ? "ავტორიზაცია წარმატებულია" : "Login Successful",
        description: language === 'ka' ? "კეთილი იყოს თქვენი მობრძანება" : "Welcome back to the admin panel",
      });
      navigate('/admin/dashboard');
    } else {
      setError(language === 'ka' ? "პაროლი არასწორია" : "Invalid password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {language === 'ka' ? 'ადმინისტრატორის შესვლა' : 'Admin Login'}
          </h1>
          <p className="text-slate-500 mt-2 text-center text-sm">
            {language === 'ka' ? 'გთხოვთ შეიყვანოთ პაროლი სისტემაში შესასვლელად' : 'Please enter your credentials to access the system'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              {language === 'ka' ? 'პაროლი' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="pl-9 text-black"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <Button type="submit" className="w-full h-11">
            {language === 'ka' ? 'შესვლა' : 'Login'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;