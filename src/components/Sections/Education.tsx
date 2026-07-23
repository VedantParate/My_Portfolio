import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { education } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import GlassCard from '@/components/UI/GlassCard';

export default function Education() {
  return (
    <section id="education" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Education"
          subtitle="My academic background and qualifications"
        />

        <div className="max-w-3xl mx-auto grid gap-6">
          {education.map((edu, i) => (
            <GlassCard key={edu.id} delay={i * 0.15}>
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <GraduationCap size={24} className="text-accent" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-text-primary">
                        {edu.degree}
                      </h3>
                      <p className="text-accent-light font-medium text-sm mt-0.5">
                        {edu.field}
                      </p>
                      <p className="text-text-secondary text-sm mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-text-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Board & Grade row */}
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    {edu.board && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-accent/10 text-accent-light rounded-full border border-accent/20">
                        <BookOpen size={12} />
                        {edu.board}
                      </span>
                    )}
                    {edu.grade && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-success/10 text-success rounded-full border border-success/20">
                        <Award size={12} />
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  {edu.description && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="mt-3 text-sm text-text-secondary leading-relaxed"
                    >
                      {edu.description}
                    </motion.p>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
