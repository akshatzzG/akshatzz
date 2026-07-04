import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks/useScrollProgress';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CEO',
    company: 'TechStart Inc.',
    content: 'Working with this developer was a game-changer for our startup. The AI-powered task management system he built increased our team productivity by 40%. His ability to understand our needs and translate them into working software is exceptional.',
    rating: 5,
    initials: 'SC',
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Operations Director',
    company: 'DentalCare Plus',
    content: 'The WhatsApp chatbot system transformed how we handle patient appointments. Our front-desk call volume dropped by 80%, and patients love the convenience. The integration with our existing systems was seamless.',
    rating: 5,
    initials: 'MR',
  },
  {
    id: 3,
    name: 'Emily Watson',
    role: 'Product Manager',
    company: 'Flow Systems',
    content: 'Incredible work on our automation platform. The n8n workflows he designed saved us countless hours every week. His technical skills combined with business understanding make him a rare find.',
    rating: 5,
    initials: 'EW',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Founder',
    company: 'DataViz Labs',
    content: 'The analytics dashboard exceeded our expectations. The AI insights feature is something our competitors dont have. Fast delivery, clean code, and great communication throughout the project.',
    rating: 5,
    initials: 'DK',
  },
];

export default function Testimonials() {
  const { ref: sectionRef, isInView } = useInView(0.2);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => {
      const next = prev + dir;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-dark-deeper overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 section-padding max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">testimonials.log</span>
            <div className="h-px w-8 bg-neon" />
          </motion.div>

          <motion.h2
            className="heading-lg text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Client <span className="text-neon">Feedback</span>
          </motion.h2>
        </div>

        {/* Testimonial Card */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass-card p-8 lg:p-12 min-h-[320px] flex flex-col justify-center">
            {/* Quote Icon */}
            <Quote className="w-10 h-10 text-neon/30 mb-6" />

            {/* Content */}
            <div className="relative overflow-hidden min-h-[120px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-white/80 text-lg lg:text-xl leading-relaxed mb-6">
                    "{testimonials[current].content}"
                  </p>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-neon text-neon" />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neon/20 flex items-center justify-center">
                      <span className="text-neon font-mono text-sm font-bold">
                        {testimonials[current].initials}
                      </span>
                    </div>
                    <div>
                      <div className="text-white font-medium">
                        {testimonials[current].name}
                      </div>
                      <div className="text-white/50 text-sm">
                        {testimonials[current].role}, {testimonials[current].company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-300
                    ${i === current ? 'w-6 bg-neon' : 'bg-white/20 hover:bg-white/40'}
                  `}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg border border-dark-border text-white/50 hover:text-neon hover:border-neon/50 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate(1)}
                className="p-2 rounded-lg border border-dark-border text-white/50 hover:text-neon hover:border-neon/50 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
