import { motion } from 'framer-motion';
import { MapPin, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { personalInfo, stats } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import GlassCard from '@/components/UI/GlassCard';
import AnimatedCounter from '@/components/UI/AnimatedCounter';

const statIcons = [Code2, Briefcase, Code2, GraduationCap];

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="A passionate developer who loves building beautiful and functional web applications"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <GlassCard hover={false}>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  I'm <span className="text-text-primary font-semibold">{personalInfo.name}</span>, a{' '}
                  <span className="text-accent-light font-medium">MERN Stack Developer</span> based in{' '}
                  <span className="inline-flex items-center gap-1 text-text-primary">
                    <MapPin size={14} className="text-accent" />
                    {personalInfo.location}
                  </span>
                  . I specialize in building full-stack web applications using modern JavaScript technologies.
                </p>
                <p>
                  During my 6-month internship at <span className="text-text-primary font-medium">Contiguvenzaa Pvt. Ltd.</span>,
                  I developed <span className="text-accent-light font-medium">StudyNotion</span> — a full-featured online course
                  platform — which strengthened my expertise across the entire MERN stack: MongoDB, Express.js, React, and Node.js.
                </p>
                <p>
                  I'm passionate about clean code, performance optimization, and creating user experiences that are both intuitive
                  and visually striking. I'm always learning new technologies and best practices to stay at the forefront of
                  web development.
                </p>
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">
            {stats.map((stat, i) => {
              const Icon = statIcons[i];
              return (
                <GlassCard key={stat.label} delay={i * 0.1} className="text-center">
                  <Icon size={24} className="text-accent mx-auto mb-3" />
                  <div className="text-3xl font-bold font-[family-name:var(--font-heading)] text-text-primary mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs text-text-secondary">{stat.label}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
