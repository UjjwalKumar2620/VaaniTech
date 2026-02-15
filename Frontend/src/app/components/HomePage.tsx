import { motion } from 'motion/react';

interface HomePageProps {
  onStartPractice: () => void;
}

export function HomePage({ onStartPractice }: HomePageProps) {
  const scrollToSkills = () => {
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
      {/* Hero Section - Centered */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.h1
          className="text-7xl md:text-9xl mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="inline-block text-[#FFB300]">V</span>
          <span className="inline-block text-[#FFB300]">a</span>
          <span className="inline-block text-[#FFB300]">a</span>
          <span className="inline-block text-[#FFB300]">n</span>
          <span className="inline-block text-[#FFB300]">i</span>
          <span className="inline-block text-[#9D4EDD]">T</span>
          <span className="inline-block text-[#9D4EDD]">e</span>
          <span className="inline-block text-[#9D4EDD]">c</span>
          <span className="inline-block text-[#9D4EDD]">h</span>
        </motion.h1>

        <motion.p
          className="text-2xl md:text-4xl text-[#301934] mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Master Your Interview & Communication Skills
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-6 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            whileHover={{ y: -8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartPractice}
            className="interactive px-10 py-5 bg-gradient-to-r from-[#FF7F00] to-[#FFB300] text-white text-lg rounded-full shadow-lg hover:shadow-2xl transition-all"
          >
            Start Practice
          </motion.button>
          <motion.button
            whileHover={{ y: -8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToSkills}
            className="interactive px-10 py-5 bg-white text-[#301934] text-lg rounded-full shadow-lg hover:shadow-2xl transition-all border-2 border-[#9D4EDD]"
          >
            About VaaniTech
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}