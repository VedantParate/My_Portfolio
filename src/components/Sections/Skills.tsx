import { motion } from 'framer-motion';
import { skillCategories } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import GlassCard from '@/components/UI/GlassCard';
import SkillBar from '@/components/UI/SkillBar';

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I work with to build amazing digital experiences"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <GlassCard key={category.title} delay={i * 0.15}>
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-lg font-bold font-[family-name:var(--font-heading)] text-text-primary mb-6 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-accent" />
                {category.title}
              </motion.h3>
              {category.skills.map((skill, j) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={j * 0.1}
                />
              ))}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
