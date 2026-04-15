import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
    skills: [
      { name: 'React / Next.js', level: 50, icon: '⚛️' },
      { name: 'TypeScript', level: 30, icon: '🔷' },
      { name: 'Tailwind CSS', level: 20, icon: '💨' },
      //{ name: 'Vue.js', level: 78, icon: '💚 },
      //{ name: 'Three.js / WebGL', level: 65, icon: '🌐' },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/20',
    skills: [
      { name: 'Node.js / Express', level: 50, icon: '🟢' },
      { name: 'Python / Django', level: 30, icon: '🐍' },
     // { name: 'GraphQL', level: 80, icon: '◈' },
      { name: 'REST APIs', level: 60, icon: '🔗' },
      //{ name: 'Microservices', level: 75, icon: '🏗️' },
    ],
  },
  {
    title: 'Database & Cloud',
    icon: '☁️',
    color: 'from-purple-500 to-indigo-500',
    glow: 'shadow-purple-500/20',
    skills: [
      //{ name: 'PostgreSQL', level: 88, icon: '🐘' },
      { name: 'MongoDB', level: 50, icon: '🍃' },
     // { name: 'Redis', level: 78, icon: '🔴' },
      { name: 'AWS / GCP', level: 10, icon: '☁️' },
      { name: 'Docker / Kubernetes', level: 15, icon: '🐳' },
    ],
  },
  {
    title: 'Tools & Others',
    icon: '🛠️',
    color: 'from-orange-500 to-pink-500',
    glow: 'shadow-orange-500/20',
    skills: [
      { name: 'Git / GitHub', level: 80, icon: '🐙' },
      //{ name: 'CI/CD Pipeline', level: 82, icon: '🔄' },
      { name: 'Figma / UI Design', level: 20, icon: '🎨' },
      //{ name: 'Testing (Jest)', level: 84, icon: '✅' },
      { name: 'Linux / Shell', level: 10, icon: '🐧' },
    ],
  },
];

const techStack = [
  { name: 'React', color: '#61DAFB', bg: 'rgba(97,218,251,0.1)' },
  { name: 'Next.js', color: '#ffffff', bg: 'rgba(255,255,255,0.05)' },
  { name: 'TypeScript', color: '#3178C6', bg: 'rgba(49,120,198,0.1)' },
  { name: 'Node.js', color: '#68A063', bg: 'rgba(104,160,99,0.1)' },
  { name: 'Python', color: '#FFD43B', bg: 'rgba(255,212,59,0.1)' },
 // { name: 'PostgreSQL', color: '#336791', bg: 'rgba(51,103,145,0.1)' },
  { name: 'MongoDB', color: '#47A248', bg: 'rgba(71,162,72,0.1)' },
 // { name: 'Docker', color: '#2496ED', bg: 'rgba(36,150,237,0.1)' },
 // { name: 'AWS', color: '#FF9900', bg: 'rgba(255,153,0,0.1)' },
 // { name: 'GraphQL', color: '#E10098', bg: 'rgba(225,0,152,0.1)' },
  //{ name: 'Redis', color: '#DC382D', bg: 'rgba(220,56,45,0.1)' },
  { name: 'Tailwind', color: '#06B6D4', bg: 'rgba(6,182,212,0.1)' },
];

function SkillBar({ skill, animate }: { skill: { name: string; level: number; icon: string }; animate: boolean }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{skill.icon}</span>
          <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
        </div>
        <span className="text-slate-400 text-xs font-mono">{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1500 ease-out"
          style={{ width: animate ? `${skill.level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            setAnimate(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    const section = sectionRef.current;
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-4 tracking-widest uppercase">
            What I Know
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-600" />
          </div>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to build amazing things.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.title}
              className={`reveal glass border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all duration-500 card-hover shadow-xl ${cat.glow}`}
              style={{ transitionDelay: `${ci * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow-lg`}>
                  {cat.icon}
                </div>
                <h3 className="text-white font-bold text-lg">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} animate={animate} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Bubbles */}
        <div className="reveal">
          <h3 className="text-center text-white font-bold text-xl mb-8">
            Tech Stack I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:scale-110 transition-all duration-300 cursor-default"
                style={{ background: tech.bg, borderColor: `${tech.color}30` }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: tech.color }}
                />
                <span className="text-sm font-medium" style={{ color: tech.color }}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="mt-16 reveal">
          <h3 className="text-center text-white font-bold text-xl mb-8">
            Beyond Code
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '🧠', title: 'Problem Solving', desc: 'Breaking complex challenges into elegant solutions' },
              { icon: '🤝', title: 'Collaboration', desc: 'Working effectively in cross-functional teams' },
              { icon: '📢', title: 'Communication', desc: 'Translating tech concepts for all audiences' },
              { icon: '🚀', title: 'Leadership', desc: 'Mentoring teams and driving projects to success' },
            ].map((s) => (
              <div
                key={s.title}
                className="glass border border-white/10 rounded-2xl p-5 text-center hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300"
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="text-white font-semibold mb-1">{s.title}</div>
                <div className="text-slate-400 text-xs leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
