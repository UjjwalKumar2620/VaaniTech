import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Coins, LogOut, MessageCircle, Users, Mic, Briefcase, TrendingUp, X, Video } from 'lucide-react';
import { CustomCursor } from './CustomCursor';
import { AIChatbot } from './AIChatbot';
import { CommonCommunication } from './CommonCommunication';
import { InterviewCommunication } from './InterviewCommunication';
import { ProfessionalCommunication } from './ProfessionalCommunication';
import { MediaRecorderComponent } from './MediaRecorder';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState('ai-chatbot');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [credits, setCredits] = useState(250); // Starting credits
  const DAILY_CREDITS = 15;

  // Simulate daily credit earning
  useEffect(() => {
    const lastLogin = localStorage.getItem('lastLogin');
    const today = new Date().toDateString();

    if (lastLogin !== today) {
      setCredits(prev => prev + DAILY_CREDITS);
      localStorage.setItem('lastLogin', today);
    }
  }, []);

  return (
    <div className="size-full overflow-hidden cursor-none bg-gradient-to-br from-[#9D4EDD] via-[#663399] to-[#301934]">
      <CustomCursor />

      <div className="flex h-screen">
        {/* Sidebar */}
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: sidebarOpen ? 0 : -320 }}
          transition={{ duration: 0.3 }}
          className="w-80 bg-white text-[#301934] p-6 flex flex-col shadow-2xl relative z-20"
        >
          {/* Close Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(false)}
            className="interactive absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#301934] hover:bg-[#301934]/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <div className="mb-8">
            <h1 className="text-3xl mb-2">
              <span className="text-[#FFB300]">Vaani</span>
              <span className="text-[#9D4EDD]">Tech</span>
            </h1>
            <p className="text-[#301934]/60 text-sm">Welcome back!</p>
          </div>

          {/* VaaniCredits Display */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 bg-gradient-to-br from-[#FFB300] to-[#FF7F00] rounded-2xl p-5 shadow-lg relative overflow-hidden"
          >
            {/* Animated background effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-5 h-5 text-white" />
                <span className="text-white/90 text-sm font-medium">Your Balance</span>
              </div>
              <div className="text-4xl text-white mb-3">
                {credits.toLocaleString()}
              </div>
              <div className="text-xs text-white/80">
                <span className="text-[#301934]">VaaniCredits</span>
              </div>

              {/* Daily Bonus Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 pt-4 border-t border-white/30 flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4 text-white" />
                <span className="text-white/90 text-xs">
                  +{DAILY_CREDITS} Daily Bonus Credits
                </span>
              </motion.div>
            </div>
          </motion.div>

          <nav className="flex-1 space-y-2">
            <motion.button
              whileHover={{ x: 10, scale: 1.02 }}
              onClick={() => setActiveSection('ai-chatbot')}
              className={`interactive w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === 'ai-chatbot'
                ? 'bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white shadow-lg'
                : 'bg-[#301934]/5 hover:bg-[#301934]/10 text-[#301934]'
                }`}
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5" />
                <span>Coach Chat</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ x: 10, scale: 1.02 }}
              onClick={() => setActiveSection('common-communication')}
              className={`interactive w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === 'common-communication'
                ? 'bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white shadow-lg'
                : 'bg-[#301934]/5 hover:bg-[#301934]/10 text-[#301934]'
                }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5" />
                <span>Common Communication</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ x: 10, scale: 1.02 }}
              onClick={() => setActiveSection('interview-communication')}
              className={`interactive w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === 'interview-communication'
                ? 'bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white shadow-lg'
                : 'bg-[#301934]/5 hover:bg-[#301934]/10 text-[#301934]'
                }`}
            >
              <div className="flex items-center gap-3">
                <Mic className="w-5 h-5" />
                <span>Interview Communication</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ x: 10, scale: 1.02 }}
              onClick={() => setActiveSection('professional-communication')}
              className={`interactive w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === 'professional-communication'
                ? 'bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white shadow-lg'
                : 'bg-[#301934]/5 hover:bg-[#301934]/10 text-[#301934]'
                }`}
            >
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5" />
                <span>Professional Communication</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ x: 10, scale: 1.02 }}
              onClick={() => setActiveSection('media-recorder')}
              className={`interactive w-full text-left px-4 py-3 rounded-lg transition-all ${activeSection === 'media-recorder'
                ? 'bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white shadow-lg'
                : 'bg-[#301934]/5 hover:bg-[#301934]/10 text-[#301934]'
                }`}
            >
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5" />
                <span>Media Recorder</span>
              </div>
            </motion.button>
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className="interactive w-full px-4 py-3 bg-red-500/80 hover:bg-red-500 text-white rounded-lg transition-all mt-4 flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </motion.button>
        </motion.div>

        {/* Hamburger Menu Button (when sidebar is closed) */}
        {!sidebarOpen && (
          <motion.button
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSidebarOpen(true)}
            className="interactive fixed top-6 left-6 z-30 w-14 h-14 bg-white rounded-xl shadow-2xl flex flex-col items-center justify-center gap-1.5 hover:bg-[#FFB300] transition-colors group"
          >
            <span className="w-7 h-0.5 bg-[#301934] group-hover:bg-white transition-colors" />
            <span className="w-7 h-0.5 bg-[#301934] group-hover:bg-white transition-colors" />
            <span className="w-7 h-0.5 bg-[#301934] group-hover:bg-white transition-colors" />
          </motion.button>
        )}

        {/* Main Content */}
        <motion.div
          initial={{ marginLeft: 0 }}
          animate={{ marginLeft: sidebarOpen ? 0 : -320 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto p-8"
        >
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="h-full"
          >
            {activeSection === 'ai-chatbot' && <AIChatbot />}
            {activeSection === 'common-communication' && <CommonCommunication />}
            {activeSection === 'interview-communication' && <InterviewCommunication />}
            {activeSection === 'professional-communication' && <ProfessionalCommunication />}
            {activeSection === 'media-recorder' && <MediaRecorderComponent />}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}