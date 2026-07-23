import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import GlassCard from '@/components/UI/GlassCard';
import Button from '@/components/UI/Button';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  // Build the phone number on reveal to avoid plain-text in DOM/source
  const getPhone = useCallback(() => {
    const p = personalInfo.phone.split('');
    return p.join('');
  }, []);

  const onSubmit = async (data: FormData) => {
    setStatus('sending');
    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send('service_4ulegwl', 'template_07fp6gk', {
        from_name: data.name,
        from_email: data.email,
        to_name: 'Vedant Parate',
        message: data.message,
        reply_to: data.email,
      }, 'jHcJLGVDPV3pVaGOp');

      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputClasses =
    'w-full px-4 py-3 bg-bg-tertiary/50 border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all duration-200 text-sm';

  return (
    <section id="contact" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-4">
            <GlassCard>
              <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-text-primary mb-4">
                Let's Connect
              </h3>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of something great.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-light transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Mail size={18} className="text-accent" />
                  </div>
                  {personalInfo.email}
                </a>

                {phoneRevealed ? (
                  <a
                    href={`tel:${getPhone()}`}
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-light transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Phone size={18} className="text-accent" />
                    </div>
                    {getPhone()}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPhoneRevealed(true)}
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-accent-light transition-colors group cursor-pointer w-full text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Phone size={18} className="text-accent" />
                    </div>
                    <span className="underline underline-offset-2 decoration-dashed decoration-text-muted">Click to reveal phone</span>
                  </button>
                )}

                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <MapPin size={18} className="text-accent" />
                  </div>
                  {personalInfo.location}
                </div>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-xl text-text-secondary hover:text-accent-light hover:scale-110 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-xl text-text-secondary hover:text-accent-light hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </GlassCard>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <GlassCard hover={false}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-text-primary mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    className={`${inputClasses} ${errors.name ? 'border-red-500/50' : ''}`}
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    className={`${inputClasses} ${errors.email ? 'border-red-500/50' : ''}`}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-text-primary mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    className={`${inputClasses} resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Message must be at least 10 characters' },
                    })}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={status === 'sending'}
                  icon={
                    status === 'sending' ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      >
                        <Send size={18} />
                      </motion.div>
                    ) : status === 'success' ? (
                      <CheckCircle size={18} />
                    ) : status === 'error' ? (
                      <AlertCircle size={18} />
                    ) : (
                      <Send size={18} />
                    )
                  }
                >
                  {status === 'sending'
                    ? 'Sending...'
                    : status === 'success'
                    ? 'Message Sent!'
                    : status === 'error'
                    ? 'Failed to Send'
                    : 'Send Message'}
                </Button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
