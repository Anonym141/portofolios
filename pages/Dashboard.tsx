
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { Project, ProjectType } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<ProjectType>('coding');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [techStack, setTechStack] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState<string | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem('portfolio_auth');
    if (auth !== 'true') {
      navigate('/admin/login');
    }
    setProjects(db.getProjects());
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('portfolio_auth');
    navigate('/admin/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject = {
      title,
      description,
      type: activeTab,
      url: activeTab === 'coding' ? url : undefined,
      techStack: activeTab === 'coding' ? techStack.split(',').map(s => s.trim()) : undefined,
      category: activeTab === 'design' ? category : undefined,
      imageUrl: activeTab === 'design' ? (imageFile || '') : undefined,
    };

    db.addProject(newProject);
    setProjects(db.getProjects());
    resetForm();
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this artifact? This action cannot be undone.')) {
      db.deleteProject(id);
      setProjects(db.getProjects());
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setUrl('');
    setTechStack('');
    setCategory('');
    setImageFile(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tighter uppercase">Workspace<span className="text-blue-500">.</span></h1>
          <p className="text-gray-500 text-sm font-medium mt-1">Authorized environment for Lutfi Gilang Febriansyah's repository.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className={`px-6 py-3 font-black uppercase text-[10px] tracking-widest rounded-full transition-all ${isAdding ? 'bg-gray-800 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            {isAdding ? 'Cancel Process' : 'Deploy New Project'}
          </button>
          <button 
            onClick={handleLogout}
            className="px-6 py-3 glass border border-white/10 text-gray-400 hover:text-white font-black uppercase text-[10px] tracking-widest rounded-full transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      {isAdding && (
        <section className="glass rounded-3xl border border-white/10 p-10 mb-20 animate-in fade-in slide-in-from-top-10 duration-500">
          <div className="flex p-1 glass w-fit rounded-full mb-10 border border-white/5">
            <button 
              onClick={() => setActiveTab('coding')}
              className={`px-8 py-2 rounded-full font-black uppercase text-[9px] tracking-[0.2em] transition-all ${activeTab === 'coding' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
            >
              Development
            </button>
            <button 
              onClick={() => setActiveTab('design')}
              className={`px-8 py-2 rounded-full font-black uppercase text-[9px] tracking-[0.2em] transition-all ${activeTab === 'design' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
            >
              Creative
            </button>
          </div>

          <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Project Identity</label>
                <input
                  required
                  type="text"
                  className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 outline-none text-white font-medium"
                  placeholder="App name or Design title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Context / Description</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 outline-none text-white font-medium text-sm leading-relaxed"
                  placeholder="Explain the technical challenges or design vision..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-6">
              {activeTab === 'coding' ? (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Repository / Deployment URL</label>
                    <input
                      type="url"
                      className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 outline-none text-white font-mono text-xs"
                      placeholder="https://github.com/..."
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Technology Pipeline (CSV)</label>
                    <input
                      type="text"
                      className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 outline-none text-white font-mono text-xs"
                      placeholder="React, ThreeJS, Framer Motion"
                      value={techStack}
                      onChange={(e) => setTechStack(e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Design Taxonomy</label>
                    <select
                      className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 outline-none text-white font-bold text-xs uppercase tracking-widest"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="" className="bg-black text-white">Select Type</option>
                      <option value="Branding" className="bg-black text-white">Branding / Identity</option>
                      <option value="Poster" className="bg-black text-white">Poster Art</option>
                      <option value="UI Design" className="bg-black text-white">UI Design</option>
                      <option value="Banner" className="bg-black text-white">Marketing Banner</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3 px-1">Visual Asset</label>
                    <div className="relative group">
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full text-[10px] text-gray-500 file:mr-6 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white file:text-black hover:file:bg-blue-500 hover:file:text-white cursor-pointer"
                        onChange={handleFileChange}
                      />
                    </div>
                    {imageFile && (
                      <div className="mt-6 w-32 h-32 glass border border-white/10 rounded-2xl overflow-hidden p-1">
                        <img src={imageFile} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="md:col-span-2 flex justify-end gap-4 mt-6">
              <button 
                type="submit" 
                className="w-full md:w-auto px-10 py-4 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-blue-600 hover:text-white shadow-2xl transition-all active:scale-95"
              >
                Commit Project to Registry
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Projects List */}
      <section className="space-y-6">
        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-600 px-2">Production History</h3>
        <div className="grid gap-4">
          {projects.length === 0 ? (
            <div className="py-20 text-center glass rounded-3xl border border-white/5 italic text-gray-600 font-medium">
              No active deployments found.
            </div>
          ) : (
            projects.map(project => (
              <div key={project.id} className="glass p-6 rounded-3xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/10 transition-all">
                <div className="flex items-center gap-6 w-full">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${project.type === 'coding' ? 'bg-blue-500/10 text-blue-500' : 'bg-purple-500/10 text-purple-500'}`}>
                    {project.type === 'coding' ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 00-2 2z" /></svg>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg font-bold text-white truncate">{project.title}</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                      <span className="text-[9px] font-black uppercase text-gray-600 tracking-widest">{project.type} artifact</span>
                      <span className="text-[9px] mono text-gray-600">{new Date(project.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                  <button 
                    onClick={() => handleDelete(project.id)}
                    className="flex-1 md:flex-none px-6 py-3 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
