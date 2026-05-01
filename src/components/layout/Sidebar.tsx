import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Code2, 
  Mic2, 
  Terminal, 
  Briefcase, 
  UserCircle,
  Bell,
  Search,
  Zap,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  GraduationCap,
  Briefcase as TrainerIcon,
  User as UserIcon
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { getCurrentUser, logout } from '../../services/authService';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/', roles: ['Admin', 'Trainer', 'Student', 'User'] },
  { icon: Code2, label: 'Practice', path: '/practice', roles: ['Admin', 'Trainer', 'Student', 'User'] },
  { icon: Terminal, label: 'Coding', path: '/coding', roles: ['Admin', 'Trainer', 'Student', 'User'] },
  { icon: Mic2, label: 'Interviews', path: '/interviews', roles: ['Admin', 'Trainer', 'Student', 'User'] },
  { icon: Briefcase, label: 'Jobs', path: '/jobs', roles: ['Admin', 'Student', 'User'] },
  { icon: UserCircle, label: 'Portfolio', path: '/portfolio', roles: ['Student', 'User', 'Admin'] },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    window.location.reload();
  };

  const filteredNavItems = navItems.filter(item => 
    !item.roles || (user && item.roles.includes(user.role))
  );

  const getRoleIcon = () => {
    if (!user) return <UserIcon size={16} />;
    switch (user.role) {
      case 'Admin': return <ShieldCheck size={16} className="text-rose-400" />;
      case 'Student': return <GraduationCap size={16} className="text-emerald-400" />;
      case 'Trainer': return <TrainerIcon size={16} className="text-sleek-accent" />;
      default: return <UserIcon size={16} className="text-amber-400" />;
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-sleek-panel rounded-lg technical-border md:hidden text-white"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-sleek-panel border-r border-sleek-border transition-transform duration-300 md:translate-x-0 overflow-y-auto",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3 border-b border-sleek-border">
            <div className="w-10 h-10 bg-sleek-accent rounded-lg flex items-center justify-center shadow-lg shadow-sleek-accent/20">
              <Zap className="text-sleek-bg" size={24} />
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg leading-tight text-white">PlacementOS</h1>
              <p className="text-[10px] font-mono text-sleek-text-s uppercase tracking-widest">v1.0.0</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/50" size={16} />
                <input 
                  type="text" 
                  placeholder="Global Search..." 
                  className="w-full bg-sleek-bg/50 text-sleek-text-p rounded-md py-2 pl-10 pr-4 text-xs font-mono technical-border focus:outline-none focus:ring-1 focus:ring-sleek-accent/30 transition-all placeholder:text-sleek-text-s/30"
                />
              </div>
            </div>

            {filteredNavItems.map((item) => (
              <NavLink 
                key={item.path} 
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium",
                  isActive 
                    ? "bg-sleek-accent/10 text-sleek-accent border border-sleek-accent/20" 
                    : "text-sleek-text-s hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={20} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-sleek-border bg-sleek-bg/20 space-y-3">
            <div className="flex gap-2 mb-2">
              <button 
                onClick={() => {
                  const element = document.createElement("a");
                  const file = new Blob(["PlacementOS Curriculum v1.0\n1. Aptitude Mastery\n2. DSA Excellence\n3. Interview Simulation\n4. ATS Resume Builder"], { type: "text/plain" });
                  element.href = URL.createObjectURL(file);
                  element.download = "PlacementOS_Curriculum.txt";
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                className="flex-1 py-2 bg-sleek-accent/10 border border-sleek-accent/20 rounded-lg text-sleek-accent flex items-center justify-center gap-2 hover:bg-sleek-accent/20 transition-all text-[10px] font-bold uppercase tracking-wider"
              >
                 <ShieldCheck size={14} />
                 Download Rules
              </button>
            </div>
            <div className="flex items-center gap-3 p-2 bg-sleek-panel rounded-xl border border-white/5 shadow-inner">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sleek-accent to-indigo-400 flex items-center justify-center text-white text-[10px] font-bold">
                {user?.name.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-bold truncate text-white">{user?.name || 'Guest'}</p>
                <div className="flex items-center gap-1">
                  {getRoleIcon()}
                  <p className="text-[10px] text-sleek-text-s truncate">{user?.role} Profile</p>
                </div>
              </div>
              <button className="p-1 hover:bg-white/5 rounded-lg transition-all text-sleek-text-s/50 hover:text-white">
                <Bell size={16} />
              </button>
            </div>
            
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-rose-400/60 hover:text-rose-400 hover:bg-rose-400/5 rounded-lg transition-all"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
