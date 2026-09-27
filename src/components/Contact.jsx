import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight, Terminal } from 'lucide-react';
import { TechIcon } from './TechIcon';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    preferEmail: true,
    website: '' // honeypot spam protection
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message should be at least 10 characters';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (formData.website) {
      setFormStatus('success');
      return;
    }

    setFormStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          preferEmail: formData.preferEmail
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success !== false) {
        setFormStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          preferEmail: true,
          website: ''
        });
      } else {
        setFormStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again or email me directly.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setFormStatus('error');
      setErrorMessage('Something went wrong. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono-code mb-3">
            <span>05 // INITIATE CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let's Build Something.
          </h2>
          <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-3 mb-4"></div>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Have an interesting project, opportunity, collaboration, or engineering problem? Send me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-xl bg-slate-950/80 border border-slate-800/90 shadow-xl">
              <h3 className="text-lg font-bold text-white tracking-tight mb-1.5">
                Direct Channels
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Feel free to reach out directly through email or professional networks.
              </p>

              <div className="space-y-3">
                {/* Email Direct */}
                <a
                  href="mailto:debanjanchakraborty108@gmail.com"
                  className="group flex items-start space-x-3.5 p-3 rounded-lg bg-slate-900/40 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono-code text-slate-400 font-medium uppercase">Email Me</div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      debanjanchakraborty108@gmail.com
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/debanjan11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start space-x-3.5 p-3 rounded-lg bg-slate-900/40 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 shrink-0 p-2">
                    <TechIcon name="linkedin" className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono-code text-slate-400 font-medium uppercase">LinkedIn</div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      Connect with me on LinkedIn
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/imdebanjan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start space-x-3.5 p-3 rounded-lg bg-slate-900/40 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 shrink-0 p-2">
                    <TechIcon name="github" className="w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono-code text-slate-400 font-medium uppercase">GitHub</div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      View my repositories & code
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>

                {/* X */}
                <a
                  href="https://x.com/debanjantwt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start space-x-3.5 p-3 rounded-lg bg-slate-900/40 hover:bg-slate-900 border border-slate-800/90 hover:border-slate-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 shrink-0">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono-code text-slate-400 font-medium uppercase">X (Twitter)</div>
                    <div className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                      Follow / message me on X
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </a>
              </div>
            </div>

            {/* Quick response commitment notice */}
            <div className="p-3.5 rounded-lg bg-slate-950/50 border border-slate-800/70 text-xs text-slate-400 font-mono-code flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Response time: Usually within 24 hours.</span>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-7 rounded-xl bg-slate-950/85 border border-slate-800/90 shadow-xl relative">
              <h3 className="text-lg font-bold text-white tracking-tight mb-1">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                All submissions route directly to my personal engineering inbox.
              </p>

              {/* Status Banner */}
              {formStatus === 'success' && (
                <div className="mb-5 p-3.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-sm flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-white">✓ Message sent successfully.</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      I'll get back to you soon.
                    </div>
                  </div>
                </div>
              )}

              {formStatus === 'error' && (
                <div className="mb-5 p-3.5 rounded-lg bg-slate-900 border border-rose-900/60 text-slate-200 text-sm flex items-start space-x-3">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-rose-300">Message delivery note</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {errorMessage}{' '}
                      <a
                        href={`mailto:debanjanchakraborty108@gmail.com?subject=${encodeURIComponent(
                          formData.subject || 'Portfolio Inquiry'
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="underline text-slate-200"
                      >
                        Click to email directly.
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Your Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono-code text-slate-400 mb-1.5">
                      Your Name <span className="text-slate-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      disabled={formStatus === 'sending'}
                      className={`w-full px-3 py-2 rounded-lg bg-slate-900/90 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-slate-600 transition-colors ${
                        fieldErrors.name ? 'border-rose-500/80' : 'border-slate-800'
                      }`}
                    />
                    {fieldErrors.name && (
                      <span className="text-[11px] text-rose-400 font-mono-code mt-1 block">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Your Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono-code text-slate-400 mb-1.5">
                      Your Email <span className="text-slate-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      disabled={formStatus === 'sending'}
                      className={`w-full px-3 py-2 rounded-lg bg-slate-900/90 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-slate-600 transition-colors ${
                        fieldErrors.email ? 'border-rose-500/80' : 'border-slate-800'
                      }`}
                    />
                    {fieldErrors.email && (
                      <span className="text-[11px] text-rose-400 font-mono-code mt-1 block">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-mono-code text-slate-400 mb-1.5">
                    Subject <span className="text-slate-500">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Engineering Opportunity"
                    disabled={formStatus === 'sending'}
                    className={`w-full px-3 py-2 rounded-lg bg-slate-900/90 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-slate-600 transition-colors ${
                      fieldErrors.subject ? 'border-rose-500/80' : 'border-slate-800'
                    }`}
                  />
                  {fieldErrors.subject && (
                    <span className="text-[11px] text-rose-400 font-mono-code mt-1 block">
                      {fieldErrors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono-code text-slate-400 mb-1.5">
                    Message <span className="text-slate-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Debanjan, I came across your portfolio and would like to discuss..."
                    disabled={formStatus === 'sending'}
                    className={`w-full px-3 py-2 rounded-lg bg-slate-900/90 border text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-slate-600 transition-colors resize-y ${
                      fieldErrors.message ? 'border-rose-500/80' : 'border-slate-800'
                    }`}
                  />
                  {fieldErrors.message && (
                    <span className="text-[11px] text-rose-400 font-mono-code mt-1 block">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                {/* Optional Checkbox */}
                <div className="flex items-center space-x-2 pt-1">
                  <input
                    id="preferEmail"
                    type="checkbox"
                    name="preferEmail"
                    checked={formData.preferEmail}
                    onChange={handleChange}
                    className="w-3.5 h-3.5 rounded border-slate-700 bg-slate-900 text-slate-200"
                  />
                  <label htmlFor="preferEmail" className="text-xs text-slate-400 cursor-pointer select-none">
                    I'd prefer to hear back by email.
                  </label>
                </div>

                {/* Minimalist Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-lg bg-slate-100 hover:bg-white disabled:opacity-60 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
