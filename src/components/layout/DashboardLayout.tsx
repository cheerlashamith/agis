import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Truck, 
  Cpu, 
  BarChart3, 
  ChevronLeft, 
  Menu,
  LogOut,
  Bell,
  Settings,
  Search
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  path: string;
  isCollapsed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, path, isCollapsed }) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) => cn(
        "flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative",
        isActive 
          ? "bg-[#ef4d23] text-white shadow-lg shadow-[#ef4d23]/20" 
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
      )}
    >
      <Icon size={20} className="shrink-0" />
      <AnimatePresence>
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="font-bold text-sm whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {isCollapsed && (
        <div className="absolute left-[calc(100%+12px)] bg-[#0b0f1a] text-white text-[10px] uppercase tracking-widest font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </NavLink>
  );
};

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'System Overview', path: '/dashboard' },
    { icon: ShieldAlert, label: 'Hospitality Hub', path: '/hospitality' },
    { icon: Truck, label: 'Logistics Center', path: '/logistics' },
    { icon: Cpu, label: 'AI Command', path: '/ai' },
    { icon: BarChart3, label: 'Market Analytics', path: '/analytics' },
  ];

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] text-slate-900">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        className="fixed left-0 top-0 h-screen bg-white border-r border-slate-200 z-50 flex flex-col pt-6 px-4"
      >
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 mb-10 px-2 overflow-hidden h-10">
          <div className="w-10 h-10 rounded-xl bg-[#ef4d23] flex items-center justify-center shrink-0">
             <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const cx = 16 + 10 * Math.cos(rad);
                const cy = 16 + 10 * Math.sin(rad);
                return <circle key={angle} cx={cx} cy={cy} r="3.5" fill="white" />;
              })}
              <circle cx="16" cy="16" r="3.5" fill="white" />
            </svg>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-black text-xl tracking-tighter text-slate-900"
              >
                AEGIS FLOW
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              isCollapsed={isCollapsed}
            />
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto pb-6 flex flex-col gap-2 pt-6 border-t border-slate-100">
            <SidebarItem 
              icon={Settings} 
              label="System Settings" 
              path="/settings" 
              isCollapsed={isCollapsed} 
            />
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all group relative"
            >
              <LogOut size={20} className="shrink-0" />
              {!isCollapsed && <span className="font-bold text-sm">Return Home</span>}
              {isCollapsed && (
                <div className="absolute left-[calc(100%+12px)] bg-red-600 text-white text-[10px] uppercase tracking-widest font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                   Return
                </div>
              )}
            </button>
        </div>

        {/* Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-[#ef4d23] hover:border-[#ef4d23] transition-all shadow-sm group"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
          >
            <ChevronLeft size={14} strokeWidth={3} />
          </motion.div>
        </button>
      </motion.aside>

      {/* Main Content Area */}
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          isCollapsed ? "pl-20" : "pl-[280px]"
        )}
      >
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
           <div className="flex items-center gap-4 flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Global System Search..."
                  className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-[#ef4d23]/20 transition-all outline-none"
                />
              </div>
           </div>

           <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ef4d23] rounded-full border-2 border-white"></span>
              </button>
              
              <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>

              <div className="flex items-center gap-3">
                 <div className="text-right hidden sm:block">
                   <div className="text-sm font-black text-slate-900 leading-none mb-1">COMMAND_ROOT</div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-[#ef4d23]">Primary Access</div>
                 </div>
                 <div className="w-10 h-10 rounded-xl bg-slate-900 overflow-hidden shadow-md">
                    <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Aegis" alt="Admin" className="w-full h-full object-cover" />
                 </div>
              </div>
           </div>
        </header>

        {/* Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
