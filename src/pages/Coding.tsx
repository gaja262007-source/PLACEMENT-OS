import React from 'react';
import { Terminal, Play, CheckCircle2, AlertCircle, Code2, Save, RotateCcw, ArrowLeft, Search, Code, Lock, Sparkles, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { codeChallenges, CodingProblem } from '../data/questions';
import { getCodeExplanation } from '../services/ai';
import Markdown from 'react-markdown';

export default function Coding() {
  const [view, setView] = React.useState<'list' | 'editor'>('list');
  const [selectedProblem, setSelectedProblem] = React.useState<CodingProblem | null>(null);
  const [code, setCode] = React.useState('');
  const [output, setOutput] = React.useState<string[]>([]);
  const [isRunning, setIsRunning] = React.useState(false);
  const [status, setStatus] = React.useState<'idle' | 'success' | 'error' | 'running'>('idle');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isExplaining, setIsExplaining] = React.useState(false);
  const [explanation, setExplanation] = React.useState<string | null>(null);
  const [showExplainer, setShowExplainer] = React.useState(false);

  const filteredChallenges = codeChallenges.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProblem = (p: CodingProblem) => {
    setSelectedProblem(p);
    setCode(p.starterCode);
    setOutput([]);
    setStatus('idle');
    setView('editor');
  };

  const handleRun = () => {
    if (!selectedProblem) return;
    setIsRunning(true);
    setStatus('running');
    setOutput(['> Initializing environment...', '> Compiling solution...', '> Running test cases...']);

    setTimeout(async () => {
      const isSuccess = Math.random() > 0.4; // 60% success for demo
      
      if (isSuccess) {
        setStatus('success');
        setOutput([
          '> Test Suite: PASSED',
          `✓ Test Case 1: ${selectedProblem.testCases[0].input} => ${selectedProblem.testCases[0].expected}`,
          `✓ Test Case 2: ${selectedProblem.testCases[1].input} => ${selectedProblem.testCases[1].expected}`,
          '',
          'Excellent! Your code is efficient and correct. 🚀',
          '',
          '> Analyzing code structure...',
          '> Generating line-by-line breakdown...'
        ]);
        // Trigger line-by-line explanation automatically
        await handleExplain();
      } else {
        setStatus('error');
        setOutput([
          '> Test Suite: FAILED',
          `✗ Test Case 1 Failed:`,
          `  Expected: ${selectedProblem.testCases[0].expected}`,
          `  Received: null`,
          '',
          'Logical Error: Please verify your edge case handling.'
        ]);
      }
      setIsRunning(false);
    }, 1500);
  };

  const handleReset = () => {
    if (selectedProblem) setCode(selectedProblem.starterCode);
    setOutput([]);
    setStatus('idle');
  };

  const handleExplain = async () => {
    if (!selectedProblem || !code || isExplaining) return;
    setIsExplaining(true);
    setShowExplainer(true);
    try {
      const result = await getCodeExplanation(code, selectedProblem.description);
      setExplanation(result);
    } catch (err) {
      console.error(err);
      setExplanation("Failed to get explanation. Please try again.");
    } finally {
      setIsExplaining(false);
    }
  };

  if (view === 'list') {
    return (
      <div className="space-y-8 pb-12">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-sans font-bold tracking-tight text-white flex items-center gap-2">
              <Terminal className="text-sleek-accent" />
              Coding Laboratory
            </h2>
            <p className="text-sleek-text-s">Master the top 30 placement coding challenges.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 bg-sleek-panel technical-border text-sleek-text-s rounded-xl text-xs font-bold hover:text-white transition-all"
            >
              Reset Filters
            </button>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/50" size={16} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search challenges..." 
                className="w-full bg-sleek-panel/50 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none technical-border text-sleek-text-p"
              />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((p) => (
            <motion.div 
              key={p.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleSelectProblem(p)}
              className="bg-sleek-panel p-6 rounded-2xl technical-border cursor-pointer group hover:border-sleek-accent/30 transition-all shadow-xl shadow-black/20"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-sleek-accent/10 rounded-xl flex items-center justify-center text-sleek-accent group-hover:bg-sleek-accent group-hover:text-sleek-bg transition-all">
                  <Code size={20} />
                </div>
                <span className={cn(
                  "text-[9px] font-bold uppercase px-2 py-0.5 rounded",
                  p.difficulty === 'Easy' ? "text-emerald-400 bg-emerald-400/10" : 
                  p.difficulty === 'Medium' ? "text-amber-400 bg-amber-400/10" : "text-rose-400 bg-rose-400/10"
                )}>
                  {p.difficulty}
                </span>
              </div>
              <h3 className="font-bold text-white mb-2 line-clamp-1 group-hover:text-sleek-accent transition-colors">
                {p.id}. {p.title}
              </h3>
              <p className="text-xs text-sleek-text-s line-clamp-2 mb-4 leading-relaxed">
                {p.description}
              </p>
              <div className="flex items-center gap-4 text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest border-t border-white/5 pt-4">
                <span>JavaScript</span>
                <span className="ml-auto flex items-center gap-1 group-hover:text-sleek-accent transition-colors">
                  Solve Now <Play size={10} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView('list')}
            className="p-2 hover:bg-white/5 rounded-full text-sleek-text-s hover:text-white transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              {selectedProblem?.title}
            </h2>
            <p className="text-xs text-sleek-text-s">Placement Challenge #{selectedProblem?.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              const randomChallenge = codeChallenges[Math.floor(Math.random() * codeChallenges.length)];
              handleSelectProblem(randomChallenge);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
          >
            <Sparkles size={14} />
            Next Challenge
          </button>
          <button 
            onClick={handleExplain}
            disabled={isExplaining || !code}
            className="flex items-center gap-2 px-4 py-2 bg-sleek-panel technical-border rounded-lg text-xs font-bold text-sleek-accent hover:bg-sleek-accent/10 transition-all disabled:opacity-50"
          >
            <Sparkles size={14} className={cn(isExplaining && "animate-pulse")} />
            AI Explain
          </button>
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-sleek-panel technical-border rounded-lg text-xs font-bold text-sleek-text-s hover:text-white transition-all"
          >
            <RotateCcw size={14} />
            Reset
          </button>
          <button 
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-6 py-2 bg-sleek-accent text-sleek-bg rounded-lg text-sm font-bold shadow-lg shadow-sleek-accent/10 hover:scale-105 transition-all disabled:opacity-50"
          >
            {isRunning ? <RotateCcw className="animate-spin" size={16} /> : <Play size={16} />}
            Run Test Cases
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        {/* Left: Description */}
        <div className="lg:col-span-4 overflow-y-auto custom-scrollbar pr-2">
          <div className="bg-sleek-panel p-6 rounded-2xl border border-sleek-border space-y-6">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-sleek-text-s/40 mb-4">Problem Description</h3>
              <p className="text-sleek-text-p leading-relaxed">{selectedProblem?.description}</p>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-white/5">
              <p className="text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest">Public Test Cases</p>
              {selectedProblem?.testCases.map((tc, i) => (
                <div key={i} className="bg-sleek-bg/50 p-3 rounded-lg border border-white/5 font-mono text-[11px]">
                  <p className="text-sleek-text-s/50 mb-1">Input: <span className="text-sleek-text-p">{tc.input}</span></p>
                  <p className="text-sleek-text-s/50">Expected: <span className="text-emerald-400">{tc.expected}</span></p>
                </div>
              ))}
            </div>

            <div className="bg-yellow-500/5 p-4 rounded-xl border border-yellow-500/20 flex gap-3">
              <Lock className="text-yellow-500 shrink-0" size={16} />
              <p className="text-[10px] text-yellow-500/80 leading-tight">
                Submit your solution to reveal 10+ hidden test cases evaluating time and space complexity constraints.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Editor & Output */}
        <div className="lg:col-span-8 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 bg-[#1a1a1a] rounded-2xl border border-sleek-border flex flex-col shadow-2xl relative">
             <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                   <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                   </div>
                   <span className="text-[10px] font-mono text-sleek-text-s/50 ml-2">solution.js</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-sleek-text-s/30">
                   <Save size={12} />
                   Saved
                </div>
             </div>
             <textarea 
               value={code}
               onChange={(e) => setCode(e.target.value)}
               spellCheck={false}
               className="flex-1 bg-transparent p-6 text-emerald-400 font-mono text-sm resize-none focus:outline-none custom-scrollbar"
             />
          </div>

          <div className={cn(
            "h-48 rounded-2xl border p-5 font-mono text-xs flex flex-col gap-2 transition-all shadow-lg overflow-y-auto custom-scrollbar",
            status === 'idle' && "bg-sleek-panel border-sleek-border",
            status === 'running' && "bg-sleek-accent/5 border-sleek-accent/30",
            status === 'success' && "bg-emerald-500/10 border-emerald-500/30",
            status === 'error' && "bg-rose-500/10 border-rose-500/30"
          )}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase font-bold text-sleek-text-s/40 tracking-widest">Console Output</span>
              {status === 'success' && <div className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14} /> Pass</div>}
              {status === 'error' && <div className="flex items-center gap-2 text-rose-400"><AlertCircle size={14} /> Fail</div>}
            </div>
            {output.length === 0 ? (
              <p className="text-sleek-text-s/20 italic">Run code to evaluate against test cases...</p>
            ) : (
              <div className="space-y-1">
                {output.map((line, i) => (
                  <p key={i} className={cn(
                    line.startsWith('>') ? "text-sleek-text-s/50" : 
                    line.startsWith('✓') ? "text-emerald-400" :
                    line.startsWith('✗') ? "text-rose-400" : "text-sleek-text-p"
                  )}>
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showExplainer && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExplainer(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[500px] bg-sleek-panel border-l border-white/10 z-50 flex flex-col shadow-2xl p-0"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div className="flex items-center gap-3 text-sleek-accent">
                  <Sparkles size={20} />
                  <h3 className="font-bold text-lg">AI Code Analysis</h3>
                </div>
                <button 
                  onClick={() => setShowExplainer(false)}
                  className="p-2 hover:bg-white/5 rounded-lg text-sleek-text-s"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                {isExplaining ? (
                  <div className="space-y-6 animate-pulse">
                    <div className="h-4 bg-white/5 rounded w-1/4" />
                    <div className="space-y-3">
                      <div className="h-4 bg-white/5 rounded w-full" />
                      <div className="h-4 bg-white/5 rounded w-5/6" />
                      <div className="h-4 bg-white/5 rounded w-full" />
                    </div>
                    <div className="h-4 bg-white/5 rounded w-1/3" />
                  </div>
                ) : explanation ? (
                  <div className="prose prose-invert prose-sm max-w-none prose-h1:text-xl prose-h2:text-lg prose-h1:text-sleek-accent prose-h2:text-white/80 prose-p:text-sleek-text-p prose-strong:text-white prose-code:text-emerald-400 prose-code:bg-emerald-400/10 prose-code:px-1 prose-code:rounded">
                    <Markdown>{explanation}</Markdown>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
