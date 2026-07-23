import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { experiences } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and the impact I've made"
        />

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-16 md:pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-accent border-4 border-bg-primary shadow-lg shadow-accent/30" />

              {/* Card */}
              <div className="glass rounded-2xl p-8 transition-all duration-300 glass-hover">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-text-primary">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-accent-light">
                      <Building2 size={15} />
                      <span className="font-medium text-sm">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-sm text-text-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm mb-5 leading-relaxed">
                  {exp.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-5">
                  {exp.bullets.map((bullet, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.1 }}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {bullet}
                    </motion.li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium bg-accent/10 text-accent-light rounded-lg border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
