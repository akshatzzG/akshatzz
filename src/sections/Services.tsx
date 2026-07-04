import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useScrollProgress';
import type { LucideIcon } from 'lucide-react';
import {
  MessageSquare,
  Workflow,
  Code2,
  Bot,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface Service {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  price: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: MessageSquare,
    title: 'WhatsApp AI Chatbots',
    description: 'Intelligent chatbots that handle customer service, bookings, FAQs, and sales conversations 24/7 on WhatsApp.',
    features: [
      'Natural language understanding',
      'Appointment scheduling',
      'Order tracking & support',
      'CRM integration',
      'Multi-language support',
    ],
    price: 'From $500',
  },
  {
    id: 2,
    icon: Workflow,
    title: 'AI Workflow Automation',
    description: 'End-to-end business process automation using n8n, connecting your tools and eliminating repetitive tasks.',
    features: [
      'Visual workflow design',
      'API integrations',
      'Data transformation',
      'Error handling & retries',
      'Real-time monitoring',
    ],
    price: 'From $800',
  },
  {
    id: 3,
    icon: Code2,
    title: 'MERN Stack Development',
    description: 'Full-stack web applications built with MongoDB, Express, React, and Node.js. Scalable, secure, and fast.',
    features: [
      'Custom web applications',
      'RESTful & GraphQL APIs',
      'Database architecture',
      'Authentication & security',
      'Deployment & DevOps',
    ],
    price: 'From $1,500',
  },
  {
    id: 4,
    icon: Bot,
    title: 'AI SaaS Products',
    description: 'AI-powered SaaS products from concept to launch. LLM integrations, intelligent features, and scalable architecture.',
    features: [
      'LLM integration (GPT-4, Claude)',
      'AI feature development',
      'Multi-tenant architecture',
      'Stripe billing integration',
      'SaaS dashboard & analytics',
    ],
    price: 'From $2,500',
  },
];

export default function Services() {
  const { ref: sectionRef, isInView } = useInView(0.15);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">services.offer</span>
            <div className="h-px w-8 bg-neon" />
          </motion.div>

          <motion.h2
            className="heading-lg text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            What I <span className="text-neon">Build</span>
          </motion.h2>

          <motion.p
            className="body-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Specialized services for startups and SMBs looking to leverage
            AI and automation to scale their operations.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const ServiceIcon = service.icon;
            return (
              <motion.div
                key={service.id}
                className={`
                  relative glass-card p-6 lg:p-8 group cursor-pointer
                  transition-all duration-500
                  ${hoveredService === service.id ? 'border-neon/50 shadow-neon' : ''}
                `}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                whileHover={{ y: -4 }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className={`
                    inline-flex p-3 rounded-xl transition-all duration-300
                    ${hoveredService === service.id
                      ? 'bg-neon/20 shadow-neon'
                      : 'bg-dark-card'
                    }
                  `}>
                    <ServiceIcon className="w-6 h-6 text-neon" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-heading font-semibold text-white mb-3 group-hover:text-neon transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-white/50">
                      <Sparkles className="w-3 h-3 text-neon flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-dark-border">
                  <span className="text-neon font-mono text-sm">{service.price}</span>
                  <div className={`
                    flex items-center gap-1 text-sm text-white/50
                    group-hover:text-neon transition-colors
                  `}>
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner Accent */}
                <div className={`
                  absolute top-0 right-0 w-16 h-16 overflow-hidden
                  transition-opacity duration-300
                  ${hoveredService === service.id ? 'opacity-100' : 'opacity-0'}
                `}>
                  <div className="absolute top-0 right-0 w-px h-8 bg-neon" />
                  <div className="absolute top-0 right-0 h-px w-8 bg-neon" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-white/50 text-sm mb-4">
            Need something custom? Let's discuss your project.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="
              inline-flex items-center gap-2 px-6 py-3 font-mono text-sm
              bg-neon text-dark-deeper font-semibold
              hover:shadow-neon-lg hover:scale-105
              transition-all duration-300 rounded-lg
            "
          >
            <Sparkles className="w-4 h-4" />
            ./discuss_project.sh
          </a>
        </motion.div>
      </div>
    </section>
  );
}
