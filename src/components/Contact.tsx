import { useEffect, useRef, useState } from 'react';

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'krishnasinghbirana93@gmail.com',
    href: 'mailto:krishnasinghbirana93@gmail.com',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 7878119530',
    href: 'tel:+917878119530',
    color: 'from-green-500 to-teal-600',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Sitapura Jaipur',
    href: 'https://maps.google.com',
    color: 'from-orange-500 to-red-600',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('sent');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const inputClass = (field: string) =>
    `w-full bg-white/5 border rounded-xl px-4 py-3.5 text-white placeholder-slate-500 outline-none transition-all duration-300 text-sm ${
      focused === field
        ? 'border-indigo-500 bg-indigo-500/5 shadow-lg shadow-indigo-500/10'
        : 'border-white/10 hover:border-white/20'
    }`;

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-pink-400 bg-pink-500/10 border border-pink-500/20 mb-4 tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600" />
          </div>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's build something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left - Contact Info */}
          <div className="lg:col-span-2 space-y-6 reveal">
            

            {/* Contact details */}
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="group flex items-center gap-4 glass border border-white/10 rounded-2xl p-4 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs">{info.label}</div>
                    <div className="text-white font-medium text-sm">{info.value}</div>
                  </div>
                  <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-300 ml-auto transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="glass border border-white/10 rounded-3xl p-6">
              <h4 className="text-white font-semibold mb-4">Find me on</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'GitHub', url: '#', color: '#ffffff', icon: '🐙' },
                  { name: 'LinkedIn', url: '#', color: '#0A66C2', icon: '💼' },
                  //{ name: 'Twitter', url: '#', color: '#1DA1F2', icon: '🐦' },
                  //{ name: 'Dev.to', url: '#', color: '#08090A', icon: '👨‍💻' },
                  //{ name: 'CodePen', url: '#', color: '#ffffff', icon: '✏️' },
                  //{ name: 'Dribbble', url: '#', color: '#EA4C89', icon: '🎨' },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/10 text-slate-400 text-xs hover:text-white hover:border-white/20 transition-all"
                  >
                    <span>{s.icon}</span>
                    <span className="font-medium">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="lg:col-span-3 reveal">
            <div className="glass border border-white/10 rounded-3xl p-8">
              <h3 className="text-white font-bold text-2xl mb-2">Send a Message</h3>
              <p className="text-slate-400 text-sm mb-8">Fill in the form below and I'll get back to you as soon as possible.</p>

              {status === 'sent' ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4 animate-bounce">🎉</div>
                  <h4 className="text-white font-bold text-2xl mb-2">Message Sent!</h4>
                  <p className="text-slate-400">Thanks for reaching out! I'll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-slate-400 text-xs font-medium mb-1.5 block">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Krishna Singh"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        className={inputClass('name')}
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 text-xs font-medium mb-1.5 block">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="krishnasinghbirana93@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        className={inputClass('email')}
                      />
                    </div>
                  </div>

                  {/* <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="Project Inquiry, Collaboration, etc."
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      onFocus={() => setFocused('subject')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('subject')}
                    />
                  </div> */}

                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Message *</label>
                    <textarea
                      required
                      rows={6}
                      placeholder=""
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      className={`${inputClass('message')} resize-none`}
                    />
                  </div>

                  {/* Budget select
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Project Budget (Optional)</label>
                    <select
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-slate-300 outline-none transition-all duration-300 text-sm hover:border-white/20 focus:border-indigo-500 focus:bg-indigo-500/5 appearance-none"
                      onFocus={() => setFocused('budget')}
                      onBlur={() => setFocused(null)}
                    >
                      <option value="" className="bg-gray-900">Select budget range</option>
                      <option value="small" className="bg-gray-900">Under $5,000</option>
                      <option value="medium" className="bg-gray-900">$5,000 – $20,000</option>
                      <option value="large" className="bg-gray-900">$20,000 – $50,000</option>
                      <option value="enterprise" className="bg-gray-900">$50,000+</option>
                    </select>
                  </div> */}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 ${
                      status === 'sending'
                        ? 'bg-indigo-500/50 cursor-not-allowed'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/30'
                    }`}
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
