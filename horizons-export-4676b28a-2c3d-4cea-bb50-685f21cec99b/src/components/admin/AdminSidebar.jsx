
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Newspaper, 
  FolderTree, 
  Menu as MenuIcon, 
  Settings, 
  LogOut, 
  Building2,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const AdminSidebar = ({ isCollapsed, toggleCollapse, isMobile, closeMobile }) => {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/companies', icon: Building2, label: 'Companies' }, // Added based on context
    { to: '/admin/news', icon: Newspaper, label: 'News' },
    { to: '/admin/categories', icon: FolderTree, label: 'Categories' },
    { to: '/admin/menu', icon: MenuIcon, label: 'Menu' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const sidebarClass = cn(
    "bg-slate-900 text-slate-100 flex flex-col h-full transition-all duration-300 border-r border-slate-800",
    isMobile ? "w-64" : isCollapsed ? "w-20" : "w-64"
  );

  return (
    <div className={sidebarClass}>
      {/* Logo Section */}
      <div className="h-16 flex items-center px-4 border-b border-slate-800 justify-between">
        {!isCollapsed || isMobile ? (
          <span className="font-bold text-xl tracking-wider text-blue-400">CHOCHELI</span>
        ) : (
          <span className="font-bold text-xl text-blue-400">C</span>
        )}
        {!isMobile && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleCollapse}
            className="text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 space-y-2 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={isMobile ? closeMobile : undefined}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
              isActive 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={20} className="shrink-0" />
            {(!isCollapsed || isMobile) && (
              <span className="font-medium whitespace-nowrap overflow-hidden text-sm">
                {item.label}
              </span>
            )}
            {isCollapsed && !isMobile && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Profile / Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className={cn("flex items-center gap-3", isCollapsed && !isMobile ? "justify-center" : "")}>
          <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
            <User size={18} />
          </div>
          {(!isCollapsed || isMobile) && (
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate text-white">Administrator</p>
              <p className="text-xs text-slate-500 truncate">admin@chocheli.ge</p>
            </div>
          )}
          {(!isCollapsed || isMobile) && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-400 hover:bg-slate-800"
              title="Logout"
            >
              <LogOut size={18} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
