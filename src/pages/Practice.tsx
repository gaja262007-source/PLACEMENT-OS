import React from 'react';
import { Search, CheckCircle2, Circle, Clock, ArrowLeft, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { allProblems, Problem } from '../data/questions';

const syllabus = [
  { 
    title: 'Quantitative Aptitude', 
    items: ['Number System', 'Profit & Loss', 'Time & Work', 'Probability'] 
  },
  { 
    title: 'Coding + DSA', 
    items: ['Binary Search', 'Trees & BST', 'Graphs', 'Dynamic Programming'] 
  }
];

export default function Practice() {
  const [problemList, setProblemList] = React.useState<Problem[]>(allProblems);
  const [activeTab, setActiveTab] = React.useState('All');
  const [selectedTopic, setSelectedTopic] = React.useState<string | null>(null);
  const [selectedProblem, setSelectedProblem] = React.useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = React.useState<number | null>(null);
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSelectProblem = (p: Problem) => {
    setSelectedProblem(p);
    setUserAnswer(null);
    setShowFeedback(false);
  };

  const handleSubmit = () => {
    if (userAnswer !== null && selectedProblem) {
      const isCorrect = userAnswer === selectedProblem.correctAnswer;
      setProblemList(prev => prev.map(p => 
        p.id === selectedProblem.id 
          ? { ...p, status: isCorrect ? 'Solved' : 'Attempted' } 
          : p
      ));
      setShowFeedback(true);
    }
  };

  const filteredProblems = problemList.filter(p => {
    const matchesDifficulty = activeTab === 'All' || p.difficulty === activeTab;
    const matchesTopic = !selectedTopic || p.subCategory === selectedTopic;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesTopic && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {!selectedProblem ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-sans font-bold tracking-tight text-sleek-text-p">Arena</h2>
                <p className="text-sleek-text-s">Hone your skills with curated placement problems.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setSelectedTopic(null);
                    setActiveTab('All');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2 bg-sleek-panel technical-border text-sleek-text-p rounded-full text-sm font-bold hover:bg-white/5 transition-all"
                >
                  Reset Filters
                </button>
                <button 
                  onClick={() => {
                    const randomProblem = allProblems[Math.floor(Math.random() * allProblems.length)];
                    handleSelectProblem(randomProblem);
                  }}
                  className="px-6 py-2 bg-sleek-accent text-sleek-bg rounded-full text-sm font-bold hover:scale-105 transition-all shadow-lg shadow-sleek-accent/10"
                >
                  Start Daily Challenge
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <aside className="lg:col-span-1 space-y-6">
                {syllabus.map((section) => (
                  <div key={section.title} className="bg-sleek-panel p-6 rounded-2xl technical-border">
                    <h3 className="text-sm font-mono uppercase tracking-widest text-sleek-text-s/40 mb-4">{section.title}</h3>
                    <div className="space-y-3">
                      {section.items.map((item) => {
                        const count = problemList.filter(p => p.subCategory === item).length;
                        return (
                          <div 
                            key={item} 
                            onClick={() => setSelectedTopic(item === selectedTopic ? null : item)}
                            className={cn(
                              "flex items-center justify-between text-sm transition-all group cursor-pointer",
                              selectedTopic === item ? "text-sleek-accent" : "text-sleek-text-s hover:text-white"
                            )}
                          >
                            <span>{item}</span>
                            <span className={cn(
                              "text-[10px] bg-sleek-bg px-2 py-0.5 rounded border transition-all",
                              selectedTopic === item ? "border-sleek-accent/50 text-sleek-accent" : "border-sleek-border group-hover:border-white/20"
                            )}>
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </aside>

              <main className="lg:col-span-3 space-y-4">
                <div className="bg-sleek-panel p-4 rounded-xl technical-border flex items-center gap-4 flex-wrap">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/50" size={16} />
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search problems..." 
                      className="w-full bg-sleek-bg/50 rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none technical-border text-sleek-text-p placeholder:text-sleek-text-s/30"
                    />
                  </div>
                  <div className="flex gap-2">
                    {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
                      <button 
                        key={diff}
                        onClick={() => setActiveTab(diff)}
                        className={cn(
                          "px-4 py-2 rounded-lg text-xs font-medium transition-all border",
                          activeTab === diff ? "bg-sleek-accent text-sleek-bg border-sleek-accent" : "bg-sleek-bg border-sleek-border text-sleek-text-s hover:bg-white/5"
                        )}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-sleek-panel rounded-2xl technical-border overflow-hidden shadow-xl min-h-[400px]">
                  <div className="grid grid-cols-6 p-4 bg-sleek-bg/50 border-b border-sleek-border text-[10px] font-mono uppercase tracking-widest text-sleek-text-s/40">
                    <div className="col-span-3">Problem</div>
                    <div>Category</div>
                    <div>Difficulty</div>
                    <div>Status</div>
                  </div>
                  <div className="divide-y divide-sleek-border max-h-[600px] overflow-y-auto custom-scrollbar">
                    {filteredProblems.length > 0 ? filteredProblems.map((p) => (
                      <div 
                        key={p.id} 
                        onClick={() => handleSelectProblem(p)}
                        className="grid grid-cols-6 p-4 items-center hover:bg-white/5 transition-all cursor-pointer group"
                      >
                        <div className="col-span-3 font-medium text-sm text-sleek-text-p group-hover:text-sleek-accent transition-colors">
                          {p.id}. {p.title}
                        </div>
                        <div className="text-xs text-sleek-text-s">{p.subCategory}</div>
                        <div className="text-xs">
                          <span className={cn(
                            "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
                            p.difficulty === 'Easy' && "text-emerald-400 bg-emerald-400/10",
                            p.difficulty === 'Medium' && "text-amber-400 bg-amber-400/10",
                            p.difficulty === 'Hard' && "text-rose-400 bg-rose-400/10",
                          )}>
                            {p.difficulty}
                          </span>
                        </div>
                        <div>
                          {p.status === 'Solved' ? <CheckCircle2 size={18} className="text-emerald-400" /> : 
                           p.status === 'Attempted' ? <Clock size={18} className="text-amber-400" /> : 
                           <Circle size={18} className="text-white/10" />}
                        </div>
                      </div>
                    )) : (
                      <div className="p-20 text-center space-y-4">
                        <Search size={48} className="mx-auto text-sleek-text-s/20" />
                        <p className="text-sleek-text-s">No problems found matching these criteria.</p>
                      </div>
                    )}
                  </div>
                </div>
              </main>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <button 
              onClick={() => setSelectedProblem(null)}
              className="flex items-center gap-2 text-sleek-text-s hover:text-white transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Arena
            </button>

            <div className="bg-sleek-panel p-8 rounded-3xl technical-border space-y-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-sleek-border pb-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-mono text-sleek-accent uppercase tracking-widest">{selectedProblem.subCategory}</p>
                  <h3 className="text-2xl font-bold text-white">{selectedProblem.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => {
                      const randomProblem = allProblems[Math.floor(Math.random() * allProblems.length)];
                      handleSelectProblem(randomProblem);
                    }}
                    className="px-4 py-1.5 bg-sleek-accent/10 border border-sleek-accent/20 text-sleek-accent rounded-full text-[10px] font-bold hover:bg-sleek-accent/20 transition-all"
                  >
                    Next Challenge
                  </button>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase",
                    selectedProblem.difficulty === 'Easy' && "text-emerald-400 bg-emerald-400/10 border border-emerald-400/20",
                    selectedProblem.difficulty === 'Medium' && "text-amber-400 bg-amber-400/10 border border-amber-400/20",
                    selectedProblem.difficulty === 'Hard' && "text-rose-400 bg-rose-400/10 border border-rose-400/20",
                  )}>
                    {selectedProblem.difficulty}
                  </span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-sleek-text-p text-xl leading-relaxed">{selectedProblem.description}</p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-mono text-sleek-text-s uppercase tracking-widest">Select an option:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProblem.options.map((option, index) => {
                    const isCorrect = index === selectedProblem.correctAnswer;
                    const isSelected = userAnswer === index;
                    
                    return (
                      <button
                        key={index}
                        onClick={() => !showFeedback && setUserAnswer(index)}
                        disabled={showFeedback}
                        className={cn(
                          "p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden group",
                          !showFeedback && isSelected
                            ? "bg-sleek-accent/10 border-sleek-accent text-sleek-accent shadow-[0_0_15px_rgba(56,189,248,0.2)]" 
                            : "bg-sleek-bg/50 border-sleek-border text-sleek-text-s hover:border-sleek-accent/30",
                          showFeedback && isCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]",
                          showFeedback && isSelected && !isCorrect && "bg-rose-500/10 border-rose-500 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]",
                          showFeedback && !isCorrect && !isSelected && "opacity-40"
                        )}
                      >
                        <div className="flex items-center justify-between relative z-10">
                          <span className="font-medium">{option}</span>
                          {showFeedback && isCorrect && (
                            <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                              <CheckCircle2 size={14} className="text-sleek-bg" />
                            </div>
                          )}
                          {showFeedback && isSelected && !isCorrect && (
                            <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(244,63,94,0.5)]">
                              <div className="w-2 h-2 bg-white rounded-full" />
                            </div>
                          )}
                        </div>
                        
                        {/* Glow effect for feedback */}
                        {showFeedback && (isCorrect || (isSelected && !isCorrect)) && (
                          <div className={cn(
                            "absolute inset-0 opacity-20 pointer-events-none",
                            isCorrect ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                          )} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {!showFeedback ? (
                <button 
                  onClick={handleSubmit}
                  disabled={userAnswer === null}
                  className="w-full py-4 bg-sleek-accent text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg shadow-sleek-accent/10 disabled:opacity-50 disabled:scale-100"
                >
                  <Send size={18} />
                  Submit Answer
                </button>
              ) : (
                <div className={cn(
                  "p-6 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  userAnswer === selectedProblem.correctAnswer 
                    ? "bg-emerald-400/10 border border-emerald-400/20 text-emerald-400" 
                    : "bg-rose-400/10 border border-rose-400/20 text-rose-400"
                )}>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    {userAnswer === selectedProblem.correctAnswer ? <CheckCircle2 /> : <Circle />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{userAnswer === selectedProblem.correctAnswer ? 'Correct!' : 'Incorrect'}</h4>
                    <p className="text-sm opacity-80">
                      {userAnswer === selectedProblem.correctAnswer 
                        ? 'Great job! You earned 15 XP.' 
                        : `The correct answer was: ${selectedProblem.options[selectedProblem.correctAnswer]}`}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedProblem(null)}
                    className="px-6 py-2 bg-white/10 rounded-lg text-sm font-bold hover:bg-white/20 transition-all"
                  >
                    Continue
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
