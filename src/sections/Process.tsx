import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useScrollProgress';
import {
  Search,
  Hammer,
  Cpu,
  Rocket,
  ArrowRight,
} from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Discover',
    subtitle: 'Understanding the problem',
    description: 'I start by deeply understanding your business, users, and goals. Through research and discovery calls, I identify the core problems that AI and automation can solve.',
    tasks: ['Requirements gathering', 'User research', 'Tech feasibility', 'Scope definition'],
    color: '#00FF41',
  },
  {
    id: 2,
    icon: Hammer,
    title: 'Build',
    subtitle: 'Engineering the solution',
    description: 'Rapid development with MERN stack, integrating AI APIs, and building robust backend systems. I focus on clean architecture and scalable code from day one.',
    tasks: ['Architecture design', 'Frontend development', 'API integration', 'AI feature implementation'],
    color: '#00D4FF',
  },
  {
    id: 3,
    icon: Cpu,
    title: 'Automate',
    subtitle: 'Connecting the workflow',
    description: 'Setting up n8n workflows, WhatsApp automation, and connecting all your tools. The system runs itself — you focus on growing your business.',
    tasks: ['Workflow design', 'n8n integration', 'Chatbot training', 'Process automation'],
    color: '#A855F7',
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Deliver',
    subtitle: 'Shipping to production',
    description: 'Deployment, testing, and handoff. I ensure everything works perfectly and train your team to manage the system. Continuous support included.',
    tasks: ['Testing & QA', 'Deployment', 'Documentation', 'Team training'],
    color: '#F59E0B',
  },
];

export default function Process() {
  const { ref: sectionRef, isInView } = useInView(0.15);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper overflow-hidden"
    >
      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">how.i.work</span>
            <div className="h-px w-8 bg-neon" />
          </motion.div>

          <motion.h2
            className="heading-lg text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            From Idea to <span className="text-neon">Deployment</span>
          </motion.h2>

          <motion.p
            className="body-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A proven 4-step process that takes your project from concept to
            production — fast, efficient, and built to scale.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-px">
            <motion.div
              className="h-full bg-gradient-to-r from-neon via-dark-border to-neon"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {/* Steps */}
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              >
                {/* Step Number - Desktop Line Node */}
                <div className="hidden lg:flex justify-center mb-8">
                  <motion.div
                    className="relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-dark-deeper"
                    style={{ borderColor: step.color }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.15, type: 'spring' }}
                  >
                    <span className="font-mono text-sm font-bold" style={{ color: step.color }}>
                      {String(step.id).padStart(2, '0')}
                    </span>
                  </motion.div>
                </div>

                {/* Card */}
                <div className="glass-card p-6 group hover:border-neon/30 transition-all duration-300">
                  {/* Mobile Step Number */}
                  <div className="lg:hidden flex items-center gap-3 mb-4">
                    <div
                      className="w-8 h-8 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: step.color }}
                    >
                      <span className="font-mono text-xs font-bold" style={{ color: step.color }}>
                        {String(step.id).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="h-px flex-1 bg-dark-border" />
                  </div>

                  {/* Icon */}
                  <div
                    className="inline-flex p-3 rounded-xl mb-4"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <step.icon className="w-5 h-5" style={{ color: step.color }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-heading font-semibold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-mono mb-3" style={{ color: step.color }}>
                    {step.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Tasks */}
                  <ul className="space-y-1.5">
                    {step.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-center gap-2 text-xs text-white/40"
                      >
                        <ArrowRight className="w-3 h-3 flex-shrink-0" style={{ color: step.color }} />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow - Mobile */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <ArrowRight className="w-5 h-5 text-dark-border rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-4 glass-card px-6 py-4">
            <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            <span className="text-white/70 text-sm">
              Average project delivery: <span className="text-neon font-mono">2-4 weeks</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
