import { motion } from 'motion/react';
import { Target, Lightbulb, Volume2, TrendingUp, MessageCircle } from 'lucide-react';

export function AISection() {
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full"
      >
        {/* Main AI Card */}
        <motion.div
          whileHover={{ 
            scale: 1.02,
            boxShadow: '0 30px 60px -12px rgba(255, 127, 0, 0.4)',
          }}
          className="interactive bg-gradient-to-br from-white/95 to-purple-50/95 backdrop-blur-sm p-12 rounded-3xl shadow-2xl border-t-8 border-[#FF7F00]"
        >
          <div className="text-center mb-10">
            <motion.div
              className="inline-block mb-6 relative"
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Glowing background circle */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#FFB300]/40 via-[#FF7F00]/40 to-[#9D4EDD]/40 blur-2xl" />
              </motion.div>
              
              {/* Main icon container */}
              <motion.div
                className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#FFB300] via-[#FF7F00] to-[#9D4EDD] p-1 shadow-2xl"
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-6xl relative overflow-hidden">
                  <motion.span
                    className="text-5xl"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <MessageCircle className="w-14 h-14 text-[#FF7F00]" strokeWidth={2.5} />
                  </motion.span>
                </div>
              </motion.div>
              
              {/* Orbiting particles */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <div className="w-4 h-4 rounded-full bg-[#FFB300] shadow-lg" />
              </motion.div>
              
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <div className="w-3 h-3 rounded-full bg-[#9D4EDD] shadow-lg" />
              </motion.div>
            </motion.div>
            
            <h2 className="text-5xl mb-4">
              <span className="text-[#FFB300]">Vaani</span>
              <span className="text-[#9D4EDD]"> Coach</span>
            </h2>
            <p className="text-xl text-[#301934]/80">Practice with expert guidance anytime</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/70 p-6 rounded-2xl border-l-4 border-[#FF7F00]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#FF7F00]/10 to-[#FF7F00]/5 rounded-xl">
                  <Target className="w-8 h-8 text-[#FF7F00]" />
                </div>
                <div>
                  <h3 className="text-2xl text-[#FF7F00] mb-3 font-semibold">Smart Feedback</h3>
                  <p className="text-[#301934]/70 leading-relaxed">
                    Get instant feedback on your communication style. Our system analyzes your tone, 
                    clarity, and confidence, then gives you specific tips to improve each response 
                    in every practice session.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/70 p-6 rounded-2xl border-l-4 border-[#9D4EDD]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#9D4EDD]/10 to-[#9D4EDD]/5 rounded-xl">
                  <Lightbulb className="w-8 h-8 text-[#9D4EDD]" />
                </div>
                <div>
                  <h3 className="text-2xl text-[#9D4EDD] mb-3 font-semibold">Built for You</h3>
                  <p className="text-[#301934]/70 leading-relaxed">
                    The platform learns what you need. Practice questions match your career path, 
                    scenarios adjust to your skill level, and difficulty increases as you improve. 
                    It's like having a coach who knows you.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/70 p-6 rounded-2xl border-l-4 border-[#FFB300]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#FFB300]/10 to-[#FFB300]/5 rounded-xl">
                  <Volume2 className="w-8 h-8 text-[#FFB300]" />
                </div>
                <div>
                  <h3 className="text-2xl text-[#FFB300] mb-3 font-semibold">Voice Practice</h3>
                  <p className="text-[#301934]/70 leading-relaxed">
                    Record yourself and get feedback on how you speak. We track your pace, 
                    filler words, and pronunciation so you can practice sounding clear and 
                    confident before the real conversation.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/70 p-6 rounded-2xl border-l-4 border-[#663399]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#663399]/10 to-[#663399]/5 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-[#663399]" />
                </div>
                <div>
                  <h3 className="text-2xl text-[#663399] mb-3 font-semibold">Track Your Progress</h3>
                  <p className="text-[#301934]/70 leading-relaxed">
                    See how you're improving with detailed reports. Track your growth in specific 
                    communication areas and interview types. Every session builds on the last.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="interactive px-10 py-4 bg-gradient-to-r from-[#FF7F00] via-[#FFB300] to-[#9D4EDD] text-white rounded-full shadow-lg text-lg"
            >
              Start Practicing
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}