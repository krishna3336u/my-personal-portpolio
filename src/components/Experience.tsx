import { useEffect, useRef } from 'react';

const experiences = [
  // {
  //   type: 'work',
  //   period: '2022 – Present',
  //   role: 'Senior Full-Stack Developer',
  //   company: 'TechNova Inc.',
  //   location: 'San Francisco, CA',
  //   description:
  //     'Leading a team of 6 engineers to build scalable SaaS products. Architected a microservices system serving 2M+ users. Reduced load time by 60% through optimization.',
  //   achievements: [
  //     'Built a real-time collaboration suite used by 500+ enterprise clients',
  //     'Mentored 4 junior developers, 2 of whom got promoted',
  //     'Reduced AWS costs by 40% through infra optimization',
  //     'Led migration from monolith to microservices architecture',
  //   ],
  //   color: 'from-indigo-500 to-purple-600',
  //   glow: 'shadow-indigo-500/30',
  //   icon: '🏢',
  // },
  // {
  //   type: 'work',
  //   period: '2020 – 2022',
  //   role: 'Full-Stack Developer',
  //   company: 'StartupXYZ',
  //   location: 'Remote',
  //   description:
  //     'Developed and maintained a fintech platform processing $50M+ in monthly transactions. Integrated third-party APIs and built a custom analytics dashboard.',
  //   achievements: [
  //     'Increased user retention by 35% with UX improvements',
  //     'Integrated Stripe, Plaid, and 10+ financial APIs',
  //     'Built CI/CD pipeline reducing deployment time by 70%',
  //     'Developed mobile app with 4.8-star App Store rating',
  //   ],
  //   color: 'from-cyan-500 to-blue-600',
  //   glow: 'shadow-cyan-500/30',
  //   icon: '🚀',
  // },
  // {
  //   type: 'work',
  //   period: '2019 – 2020',
  //   role: 'Junior Frontend Developer',
  //   company: 'Digital Agency Co.',
  //   location: 'New York, NY',
  //   description:
  //     'Built responsive websites and web apps for 20+ clients. Specialized in React and modern CSS animations.',
  //   achievements: [
  //     'Delivered 15+ client projects on time and within budget',
  //     'Built award-winning landing page with 10M+ visits',
  //     'Introduced component library reducing dev time by 50%',
  //     'Received "Rising Star" employee award',
  //   ],
  //   color: 'from-green-500 to-teal-600',
  //   glow: 'shadow-green-500/30',
  //   icon: '💡',
  // },
  {
    type: 'education',
    period: '2023 – 2027',
    role: 'B.Tech Computer Science and Engineering',
    company: 'Poornima College Of Engineering',
    location: 'Sitapura,jaipur',
    description:
      'Specialized in Software Engineering .',
    achievements: [
      'GPA: 8.5/10, \' Till 5 semesters',
      'Solved 250+ problems at Leetcode',
      'Solved 100+ problems at GFG ',
      'Deloite Data Analysis Certificate',
    ],
    color: 'from-orange-500 to-red-600',
    glow: 'shadow-orange-500/30',
    icon: '🎓',
  },
];

const certifications = [
  { name: 'Deloitte Data Analytics Job Simulation', org: 'Deloitte', year: '2026', color: '#FF9900' },
 // { name: 'Google Cloud Professional', org: 'Google Cloud', year: '2023', color: '#4285F4' },
 // { name: 'Meta React Developer', org: 'Meta', year: '2022', color: '#0866FF' },
 // { name: 'MongoDB Certified Developer', org: 'MongoDB', year: '2022', color: '#47A248' },
 // { name: 'Kubernetes Administrator', org: 'CNCF', year: '2023', color: '#326CE5' },
  //{ name: 'Scrum Master (CSM)', org: 'Scrum Alliance', year: '2021', color: '#A24C9E' },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 mb-4 tracking-widest uppercase">
            My Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-green-500 to-cyan-600" />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className={`reveal flex flex-col lg:flex-row items-center gap-8 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Card */}
                <div className="flex-1 lg:max-w-[calc(50%-2rem)]">
                  <div className={`glass border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all duration-500 card-hover shadow-xl ${exp.glow}`}>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl shadow-lg`}>
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="text-white font-bold text-lg leading-tight">{exp.role}</h3>
                          <div className="text-slate-400 text-sm">{exp.company}</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-lg bg-gradient-to-r ${exp.color} text-white`}>
                          {exp.period}
                        </span>
                        <div className="text-slate-500 text-xs mt-1">{exp.location}</div>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                    <ul className="space-y-2">
                      {exp.achievements.map((a, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-slate-300 text-sm">
                          <svg className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex w-12 h-12 flex-shrink-0 rounded-full items-center justify-center z-10"
                  style={{ background: `linear-gradient(135deg, #6366f1, #8b5cf6)`, boxShadow: '0 0 30px rgba(99,102,241,0.5)' }}
                >
                  <div className="w-4 h-4 rounded-full bg-white" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="flex-1 lg:max-w-[calc(50%-2rem)] hidden lg:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-20 reveal">
          <h3 className="text-center text-white font-bold text-2xl mb-8">
            Certifications & Achievements
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="glass border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:border-white/20 hover:bg-white/5 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
                  style={{ background: `${cert.color}20`, border: `1px solid ${cert.color}40` }}
                >
                  🏅
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-semibold text-sm truncate">{cert.name}</div>
                  <div className="text-slate-400 text-xs">{cert.org} • {cert.year}</div>
                </div>
                <svg className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Resume download */}
        <div className="text-center mt-12 reveal">
          <div className="glass border border-white/10 rounded-3xl p-8 max-w-lg mx-auto">
            <div className="text-5xl mb-4">📄</div>
            <h3 className="text-white font-bold text-xl mb-2">Download My Resume</h3>
            <p className="text-slate-400 text-sm mb-6">
              Get a comprehensive overview of my experience, skills, and achievements in PDF format.
            </p>
            <a
              href="/resume.pdf"
              target="_blank"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              View My Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
