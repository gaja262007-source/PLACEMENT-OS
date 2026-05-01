import React from 'react';
import { BookOpen, Users, Clock, CalendarCheck, MessageSquare, ClipboardList } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const batches = [
  { id: 'B-2024-A', students: 45, nextSession: '10:00 AM', topic: 'Graphs & Trees', status: 'In Session' },
  { id: 'B-2024-C', students: 62, nextSession: '02:00 PM', topic: 'Dynamic Programming', status: 'Upcoming' },
  { id: 'B-2025-E', students: 28, nextSession: 'Tomorrow', topic: 'Aptitude Basics', status: 'Scheduled' },
];

export default function TrainerDashboard() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tight text-white italic underline decoration-sleek-accent decoration-4 underline-offset-8">Mentorship Portal</h2>
          <p className="text-sleek-text-s mt-3">Track batch progress and manage curriculum delivery.</p>
        </div>
        <button className="px-6 py-2 bg-sleek-accent text-sleek-bg rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-sleek-accent/20">
          Create New Session
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-sleek-panel p-8 rounded-3xl technical-border flex flex-col justify-between h-48 group border-b-4 border-b-sleek-accent">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-sleek-accent/10 rounded-2xl flex items-center justify-center text-sleek-accent">
              <Users size={24} />
            </div>
            <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase tracking-widest">Active Mentees</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-white">135</p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold mt-1">
              <span>↑ 12% from last month</span>
            </div>
          </div>
        </div>

        <div className="bg-sleek-panel p-8 rounded-3xl technical-border flex flex-col justify-between h-48 group border-b-4 border-b-indigo-500">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
              <BookOpen size={24} />
            </div>
            <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase tracking-widest">Assignments Pending</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-white">12</p>
            <p className="text-[10px] text-sleek-text-s/60 mt-1 italic">Requiring review by EOD</p>
          </div>
        </div>

        <div className="bg-sleek-panel p-8 rounded-3xl technical-border flex flex-col justify-between h-48 group border-b-4 border-b-emerald-500">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400">
              <Clock size={24} />
            </div>
            <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase tracking-widest">Training Hours</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-white">42.5</p>
            <p className="text-[10px] text-sleek-text-s/60 mt-1 italic">Logged this week</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-sleek-panel rounded-[2.5rem] technical-border shadow-2xl overflow-hidden">
          <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <CalendarCheck size={20} className="text-sleek-accent" />
              Active Batches
            </h3>
            <button className="text-xs text-sleek-text-s/40 hover:text-white transition-colors uppercase font-bold tracking-widest">View All</button>
          </div>
          <div className="divide-y divide-white/5">
            {batches.map((batch, i) => (
              <div key={i} className="p-6 hover:bg-white/5 transition-all flex items-center justify-between group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-sleek-bg rounded-2xl technical-border flex items-center justify-center text-sleek-text-s group-hover:text-sleek-accent transition-colors">
                    <span className="font-mono text-xs font-bold">{batch.id.split('-').pop()}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{batch.id}</h4>
                    <p className="text-xs text-sleek-text-s/60">{batch.topic} • {batch.students} Students</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{batch.nextSession}</p>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    batch.status === 'In Session' ? "text-emerald-400" : "text-sleek-text-s/40"
                  )}>{batch.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-sleek-panel p-8 rounded-[2.5rem] technical-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <MessageSquare size={120} />
            </div>
            <h3 className="text-lg font-bold text-white mb-4">Student Queries</h3>
            <p className="text-xs text-sleek-text-s/60 mb-6">There are 8 unread messages from Batch B-2024-C regarding the Graph assessment.</p>
            <button className="flex items-center gap-2 px-6 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl text-xs font-bold hover:bg-indigo-500/20 transition-all">
              <MessageSquare size={14} />
              Open Inbox
            </button>
          </div>

          <div className="bg-sleek-panel p-8 rounded-[2.5rem] technical-border">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <ClipboardList size={20} className="text-amber-400" />
              Content Queue
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Heap Sort Deep Dive', type: 'Lecture Script', date: 'Oct 24' },
                { title: 'TCS NQT Mock Set 8', type: 'Assessment', date: 'Oct 26' },
                { title: 'System Design 101', type: 'Visual Guide', date: 'Nov 01' },
              ].map((item, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between hover:border-amber-400/20 transition-all cursor-pointer">
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <p className="text-[10px] text-sleek-text-s/40 font-mono italic uppercase">{item.type}</p>
                  </div>
                  <span className="text-[10px] font-bold text-sleek-text-s/60 font-mono">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
