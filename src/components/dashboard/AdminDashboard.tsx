import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Users, Server, Activity, ShieldAlert, TrendingUp, UserCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

const loginData = [
  { name: 'Mon', logins: 400 },
  { name: 'Tue', logins: 300 },
  { name: 'Wed', logins: 520 },
  { name: 'Thu', logins: 480 },
  { name: 'Fri', logins: 610 },
  { name: 'Sat', logins: 230 },
  { name: 'Sun', logins: 180 },
];

const stats = [
  { label: 'Total Users', value: '4,285', icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  { label: 'Active Sessions', value: '142', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { label: 'Server Load', value: '24%', icon: Server, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { label: 'System Alerts', value: '0', icon: ShieldAlert, color: 'text-rose-400', bg: 'bg-rose-400/10' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-sans font-bold tracking-tight text-white uppercase italic tracking-tighter">Command Center</h2>
        <p className="text-sleek-text-s">Global system administration and platform health monitoring.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-sleek-panel p-6 rounded-[2rem] technical-border shadow-xl hover:scale-[1.02] transition-all">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", stat.bg, stat.color)}>
              <stat.icon size={20} />
            </div>
            <p className="text-[10px] font-mono text-sleek-text-s uppercase tracking-[0.2em]">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-sleek-panel p-8 rounded-[2.5rem] technical-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Platform Traffic</h3>
              <p className="text-xs text-sleek-text-s">User login activity over the last 7 days</p>
            </div>
            <TrendingUp size={20} className="text-sleek-accent" />
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={loginData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
                  dy={10}
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                />
                <Bar dataKey="logins" fill="#38bdf8" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-sleek-panel p-8 rounded-[2.5rem] technical-border">
            <h3 className="text-lg font-bold text-white mb-6">Recent Verifications</h3>
            <div className="space-y-4">
               {[
                 { name: 'Rahul Sharma', email: 'rahul.s@ksrce.ac.in', time: '2m ago' },
                 { name: 'Priya K', email: 'priya.k@ksrce.ac.in', time: '15m ago' },
                 { name: 'Amit Singh', email: 'amit.v@ksrce.ac.in', time: '1h ago' },
               ].map((user, i) => (
                 <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                   <div className="w-10 h-10 rounded-full bg-sleek-accent/10 flex items-center justify-center text-sleek-accent">
                     <UserCheck size={18} />
                   </div>
                   <div className="flex-1 overflow-hidden">
                     <p className="text-sm font-bold text-white truncate">{user.name}</p>
                     <p className="text-[10px] text-sleek-text-s/60 truncate">{user.email}</p>
                   </div>
                   <p className="text-[9px] font-mono text-sleek-text-s/30">{user.time}</p>
                 </div>
               ))}
            </div>
            <button className="w-full mt-6 py-3 bg-white/5 border border-white/5 rounded-xl text-xs font-bold text-sleek-text-s hover:text-white hover:bg-white/10 transition-all">
              Manage All Users
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
