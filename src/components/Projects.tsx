import { useEffect, useRef, useState } from 'react';

const allProjects = [
  {
    id: 1,
    title: 'Wanderlust',
    category: 'Full-Stack',
    description:
      'A full-featured MERN-based travel platform with real-time listings, smart recommendations, and secure booking integration, designed to handle high user traffic efficiently.',
    image: '/images/Project1.png',
    tags: ['Express.js','React.js', 'Node.js', 'MongoDB', 'Stripe',],
    github: 'https://github.com/krishna3336u/MERN-Stack-project',
    live: 'https://wanderlustpro-bn2t.onrender.com/listings',
    featured: true,
    stats: { stars: 5, forks: 89, users: '1K+' },
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Social-Pulse Ai',
    category: 'AI/ML',
    description:
      'AI-powered social media analytics platform with real-time performance tracking, engagement insights, and competitor analysis. Features interactive dashboards, data visualization, and intelligent recommendations for optimized content strategy.',
    image: '/images/Project2.png',
    tags: ['React', 'FastAPI', 'Render', 'Versal', 'Python','Api'],
    github: 'https://github.com/krishna3336u/SocialPulse-AI',
    live: 'https://social-pulse-ai-gamma.vercel.app/',
    featured: true,
    stats: { stars: 218, forks: 56, users: '8K+' },
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'Movie Recommendation System',
    category: 'AI/ML',
    description:
      'An AI-powered movie recommendation system that analyzes user preferences and viewing history to suggest personalized content, featuring similarity-based filtering and real-time recommendation generation.',
    image:  '/images/projectml.png',
    tags: ['Next.js', 'OpenAI', 'Streamlet', 'Skiclearn', 'Tailwind','Python'],
    github: 'https://github.com/krishna3336u/movie-recommender-system',
    live: 'https://movie-recommender-system-5kroprc2jsnz8qpappgdfjp.streamlit.app/',
    featured: true,
    stats: { stars: 5, forks: 134, users: '2K+' },
    color: 'from-green-500 to-emerald-500',
  },
  // {
  //   id: 4,
  //   title: 'CryptoTracker Dashboard',
  //   category: 'Frontend',
  //   description:
  //     'Real-time cryptocurrency tracking dashboard with portfolio management, price alerts, and advanced charting powered by WebSocket data streams.',
  //   image: '/images/project1.jpg',
  //   tags: ['React', 'D3.js', 'WebSocket', 'CoinGecko API'],
  //   github: 'https://github.com',
  //   live: 'https://example.com',
  //   featured: false,
  //   stats: { stars: 156, forks: 42, users: '5K+' },
  //   color: 'from-yellow-500 to-orange-500',
  // },
  // {
  //   id: 5,
  //   title: 'DevBlog CMS',
  //   category: 'Full-Stack',
  //   description:
  //     'A headless CMS for developers with markdown support, code highlighting, SEO optimization, and a beautiful reading experience.',
  //   image: '/images/project2.jpg',
  //   tags: ['Next.js', 'GraphQL', 'Sanity.io', 'TypeScript'],
  //   github: 'https://github.com',
  //   live: 'https://example.com',
  //   featured: false,
  //   stats: { stars: 98, forks: 28, users: '3K+' },
  //   color: 'from-indigo-500 to-blue-500',
  // },
  // {
  //   id: 6,
  //   title: 'FitTrack Health App',
  //   category: 'Mobile',
  //   description:
  //     'Cross-platform fitness tracking app with workout plans, nutrition logging, progress analytics, and social challenges.',
  //   image: '/images/project3.jpg',
  //   tags: ['React Native', 'Expo', 'Firebase', 'Redux'],
  //   github: 'https://github.com',
  //   live: 'https://example.com',
  //   featured: false,
  //   stats: { stars: 203, forks: 67, users: '15K+' },
  //   color: 'from-rose-500 to-pink-500',
  // },
];

const categories = ['All', 'Full-Stack', 'Frontend', 'Real-Time', 'AI/ML', 'Mobile'];

function ProjectCard({ project, index }: { project: typeof allProjects[0]; index: number }) {
  return (
    <div
      className="reveal group glass border border-white/10 rounded-3xl overflow-hidden card-hover hover:border-white/20 transition-all duration-500"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${project.color} shadow-lg`}>
            {project.category}
          </span>
        </div>

        {/* Stats overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-slate-300">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              {project.stats.stars}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 5C7 3.9 7.9 3 9 3s2 .9 2 2-.9 2-2 2-2-.9-2-2zm8 0c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zM9 9a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4zM9 7h6v2H9V7z" />
              </svg>
              {project.stats.forks}
            </span>
          </div>
          <span className="text-green-400 font-semibold">{project.stats.users} users</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-white font-bold text-xl mb-2 group-hover:text-gradient transition-all">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs font-mono hover:bg-indigo-500/10 hover:border-indigo-500/30 hover:text-indigo-300 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass border border-white/10 text-slate-300 text-sm font-medium hover:text-white hover:border-white/20 transition-all"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r ${project.color} text-white text-sm font-medium hover:scale-105 hover:shadow-lg transition-all`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === activeCategory);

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
  }, [filtered]);

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 mb-4 tracking-widest uppercase">
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="flex justify-center">
            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600" />
          </div>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A selection of projects that showcase my skills, creativity, and passion for building impactful digital experiences.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'glass border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12 reveal">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl glass border border-white/20 text-white font-semibold hover:bg-white/5 hover:border-white/30 hover:scale-105 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View All Projects on GitHub
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
