import React, { useEffect, useState } from 'react';
import { db } from '../services/db';
import { Project } from '../types';

const Home: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'all' | 'coding' | 'design'>('all');

  useEffect(() => {
    setProjects(db.getProjects());
  }, []);

  const filteredProjects = projects.filter(
    p => filter === 'all' || p.type === filter
  );

  const skills = {
    coding: ['React', 'TypeScript', 'Node.js', 'Tailwind', 'Next.js', 'Vite', 'HTML/CSS'],
    design: ['Visual Identity', 'Poster Design', 'Logo Design', 'Banner Layout', 'UI/UX', 'Figma', 'Photoshop']
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pb-20">
      <section className="min-h-[70vh] flex flex-col justify-center py-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-3 px-4 py-2 glass rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Open for Collaboration
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="text-5xl md:text-8xl lg:text-[100px] font-bold leading-[0.9] tracking-tighter text-white uppercase">
              LUTFI GILANG <br />
              & CODE<span className="text-blue-500">.</span>
            </h1>

            <div className="flex justify-end">
              <div className="w-[280px] glass rounded-3xl border border-white/10 p-5">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img
                    src="/profil.jpeg"
                    alt="Lutfi Gilang - Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3">
                  <h3 className="text-white font-bold text-sm">
                    Lutfi Gilang
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">
                    Full-Stack Developer
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
              Lutfi Gilang Febriansyah. Architecting sophisticated digital solutions through 
              disciplined engineering and refined visual aesthetics. Harmonizing 
              form and function for the modern web.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all active:scale-95 text-sm uppercase tracking-widest"
              >
                View Selected Works
              </a>
              <a
                href="mailto:g1685058@gmail.com"
                className="px-8 py-4 glass border border-white/10 text-white font-bold rounded-full hover:bg-white/5 transition-all text-sm uppercase tracking-widest"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-white/5 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
              Expertise 01
            </h3>
            <h4 className="text-2xl font-bold text-white">Software Development</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Engineering robust and scalable web applications leveraging modern frameworks. 
              Committed to performance optimization and technical excellence.
            </p>
            <div className="flex flex-wrap gap-2 pt-4">
              {skills.coding.map(s => (
                <span
                  key={s}
                  className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-blue-400"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
              Expertise 02
            </h3>
            <h4 className="text-2xl font-bold text-white">Visual Design</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Developing cohesive visual identities and high-impact digital experiences 
              focused on user engagement and brand storytelling.
            </p>
            <div className="flex flex-wrap gap-2 pt-4">
              {skills.design.map(s => (
                <span
                  key={s}
                  className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-purple-400"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              Featured Projects
            </h2>
            <p className="text-gray-500 font-medium">
              A showcase of technical innovation and creative direction.
            </p>
          </div>

          <div className="flex p-1 glass rounded-full border border-white/10 self-start">
            {(['all', 'coding', 'design'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === type
                    ? 'bg-white text-black shadow-lg'
                    : 'text-gray-500 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full py-40 text-center glass rounded-3xl border-dashed border-2 border-white/10">
              <p className="text-gray-500 mono">
                No artifacts found in the current archive.
              </p>
            </div>
          ) : (
            filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                className={`group relative space-y-6 ${
                  idx % 2 !== 0 ? 'md:mt-20' : ''
                }`}
              >
                <div className="aspect-[16/10] glass rounded-3xl overflow-hidden relative border border-white/5 transition-all duration-700 group-hover:border-blue-500/30">
                  {project.type === 'design' ? (
                    <img
                      src={
                        project.imageUrl ||
                        'https://picsum.photos/1200/800?random=' + project.id
                      }
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0a0a0a] p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                        </div>
                        <span className="mono text-[10px] text-blue-500/50">
                          BUILD_V1.0
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center space-y-4 opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                        <svg
                          className="w-16 h-16 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1"
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                          />
                        </svg>
                        <p className="mono text-[10px] text-white tracking-widest uppercase">
                          Inspect Source
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.techStack?.map(t => (
                          <span
                            key={t}
                            className="px-2 py-0.5 border border-white/5 rounded bg-white/5 text-[9px] mono text-gray-500"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-10">
                    <div className="text-center space-y-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-white text-sm font-medium leading-relaxed max-w-xs">
                        {project.description}
                      </p>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-colors"
                        >
                          Explore Project
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-start px-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h4>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mt-2 block">
                      {project.type === 'coding'
                        ? 'DEVELOPMENT'
                        : `DESIGN / ${project.category?.toUpperCase()}`}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;