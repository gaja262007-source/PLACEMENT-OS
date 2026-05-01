import React from 'react';
import { Building2, MapPin, ExternalLink, Filter, Search, Bookmark, CheckCircle, Send, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface JobDetail {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  status: string;
  date: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

interface RoleDetail {
  role: string;
  count: number;
  contact: string;
}

interface CompanySummary {
  id: number;
  name: string;
  industry: string;
  location: string;
  ceo: string;
  founded: string;
  description: string;
  culture: string;
  keyFacts: string[];
  availableRoles: RoleDetail[];
}

const initialJobs: JobDetail[] = [
  { 
    id: 1, 
    title: 'Software Engineering Intern', 
    company: 'Google', 
    location: 'Bangalore, India', 
    type: 'Internship', 
    status: 'In Review', 
    date: 'Applied 2d ago',
    salary: '₹60,000 - ₹80,000 / month',
    description: 'Join the Google Cloud team to build scalable infrastructure tools. You will work alongside world-class engineers to solve complex problems in distributed systems, virtualization, and cloud resource management.',
    requirements: [
      'Currently pursuing a BS/MS in Computer Science',
      'Strong proficiency in Java, Go, or Python',
      'Understanding of data structures and algorithms',
      'Familiarity with containerization (Docker/K8s) is a plus'
    ],
    benefits: [
      'Mentorship from senior Google engineers',
      'Free gourmet meals and snacks',
      'Stipend for relocation or remote setup',
      'Potential for full-time conversion'
    ]
  },
  { 
    id: 2, 
    title: 'Frontend Developer', 
    company: 'Stripe', 
    location: 'Remote', 
    type: 'Full-time', 
    status: 'Applied', 
    date: 'Applied 5d ago',
    salary: '$120,000 - $160,000 / year',
    description: 'We are looking for a visionary Frontend Developer to join our Dashboard team. You will be responsible for creating intuitive, high-performance financial interfaces using React, TypeScript, and our custom design system.',
    requirements: [
      '3+ years of experience with modern React',
      'Expert level CSS & Tailwind mastery',
      'Experience building accessible (a11y) interfaces',
      'Track record of shipping production-grade UI'
    ],
    benefits: [
      'Flexible remote policy',
      'Comprehensive health, dental, and vision',
      'Performance-based stock options',
      'Learning & development budget'
    ]
  },
  { 
    id: 3, 
    title: 'Backend SDE-1', 
    company: 'Amazon', 
    location: 'Hyderabad, India', 
    type: 'Full-time', 
    status: 'Assessment', 
    date: 'Applied 1w ago',
    salary: '₹14 - ₹18 LPA',
    description: 'As an SDE-1 at Amazon, you will own the end-to-end delivery of localized features for the AWS Marketplace. You will contribute to architecture designs and implement highly available microservices.',
    requirements: [
      'Strong fundamentals in Object Oriented Design',
      'Deep knowledge of Java/Spring Boot or C++',
      'Experience with AWS services (EC2, S3, RDS)',
      'Excellent problem-solving skills'
    ],
    benefits: [
      'Global relocation assistance',
      'Employee discount at Amazon.in',
      'Comprehensive health coverage',
      'Structured career growth paths'
    ]
  },
  { 
    id: 4, 
    title: 'Product Engineering', 
    company: 'Airbnb', 
    location: 'San Francisco, CA', 
    type: 'Full-time', 
    status: 'Saved', 
    date: '-',
    salary: '$140,000 - $190,000 / year',
    description: 'Join Airbnb as a Product Engineer and help us redefine the future of travel. You will work at the intersection of engineering and product design to build experiences that foster belonging anywhere.',
    requirements: [
      '4+ years in full-stack development',
      'Passion for UX and product-thinking',
      'Proficiency in React and Node.js',
      'Strong collaborative and communication skills'
    ],
    benefits: [
      'Annual travel credit',
      'Paid volunteer time',
      'On-site gym and wellness programs',
      'Parental leave and family support'
    ]
  },
];

const companyData: CompanySummary[] = [
  {
    id: 1,
    name: "TCS",
    industry: "IT Services",
    location: "Mumbai, India",
    ceo: "K. Krithivasan",
    founded: "1968",
    description: "Tata Consultancy Services is a global leader in IT services, consulting, and business solutions. As part of the Tata Group, India's largest multinational business group, TCS has over 600,000 employees worldwide.",
    culture: "Focus on continuous learning (TCS iON), work-life balance, and long-term stable career paths. Strong emphasis on ethical values and corporate social responsibility.",
    keyFacts: ["Highest market cap in Indian IT", "Presence in 150+ countries", "Leader in digital transformation services"],
    availableRoles: [
      { role: "Software Engineer", count: 450, contact: "careers.india@tcs.com" },
      { role: "Systems Analyst", count: 120, contact: "recruitment.support@tcs.com" },
      { role: "Data Scientist", count: 35, contact: "ai.hiring@tcs.com" }
    ]
  },
  {
    id: 2,
    name: "Infosys",
    industry: "IT Services",
    location: "Bangalore, India",
    ceo: "Salil Parekh",
    founded: "1981",
    description: "Infosys is a global leader in next-generation digital services and consulting. They enable clients in more than 50 countries to navigate their digital transformation.",
    culture: "Academic-like environment (Mysore Campus training), strong corporate governance, and focus on innovation through platforms like Panaya and Skava.",
    keyFacts: ["First Indian company to list on NASDAQ", "Zero carbon footprint goal", "Strong emphasis on employee upskilling"],
    availableRoles: [
      { role: "Product Developer", count: 200, contact: "talent.acquisition@infosys.com" },
      { role: "Cloud Architect", count: 50, contact: "digital.hiring@infosys.com" },
      { role: "UI/UX Designer", count: 25, contact: "experience.design@infosys.com" }
    ]
  },
  {
    id: 3,
    name: "Wipro",
    industry: "IT Services",
    location: "Bangalore, India",
    ceo: "Srini Pallia",
    founded: "1945",
    description: "Wipro Limited is a leading technology services and consulting company focused on building innovative solutions that address clients' most complex digital transformation needs.",
    culture: "Diverse and inclusive workplace, strong philanthropic roots (Azim Premji Foundation), and a focus on 'Spirit of Wipro' values.",
    keyFacts: ["Started as Western India Vegetable Products", "Global leader in sustainability", "Major focus on AI through Wipro ai360"],
    availableRoles: [
      { role: "Full Stack Developer", count: 180, contact: "campus.hiring@wipro.com" },
      { role: "Security Engineer", count: 40, contact: "cybersecurity.jobs@wipro.com" },
      { role: "Project Manager", count: 60, contact: "leadership.hiring@wipro.com" }
    ]
  },
  {
    id: 4,
    name: "Cognizant",
    industry: "IT Services",
    location: "Teaneck, NJ (India HQ: Chennai)",
    ceo: "Ravi Kumar S",
    founded: "1994",
    description: "Cognizant is an American multinational information technology services and consulting company. It is one of the fastest-growing Fortune 500 companies.",
    culture: "Diligence-driven, fast-paced environment with a focus on 'digital-first' mindset. Strong growth opportunities in emerging tech sectors.",
    keyFacts: ["Fortune 200 Company", "Specializes in Healthcare & Financial services", "Strong focus on offshore development model"],
    availableRoles: [
      { role: "Associate Engineer", count: 300, contact: "freshers.hiring@cognizant.com" },
      { role: "Quality Assurance", count: 150, contact: "qa.talent@cognizant.com" },
      { role: "Business Consultant", count: 80, contact: "strategy.jobs@cognizant.com" }
    ]
  },
  {
    id: 5,
    name: "HCL Technologies",
    industry: "IT Services",
    location: "Noida, India",
    ceo: "C Vijayakumar",
    founded: "1976",
    description: "HCLTech is a next-generation global technology company that helps enterprises reimagine their businesses for the digital age.",
    culture: " 'Ideapreneurship' culture where employees are encouraged to share and implement their ideas directly. Focus on engineering and R&D.",
    keyFacts: ["Strong R&D heritage", "Pioneer in modern computing", "Vibrant ecosystem for startups"],
    availableRoles: [
      { role: "Embedded Engineer", count: 120, contact: "engineering.hiring@hcl.com" },
      { role: "Network Architect", count: 45, contact: "infra.talent@hcl.com" },
      { role: "DevOps Engineer", count: 90, contact: "cloud.ops@hcl.com" }
    ]
  },
  {
    id: 6,
    name: "Capgemini",
    industry: "IT Consulting",
    location: "Paris, France (Massive India Presence)",
    ceo: "Aiman Ezzat",
    founded: "1967",
    description: "Capgemini is a global leader in partnering with companies to transform and manage their business by harnessing the power of technology.",
    culture: "Multicultural and entrepreneurial. Values flexibility, freedom of action, and trust. Strong focus on employee well-being.",
    keyFacts: ["Leader in Cloud & Edge computing", "Strong focus on Intelligent Industry", "People-centric transformation"],
    availableRoles: [
      { role: "SAP Consultant", count: 140, contact: "application.hiring@capgemini.com" },
      { role: "AI Specialist", count: 30, contact: "innovation.lab@capgemini.com" },
      { role: "Management Trainee", count: 100, contact: "graduate.program@capgemini.com" }
    ]
  },
  {
    id: 7,
    name: "Zoho",
    industry: "Software / SaaS",
    location: "Chennai, India",
    ceo: "Sridhar Vembu",
    founded: "1996",
    description: "Zoho Corporation is an Indian multinational technology company that makes web-based business tools. It is most known for the Zoho Office Suite.",
    culture: "Unique focus on 'Zoho Schools' (hiring without degrees), rural employment, and being a bootstrapped, private, and profitable company.",
    keyFacts: ["Privately held company", "100M+ users globally", "Strong focus on privacy and security"],
    availableRoles: [
      { role: "SaaS Sales Rep", count: 200, contact: "careers@zohocorp.com" },
      { role: "iOS/Android Developer", count: 60, contact: "mobile.hiring@zohocorp.com" },
      { role: "Member Technical Staff", count: 250, contact: "tech.hiring@zohocorp.com" }
    ]
  },
  {
    id: 8,
    name: "Accenture",
    industry: "Professional Services",
    location: "Dublin, Ireland (Global Operations)",
    ceo: "Julie Sweet",
    founded: "1989",
    description: "Accenture is a global professional services company with leading capabilities in digital, cloud, and security. They serve more than three-quarters of the Fortune Global 500.",
    culture: "Performance-oriented, continuous learning environment with a very strong focus on diversity and inclusion. High-stakes consulting environment.",
    keyFacts: ["World's largest consulting firm", "Presence in 120+ countries", "Leader in AI and Cloud adoption"],
    availableRoles: [
      { role: "Strategy Analyst", count: 150, contact: "consulting.careers@accenture.com" },
      { role: "Cybersecurity Lead", count: 40, contact: "security.hiring@accenture.com" },
      { role: "Digital Marketing", count: 70, contact: "advertising.jobs@accenture.com" }
    ]
  },
  {
    id: 9,
    name: "Amazon",
    industry: "E-commerce & Cloud",
    location: "Seattle, WA (Major India Operations)",
    ceo: "Andy Jassy",
    founded: "1994",
    description: "Amazon is a global technology leader focused on e-commerce, cloud computing (AWS), online advertising, and digital streaming.",
    culture: "Customer obsession and 'Day 1' philosophy. Fast-paced, high-ownership environment with Leadership Principles guiding all decisions.",
    keyFacts: ["World's most customer-centric company", "AWS is the market leader in cloud", "Pioneer in fast logistics and delivery"],
    availableRoles: [
      { role: "SDE-II", count: 110, contact: "aws.tech.hiring@amazon.com" },
      { role: "Operations Manager", count: 85, contact: "fulfillment.talent@amazon.com" },
      { role: "Applied Scientist", count: 35, contact: "science.jobs@amazon.com" }
    ]
  }
];

export default function Jobs() {
  const [activeTab, setActiveTab] = React.useState<'jobs' | 'companies'>('jobs');
  const [jobList, setJobList] = React.useState(initialJobs);
  const [selectedJob, setSelectedJob] = React.useState<JobDetail | null>(null);
  const [selectedCompany, setSelectedCompany] = React.useState<CompanySummary | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleApply = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setJobList(prev => prev.map(job => 
      job.id === id ? { ...job, status: 'Applied', date: 'Just now' } : job
    ));
    if (selectedJob?.id === id) {
      setSelectedJob(prev => prev ? { ...prev, status: 'Applied', date: 'Just now' } : null);
    }
  };

  const filteredJobs = jobList.filter(job => 
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCompanies = companyData.filter(company => 
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    company.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 relative pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-sans font-bold tracking-tight text-sleek-text-p uppercase italic">Career Hub</h2>
          <div className="flex gap-4 mt-2">
            <button 
              onClick={() => setActiveTab('jobs')}
              className={cn(
                "text-sm font-bold transition-all px-4 py-1 rounded-full",
                activeTab === 'jobs' ? "bg-sleek-accent text-sleek-bg" : "text-sleek-text-s/60 hover:text-white"
              )}
            >
              Opportunities
            </button>
            <button 
              onClick={() => setActiveTab('companies')}
              className={cn(
                "text-sm font-bold transition-all px-4 py-1 rounded-full",
                activeTab === 'companies' ? "bg-sleek-accent text-sleek-bg" : "text-sleek-text-s/60 hover:text-white"
              )}
            >
              Companies
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sleek-text-s/30" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'jobs' ? "Search roles..." : "Search companies..."}
              className="bg-sleek-panel rounded-full py-2 pl-10 pr-4 text-xs technical-border focus:outline-none text-sleek-text-p placeholder:text-sleek-text-s/20"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {activeTab === 'jobs' ? (
            <div className="bg-sleek-panel rounded-2xl technical-border overflow-hidden shadow-xl">
              <div className="divide-y divide-sleek-border">
                {filteredJobs.length > 0 ? filteredJobs.map((job) => (
                  <div 
                    key={job.id} 
                    onClick={() => setSelectedJob(job)}
                    className={cn(
                      "p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-all border-l-4",
                      selectedJob?.id === job.id ? "bg-white/10 border-sleek-accent" : "hover:bg-white/5 border-transparent"
                    )}
                  >
                    <div className="flex gap-5">
                      <div className="w-14 h-14 bg-sleek-bg/50 border border-white/5 rounded-2xl flex items-center justify-center text-sleek-accent flex-shrink-0">
                        <Building2 size={28} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold leading-tight text-white">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 text-xs text-sleek-text-s/60 font-medium">
                          <span className="flex items-center gap-1"><Building2 size={14} /> {job.company}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                          <span className="bg-sleek-bg text-sleek-accent px-2 rounded font-mono text-[9px] uppercase tracking-wider border border-sleek-accent/10">{job.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-6 border-t border-sleek-border md:border-none pt-4 md:pt-0">
                      <div className="text-right">
                        <div className={cn(
                          "text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg border shadow-sm",
                          job.status === 'Applied' && "text-sleek-accent border-sleek-accent/20 bg-sleek-accent/5",
                          job.status === 'In Review' && "text-orange-400 border-orange-400/20 bg-orange-400/5",
                          job.status === 'Assessment' && "text-indigo-400 border-indigo-400/20 bg-indigo-400/5",
                          job.status === 'Saved' && "text-sleek-text-s/40 border-white/5 bg-sleek-bg/30",
                        )}>
                          {job.status}
                        </div>
                        <p className="text-[10px] font-mono text-sleek-text-s/30 mt-1">{job.date}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="p-12 text-center text-sleek-text-s/40">No matching roles found.</div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCompanies.map((company) => (
                <motion.div 
                  layoutId={`company-${company.id}`}
                  key={company.id}
                  onClick={() => setSelectedCompany(company)}
                  className="bg-sleek-panel p-6 rounded-2xl technical-border cursor-pointer hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-sleek-bg rounded-xl flex items-center justify-center text-sleek-accent border border-white/5">
                      <Building2 size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white group-hover:text-sleek-accent transition-colors">{company.name}</h3>
                      <p className="text-[10px] font-mono text-sleek-text-s/60 italic uppercase">{company.industry}</p>
                    </div>
                  </div>
                  <p className="text-xs text-sleek-text-s line-clamp-2 leading-relaxed mb-4">{company.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-sleek-text-s/40 uppercase tracking-widest">{company.location}</span>
                    <ArrowRight size={14} className="text-sleek-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-sleek-accent text-sleek-bg p-6 rounded-3xl space-y-4 shadow-xl shadow-sleek-accent/5">
            <h3 className="font-bold flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-900" />
              Direct Company Insights
            </h3>
            <p className="text-xs text-sleek-bg/70">Access deep-dive profiles of top recruiters to tailor your interview answers.</p>
            <button 
              onClick={() => setActiveTab('companies')}
              className="w-full py-2 bg-sleek-bg text-sleek-accent rounded-xl text-sm font-bold hover:scale-105 transition-all shadow-md"
            >
              Analyze Companies
            </button>
          </div>

          <div className="bg-sleek-panel p-6 rounded-3xl technical-border space-y-6 shadow-lg">
            <h3 className="text-sm font-bold text-sleek-text-p uppercase tracking-widest text-[10px]">Hiring Status</h3>
            <div className="space-y-4">
               {companyData.slice(0, 4).map((c, i) => (
                 <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                   <div>
                     <p className="text-[11px] font-bold text-white">{c.name}</p>
                     <p className="text-[9px] text-sleek-text-s/40 uppercase font-mono">{c.industry}</p>
                   </div>
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Modal for Jobs */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-sleek-bg technical-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
                <header className="flex justify-between items-start">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 bg-sleek-panel rounded-2xl technical-border flex items-center justify-center text-sleek-accent">
                      <Building2 size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{selectedJob.title}</h3>
                      <p className="text-sleek-text-s flex items-center gap-2">
                        {selectedJob.company} • {selectedJob.location}
                      </p>
                      <p className="text-sleek-accent font-mono text-sm mt-1 italic">{selectedJob.salary}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedJob(null)}
                    className="p-2 hover:bg-white/5 rounded-full text-sleek-text-s/50 hover:text-white"
                  >
                    ×
                  </button>
                </header>

                <div className="space-y-6">
                  <section>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Description</h4>
                    <p className="text-sleek-text-p leading-relaxed text-sm">{selectedJob.description}</p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <section>
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Requirements</h4>
                      <ul className="space-y-2">
                        {selectedJob.requirements.map((req, i) => (
                          <li key={i} className="text-sm text-sleek-text-s flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-sleek-accent mt-1.5 shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section>
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Benefits</h4>
                      <ul className="space-y-2">
                        {selectedJob.benefits.map((ben, i) => (
                          <li key={i} className="text-sm text-sleek-text-s flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            {ben}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-sleek-panel border-t border-sleek-border flex gap-4">
                {selectedJob.status === 'Saved' ? (
                  <button 
                    onClick={(e) => handleApply(selectedJob.id, e)}
                    className="flex-1 py-4 bg-sleek-accent text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg"
                  >
                    <Send size={20} />
                    Submit Application
                  </button>
                ) : (
                  <div className="flex-1 py-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl font-bold flex items-center justify-center gap-2">
                    <CheckCircle size={20} />
                    Application Submitted
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detailed Modal for Company */}
      <AnimatePresence>
        {selectedCompany && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCompany(null)}
          >
            <motion.div 
              layoutId={`company-${selectedCompany.id}`}
              className="bg-sleek-bg technical-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
               <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
                <header className="flex justify-between items-start">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 bg-sleek-panel rounded-2xl technical-border flex items-center justify-center text-sleek-accent">
                      <Building2 size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{selectedCompany.name}</h3>
                      <p className="text-sleek-text-s/60 flex items-center gap-2 italic uppercase text-[10px] font-mono">
                        {selectedCompany.industry} • Founded {selectedCompany.founded}
                      </p>
                      <p className="text-sleek-accent font-bold text-xs mt-2 uppercase tracking-widest">CEO: {selectedCompany.ceo}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCompany(null)}
                    className="p-2 hover:bg-white/5 rounded-full text-sleek-text-s/50 hover:text-white"
                  >
                    ×
                  </button>
                </header>

                <div className="space-y-6">
                  <section>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">About</h4>
                    <p className="text-sleek-text-p leading-relaxed text-sm">{selectedCompany.description}</p>
                  </section>

                  <section className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mb-3 font-bold">Work Culture</h4>
                    <p className="text-sleek-text-s leading-relaxed italic text-sm">{selectedCompany.culture}</p>
                  </section>

                  <section>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Key Highlights</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {selectedCompany.keyFacts.map((fact, i) => (
                        <div key={i} className="p-3 bg-sleek-panel technical-border rounded-xl text-[10px] text-sleek-text-p flex items-center gap-2">
                           <CheckCircle size={12} className="text-emerald-400 shrink-0" />
                           {fact}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Available Roles & Recruitment</h4>
                    <div className="space-y-3">
                      {selectedCompany.availableRoles.map((role, i) => (
                        <div key={i} className="p-4 bg-white/5 technical-border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                          <div>
                            <p className="text-sm font-bold text-white group-hover:text-sleek-accent transition-colors">{role.role}</p>
                            <p className="text-[10px] text-sleek-text-s/40 font-mono mt-1 uppercase">ESTIMATED OPENINGS: {role.count}+</p>
                          </div>
                          <div className="flex items-center gap-2 bg-sleek-bg p-2 rounded-xl border border-white/5">
                            <Send size={14} className="text-sleek-accent" />
                            <a href={`mailto:${role.contact}`} className="text-[11px] font-medium text-sleek-text-s hover:text-white transition-colors">
                              {role.contact}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-sleek-accent mb-3 font-bold">Available Roles & Recruitment</h4>
                    <div className="space-y-3">
                      {selectedCompany.availableRoles.map((role, i) => (
                        <div key={i} className="p-4 bg-white/5 technical-border rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                          <div>
                            <p className="text-sm font-bold text-white group-hover:text-sleek-accent transition-colors">{role.role}</p>
                            <p className="text-[10px] text-sleek-text-s/40 font-mono mt-1 uppercase">ESTIMATED OPENINGS: {role.count}+</p>
                          </div>
                          <div className="flex items-center gap-2 bg-sleek-bg p-2 rounded-xl border border-white/5">
                            <Send size={14} className="text-sleek-accent" />
                            <a href={`mailto:${role.contact}`} className="text-[11px] font-medium text-sleek-text-s hover:text-white transition-colors">
                              {role.contact}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              <div className="p-6 bg-sleek-panel border-t border-sleek-border flex gap-4">
                 <button 
                  onClick={() => {
                    setSearchQuery(selectedCompany.name);
                    setActiveTab('jobs');
                    setSelectedCompany(null);
                  }}
                  className="flex-1 py-4 bg-sleek-accent text-sleek-bg rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg"
                 >
                   <Search size={20} />
                   View Open Roles
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

