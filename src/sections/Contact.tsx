import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useInView } from '@/hooks/useScrollProgress';
import { useMousePosition } from '@/hooks/useMousePosition';
import ParticleField from '@/components/three/ParticleField';
import {
  Send,
  Github,
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Loader2,
} from 'lucide-react';

export default function Contact() {
  const { ref: sectionRef, isInView } = useInView(0.15);
  const mousePosition = useMousePosition();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={[1, 1.5]}
        >
          <ParticleField
            count={100}
            mousePosition={{
              x: mousePosition.normalizedX,
              y: mousePosition.normalizedY,
            }}
          />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper/80 via-transparent to-dark-deeper/80 z-[1]" />

      <div className="relative z-10 section-padding max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">send.signal</span>
            <div className="h-px w-8 bg-neon" />
          </motion.div>

          <motion.h2
            className="heading-lg text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let's Build <span className="text-neon">Together</span>
          </motion.h2>

          <motion.p
            className="body-text max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Have a project in mind? Let's discuss how AI and automation
            can transform your business.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div>
              <h3 className="text-white font-heading font-semibold text-xl mb-4">
                Contact Info
              </h3>
              <p className="text-white/50 text-sm mb-6">
                I'm currently available for freelance projects and consulting.
                Typical response time is under 24 hours.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'birleakshat0@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'Remote / Worldwide' },
                { icon: Clock, label: 'Availability', value: 'Mon - Fri, 9AM - 6PM UTC' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="p-2.5 rounded-lg bg-neon-dim border border-neon/20">
                    <item.icon className="w-4 h-4 text-neon" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs font-mono">{item.label}</div>
                    <div className="text-white text-sm">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white/60 text-sm font-mono mb-4">Social Links</h4>
              <div className="flex gap-3">
                {[
                  { icon: Github, label: 'GitHub', href: 'https://github.com/akshatzzG' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/akshat-birle-1b8758255/' },
                  { icon: Twitter, label: 'Twitter', href: 'https://x.com/AkshatBirle' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="
                      p-3 rounded-lg glass-card
                      text-white/50 hover:text-neon hover:border-neon/50
                      transition-all duration-300
                    "
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Status */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-neon" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-neon animate-ping" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Available for projects</div>
                  <div className="text-white/40 text-xs">Accepting new clients</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {isSubmitted ? (
              <motion.div
                className="glass-card p-8 lg:p-12 text-center h-full flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-neon/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-neon" />
                </div>
                <h3 className="text-2xl font-heading font-semibold text-white mb-2">
                  Signal Transmitted!
                </h3>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-6 lg:p-8 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="relative">
                    <label
                      className={`
                        absolute left-0 transition-all duration-300 font-mono text-xs
                        ${focusedField === 'name' || formState.name
                          ? '-top-5 text-neon text-xs'
                          : 'top-3 text-white/40'
                        }
                      `}
                    >
                      $ name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="
                        w-full bg-transparent border-b border-dark-border
                        py-3 text-white outline-none
                        focus:border-neon transition-colors duration-300
                      "
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <label
                      className={`
                        absolute left-0 transition-all duration-300 font-mono text-xs
                        ${focusedField === 'email' || formState.email
                          ? '-top-5 text-neon text-xs'
                          : 'top-3 text-white/40'
                        }
                      `}
                    >
                      $ email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="
                        w-full bg-transparent border-b border-dark-border
                        py-3 text-white outline-none
                        focus:border-neon transition-colors duration-300
                      "
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div className="relative">
                  <label
                    className={`
                      absolute left-0 transition-all duration-300 font-mono text-xs
                      ${focusedField === 'message' || formState.message
                        ? '-top-5 text-neon text-xs'
                        : 'top-3 text-white/40'
                      }
                    `}
                  >
                    $ message
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={5}
                    className="
                      w-full bg-transparent border-b border-dark-border
                      py-3 text-white outline-none resize-none
                      focus:border-neon transition-colors duration-300
                    "
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    w-full py-4 px-6 font-mono text-sm font-semibold
                    bg-neon text-dark-deeper
                    hover:shadow-neon-lg disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-300 rounded-lg
                    flex items-center justify-center gap-2
                  "
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      ./transmit_signal.sh
                    </>
                  )}
                </button>

                <p className="text-center text-white/30 text-xs font-mono">
                  All fields are required. Encrypted transmission.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
