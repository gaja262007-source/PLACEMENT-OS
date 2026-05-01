import React from 'react';
import { Github, Globe, Star, Video, Download, Plus, Zap, Edit3, User, Mail, Save, X } from 'lucide-react';
import { getCurrentUser, updateUser } from '../services/authService';

const projects = [
  { id: 1, title: 'Distributed File System', category: 'Systems Design', stars: 1240, tech: ['Go', 'Raft', 'gRPC'] },
  { id: 2, title: 'AI Portfolio Builder', category: 'Full Stack', stars: 850, tech: ['React', 'Gemini', 'Firebase'] },
  { id: 3, title: 'C++ Game Engine', category: 'Game Dev', stars: 420, tech: ['C++', 'OpenGL', 'Vulkan'] },
];

export default function Portfolio() {
  const [user, setUser] = React.useState(getCurrentUser());
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [siteUrl, setSiteUrl] = React.useState<string | null>(null);
  const [isSyncing, setIsSyncing] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const [playingVideo, setPlayingVideo] = React.useState<any>(null);

  const handleSyncGithub = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 1500);
  };
  const [editName, setEditName] = React.useState(user?.name || '');
  const [editEmail, setEditEmail] = React.useState(user?.email || '');
  const [editBio, setEditBio] = React.useState(user?.bio || 'Scaling systems by day, solving puzzles by night.');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setSiteUrl('https://gajavalli.dev/portfolio-v1');
    }, 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = updateUser({ name: editName, email: editEmail, bio: editBio });
    if (updated) {
      setUser(updated);
      setIsEditing(false);
      // Reload is needed to update Sidebar and other components using auth state
      window.location.reload();
    }
  };

  const handleDownload = (projectName: string) => {
    const element = document.createElement("a");
    const file = new Blob([`Project: ${projectName}\nThis is a mock project summary for placement portfolio purposes.`], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${projectName.replace(/\s+/g, "_")}_Summary.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tight text-sleek-text-p">Brand & Portfolio</h2>
          <p className="text-sleek-text-s">Manage your digital presence and project showcase.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleSyncGithub}
            disabled={isSyncing}
            className="flex items-center gap-2 px-6 py-2 bg-sleek-panel technical-border rounded-full text-sm font-bold text-sleek-text-p hover:bg-white/5 transition-all disabled:opacity-50"
          >
            <Github size={18} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? 'Syncing...' : 'Sync GitHub'}
          </button>
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-2 bg-sleek-accent text-sleek-bg rounded-full text-sm font-bold shadow-lg shadow-sleek-accent/10 hover:scale-105 transition-all disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : 'Generate Website'}
          </button>
        </div>
      </header>

      {siteUrl && (
        <div className="bg-emerald-400/10 border border-emerald-400/20 p-4 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-3">
            <Globe className="text-emerald-400" size={20} />
            <div>
              <p className="text-sm font-bold text-emerald-400">Website Published!</p>
              <p className="text-xs text-emerald-400/60">{siteUrl}</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-400 underline">View Live</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-sleek-panel p-8 rounded-3xl technical-border space-y-6 text-center shadow-2xl relative group">
            {!isEditing ? (
              <>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="absolute top-4 right-4 p-2 bg-sleek-bg rounded-full technical-border text-sleek-text-s hover:text-sleek-accent transition-all opacity-0 group-hover:opacity-100"
                >
                  <Edit3 size={16} />
                </button>
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-sleek-accent to-indigo-500 p-1">
                    <div className="w-full h-full rounded-full bg-sleek-bg p-1">
                      <div className="w-full h-full rounded-full bg-sleek-panel flex items-center justify-center">
                        <Zap className="text-sleek-accent/20" size={48} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-sleek-panel p-2 rounded-full technical-border shadow-sm">
                    <Star className="text-amber-400 fill-amber-400" size={16} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-sleek-text-p">{user?.name || 'Gajavalli CSE'}</h3>
                  <p className="text-sm text-sleek-text-s">Full-stack Craftsman • Algorithms Enthusiast</p>
                  <p className="text-[10px] text-sleek-text-s/40 mt-1 uppercase font-mono">{user?.role} Profile</p>
                </div>
              </>
            ) : (
              <form onSubmit={handleSaveProfile} className="space-y-4 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-sleek-accent">Edit Profile</h3>
                  <button type="button" onClick={() => setIsEditing(false)} className="text-sleek-text-s/50 hover:text-rose-400">
                    <X size={16} />
                  </button>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-sleek-text-s uppercase tracking-wider pl-1">Display Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/30" size={14} />
                    <input 
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-sleek-bg/50 technical-border rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-sleek-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-sleek-text-s uppercase tracking-wider pl-1">Email (Changes Role)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/30" size={14} />
                    <input 
                      type="email"
                      required
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full bg-sleek-bg/50 technical-border rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-sleek-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-sleek-text-s uppercase tracking-wider pl-1">Professional Bio</label>
                  <textarea 
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    rows={2}
                    className="w-full bg-sleek-bg/50 technical-border rounded-xl py-2 px-4 text-sm text-white focus:outline-none focus:border-sleek-accent resize-none mt-1"
                    placeholder="Brief bio..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2 bg-sleek-accent text-sleek-bg rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all mt-4"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </form>
            )}
            
            <div className="flex justify-center gap-6 border-y border-white/5 py-4">
              <div>
                <p className="text-lg font-bold text-sleek-text-p">12.4k</p>
                <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase">XP</p>
              </div>
              <div className="border-x border-white/5 px-6">
                <p className="text-lg font-bold text-sleek-text-p">85</p>
                <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase">Projects</p>
              </div>
              <div>
                <p className="text-lg font-bold text-sleek-text-p">5</p>
                <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase">Badges</p>
              </div>
            </div>
            <div className="space-y-3 pt-4">
              <p className="text-[10px] font-mono text-sleek-text-s/30 uppercase text-left tracking-widest pl-1">One-Line Bio</p>
              <div className="bg-sleek-bg/50 p-4 rounded-xl text-left italic text-sm text-sleek-text-s relative border border-white/5">
                "{user?.bio || 'Scaling systems by day, solving puzzles by night.'}"
                <div className="absolute top-2 right-2 text-sleek-accent/10">
                  <Globe size={24} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-sleek-bg p-8 rounded-3xl technical-border space-y-4 shadow-xl shadow-inner">
            <h3 className="font-bold flex items-center gap-2 text-sleek-text-p">
              <Star className="text-amber-400" size={18} />
              Verified Badges
            </h3>
            <div className="flex gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 bg-sleek-panel rounded-lg flex items-center justify-center border border-white/5">
                  <Star size={20} className="text-sleek-accent/40" />
                </div>
              ))}
              <div className="w-10 h-10 border border-white/10 border-dashed rounded-lg flex items-center justify-center">
                <Plus size={16} className="text-white/20" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
             <h3 className="text-lg font-bold text-sleek-text-p">Project Showcase</h3>
             <button className="text-sm font-medium text-sleek-accent hover:underline">Add New Project</button>
          </div>
         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.id} className="bg-sleek-panel rounded-3xl technical-border p-6 space-y-6 group hover:border-sleek-accent/30 transition-all flex flex-col justify-between shadow-lg hover:shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest">{p.category}</p>
                      <h4 className="text-xl font-bold mt-1 text-white">{p.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-400/5 rounded-full text-amber-400 text-xs font-bold border border-amber-400/10">
                      <Star size={12} className="fill-amber-400" />
                      {p.stars > 1000 ? `${(p.stars/1000).toFixed(1)}k` : p.stars}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map(t => (
                      <span key={t} className="text-[9px] font-mono uppercase bg-sleek-bg/50 text-sleek-text-s/70 px-2 py-0.5 rounded border border-white/5">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => setPlayingVideo({ title: p.title, category: p.category })}
                    className="flex-1 py-2 bg-sleek-bg rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-sleek-accent hover:text-sleek-bg transition-all border border-white/5 text-sleek-text-s"
                  >
                    <Video size={14} />
                    Watch Demo
                  </button>
                  <button 
                    onClick={() => handleDownload(p.title)}
                    className="w-10 h-10 bg-sleek-bg rounded-xl flex items-center justify-center hover:bg-sleek-accent hover:text-sleek-bg transition-all border border-white/5 text-sleek-text-s"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {playingVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={() => setPlayingVideo(null)}
        >
          <div 
            className="w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden technical-border shadow-2xl relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6">
              <div className="w-20 h-20 bg-sleek-accent rounded-full flex items-center justify-center animate-pulse">
                <Video size={40} className="text-sleek-bg" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">{playingVideo.title}</h3>
                <p className="text-sleek-text-s font-mono text-sm uppercase tracking-widest">{playingVideo.category} • Feature Demo</p>
              </div>
            </div>
            <button 
              onClick={() => setPlayingVideo(null)}
              className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all font-bold text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
