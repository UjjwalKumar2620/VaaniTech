import { motion } from 'motion/react';
import { CustomCursor } from './CustomCursor';
import { WaveBackground } from './WaveBackground';
import { getGoogleLoginUrl } from '../services/api';

interface SignupProps {
  onSignup: () => void;
  onBack: () => void;
  onLogin: () => void;
}

export function Signup({ onSignup, onBack, onLogin }: SignupProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup();
  };

  return (
    <div className="size-full overflow-y-auto cursor-none">
      <CustomCursor />
      <WaveBackground />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl"
          >
            <button
              onClick={onBack}
              className="interactive text-[#301934]/70 mb-6 flex items-center gap-2 hover:text-[#301934] transition-colors"
            >
              ← Back to Home
            </button>

            <div className="text-center mb-8">
              <h2 className="text-4xl mb-2">
                <span className="text-[#FFB300]">Vaani</span>
                <span className="text-[#9D4EDD]">Tech</span>
              </h2>
              <p className="text-[#301934]/70">Create your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[#301934] mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="Create a password"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Confirm Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="Confirm your password"
                />
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" required className="mt-1" />
                <label className="text-sm text-[#301934]/70">
                  I agree to the Terms of Service and Privacy Policy
                </label>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="interactive w-full px-6 py-3 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-lg shadow-lg text-lg"
              >
                Sign Up
              </motion.button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-[#301934]/20"></div>
              <span className="text-[#301934]/50 text-sm">OR</span>
              <div className="flex-1 h-px bg-[#301934]/20"></div>
            </div>

            {/* Google Signup Button */}
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={getGoogleLoginUrl()}
              className="interactive w-full px-6 py-3 bg-white border-2 border-[#301934]/20 text-[#301934] rounded-lg shadow-lg flex items-center justify-center gap-3 hover:border-[#FFB300] transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Continue with Google</span>
            </motion.a>

            <div className="mt-6 text-center text-[#301934]/70">
              Already have an account?{' '}
              <button onClick={onLogin} className="text-[#9D4EDD] hover:underline">
                Login
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}