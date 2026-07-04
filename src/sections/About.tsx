import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useScrollProgress';
import { Code, Brain, Zap, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: Code,
    title: 'Self-Taught Developer',
    description: 'Learned to code through building real projects. Every skill was acquired by solving actual problems, not just following tutorials.',
  },
  {
    icon: Brain,
    title: 'AI-First Mindset',
    description: 'I don\'t just use AI tools — I engineer AI products. From LLM integrations to autonomous agents, AI is at the core of everything I build.',
  },
  {
    icon: Zap,
    title: 'Automation Specialist',
    description: 'I design n8n workflows, WhatsApp chatbots, and business process automations that save hours of manual work every day.',
  },
  {
    icon: Rocket,
    title: 'Fast Execution',
    description: 'From concept to deployment in days, not months. I ship MVPs quickly and iterate based on real user feedback.',
  },
];

export default function About() {
  const { ref: sectionRef, isInView } = useInView(0.2);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #00FF41 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <div>
            {/* Section Label */}
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="h-px w-8 bg-neon" />
              <span className="text-neon font-mono text-sm">about.me</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              className="heading-lg text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              The Builder Behind
              <br />
              the <span className="text-neon">Code</span>
            </motion.h2>

            {/* Description */}
            <motion.div
              className="space-y-4 body-text mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p>
                I'm a self-taught AI Product Engineer and MERN Stack Developer who learned
                to code by building real products, not just following tutorials. My journey
                started with curiosity and was fueled by an obsession with turning ideas
                into working software.
              </p>
              <p>
                Today, I specialize in building AI-powered SaaS products, automating
                business workflows with n8n, and creating intelligent WhatsApp chatbots
                that handle real customer interactions. I work with startups and SMBs who
                need someone who can move fast and think end-to-end.
              </p>
              <p>
                When I'm not shipping code, I'm exploring the latest in AI — from LLM
                integrations to autonomous agents — always looking for the next tool or
                technique that can give my clients a competitive edge.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {[
                { value: '15+', label: 'Projects Shipped' },
                { value: '8+', label: 'AI Integrations' },
                { value: '99%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl lg:text-3xl font-heading font-bold text-neon">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 font-mono mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual + Highlights */}
          <div className="space-y-4">
            {/* Profile Image */}
            <motion.div
              className="relative mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-neon/20 rounded-2xl blur-3xl" />
                
                {/* Image container */}
                <div className="relative glass-card p-2 overflow-hidden">
                  <img
                    src="/profile-avatar.jpg"
                    alt="AI Developer Profile"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  
                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neon rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neon rounded-br-xl" />
                </div>
              </div>
            </motion.div>

            {/* Highlight Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="glass-card-hover p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <item.icon className="w-6 h-6 text-neon mb-3" />
                  <h3 className="text-white font-medium text-sm mb-1">{item.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
