import { motion } from 'motion/react';
import { MapPin, Mail, Phone, Clock, Instagram, Facebook } from 'lucide-react';

export function ContactSection() {
  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full"
      >
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4">
            <span className="text-[#FFB300]">Get in</span>
            <span className="text-[#9D4EDD]"> Touch</span>
          </h2>
          <p className="text-xl text-[#301934]/70">We'd love to hear from you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            whileHover={{ y: -10 }}
            className="interactive bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-3xl text-[#FF7F00] mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl"><MapPin /></div>
                <div>
                  <h4 className="text-lg text-[#301934] mb-1">Address</h4>
                  <p className="text-[#301934]/70">
                    HaloTechnology, First Floor 117<br />
                    Opposite Sam Surya Hotel, Block J<br />
                    Rajouri Garden Extension<br />
                    New Delhi, Delhi 110027, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl"><Mail /></div>
                <div>
                  <h4 className="text-lg text-[#301934] mb-1">Email</h4>
                  <p className="text-[#301934]/70">info@vaanitech.com</p>
                  <p className="text-[#301934]/70">support@vaanitech.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl"><Phone /></div>
                <div>
                  <h4 className="text-lg text-[#301934] mb-1">Phone</h4>
                  <p className="text-[#301934]/70">+91 8732457710</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl"><Clock /></div>
                <div>
                  <h4 className="text-lg text-[#301934] mb-1">Business Hours</h4>
                  <p className="text-[#301934]/70">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-[#301934]/70">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="text-[#301934]/70">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            whileHover={{ y: -10 }}
            className="interactive bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-3xl text-[#9D4EDD] mb-6">Send us a Message</h3>
            
            <form className="space-y-4">
              <div>
                <label className="block text-[#301934] mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-[#301934] mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#FFB300]/30 focus:border-[#FFB300] outline-none transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="interactive w-full px-6 py-3 bg-gradient-to-r from-[#FF7F00] to-[#9D4EDD] text-white rounded-lg shadow-lg"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-[#301934]/70"
        >
          <p className="text-lg mb-4">Follow us on social media</p>
          <div className="flex justify-center gap-6 text-3xl">
            <motion.a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="interactive cursor-pointer text-[#E4405F]"
              aria-label="Instagram"
            >
              <Instagram size={32} />
            </motion.a>
            <motion.a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="interactive cursor-pointer text-[#1877F2]"
              aria-label="Facebook"
            >
              <Facebook size={32} />
            </motion.a>
          </div>
          <p className="mt-8 text-sm">© 2026 VaaniTech. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}