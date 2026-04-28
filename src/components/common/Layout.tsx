import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  BarChart3, 
  ShieldAlert, 
  Truck, 
  Cpu, 
  Settings, 
  LayoutDashboard,
  Bell,
  Globe
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = () => {
  const { t } = useTranslation();
  const navItems = [
    { icon: LayoutDashboard, label: t('nav.dashboard'), path: '/' },
    { icon: ShieldAlert, label: t('nav.hospitality'), path: '/hospitality' },
    { icon: Truck, label: t('nav.logistics'), path: '/logistics' },
    { icon: Cpu, label: t('nav.command'), path: '/ai' },
    { icon: BarChart3, label: t('nav.analytics'), path: '/analytics' },
  ];

  return (
    <aside className="w-20 bg-brand-600 flex flex-col h-screen fixed left-0 top-0 pt-24 z-40 items-center gap-8">
      <nav className="flex-1 flex flex-col gap-8">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.label}
            className={({ isActive }) => cn(
              "w-10 h-10 rounded-lg flex items-center justify-center transition-all group",
              isActive 
                ? "bg-white/20 text-white" 
                : "text-white/60 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
          </NavLink>
        ))}
      </nav>
      
      <div className="p-5 border-t border-white/10">
        <NavLink
            to="/settings"
            title="System Control"
            className={({ isActive }) => cn(
              "w-10 h-10 rounded-lg flex items-center justify-center transition-all",
              isActive ? "bg-white/20 text-white" : "text-white/60 hover:text-white"
            )}
          >
            <Settings className="w-5 h-5" />
        </NavLink>
      </div>
    </aside>
  );
};

const Topbar = () => {
  const { i18n, t } = useTranslation();
  const [showLangMenu, setShowLangMenu] = React.useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
    { code: 'es', label: 'Español' },
  ];

  const currentLangLabel = languages.find(l => l.code === i18n.language)?.label || 'English';

  return (
    <header className="h-16 bg-white border-b border-surface-200 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center">
            <span className="text-brand-600 font-extrabold text-[18px]">CORE-SYSTEM</span>
            <span className="ml-3 text-[14px] text-slate-500 font-medium hidden md:inline uppercase tracking-widest opacity-80">{t('topbar.title')}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <button 
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-2 px-3 py-1.5 border border-surface-200 rounded-lg text-[11px] font-bold text-slate-500 hover:bg-surface-50 transition-all uppercase tracking-widest"
          >
            <Globe className="w-3.5 h-3.5" />
            {currentLangLabel}
          </button>
          
          {showLangMenu && (
            <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-surface-200 rounded-lg shadow-xl py-1 z-[60]">
               {languages.map((lang) => (
                 <button
                   key={lang.code}
                   onClick={() => {
                     i18n.changeLanguage(lang.code);
                     setShowLangMenu(false);
                   }}
                   className={cn(
                     "w-full text-left px-4 py-2 text-[12px] font-bold hover:bg-surface-50 transition-colors",
                     i18n.language === lang.code ? "text-brand-600" : "text-slate-600"
                   )}
                 >
                   {lang.label}
                 </button>
               ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end">
           <span className="text-[11px] font-bold text-slate-500 tracking-tight leading-none mb-1">{t('topbar.system_status')}</span>
           <span className="text-[13px] font-bold text-emerald-700 flex items-center gap-1.5 uppercase transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              {t('topbar.operational')}
           </span>
        </div>
        
        <div className="h-8 w-8 rounded-full bg-surface-100 border border-surface-200 flex items-center justify-center overflow-hidden">
            <img 
                src="https://api.dicebear.com/7.x/bottts/svg?seed=Aegis" 
                alt="Avatar" 
                className="w-full h-full object-cover"
            />
        </div>
      </div>
    </header>
  );
};

export { Sidebar, Topbar };
