import { motion } from 'framer-motion';
import { Trophy, Star, Code2, Rocket, Target, Award } from 'lucide-react';
import { achievements } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import GlassCard from '@/components/UI/GlassCard';

const iconMap = {
  trophy: Trophy,
  star: Star,
  code: Code2,
  rocket: Rocket,
  target: Target,
  award: Award,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones and accomplishments in my development journey"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon];
            return (
              <GlassCard key={achievement.id} delay={i * 0.1}>
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center"
                  >
                    <Icon size={24} className="text-accent" />
                  </motion.div>
                  <div>
                    <h3 className="text-base font-bold font-[family-name:var(--font-heading)] text-text-primary mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
