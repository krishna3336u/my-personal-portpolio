import { useEffect, useRef } from 'react';

const highlights = [
  { icon: '🎓', title: 'Education', desc: 'B.Tech in Computer Science & Engineering, Poornima College Of Engineering — 2027' },
  { icon: '💻', title: 'Experience', desc: 'Student' },
  { icon: '🌍', title: 'Location', desc: 'Sitapura Jaipur' },
  { icon: '🎯', title: 'Focus', desc: 'Full-Stack Development & AI-ML' },
];

const funFacts = [
  { emoji: '', fact: '250+ Leetcode Problems Solved' },
  { emoji: '', fact: '100+ GFG Problem Solved' },
  //{ emoji: '📚', fact: '20+ books read this year' },
 // { emoji: '🌟', fact: 'Created 3 Projects' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 tracking-widest uppercase">
            Who I Am
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image + Info cards */}
          <div className="reveal relative">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-900/30">
                <img
                  src="/images/profile.jpg"
                  alt="Alex Morgan working"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-3xl" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 glass border border-white/10 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white font-bold text-xl">
                    ✓
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">Open to Work</div>
                    <div className="text-slate-400 text-xs">Student</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 glass border border-white/10 rounded-2xl p-3 shadow-xl">
                {/* <div className="text-2xl mb-1">🏆</div> */}
                {/* <div className="text-white font-bold text-sm"></div>
                <div className="text-slate-400 text-xs">Developer 2024</div> */}
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-4 mt-12">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="glass border border-white/10 rounded-2xl p-4 hover:border-indigo-500/30 transition-all duration-300 hover:bg-indigo-500/5"
                >
                  <div className="text-2xl mb-2">{h.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{h.title}</div>
                  <div className="text-slate-400 text-xs">{h.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Text content */}
          <div className="reveal space-y-6">
            <h3 className="text-3xl font-black text-white leading-snug">
              Turning ideas into{' '}
              <span className="text-gradient">beautiful digital</span> products
            </h3>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a Computer Science undergraduate <strong className="text-white">Student at Poornima College of Engineering</strong> 
                I specialize in React, Node.js, C++,Python,C.
              </p>
              <p>
  My journey started as a passionate learner exploring web development and AI with just a laptop and curiosity. Today, I’ve built multiple real-world projects using the MERN stack and AI, focusing on solving problems like social media analytics, recommendation systems, and smart applications.
</p>
<p>
  When I'm not coding, I spend my time learning new technologies, improving my problem-solving skills, and working on projects that strengthen my development and data science expertise.
</p>
            </div>

            {/* Fun facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {funFacts.map((f) => (
                <div
                  key={f.fact}
                  className="flex items-center gap-2 text-slate-400 text-sm"
                >
                  <span className="text-lg">{f.emoji}</span>
                  <span>{f.fact}</span>
                </div>
              ))}
            </div>

            {/* Personality tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['Problem Solver', 'Team Player', 'Fast Learner', 'Creative Thinker', 'Detail Oriented', 'Leader'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full text-xs font-medium glass border border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300"
              >
                Let's Talk
              </a>
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl glass border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300"
              >
                My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
