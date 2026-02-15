import { motion } from 'motion/react';
import { MessageCircle, Mic } from 'lucide-react';

export function SkillsSection() {
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Communication Skills Box */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ 
            y: -15, 
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(255, 179, 0, 0.3)',
          }}
          className="interactive bg-white/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-l-8 border-[#FFB300]"
        >
          <motion.div
            className="mb-6 flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FFB300]/20 to-[#FF7F00]/10 rounded-2xl"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <MessageCircle className="w-12 h-12 text-[#FFB300]" strokeWidth={2} />
          </motion.div>
          <h2 className="text-4xl mb-6 text-[#FFB300]">Communication Skills</h2>
          <p className="text-lg text-[#301934]/80 mb-4 leading-relaxed">
            Develop powerful communication techniques that set you apart in professional environments. 
            Our comprehensive training covers verbal and non-verbal communication, active listening, 
            and effective presentation skills.
          </p>
          <ul className="space-y-3 text-[#301934]/70">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#FFB300] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Master clear and confident speaking</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#FFB300] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Enhance body language and presence</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#FFB300] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Build rapport with diverse audiences</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#FFB300] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Handle difficult conversations gracefully</span>
            </li>
          </ul>
        </motion.div>

        {/* Interview Mastery Box */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ 
            y: -15, 
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(157, 78, 221, 0.3)',
          }}
          className="interactive bg-white/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-r-8 border-[#9D4EDD]"
        >
          <motion.div
            className="mb-6 flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#9D4EDD]/20 to-[#663399]/10 rounded-2xl"
            whileHover={{ scale: 1.1, rotate: -5 }}
          >
            <Mic className="w-12 h-12 text-[#9D4EDD]" strokeWidth={2} />
          </motion.div>
          <h2 className="text-4xl mb-6 text-[#9D4EDD]">Interview Mastery</h2>
          <p className="text-lg text-[#301934]/80 mb-4 leading-relaxed">
            Perfect your interview performance with our expert-designed training program. Learn proven 
            strategies to answer tough questions, showcase your strengths, and leave lasting impressions 
            on interviewers.
          </p>
          <ul className="space-y-3 text-[#301934]/70">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#9D4EDD] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Structure compelling answers using STAR method</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#9D4EDD] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Navigate behavioral and technical questions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#9D4EDD] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Practice with AI-powered mock interviews</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-[#9D4EDD] rounded-full mt-2.5 flex-shrink-0"></span>
              <span>Receive personalized feedback and improvement tips</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}