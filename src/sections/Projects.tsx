import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks/useScrollProgress';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  outcome: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'TaskForge',
    description: 'Multi-tenant SaaS task manager with AI-powered priority scoring, smart scheduling, and automated workflow suggestions. Built for teams that need intelligent project management.',
    image: '/proj-taskforge.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'OpenAI', 'Multi-tenant'],
    category: 'SaaS Product',
    outcome: 'Reduced task management time by 40% for beta users',
  },
  {
    id: 2,
    title: 'DentalBot AI',
    description: 'WhatsApp AI chatbot system for dental clinics that handles appointment booking, reminders, patient queries, and follow-ups autonomously. Integrated with clinic management software.',
    image: '/proj-chatbot.jpg',
    tags: ['WhatsApp API', 'Node.js', 'OpenAI', 'n8n', 'MongoDB'],
    category: 'AI Automation',
    outcome: '80% reduction in front-desk call volume',
  },
  {
    id: 3,
    title: 'Quantum Automate',
    description: 'Enterprise workflow automation platform built with n8n. Visual workflow builder with AI-powered node suggestions, error recovery, and real-time execution monitoring.',
    image: '/proj-automation.jpg',
    tags: ['n8n', 'React', 'TypeScript', 'Docker', 'PostgreSQL'],
    category: 'Automation Platform',
    outcome: 'Automated 500+ business processes for clients',
  },
  {
    id: 4,
    title: 'Enterprise Analytics',
    description: 'AI-powered analytics dashboard for enterprise clients with predictive insights, automated reporting, and natural language query interface. Integrates with multiple data sources.',
    image: '/proj-saas.jpg',
    tags: ['Next.js', 'Python', 'TensorFlow', 'AWS', 'GraphQL'],
    category: 'AI Analytics',
    outcome: '15% improvement in decision-making speed',
  },
];

export default function Projects() {
  const { ref: sectionRef, isInView } = useInView(0.1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-deeper via-transparent to-dark-deeper z-10 pointer-events-none" />
      </div>

      <div className="relative z-20">
        {/* Section Header */}
        <div className="section-padding max-w-7xl mx-auto mb-12">
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">featured.work</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <motion.h2
              className="heading-lg text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Selected <span className="text-neon">Projects</span>
            </motion.h2>

            <motion.p
              className="body-text max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A collection of AI-powered products, automation systems, and full-stack
              applications I've built for clients and personal ventures.
            </motion.p>
          </div>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div ref={containerRef} className="relative h-[600px] lg:h-[700px]">
          <motion.div
            className="absolute top-0 left-0 h-full flex items-center gap-6 px-4 sm:px-6 lg:px-8"
            style={{ x }}
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                className="relative flex-shrink-0 w-[340px] sm:w-[400px] lg:w-[500px] h-[480px] lg:h-[560px]"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div
                  className={`
                    relative h-full glass-card overflow-hidden group
                    transition-all duration-500 cursor-pointer
                    ${hoveredProject === project.id ? 'border-neon/50 shadow-neon' : ''}
                  `}
                  style={{
                    transform: hoveredProject === project.id
                      ? 'perspective(1000px) rotateY(-5deg) rotateX(5deg) scale(1.02)'
                      : 'perspective(1000px) rotateY(0) rotateX(0) scale(1)',
                    transition: 'transform 0.5s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                >
                  {/* Image */}
                  <div className="relative h-48 lg:h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-deeper via-dark-deeper/50 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="code-tag text-xs">
                        {project.category}
                      </span>
                    </div>

                    {/* Link Icon */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-2 bg-neon/20 rounded-lg backdrop-blur-sm">
                        <ArrowUpRight className="w-4 h-4 text-neon" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 lg:p-6">
                    <h3 className="text-xl lg:text-2xl font-heading font-semibold text-white mb-2 group-hover:text-neon transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Outcome */}
                    <div className="flex items-center gap-2 mb-4 p-2 bg-neon-dim rounded-lg">
                      <ExternalLink className="w-3 h-3 text-neon flex-shrink-0" />
                      <span className="text-neon text-xs font-mono">
                        {project.outcome}
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono text-white/40 px-2 py-0.5 border border-dark-border rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at 50% 0%, rgba(0, 255, 65, 0.1), transparent 70%)',
                    }}
                  />
                </div>
              </motion.div>
            ))}

            {/* Spacer */}
            <div className="flex-shrink-0 w-8" />
          </motion.div>
        </div>

        {/* Scroll Hint */}
        <div className="section-padding max-w-7xl mx-auto mt-8">
          <motion.p
            className="text-center text-white/30 font-mono text-sm"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            ← Scroll to explore →
          </motion.p>
        </div>
      </div>
    </section>
  );
}
