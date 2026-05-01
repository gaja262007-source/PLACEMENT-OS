import React from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer 
} from 'recharts';
import { Zap, Target, Flame, Calendar, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';
import { getCurrentUser } from '../services/authService';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import TrainerDashboard from '../components/dashboard/TrainerDashboard';

const readinessData = [
  { subject: 'Aptitude', value: 85, full: 100 },
  { subject: 'Coding', value: 92, full: 100 },
  { subject: 'Interviews', value: 78, full: 100 },
  { subject: 'Fundamentals', value: 88, full: 100 },
  { subject: 'Resume', value: 95, full: 100 },
];

const stats = [
  { label: 'Readiness Score', value: '88%', icon: Target, color: 'bg-blue-500' },
  { label: 'Daily Streak', value: '14 Days', icon: Flame, color: 'bg-orange-500' },
  { label: 'Solved Problems', value: '1,240', icon: Zap, color: 'bg-yellow-500' },
  { label: 'Mock Interviews', value: '12', icon: Trophy, color: 'bg-green-500' },
];

export default function Dashboard() {
  const user = getCurrentUser();
  const [registered, setRegistered] = React.useState(false);

  if (user?.role === 'Admin') {
    return <AdminDashboard />;
  }

  if (user?.role === 'Trainer') {
    return <TrainerDashboard />;
  }

  // Default to Student/User view
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-sans font-bold tracking-tight text-sleek-text-p uppercase italic">Performance Hub</h2>
        <p className="text-sleek-text-s">Welcome back, {user?.name}. Your career readiness is evolving.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-sleek-panel p-6 rounded-2xl technical-border group hover:border-sleek-accent/30 transition-all shadow-lg">
            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-sleek-bg", stat.color.replace('bg-', 'bg-sleek-accent/90'))}>
              <stat.icon size={20} className="text-sleek-bg" />
            </div>
            <p className="text-xs font-mono text-sleek-text-s uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-sans font-bold text-sleek-text-p">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-sleek-panel p-8 rounded-3xl technical-border shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-sleek-text-p">Readiness Radar</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-sleek-accent" />
                <span className="text-xs font-medium text-sleek-text-s">Current Status</span>
              </div>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={readinessData}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.1} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} />
                <Radar
                   name="Readiness"
                   dataKey="value"
                   stroke="#38bdf8"
                   fill="#38bdf8"
                   fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-sleek-accent to-blue-600 text-sleek-bg p-8 rounded-3xl overflow-hidden relative shadow-xl shadow-sleek-accent/5">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Next Big Hackathon</h3>
              <p className="text-sleek-bg/70 text-sm mb-6">Global Developer Quest begins in 4 days.</p>
              <button 
                onClick={() => setRegistered(true)}
                disabled={registered}
                className="bg-sleek-bg text-sleek-accent px-6 py-2 rounded-full text-sm font-bold hover:scale-105 transition-all shadow-lg disabled:opacity-50"
              >
                {registered ? 'Successfully Registered!' : 'Register Now'}
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12">
              <Trophy size={160} />
            </div>
          </div>

          <div className="bg-sleek-panel p-8 rounded-3xl technical-border">
            <h3 className="text-lg font-bold mb-6 text-sleek-text-p">Weekly Schedule</h3>
            <div className="space-y-4">
              {[
                { time: '10:00 AM', task: 'Aptitude Mock Test' },
                { time: '02:30 PM', task: 'DSA Graph Session' },
                { time: '06:00 PM', task: 'HR Mock Pitch' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-sleek-accent/10 group">
                  <div className="text-[10px] font-mono text-sleek-text-s/50 mt-1 uppercase whitespace-nowrap">
                    {item.time}
                  </div>
                  <div className="font-medium text-sm text-sleek-text-p group-hover:text-sleek-accent transition-colors">{item.task}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
