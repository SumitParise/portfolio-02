import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const { socials } = portfolioData;

  const [formData, setFormData] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid email address';
        isValid = false;
      }
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = 'Subject is required';
      isValid = false;
    } else if (formData.subject.trim().length < 3) {
      tempErrors.subject = 'Subject must be at least 3 characters';
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user begins typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      // Simulate form submission API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // 95% success rate simulation
          if (Math.random() > 0.05) {
            resolve(true);
          } else {
            reject(new Error('Network error'));
          }
        }, 1500);
      });

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 w-16 bg-sky-500 mx-auto mt-4 rounded-full"
          />
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-light max-w-xl mx-auto">
            Have a project idea, job opening, or just want to say hello? Drop me a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-6 rounded-3xl glass-card flex items-center gap-4 group">
              <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                <Mail size={22} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Email Address</h4>
                <a href={`mailto:${socials.email}`} className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors">
                  {socials.email}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-card flex items-center gap-4 group">
              <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Phone Support</h4>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">+1 (555) 123-4567</span>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-card flex items-center gap-4 group">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Location</h4>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">San Francisco, California</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-slate-200/50 dark:border-slate-800/50 shadow-lg relative overflow-hidden flex flex-col justify-center min-h-[450px]"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                // Success State Card
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center text-center gap-4 py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.15 }}
                    className="p-4 rounded-full bg-emerald-500/10 text-emerald-500"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h3>
                  <p className="text-sm text-slate-650 dark:text-slate-400 font-light max-w-sm">
                    Thank you for reaching out. I have received your message and will respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer focus:outline-hidden"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                // Form input layout
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                  noValidate
                >
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/20 text-sm flex items-center gap-2">
                      <AlertCircle size={16} className="shrink-0" />
                      <span>Oops! Something went wrong. Please try again later.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wide">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={status === 'submitting'}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-slate-100/50 dark:bg-slate-900/40 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all ${
                          errors.name
                            ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <span className="text-[11px] font-medium text-rose-500 mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wide">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={status === 'submitting'}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-slate-100/50 dark:bg-slate-900/40 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all ${
                          errors.email
                            ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span className="text-[11px] font-medium text-rose-500 mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wide">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      disabled={status === 'submitting'}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-100/50 dark:bg-slate-900/40 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all ${
                        errors.subject
                          ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="Collaborating on a project"
                    />
                    {errors.subject && (
                      <span className="text-[11px] font-medium text-rose-500 mt-0.5 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wide">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      disabled={status === 'submitting'}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-slate-100/50 dark:bg-slate-900/40 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none ${
                        errors.message
                          ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                      placeholder="Hello Alex, I would love to talk about..."
                    />
                    {errors.message && (
                      <span className="text-[11px] font-medium text-rose-500 mt-0.5 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-sky-500/10 transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer focus:outline-hidden"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
