import React from 'react';
import { Mic, FileText, Play, ArrowRight, ShieldCheck, Cpu, MessageSquareQuote, Send, RefreshCw, Clock, SkipForward, ArrowLeft, Trophy, AlertCircle, Volume2, VolumeX } from 'lucide-react';
import { cn } from '../lib/utils';
import { analyzeResume, getInterviewFeedback, getDynamicInterviewResponse } from '../services/ai';
import { motion, AnimatePresence } from 'motion/react';

interface AIFeedback {
  improvedAnswer: string;
  originalTranscript: string;
  grammarCorrections: string[];
  vocabularySuggestions: string[];
  sentenceImprovement: string;
  fluencyScore: number;
  tip: string;
  nextQuestion: string;
}

interface TranscriptItem {
  role: 'ai' | 'user';
  text: string;
  structuredFeedback?: AIFeedback;
  isVoicePart?: boolean;
}

export default function Interviews() {
  const [activeTab, setActiveTab] = React.useState<'Interviews' | 'Resume' | 'Question Bank'>('Interviews');

  const questionBank = [
    { category: "Behavioral", level: "Basic", text: "Tell me about yourself." },
    { category: "Behavioral", level: "Basic", text: "Why do you want to join our company?" },
    { category: "Behavioral", level: "Basic", text: "What are your strengths and weaknesses?" },
    { category: "Behavioral", level: "Intermediate", text: "Describe a situation where you worked in a team to solve a problem." },
    { category: "Behavioral", level: "Intermediate", text: "Tell me about a time you failed and how you handled it." },
    { category: "Behavioral", level: "Intermediate", text: "How do you handle pressure or tight deadlines?" },
    { category: "Behavioral", level: "Advanced", text: "Describe a time you had a conflict with a co-worker and how you resolved it." },
    { category: "Behavioral", level: "Advanced", text: "Give an example of a time you showed leadership." },
    { category: "Technical - Java", level: "Basic", text: "What are the main features of OOPS?" },
    { category: "Technical - Java", level: "Basic", text: "Difference between JDK, JRE, and JVM?" },
    { category: "Technical - Java", level: "Intermediate", text: "Explain the difference between interface and abstract class." },
    { category: "Technical - Java", level: "Intermediate", text: "How does HashMap work internally in Java?" },
    { category: "Technical - Java", level: "Advanced", text: "Explain Garbage Collection in Java and its algorithms." },
    { category: "Technical - Python", level: "Basic", text: "What are the built-in data types in Python?" },
    { category: "Technical - Python", level: "Intermediate", text: "What is the difference between list and tuple?" },
    { category: "Technical - Python", level: "Advanced", text: "Explain decorators and generators in Python." },
    { category: "Technical - Web", level: "Basic", text: "What is the difference between HTML and HTML5?" },
    { category: "Technical - Web", level: "Intermediate", text: "What are the common HTTP status codes and what do they mean?" },
    { category: "Technical - Web", level: "Advanced", text: "Explain Virtual DOM in React and how it works." },
    { category: "Technical - SQL", level: "Basic", text: "What is a Primary Key and Foreign Key?" },
    { category: "Technical - SQL", level: "Intermediate", text: "Difference between INNER JOIN and LEFT JOIN." },
    { category: "Technical - SQL", level: "Advanced", text: "What are database indexes and how do they speed up queries?" },
    { category: "Technical - Data Structures", level: "Basic", text: "What is a Linked List?" },
    { category: "Technical - Data Structures", level: "Intermediate", text: "What is the difference between a Stack and a Queue?" },
    { category: "Technical - Data Structures", level: "Advanced", text: "Explain the working of a Red-Black Tree." },
    { category: "Technical - OS", level: "Basic", text: "What is an Operating System?" },
    { category: "Technical - OS", level: "Intermediate", text: "What is Deadlock and how can it be prevented?" },
    { category: "Technical - OS", level: "Advanced", text: "Explain Virtual Memory and Paging." },
    { category: "Technical - Networks", level: "Basic", text: "What is an IP address?" },
    { category: "Technical - Networks", level: "Intermediate", text: "Explain the OSI Model layers." },
    { category: "Technical - Networks", level: "Advanced", text: "Difference between TCP and UDP protocols." },
    { category: "Aptitude/Logic", level: "Basic", text: "A clock shows 3:15. What is the angle between the hour and minute hand?" },
    { category: "Aptitude/Logic", level: "Intermediate", text: "If 5 workers can build 5 houses in 5 days, how many days for 100 workers to build 100 houses?" },
    { category: "System Design", level: "Intermediate", text: "What is Load Balancing?" },
    { category: "System Design", level: "Advanced", text: "How would you design a URL shortening service like Bitly?" },
    { category: "Technical - C++", level: "Basic", text: "What is a pointer in C++?" },
    { category: "Technical - C++", level: "Intermediate", text: "Explain polymorphism with an example." },
    { category: "Technical - C++", level: "Advanced", text: "What is memory leakage and how to avoid it using smart pointers?" },
    { category: "Technical - JS", level: "Basic", text: "What is 'Hoisting' in JavaScript?" },
    { category: "Technical - JS", level: "Intermediate", text: "Explain 'Closures' in JavaScript." },
    { category: "Technical - JS", level: "Advanced", text: "What is the difference between map, filter, and reduce?" },
    { category: "Behavioral", level: "Basic", text: "Where do you see yourself in 5 years?" },
    { category: "Technical - Cloud", level: "Intermediate", text: "What is the difference between IaaS, PaaS, and SaaS?" },
    { category: "Technical - Git", level: "Basic", text: "What is the difference between git pull and git fetch?" },
    { category: "Technical - Security", level: "Intermediate", text: "What is SQL injection and how to prevent it?" },
    { category: "Aptitude/Logic", level: "Advanced", text: "There are 25 horses. You can race only 5 at a time. What is the minimum number of races to find the top 3?" },
    { category: "Behavioral", level: "Intermediate", text: "How do you stay motivated?" },
    { category: "Technical - Testing", level: "Basic", text: "What is Unit Testing?" },
    { category: "Technical - Devops", level: "Intermediate", text: "What is CI/CD pipeline?" },
    { category: "Technical - AI/ML", level: "Basic", text: "What is Supervised vs Unsupervised learning?" },
    { category: "Technical - Big Data", level: "Intermediate", text: "What is Hadoop HDFS?" },
    { category: "Behavioral", level: "Advanced", text: "Why should we hire you over other candidates?" }
  ];
  const [selectedTopic, setSelectedTopic] = React.useState<string | null>(null);
  const [isSessionActive, setIsSessionActive] = React.useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = React.useState(0);
  const [userResponse, setUserResponse] = React.useState('');
  const [transcript, setTranscript] = React.useState<TranscriptItem[]>([]);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [sessionScore, setSessionScore] = React.useState(0);
  const [sessionDuration, setSessionDuration] = React.useState(0);
  const [isVoiceEnabled, setIsVoiceEnabled] = React.useState(true);
  const [isListening, setIsListening] = React.useState(false);
  const [isFinalSummary, setIsFinalSummary] = React.useState(false);
  const [isSTTSupported, setIsSTTSupported] = React.useState(true);
  const [viewingBestAnswer, setViewingBestAnswer] = React.useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = React.useState<any>(null);
  const recognitionRef = React.useRef<any>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript, isProcessing]);

  React.useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSTTSupported(true);
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setUserResponse(prev => prev + (prev.length > 0 ? ' ' : '') + finalTranscript);
        }
      };

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        if (event.error === 'network') {
          alert('Speech recognition service is currently unavailable or you are offline. Using text mode is recommended.');
        }
      };
    } else {
      setIsSTTSupported(false);
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch (e) {
        console.error('Speech recognition stop error', e);
      }
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.error('Speech recognition start error', e);
          setIsListening(false);
        }
      } else {
        alert('Speech recognition is not supported in this browser.');
      }
    }
  };

  const speak = (text: string) => {
    if (!isVoiceEnabled) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#`]/g, '').replace(/\[.*?\]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    
    utterance.onend = () => {
      // Small timeout to allow everything to settle
      setTimeout(() => {
        if (isVoiceEnabled && !isListening && recognitionRef.current) {
          try {
            recognitionRef.current.start();
          } catch (e: any) {
            if (e.name !== 'InvalidStateError') {
              console.error("Speech recognition auto-start failed:", e);
              setIsListening(false);
            }
          }
        }
      }, 300);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  React.useEffect(() => {
    let interval: any;
    if (isSessionActive) {
      interval = setInterval(() => {
        setSessionDuration(prev => prev + 1);
      }, 1000);
    } else {
      setSessionDuration(0);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);

  const formatDuration = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const scenarios: Record<string, { title: string, content: string }> = {
    'System Design': {
      title: 'Design a Scalable Video Streaming Service',
      content: 'Scenario: Your task is to design a platform like Netflix. Discuss load balancing, CDN integration, database partitioning for metadata, and handling concurrent video streams for millions of users.'
    },
    'DSA Fundamentals': {
      title: 'Optimizing Complex Business Logic',
      content: 'Scenario: A client needs to search through 10M records with multiple filters. Explain how you would use Tries, Hash Maps, or B+ Trees to minimize query latency.'
    },
    'HR & Culture': {
      title: 'Conflict Resolution in Agile Teams',
      content: 'Scenario: Two senior developers disagree on the architectural approach for a critical feature, causing a sprint delay. How do you moderate and arrive at a consensus?'
    },
    'Behavioral': {
      title: 'Handling Negative Feedback',
      content: 'Scenario: You received critical feedback from a stakeholder during a demo. Describe your process for processing the feedback and turning it into an improvement plan.'
    }
  };

  const [resumeText, setResumeText] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [resumeResult, setResumeResult] = React.useState<any>(null);

  const startSession = async (initialQuestion?: string) => {
    setIsSessionActive(true);
    setIsProcessing(true);
    setCurrentQuestionIdx(0);
    setTranscript([]);
    setSessionScore(0);
    setUserResponse('');
    setIsFinalSummary(false);

    try {
      const initialHistory = [{ 
        role: 'user' as const, 
        text: initialQuestion 
          ? `I want to practice this specific question: "${initialQuestion}". Please evaluate my response as an interviewer.`
          : `I want to start a mock interview about ${selectedTopic || 'General interview'}. Please greet me and ask an introduction question.` 
      }];
      const result = await getDynamicInterviewResponse(initialHistory);
      
      setTranscript([{ role: 'ai', text: result.voiceResponse, isVoicePart: true }]);
      speak(result.voiceResponse);
    } catch (e) {
      console.error(e);
      setTranscript([{ role: 'ai', text: "I'm sorry, I'm having trouble starting the session. Please try again." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleNextQuestion = async () => {
    if (isProcessing || !userResponse.trim()) return;

    setIsProcessing(true);
    const newTranscript: TranscriptItem[] = [...transcript, { role: 'user', text: userResponse }];
    setTranscript(newTranscript);
    setUserResponse('');

    try {
      // Map history for AI
      const historyForAI = newTranscript.map(t => ({ role: t.role, text: t.text }));
      const result = await getDynamicInterviewResponse(historyForAI);
      
      if (result.isFinalSummary) {
        setIsFinalSummary(true);
      }

      const updatedTranscript: TranscriptItem[] = [
        ...newTranscript,
        { 
          role: 'ai', 
          text: result.voiceResponse, 
          isVoicePart: true,
          structuredFeedback: result.textFeedback
        }
      ];
      
      setTranscript(updatedTranscript);
      setSessionScore(prev => prev + (result.textFeedback?.fluencyScore || 0) * 10);
      setCurrentQuestionIdx(prev => prev + 1);
      
      // Speak the conversational response
      speak(result.voiceResponse);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSessionActive && selectedTopic) {
    return (
      <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSessionActive(false)}
              className="p-2 hover:bg-white/5 rounded-full text-sleek-text-s hover:text-white transition-all"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Live Simulation: {selectedTopic}
              </h2>
              <p className="text-xs text-sleek-text-s">AI-Driven Dynamic Session</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-4 py-1.5 bg-sleek-accent/10 rounded-full border border-sleek-accent/20">
                <Clock size={14} className="text-sleek-accent" />
                <span className="text-xs font-mono text-sleek-accent">{formatDuration(sessionDuration)}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                <Trophy size={14} className="text-emerald-400" />
                <span className="text-xs font-mono text-emerald-400">{Math.round(sessionScore / Math.max(1, currentQuestionIdx + (isProcessing ? 0 : 1)))} Avg Score</span>
             </div>
             
             <button 
                onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                className={cn(
                  "flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all",
                  isVoiceEnabled ? "bg-sleek-accent/20 border-sleek-accent/40 text-sleek-accent" : "bg-white/5 border-white/10 text-white/40"
                )}
             >
                {isVoiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span className="text-xs font-mono">{isVoiceEnabled ? "Voice ON" : "Voice OFF"}</span>
             </button>
          </div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden">
          <div 
            ref={scrollRef}
            className="lg:col-span-12 xl:col-span-7 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2 pb-4"
          >
            <div className="space-y-6">
              {transcript.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col gap-2 max-w-[90%]",
                    msg.role === 'user' ? "ml-auto items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed relative group",
                    msg.role === 'ai' 
                      ? "bg-sleek-panel technical-border text-sleek-text-p shadow-xl" 
                      : "bg-sleek-accent text-sleek-bg font-medium"
                  )}>
                    {msg.text}
                    {msg.role === 'ai' && msg.isVoicePart && (
                       <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Volume2 size={16} className="text-sleek-accent" />
                       </div>
                    )}
                  </div>
                  
                  {msg.structuredFeedback && (
                    <div className="bg-sleek-panel/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 text-[11px] text-sleek-text-s leading-relaxed w-full max-w-2xl shadow-2xl space-y-6">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-3 font-bold text-sleek-accent">
                          <Cpu size={16} />
                          <span className="uppercase tracking-widest text-[10px]">Communication Analysis</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                          <span className="text-[9px] font-bold text-emerald-400">FLUENCY:</span>
                          <span className="font-mono font-bold text-emerald-400">{msg.structuredFeedback.fluencyScore}/10</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-rose-400/70">Grammar Fixes</p>
                            <ul className="list-disc pl-4 space-y-1 text-sleek-text-p">
                              {msg.structuredFeedback.grammarCorrections.map((c, idx) => (
                                <li key={idx} className="marker:text-rose-400/50">{c}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1.5">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-amber-400/70">Vocabulary Boost</p>
                            <ul className="list-disc pl-4 space-y-1 text-sleek-text-p">
                              {msg.structuredFeedback.vocabularySuggestions.map((s, idx) => (
                                <li key={idx} className="marker:text-amber-400/50">{s}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-emerald-400/70">Improved Phrasing</p>
                            <p className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-emerald-100/90 leading-relaxed">
                              {msg.structuredFeedback.improvedAnswer}
                            </p>
                          </div>

                          <div className="space-y-1.5">
                            <p className="text-[9px] uppercase tracking-wider font-bold text-sleek-accent/70">Quick Tip</p>
                            <div className="flex gap-2 text-sleek-text-p bg-sleek-accent/5 p-3 rounded-xl border border-sleek-accent/10">
                              <AlertCircle size={14} className="shrink-0 text-sleek-accent" />
                              <p>{msg.structuredFeedback.tip}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
              {isProcessing && (
                <div className="flex gap-2 p-4 bg-sleek-panel technical-border rounded-xl w-fit animate-pulse">
                  <div className="w-2 h-2 bg-sleek-accent rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-sleek-accent rounded-full animate-bounce [animation-delay:-.3s]" />
                  <div className="w-2 h-2 bg-sleek-accent rounded-full animate-bounce [animation-delay:-.5s]" />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
            <div className="flex-1 bg-sleek-panel rounded-3xl technical-border p-6 flex flex-col shadow-2xl relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-sleek-text-s/40">Your Response</h3>
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    userResponse.length > 50 ? "bg-emerald-500" : "bg-sleek-text-s/20 animate-pulse"
                  )} />
                  <span className="text-[10px] font-mono text-sleek-text-s/40">
                    {userResponse.length} chars
                  </span>
                </div>
              </div>

              <textarea 
                value={userResponse}
                onChange={(e) => setUserResponse(e.target.value)}
                placeholder="Structure your answer clearly using the STAR method if applicable..."
                className="flex-1 bg-transparent text-sleek-text-p text-sm resize-none focus:outline-none leading-relaxed custom-scrollbar"
                disabled={isProcessing}
              />
              
              {!isSTTSupported && (
                <div className="absolute right-6 top-16 px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-lg text-[9px] text-rose-500 font-bold uppercase tracking-wider">
                  STT Not Supported
                </div>
              )}
              
              <button 
                onClick={toggleListening}
                className={cn(
                  "absolute right-6 top-16 p-3 rounded-full transition-all duration-300",
                  !isSTTSupported && "opacity-0 pointer-events-none",
                  isListening 
                    ? "bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/20" 
                    : "bg-white/5 text-sleek-text-s hover:bg-white/10"
                )}
                title={isListening ? "Stop listening" : "Start voice input"}
              >
                <Mic size={20} className={isListening ? "animate-bounce" : ""} />
              </button>

              <div className="pt-6 border-t border-white/5 flex gap-4">
                {isFinalSummary ? (
                  <button 
                    onClick={() => {
                      setIsSessionActive(false);
                      setActiveTab('Interviews');
                    }}
                    className="flex-1 py-4 bg-emerald-500 text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-emerald-500/20"
                  >
                    <Trophy size={20} />
                    Complete Interview Review
                  </button>
                ) : (
                  <button 
                    onClick={handleNextQuestion}
                    disabled={isProcessing || !userResponse.trim()}
                    className="flex-1 py-4 bg-sleek-accent text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-sleek-accent/20 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                    Submit Answer
                  </button>
                )}
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex gap-3">
               <AlertCircle className="text-amber-500 shrink-0" size={18} />
               <p className="text-[11px] text-amber-500/80 leading-snug">
                 <span className="font-bold">Pro Tip:</span> Mention specific tools or metrics. For "System Design", discuss trade-offs between consistency and availability.
               </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleResumeAnalysis = async () => {
    if (!resumeText.trim()) {
      alert("Please enter your resume text first.");
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await analyzeResume(resumeText);
      setResumeResult(result);
    } catch (e) {
      console.error(e);
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-sans font-bold tracking-tight text-sleek-text-p">AI Interview Suite</h2>
        <p className="text-sleek-text-s">Simulate interviews and optimize your resume with Gemini AI.</p>
      </header>

      <div className="flex gap-4 p-1 bg-sleek-panel inline-flex rounded-xl technical-border mb-8 shadow-inner">
        {['Interviews', 'Resume', 'Question Bank'].map((tab: any) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === tab ? "bg-sleek-accent text-sleek-bg shadow-lg shadow-sleek-accent/10" : "text-sleek-text-s hover:text-white"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Question Bank' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {questionBank.map((q, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={i}
                className="bg-sleek-panel p-6 rounded-3xl technical-border flex flex-col justify-between hover:bg-white/5 transition-all border-l-4 border-l-sleek-accent/20"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-sleek-accent font-bold uppercase tracking-wider">{q.category}</span>
                    <span className={cn(
                      "text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest",
                      q.level === 'Basic' && "text-emerald-400 bg-emerald-400/10",
                      q.level === 'Intermediate' && "text-amber-400 bg-amber-400/10",
                      q.level === 'Advanced' && "text-rose-400 bg-rose-400/10"
                    )}>
                      {q.level}
                    </span>
                  </div>
                  <p className="text-sm text-sleek-text-p font-medium leading-relaxed">{q.text}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                   <button 
                     onClick={() => setViewingBestAnswer(q.text)}
                     className="text-[10px] font-bold text-sleek-text-s/40 hover:text-sleek-accent transition-colors flex items-center gap-1"
                   >
                      <MessageSquareQuote size={12} />
                      View Best Answer
                   </button>
                   <button 
                     onClick={() => {
                       setSelectedTopic(q.category.includes('Technical') ? 'DSA Fundamentals' : q.category);
                       startSession(q.text);
                     }}
                     className="text-[10px] font-bold text-sleek-accent flex items-center gap-1 group"
                   >
                      Practice Now
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Interviews' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-sleek-panel p-8 rounded-3xl technical-border space-y-6 shadow-2xl">
              <div className="w-16 h-16 bg-sleek-accent/10 border border-sleek-accent/20 rounded-2xl flex items-center justify-center text-sleek-accent">
                <Cpu size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-sleek-text-p">AI Mock Interview</h3>
                <p className="text-sm text-sleek-text-s leading-relaxed">Experience a high-fidelity technical interview simulation. Our AI adapts to your responses, providing a realistic challenge tailored to your dream company.</p>
              </div>
              <div className="space-y-4 pt-4">
                <p className="text-[10px] font-mono text-sleek-accent uppercase tracking-widest">Active Topics — Select one to start</p>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(scenarios).map((topic) => (
                    <button 
                      key={topic}
                      onClick={() => setSelectedTopic(topic)}
                      className={cn(
                        "p-3 rounded-xl border text-[11px] font-bold transition-all text-left",
                        selectedTopic === topic 
                          ? "bg-sleek-accent/20 border-sleek-accent text-sleek-accent" 
                          : "bg-sleek-bg/50 border-sleek-border text-sleek-text-s hover:border-sleek-accent/30"
                      )}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => startSession()}
                disabled={!selectedTopic}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100",
                  selectedTopic 
                    ? "bg-sleek-accent text-sleek-bg shadow-lg shadow-sleek-accent/40 animate-pulse-subtle" 
                    : "bg-sleek-border text-sleek-text-s"
                )}
              >
                <div className="flex items-center gap-2">
                  <Mic size={20} />
                  Start AI Mock Session
                </div>
              </button>
            </div>

            <div className="bg-sleek-panel p-8 rounded-3xl technical-border space-y-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
               <AnimatePresence mode="wait">
                 {selectedTopic ? (
                    <motion.div 
                      key={selectedTopic}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-2 text-sleek-accent">
                        <ShieldCheck size={20} />
                        <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Live Scenario</span>
                      </div>
                      <h4 className="text-2xl font-bold text-white leading-tight">
                        {scenarios[selectedTopic].title}
                      </h4>
                      <p className="text-sleek-text-p text-lg italic border-l-2 border-sleek-accent/50 pl-4 py-2 bg-white/5 rounded-r-xl">
                        "{scenarios[selectedTopic].content}"
                      </p>
                      <div className="pt-4 space-y-3">
                         <p className="text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest font-bold">Preparation Focus</p>
                         <ul className="text-sm text-sleek-text-s space-y-2">
                            <li className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-sleek-accent" />
                              Technical depth & Trade-off analysis
                            </li>
                            <li className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-sleek-accent" />
                              Clarity of communication
                            </li>
                         </ul>
                      </div>
                    </motion.div>
                 ) : (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 opacity-30 h-full">
                    <Mic size={48} className="text-sleek-text-s" />
                    <p className="text-sleek-text-s max-w-xs text-xs">Select an interview topic from the list to reveal the specific scenario and key focus areas for your simulation.</p>
                  </div>
                 )}
               </AnimatePresence>
            </div>
          </div>

        <div className="space-y-6 pt-8 border-t border-white/5">
          <header className="flex items-center justify-between">
            <h4 className="text-xl font-bold text-white">Sample Mock Interviews</h4>
            <p className="text-xs font-mono text-sleek-text-s/50 uppercase tracking-widest cursor-pointer hover:text-sleek-accent transition-all">View All Library →</p>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            { [
              { 
                title: 'Machine Learning Engineer at Google', 
                duration: '45:12', 
                author: 'Alex Chen',
                views: '12k',
                thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400',
                difficulty: 'Hard'
              },
              { 
                title: 'Senior Frontend Developer at Meta', 
                duration: '38:05', 
                author: 'Sarah Jenkins',
                views: '8.4k',
                thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400',
                difficulty: 'Medium'
              },
              { 
                title: 'Data Analyst at Amazon', 
                duration: '29:45', 
                author: 'Michael Ross',
                views: '15k',
                thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=400',
                difficulty: 'Easy'
              }
            ].map((video, i) => (
              <div key={i} className="group cursor-pointer" onClick={() => setPlayingVideo(video)}>
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 technical-border">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                      <Play className="text-white ml-1" size={24} />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-mono text-white">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className={cn(
                      "text-[9px] font-bold uppercase px-2 py-0.5 rounded",
                      video.difficulty === 'Hard' ? "bg-rose-500/80 text-white" : 
                      video.difficulty === 'Medium' ? "bg-amber-500/80 text-white" : "bg-emerald-500/80 text-white"
                    )}>
                      {video.difficulty}
                    </span>
                  </div>
                </div>
                <h5 className="font-bold text-sleek-text-p line-clamp-1 mb-1 group-hover:text-sleek-accent transition-colors">{video.title}</h5>
                <div className="flex items-center justify-between text-[11px] text-sleek-text-s font-mono">
                  <span>{video.author}</span>
                  <span>{video.views} views</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {activeTab === 'Resume' && (
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-sleek-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="bg-sleek-panel rounded-[2.5rem] p-8 md:p-12 technical-border shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-sleek-accent/10 border border-sleek-accent/20 rounded-full">
                    <div className="w-2 h-2 bg-sleek-accent rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono text-sleek-accent uppercase tracking-widest font-bold">ATS Core Scanner v3.0</span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-4xl font-sans font-bold text-white tracking-tight leading-tight">
                      Optimize for the <br />
                      <span className="text-sleek-accent italic">Digital Gatekeepers.</span>
                    </h3>
                    <p className="text-sleek-text-s leading-relaxed max-w-sm">
                      85% of resumes are rejected by ATS before a human even sees them. Our AI identifies exactly what's blocking your profile.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 text-xs text-sleek-text-s/60">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-sleek-bg bg-sleek-panel flex items-center justify-center overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                      <p>Joined by <span className="text-white font-bold">5,000+</span> candidates this week</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-sleek-bg/50 rounded-3xl technical-border p-6 shadow-inner">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sleek-text-s/40">
                         <FileText size={16} />
                         <span className="text-xs font-mono uppercase tracking-widest">Resume Content</span>
                      </div>
                      <span className="text-[10px] font-mono text-sleek-text-s/20">{resumeText.length} characters</span>
                    </div>
                    
                    <textarea 
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      placeholder="Paste your full resume text here (Contact Info, Experience, Education, Skills)..."
                      className="w-full h-64 bg-transparent text-sm text-sleek-text-p focus:outline-none resize-none custom-scrollbar leading-relaxed"
                    />
                  </div>

                  <button 
                    onClick={handleResumeAnalysis}
                    disabled={isAnalyzing || !resumeText.trim()}
                    className="w-full py-4 bg-sleek-accent text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-sleek-accent/20 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="animate-spin" size={20} />
                        Running ATS Simulation...
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={20} />
                        Analyze Resume Score
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {resumeResult && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 bg-sleek-panel rounded-[2.5rem] p-10 technical-border shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sleek-accent to-transparent" />
                
                <p className="text-[11px] font-mono text-sleek-text-s/40 uppercase tracking-[0.3em] mb-8">ATS Compatibility Score</p>
                
                <div className="relative">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-white/5"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={553}
                      strokeDashoffset={553 - (553 * resumeResult.score) / 100}
                      className={cn(
                        "transition-all duration-1000 ease-out",
                        resumeResult.score >= 80 ? "text-emerald-400" : resumeResult.score >= 60 ? "text-amber-400" : "text-rose-400"
                      )}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-sans font-black text-white">{resumeResult.score}</span>
                    <span className="text-xs font-mono text-sleek-text-s/40">/ 100</span>
                  </div>
                </div>

                <div className="mt-8 space-y-2">
                  <p className={cn(
                    "text-sm font-bold uppercase tracking-wider",
                    resumeResult.score >= 80 ? "text-emerald-400" : resumeResult.score >= 60 ? "text-amber-400" : "text-rose-400"
                  )}>
                    {resumeResult.score >= 80 ? "Ready for Submission" : resumeResult.score >= 60 ? "Needs Refinement" : "Critical Fixes Required"}
                  </p>
                  <p className="text-xs text-sleek-text-s/60 italic">Based on Fortune 500 hiring patterns</p>
                </div>
              </div>

              <div className="lg:col-span-8 bg-sleek-panel rounded-[2.5rem] p-10 technical-border shadow-2xl space-y-8">
                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                  <h4 className="text-xl font-bold flex items-center gap-3 text-white">
                    <Cpu size={24} className="text-sleek-accent" />
                    Neural Feedback Loop
                  </h4>
                  <div className="flex items-center gap-2 px-4 py-1 bg-white/5 rounded-full border border-white/5">
                    <span className="text-[10px] font-mono text-sleek-text-s/40">SCAN STATUS:</span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">OPTIMIZED</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(resumeResult.feedback).map(([key, val]: any) => (
                    <motion.div 
                      key={key}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-5 bg-white/5 rounded-3xl border border-white/5 hover:border-white/10 transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-mono uppercase text-[10px] text-sleek-accent font-bold tracking-widest">{key}</p>
                        <ShieldCheck size={14} className="text-emerald-500/30 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <p className="text-[13px] text-sleek-text-p leading-relaxed">{val}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-4 p-6 bg-sleek-accent/5 rounded-3xl border border-sleek-accent/10 flex gap-4">
                  <div className="w-10 h-10 bg-sleek-accent/10 rounded-xl flex items-center justify-center text-sleek-accent shrink-0" id="strategic-recommendation">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-sleek-accent mb-1 uppercase tracking-wide">Strategic Recommendation</p>
                    <p className="text-xs text-sleek-text-s/80 leading-relaxed italic" id="recommendation-text">
                      "To increase your visibility for High-Frequency Trading or Big Tech roles, ensure your 'Impact Metrics' use quantifiers like '%' or '$'. Your current 'Skills' section is strong but could benefit from more specific cloud-native certifications."
                    </p>
                  </div>
                </div>

                {resumeResult.suggestedQuestions && resumeResult.suggestedQuestions.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-mono text-sleek-text-s/40 uppercase tracking-widest font-bold">Suggested Practice Questions</p>
                      <button className="text-[9px] font-bold text-sleek-accent hover:underline flex items-center gap-1">
                        <Play size={10} /> Practice All
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {resumeResult.suggestedQuestions.map((q: any, i: number) => (
                        <div 
                          key={i}
                          className="p-4 bg-white/5 technical-border rounded-2xl flex items-center justify-between group hover:bg-sleek-accent/5 transition-all cursor-pointer"
                          onClick={() => {
                            setSelectedTopic(q.category);
                            startSession(q.question);
                          }}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-mono text-sleek-accent uppercase font-bold">{q.category}</span>
                              <span className="w-1 h-1 rounded-full bg-white/10" />
                              <span className="text-[9px] font-mono text-sleek-text-s/40 uppercase font-bold">{q.difficulty}</span>
                            </div>
                            <p className="text-sm text-sleek-text-p font-medium group-hover:text-sleek-accent transition-colors">{q.question}</p>
                          </div>
                          <div className="p-2 bg-sleek-accent/10 rounded-xl text-sleek-accent opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={16} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Best Answer Modal */}
      <AnimatePresence>
        {viewingBestAnswer && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setViewingBestAnswer(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-sleek-bg technical-border p-8 rounded-3xl max-w-lg w-full space-y-4"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-sleek-accent">Expert Recommended Answer</h3>
              <p className="text-sm text-sleek-text-s/60 italic">"{viewingBestAnswer}"</p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-sm text-sleek-text-p leading-relaxed">
                To answer this effectively, focus on highlighting your specific contributions and use the STAR method. Start by describing the Situation, then your Task, the Action you took, and finally the Result.
              </div>
              <button 
                onClick={() => setViewingBestAnswer(null)}
                className="w-full py-3 bg-sleek-accent text-sleek-bg rounded-xl font-bold"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Player Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={() => setPlayingVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden technical-border shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={playingVideo.thumbnail} 
                alt="Video Background" 
                className="w-full h-full object-cover opacity-30 grayscale blur-sm"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6">
                <div className="w-20 h-20 bg-sleek-accent rounded-full flex items-center justify-center animate-pulse">
                  <Play size={40} className="text-sleek-bg ml-2" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{playingVideo.title}</h3>
                  <p className="text-sleek-text-s font-mono text-sm uppercase tracking-widest">Streaming Demo Session • {playingVideo.duration}</p>
                </div>
              </div>
              <button 
                onClick={() => setPlayingVideo(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all font-bold text-xl"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
