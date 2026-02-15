import { motion } from 'motion/react';
import { Check, Coins } from 'lucide-react';

const packages = [
  {
    name: 'Foundation',
    subtitle: 'Perfect for Beginners',
    price: '₹299',
    period: '/month',
    credits: 100,
    gradient: 'from-[#9D4EDD] to-[#7209B7]',
    features: [
      '100 VaaniCredits/month',
      '5 Coach Sessions per month',
      'Basic Communication Practice',
      'Self Practice Mode',
      'Feedback on Speech',
      'Access to 10+ Practice Topics',
      'Email Support (48hr response)',
      'Community Access',
    ],
    popular: false,
  },
  {
    name: 'Mastery',
    subtitle: 'For Serious Learners',
    price: '₹699',
    period: '/month',
    credits: 300,
    gradient: 'from-[#9D4EDD] to-[#7209B7]',
    features: [
      '300 VaaniCredits/month',
      'Unlimited Coach Sessions',
      'All Communication Modes',
      'Mock Interview Practice',
      'Camera-Based Analysis',
      'Active Listening Training',
      'Detailed Performance Reports',
      'Access to All Topics',
      'Priority Email Support (24hr)',
      'Recording & Playback',
      '2 Human Coach Sessions/month',
      'WhatsApp Support',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    subtitle: 'Ultimate Professional Package',
    price: '₹1,299',
    period: '/month',
    credits: 1000,
    gradient: 'from-[#9D4EDD] to-[#7209B7]',
    features: [
      '1000 VaaniCredits/month',
      'Everything in Mastery Package',
      'Professional Interview Prep',
      'UPSC/IELTS Specialized Training',
      'Posture & Expression Analysis',
      'Body Language Coaching',
      'Personalized Mentor',
      'Weekly Progress Reports',
      'Unlimited Human Coach Sessions',
      'Direct Phone/Video Call Support',
      '1-on-1 Expert Sessions (Weekly)',
      'Certification on Completion',
      '24/7 Priority Support',
      'Lifetime Access to Resources',
    ],
    popular: false,
  },
];

export function PackagesSection() {
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl mb-4"
          >
            <span className="text-[#FFB300]">Choose Your</span>
            <span className="text-[#9D4EDD]"> Package</span>
          </motion.h2>
          <p className="text-xl text-[#301934]/70">
            Select the perfect plan to enhance your communication skills
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="interactive relative flex"
            >
              {/* Animated Border Light Effect */}
              <div className="absolute -inset-1 rounded-3xl overflow-hidden">
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: `conic-gradient(from var(--angle), 
                      transparent 0deg, 
                      transparent 70deg,
                      #FFB300 80deg,
                      #FFD700 90deg,
                      #FFB300 100deg,
                      transparent 110deg,
                      transparent 360deg)`,
                    padding: '3px',
                  }}
                  animate={{
                    '--angle': ['0deg', '360deg'],
                  } as any}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <div className="w-full h-full bg-transparent rounded-3xl" />
                </motion.div>
              </div>

              {/* Card Content */}
              <div
                className={`relative flex flex-col w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden ${
                  pkg.popular ? 'ring-4 ring-[#9D4EDD]' : ''
                }`}
                style={{
                  boxShadow: '0 0 30px rgba(255, 179, 0, 0.3), 0 0 60px rgba(157, 78, 221, 0.2)',
                }}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-[#9D4EDD] to-[#7209B7] text-white px-6 py-2 rounded-bl-2xl z-10">
                    <span className="text-sm font-bold">MOST POPULAR</span>
                  </div>
                )}

                {/* Package Header */}
                <div className={`bg-gradient-to-r ${pkg.gradient} p-8 text-white flex-shrink-0`}>
                  <h3 className="text-3xl mb-2">{pkg.name}</h3>
                  <p className="text-white/90 text-sm mb-4">{pkg.subtitle}</p>
                  
                  {/* Credits Badge */}
                  <div className="flex items-center gap-2 mb-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full w-fit">
                    <Coins className="w-5 h-5 text-[#FFB300]" />
                    <span className="text-lg font-bold">{pkg.credits} VaaniCredits</span>
                  </div>
                  
                  <div className="flex items-baseline">
                    <span className="text-5xl">{pkg.price}</span>
                    <span className="text-xl ml-2 text-white/80">{pkg.period}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="p-8 flex-grow flex flex-col">
                  <ul className="space-y-4 mb-8 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#FFB300] flex-shrink-0 mt-0.5" />
                        <span className="text-[#301934]/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`interactive w-full py-4 rounded-xl text-white bg-gradient-to-r ${pkg.gradient} shadow-lg hover:shadow-xl transition-all`}
                  >
                    Get Started
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-[#301934]/60">
            All packages include a 7-day money-back guarantee 💯
          </p>
          <p className="text-[#301934]/60 mt-2">
            Need a custom plan? <span className="text-[#9D4EDD] cursor-pointer interactive hover:underline">Contact us</span>
          </p>
          
          {/* Credits Info */}
          <div className="mt-8 bg-gradient-to-r from-[#FFB300]/10 to-[#9D4EDD]/10 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto border-2 border-[#FFB300]/30">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Coins className="w-6 h-6 text-[#FFB300]" />
              <h3 className="text-2xl">
                <span className="text-[#FFB300]">Vaani</span>
                <span className="text-[#9D4EDD]">Credits</span>
              </h3>
            </div>
            <p className="text-[#301934]/70 text-sm">
              Use VaaniCredits to unlock features, book coaching sessions, access premium content, and more! 
              Unused credits roll over to the next month. 💎
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}