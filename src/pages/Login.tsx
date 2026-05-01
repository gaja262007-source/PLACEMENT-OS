import React from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { motion } from 'motion/react';
import { LogIn, Mail, User, Shield, GraduationCap, Users, Briefcase } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      login(email, name);
      navigate('/');
      window.location.reload(); // Refresh to update context/sidebar
    }
  };

  const setDemoEmail = (demoEmail: string) => {
    setEmail(demoEmail);
    setName(demoEmail.split('@')[0].charAt(0).toUpperCase() + demoEmail.split('@')[0].slice(1));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sleek-bg p-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sleek-accent/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-sleek-panel technical-border rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-sleek-bg rounded-2xl technical-border flex items-center justify-center mx-auto text-sleek-accent mb-4 shadow-xl">
            <LogIn size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
          <p className="text-sleek-text-s/60 text-sm mt-2">Enter your details to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-sleek-accent uppercase tracking-widest font-bold ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-sleek-text-s/40" size={18} />
              <input 
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-sleek-bg/50 technical-border rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-sleek-accent transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono text-sleek-accent uppercase tracking-widest font-bold ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-sleek-text-s/40" size={18} />
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full bg-sleek-bg/50 technical-border rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-sleek-accent transition-colors"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-sleek-accent text-sleek-bg rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-sleek-accent/20 mt-4"
          >
            Access Dashboard
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
          <p className="text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest text-center">Fast Login (Select Role)</p>
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => setDemoEmail('admin@ksrce.ac.in')}
              className="p-3 bg-white/5 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all group"
            >
              <Shield size={16} className="text-rose-400" />
              <span className="text-[11px] font-bold text-sleek-text-s group-hover:text-white">Admin</span>
            </button>
            <button 
              onClick={() => setDemoEmail('trainer@ksrce.ac.in')}
              className="p-3 bg-white/5 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all group"
            >
              <Briefcase size={16} className="text-sleek-accent" />
              <span className="text-[11px] font-bold text-sleek-text-s group-hover:text-white">Trainer</span>
            </button>
            <button 
              onClick={() => setDemoEmail('student@ksrce.ac.in')}
              className="p-3 bg-white/5 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all group"
            >
              <GraduationCap size={16} className="text-emerald-400" />
              <span className="text-[11px] font-bold text-sleek-text-s group-hover:text-white">Student</span>
            </button>
            <button 
              onClick={() => setDemoEmail('user@ksrce.ac.in')}
              className="p-3 bg-white/5 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all group"
            >
              <Users size={16} className="text-amber-400" />
              <span className="text-[11px] font-bold text-sleek-text-s group-hover:text-white">User</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
