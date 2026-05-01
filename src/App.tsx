import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Coding from './pages/Coding';
import Interviews from './pages/Interviews';
import Jobs from './pages/Jobs';
import Portfolio from './pages/Portfolio';
import Login from './pages/Login';
import { motion, AnimatePresence } from 'motion/react';
import { getCurrentUser } from './services/authService';

export default function App() {
  const [user, setUser] = React.useState(getCurrentUser());

  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-sleek-bg text-sleek-text-p">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
              <Route path="/practice" element={<PageWrapper><Practice /></PageWrapper>} />
              <Route path="/interviews" element={<PageWrapper><Interviews /></PageWrapper>} />
              <Route path="/coding" element={<PageWrapper><Coding /></PageWrapper>} />
              <Route path="/jobs" element={<PageWrapper><Jobs /></PageWrapper>} />
              <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </BrowserRouter>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
