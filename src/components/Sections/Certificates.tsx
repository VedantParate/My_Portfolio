import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certificates } from '@/data/portfolio';
import type { Certificate } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import CertificateModal from '@/components/UI/CertificateModal';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Certificates"
          subtitle="Professional certifications and course completions"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              onClick={() => setSelectedCert(cert)}
              className="group glass rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 hover:scale-[1.02]"
            >
              {/* Certificate image */}
              <div className="relative aspect-[16/11] overflow-hidden bg-bg-tertiary">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="text-white/0 group-hover:text-white/80 transition-all duration-300"
                  >
                    <span className="text-sm font-medium">Click to view</span>
                  </motion.div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Award size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-primary group-hover:text-accent-light transition-colors duration-200">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      </div>
    </section>
  );
}
