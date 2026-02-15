import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Force hide system cursor
    document.documentElement.style.cursor = 'none';
    document.body.style.cursor = 'none';
    
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.classList.contains('interactive') ||
        target.closest('.interactive') !== null;
      
      setIsHovering(isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 10,
          y: mousePosition.y - 10,
          scale: isClicking ? 0.6 : isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: isClicking ? 800 : 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <motion.div 
          className="w-5 h-5 bg-white rounded-full"
          animate={{
            boxShadow: isClicking 
              ? '0 0 20px rgba(255, 179, 0, 0.9), 0 0 30px rgba(157, 78, 221, 0.7)'
              : '0 0 0px rgba(255, 255, 255, 0)',
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      {/* Outer ring - Orange */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - (isHovering ? 35 : 20),
          y: mousePosition.y - (isHovering ? 35 : 20),
          scale: isClicking ? 1.4 : 1,
          rotate: isClicking ? 180 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: isClicking ? 400 : 200,
          damping: 20,
          mass: 0.8,
        }}
      >
        <motion.div 
          className="border-2 border-[#FF7F00] rounded-full"
          animate={{
            width: isHovering ? 70 : 40,
            height: isHovering ? 70 : 40,
            opacity: isClicking ? 0.8 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        />
      </motion.div>

      {/* Middle ring - Deep Purple */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - (isHovering ? 28 : 15),
          y: mousePosition.y - (isHovering ? 28 : 15),
          scale: isClicking ? 0.7 : 1,
          rotate: isClicking ? -180 : isHovering ? 180 : mousePosition.x * 0.1,
        }}
        transition={{
          type: 'spring',
          stiffness: isClicking ? 500 : 300,
          damping: 25,
          mass: 0.6,
        }}
      >
        <motion.div 
          className="border-2 border-[#301934] rounded-full opacity-60"
          animate={{
            width: isHovering ? 56 : 30,
            height: isHovering ? 56 : 30,
            opacity: isClicking ? 0.9 : 0.6,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
          }}
        />
      </motion.div>

      {/* Violet trailing particle */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: isClicking ? 2.5 : isHovering ? 2 : 1,
          opacity: isClicking ? 0.8 : 0.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
          mass: 1,
        }}
      >
        <motion.div 
          className="w-3 h-3 bg-[#9D4EDD] rounded-full"
          animate={{
            boxShadow: isClicking 
              ? '0 0 15px rgba(157, 78, 221, 0.9)'
              : '0 0 0px rgba(157, 78, 221, 0)',
          }}
        />
      </motion.div>

      {/* Additional orange particle */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isClicking ? 2 : isHovering ? 1.5 : 1,
          opacity: isClicking ? 0.7 : 0.4,
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 12,
          mass: 1.2,
        }}
      >
        <motion.div 
          className="w-2 h-2 bg-[#FFB300] rounded-full"
          animate={{
            boxShadow: isClicking 
              ? '0 0 12px rgba(255, 179, 0, 0.9)'
              : '0 0 0px rgba(255, 179, 0, 0)',
          }}
        />
      </motion.div>

      {/* Click ripple effect */}
      {isClicking && (
        <motion.div
          className="fixed pointer-events-none z-[9998]"
          initial={{ opacity: 0.7, scale: 0 }}
          animate={{
            x: mousePosition.x - 40,
            y: mousePosition.y - 40,
            opacity: 0,
            scale: 2,
          }}
          transition={{
            duration: 0.4,
            ease: 'easeOut',
          }}
        >
          <div className="w-[80px] h-[80px] border-2 border-[#FFB300] rounded-full" />
        </motion.div>
      )}

      {/* Expanding circle on hover */}
      {isHovering && (
        <motion.div
          className="fixed pointer-events-none z-[9998]"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            x: mousePosition.x - 50,
            y: mousePosition.y - 50,
            opacity: 0.3,
            scale: 1,
          }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 20,
          }}
        >
          <div className="w-[100px] h-[100px] border border-[#9D4EDD] rounded-full" />
        </motion.div>
      )}
    </>
  );
}
