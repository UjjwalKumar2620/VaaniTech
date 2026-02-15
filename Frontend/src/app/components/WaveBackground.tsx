import { motion } from 'motion/react';

export function WaveBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-orange-50 via-purple-50 to-violet-100">
      {/* Orange Wave */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,400 C320,300 420,500 720,400 C1020,300 1120,500 1440,400 L1440,800 L0,800 Z"
            fill="#FF7F00"
            opacity="0.3"
            animate={{
              d: [
                "M0,400 C320,300 420,500 720,400 C1020,300 1120,500 1440,400 L1440,800 L0,800 Z",
                "M0,450 C320,350 420,550 720,450 C1020,350 1120,550 1440,450 L1440,800 L0,800 Z",
                "M0,400 C320,300 420,500 720,400 C1020,300 1120,500 1440,400 L1440,800 L0,800 Z",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>

      {/* Deep Purple Wave */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, -40, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,500 C360,400 480,600 840,500 C1200,400 1320,600 1440,500 L1440,800 L0,800 Z"
            fill="#301934"
            opacity="0.3"
            animate={{
              d: [
                "M0,500 C360,400 480,600 840,500 C1200,400 1320,600 1440,500 L1440,800 L0,800 Z",
                "M0,550 C360,450 480,650 840,550 C1200,450 1320,650 1440,550 L1440,800 L0,800 Z",
                "M0,500 C360,400 480,600 840,500 C1200,400 1320,600 1440,500 L1440,800 L0,800 Z",
              ],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>

      {/* Violet Purple Wave */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,600 C300,530 600,670 900,600 C1200,530 1350,670 1440,600 L1440,800 L0,800 Z"
            fill="#9D4EDD"
            opacity="0.3"
            animate={{
              d: [
                "M0,600 C300,530 600,670 900,600 C1200,530 1350,670 1440,600 L1440,800 L0,800 Z",
                "M0,640 C300,570 600,710 900,640 C1200,570 1350,710 1440,640 L1440,800 L0,800 Z",
                "M0,600 C300,530 600,670 900,600 C1200,530 1350,670 1440,600 L1440,800 L0,800 Z",
              ],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
