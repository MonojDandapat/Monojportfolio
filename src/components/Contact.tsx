import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Mail, Phone, MapPin, Linkedin, Github, Compass, ShieldAlert } from 'lucide-react';
import { getPortfolioData, subscribeToDataStore, addContactMessage } from '../lib/dataStore';

interface ContactProps {
  isDarkMode: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact({ isDarkMode }: ContactProps) {
  const [personalInfo, setPersonalInfo] = useState(getPortfolioData().personalInfo);
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setPersonalInfo(newData.personalInfo);
    });
    return () => unsubscribe();
  }, []);

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (form.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!form.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (form.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormState]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    addContactMessage({
      senderName: form.name,
      senderEmail: form.email,
      subject: form.subject,
      message: form.message
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      
      // Auto dismiss success window after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="w-[92%] max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`font-mono text-[10px] font-bold uppercase tracking-widest mb-2 ${
              isDarkMode ? 'text-blue-400' : 'text-blue-600'
            }`}
          >
            07 / Inbox
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
              isDarkMode ? 'text-zinc-100' : 'text-zinc-900'
            }`}
          >
            Get In Touch
          </motion.h2>
          <div className={`h-1 w-12 mx-auto mt-4 rounded-full ${
            isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
          }`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Block: Contact coordinates */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className={`font-display text-2xl font-bold mb-3 leading-tight ${
                isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
              }`}>
                Let's discuss collaborations.
              </h3>
<p className={`font-sans text-sm sm:text-base leading-relaxed ${
                isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}>
                Whether you're looking for a passionate engineer, a technical collaborator, or someone ready to take on new challenges — I'm always open to connecting, learning, and exploring opportunities to create something impactful together.
              </p>
            </div>

            {/* Coordinates Cards */}
            <div className="space-y-4">
              <div className={`flex gap-4 p-4 rounded-3xl ${
                isDarkMode ? 'bento-card-dark' : 'bento-card-light shadow-sm'
              }`}>
                <div className={`p-2.5 rounded-xl self-start ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-display font-bold text-sm mb-0.5 ${
                    isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
                  }`}>Email Address</h4>
                  <a href={`mailto:${personalInfo.email}`} className={`font-mono text-xs hover:underline ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className={`flex gap-4 p-4 rounded-3xl ${
                isDarkMode ? 'bento-card-dark' : 'bento-card-light shadow-sm'
              }`}>
                <div className={`p-2.5 rounded-xl self-start ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-display font-bold text-sm mb-0.5 ${
                    isDarkMode ? 'text-zinc-200' : 'text-zinc-800'
                  }`}>Location</h4>
                  <p className="font-sans text-xs text-zinc-400">
                    {personalInfo.location} (Open to relocation globally)
                  </p>
                </div>
              </div>

              {/* Social networks row */}
              <div className="flex gap-4 pt-4">
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-blue-400 hover:border-blue-500/30' 
                      : 'bg-white border-zinc-200 text-zinc-600 hover:text-blue-600 hover:border-blue-600/30 hover:shadow-xs'
                  }`}
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-blue-400 hover:border-blue-500/30' 
                      : 'bg-white border-zinc-200 text-zinc-600 hover:text-blue-600 hover:border-blue-600/30 hover:shadow-xs'
                  }`}
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Message Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-3xl relative overflow-hidden ${
              isDarkMode 
                ? 'bento-card-dark' 
                : 'bento-card-light shadow-md shadow-zinc-100/50'
            }`}>
              {/* Submission State Panels */}
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-400 mb-4">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h3 className={`font-display font-bold text-xl mb-2 ${
                      isDarkMode ? 'text-zinc-100' : 'text-zinc-800'
                    }`}>Message Sent Successfully!</h3>
                    <p className="font-sans text-sm text-zinc-400 max-w-sm leading-relaxed">
                      Thank you for reaching out. I've received your query and will reply within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-medium text-zinc-450">Your Name</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 ${
                              errors.name
                                ? isDarkMode ? 'border-red-500 bg-red-500/5 text-zinc-200' : 'border-red-500 bg-red-500/5 text-zinc-800'
                                : isDarkMode
                                  ? 'bg-zinc-950 border border-zinc-850 text-zinc-200 focus:border-blue-500/50'
                                  : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50'
                            }`}
                            placeholder="John Doe"
                          />
                          {errors.name && <ShieldAlert className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.name && <p className="text-[10px] font-mono text-red-500">{errors.name}</p>}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono font-medium text-zinc-450">Email Address</label>
                        <div className="relative">
                          <input
                            type="type"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 ${
                              errors.email
                                ? isDarkMode ? 'border-red-500 bg-red-500/5 text-zinc-200' : 'border-red-500 bg-red-500/5 text-zinc-800'
                                : isDarkMode
                                  ? 'bg-zinc-950 border border-zinc-850 text-zinc-200 focus:border-blue-500/50'
                                  : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50'
                            }`}
                            placeholder="john@example.com"
                          />
                          {errors.email && <ShieldAlert className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                        </div>
                        {errors.email && <p className="text-[10px] font-mono text-red-500">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-medium text-zinc-450">Subject</label>
                      <div className="relative">
                        <input
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={`w-full px-4 py-2.5 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 ${
                            errors.subject
                              ? isDarkMode ? 'border-red-500 bg-red-500/5 text-zinc-200' : 'border-red-500 bg-red-500/5 text-zinc-800'
                              : isDarkMode
                                ? 'bg-zinc-950 border border-zinc-850 text-zinc-200 focus:border-blue-500/50'
                                : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50'
                          }`}
                          placeholder="Collaboration request, interview schedule, etc."
                        />
                        {errors.subject && <ShieldAlert className="w-4 h-4 text-red-500 absolute right-3 top-3.5" />}
                      </div>
                      {errors.subject && <p className="text-[10px] font-mono text-red-500">{errors.subject}</p>}
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-medium text-zinc-455">Message Body</label>
                      <div className="relative">
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={4}
                          className={`w-full px-4 py-2.5 rounded-xl text-sm font-sans focus:outline-hidden transition-all duration-300 resize-none ${
                            errors.message
                              ? isDarkMode ? 'border-red-500 bg-red-500/5 text-zinc-200' : 'border-red-500 bg-red-500/5 text-zinc-800'
                              : isDarkMode
                                ? 'bg-zinc-950 border border-zinc-850 text-zinc-200 focus:border-blue-500/50'
                                : 'bg-white border border-zinc-200 text-zinc-800 focus:border-blue-600/50'
                          }`}
                          placeholder="Write your message detail here..."
                        />
                        {errors.message && <ShieldAlert className="w-4 h-4 text-red-500 absolute right-3 top-4" />}
                      </div>
                      {errors.message && <p className="text-[10px] font-mono text-red-500">{errors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-sans text-sm font-semibold transition-all duration-300 cursor-pointer ${
                        isSubmitting
                          ? 'opacity-80 cursor-not-allowed'
                          : isDarkMode 
                            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/10' 
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Verifying and dispatching signal...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
