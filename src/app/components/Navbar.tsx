import React, { useState } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  onScrollTo?: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onScrollTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: 'System Overview', path: '/dashboard', id: 'home' },
    { label: 'Hospitality Hub', path: '/hospitality', id: 'features' },
    { label: 'Logistics Center', path: '/logistics', id: 'about' },
  ];

  const handleNavClick = (item: any) => {
    if (onScrollTo && window.location.pathname === '/') {
      // If we are on landing page, maybe we want to scroll
      // But user wants "PROPER ROUTES", so let's navigate
      navigate(item.path);
    } else {
      navigate(item.path);
    }
    setIsOpen(false);
  };

  return (
    <nav className="flex justify-center pt-4 sm:pt-6 px-3 sm:px-4 z-50 relative pointer-events-none">
      <div className="bg-white rounded-full shadow-xl border border-neutral-200 pl-2 pr-2 py-1.5 w-full max-w-[940px] relative flex items-center pointer-events-auto">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0 ml-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 sm:w-7 sm:h-7"
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const cx = 16 + 10 * Math.cos(rad);
                const cy = 16 + 10 * Math.sin(rad);
                return <circle key={angle} cx={cx} cy={cy} r="3.5" fill="#ef4d23" />;
              })}
              <circle cx="16" cy="16" r="3.5" fill="#ef4d23" />
            </svg>
            <span className="font-black tracking-tighter text-slate-800 hidden lg:inline text-base uppercase">AEGIS FLOW</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 ml-8 lg:ml-12 text-[13px] font-bold text-neutral-500 uppercase tracking-widest">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              className="flex items-center gap-1.5 transition-colors hover:text-black whitespace-nowrap cursor-pointer relative"
            >
              {item.label}
              {item.path === window.location.pathname && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#ef4d23] rounded-full" />
              )}
            </button>
          ))}
          <button 
            onClick={() => navigate('/ai')}
            className="flex items-center gap-1 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
          >
            AI Command <ChevronDown size={12} className="text-[#ef4d23]" strokeWidth={4} />
          </button>
        </div>

        {/* Right Cluster */}
        <div className="ml-auto flex items-center gap-2">
          <button 
            onClick={() => navigate('/analytics')}
            className="bg-[#ef4d23] text-white rounded-full py-1.5 px-4 sm:pl-6 sm:pr-1.5 flex items-center gap-4 text-[13px] font-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#ef4d23]/20 whitespace-nowrap group hover:bg-[#ff5d33]"
          >
            <span className="hidden sm:inline tracking-tighter uppercase">REQUEST DEPLOYMENT</span>
            <span className="inline sm:hidden">DEPLOY</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <ChevronRight size={16} strokeWidth={3} />
            </div>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-700"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-2 right-2 mt-2 bg-white rounded-2xl shadow-xl border border-neutral-200 p-5 z-50 flex flex-col gap-5 text-[15px] font-bold md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className="flex items-center justify-between text-neutral-600 px-2 py-1 hover:text-black"
              >
                {item.label}
              </button>
            ))}
            <button 
               onClick={() => { navigate('/ai'); setIsOpen(false); }}
               className="flex items-center justify-between text-neutral-600 px-2 py-1"
            >
              AI Command center <ChevronDown size={14} className="text-[#ef4d23]" strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
