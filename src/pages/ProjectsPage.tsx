import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ExternalLink, Filter, Search, PenTool, ShoppingCart, Factory, Construction, Plus, Globe } from 'lucide-react';
import { PROJECTS } from '../components/Sections';

const ProjectsPage = () => {
  const [filter, setFilter] = useState<'All' | 'Structural Steel' | 'EPC' | 'PEB'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = PROJECTS.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/site/banner-2.jpg" 
            alt="Projects Portfolio" 
            className="w-full h-full object-cover opacity-[0.75]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-white/40 to-white" />
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-[0.05]">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#000000_1px,transparent_1px),linear-gradient(to_bottom,#000000_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-1/4 left-10 w-64 h-64 border border-primary rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-primary rounded-full animate-pulse delay-700" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-10">
              Our Portfolio
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-md">
              Project <br /> <span className="text-primary italic">Portfolio</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Selected PEB, structural steel and EPC projects delivered across
              industrial, infrastructure, hospitality and institutional sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-10 border-b border-slate-100 sticky top-20 z-30 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex gap-3 bg-slate-50 p-2 rounded-[2rem] border border-slate-100 w-full lg:w-auto overflow-x-auto no-scrollbar">
              {['All', 'PEB', 'EPC'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat as any)}
                  className={`px-8 py-3.5 rounded-[1.5rem] text-xs font-bold transition-all whitespace-nowrap uppercase tracking-widest ${
                    filter === cat ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'text-slate-500 hover:text-primary hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-[450px]">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search projects, clients, or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-8 py-5 rounded-[2rem] bg-slate-50 border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-base font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                    <Link 
                      to={`/projects/${project.id}`}
                      className="group relative border-r border-b border-slate-200 p-8 lg:p-12 hover:bg-slate-50 transition-colors duration-500 flex flex-col"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-10 shadow-lg grayscale group-hover:grayscale-0 transition-all duration-700">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-6 left-6">
                          <span className="bg-slate-900 text-white px-5 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.2em]">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-6">
                          <h3 className="text-2xl font-bold font-display text-slate-900 group-hover:text-primary transition-colors leading-tight uppercase tracking-tight">
                            {project.title}
                          </h3>
                          <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-300 group-hover:border-primary group-hover:text-primary transition-all duration-500 shrink-0">
                            <ExternalLink size={16} />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-8">
                          <MapPin size={12} className="text-primary" />
                          {project.location}
                        </div>

                        {/* Technical Dossier Specs */}
                        <div className="space-y-3 mb-10">
                          <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client</span>
                            <span className="text-xs font-black text-slate-900">{project.client}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scale</span>
                            <span className="text-xs font-black text-primary">{project.stats?.tonnage || 'Industrial'}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span className="text-xs font-black text-slate-900 uppercase tracking-tighter">Verified</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-slate-500 leading-relaxed font-medium line-clamp-2">
                        {project.description}
                      </p>
                    </Link>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-48">
              <div className="w-24 h-24 rounded-[2rem] bg-slate-100 flex items-center justify-center text-slate-300 mx-auto mb-8">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">No projects found</h3>
              <p className="text-sm text-slate-500 font-medium">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </section>

      {/* Execution Process - Redesigned to match Capabilities Blueprint Flow */}
      <section className="py-32 relative overflow-hidden">
        {/* Technical Grid Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-8">
              Delivery Protocol
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 tracking-tighter uppercase leading-none">
              Execution <span className="text-primary italic">Protocol</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
              A systematic approach to project execution ensuring precision 
              from structural design to final on-site assembly.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-[24px] left-0 w-full h-[1px] bg-slate-200 -translate-y-1/2 z-0 overflow-hidden">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-1/3 h-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              />
            </div>
            
            <div className="grid lg:grid-cols-4 gap-12 relative z-10">
              {[
                { step: '01', title: 'Engineering', desc: 'Detailed structural design and BIM modeling.', icon: <PenTool size={32} /> },
                { step: '02', title: 'Procurement', desc: 'Sourcing high-grade steel and materials.', icon: <ShoppingCart size={32} /> },
                { step: '03', title: 'Fabrication', desc: 'Precision manufacturing in our Jhajjar facility.', icon: <Factory size={32} /> },
                { step: '04', title: 'Execution', desc: 'On-site installation and project handover.', icon: <Construction size={32} /> }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className="group"
                >
                  <div className="relative flex flex-col items-center text-center">
                    {/* Step Number Bubble */}
                    <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary text-xs font-mono font-bold mb-10 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500 shadow-xl group-hover:shadow-primary/40 relative z-20">
                      <div className="absolute -inset-1.5 rounded-full border border-dashed border-slate-200 group-hover:border-primary/40 group-hover:animate-[spin_8s_linear_infinite] transition-colors" />
                      {item.step}
                    </div>

                    {/* Content Card */}
                    <div className="p-12 rounded-[3.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 group-hover:-translate-y-4 w-full relative overflow-hidden">
                      {/* Decorative Background Icon */}
                      <div className="absolute -right-10 -bottom-10 text-slate-900/[0.02] group-hover:text-primary/[0.05] transition-colors duration-500">
                        {React.cloneElement(item.icon as React.ReactElement, { size: 240 })}
                      </div>

                      {/* Architectural Corner Marks */}
                      <div className="absolute top-6 left-6 text-slate-100 group-hover:text-primary/20 transition-colors"><Plus size={10} /></div>
                      <div className="absolute top-6 right-6 text-slate-100 group-hover:text-primary/20 transition-colors"><Plus size={10} /></div>
                      <div className="absolute bottom-6 left-6 text-slate-100 group-hover:text-primary/20 transition-colors"><Plus size={10} /></div>
                      <div className="absolute bottom-6 right-6 text-slate-100 group-hover:text-primary/20 transition-colors"><Plus size={10} /></div>

                      {/* Icon Container */}
                      <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center text-primary mb-10 mx-auto group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                        {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                      </div>

                      <h4 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-tight group-hover:text-primary transition-colors relative z-10">{item.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium relative z-10">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project CTA */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -mr-[400px] -mt-[400px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -ml-[300px] -mb-[300px] animate-pulse delay-1000" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
            <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-1000">
              <img 
                src="/images/site/banner-4.jpg" 
                alt="CTA Background" 
                className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-block px-6 py-3 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.5em] mb-12">
                  Let's Build Together
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
                  Have a Project in <br /> <span className="text-primary italic">Mind?</span>
                </h2>
                <p className="text-slate-500 text-base mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
                  Whether it's a complex bridge or a large-scale industrial hub, our engineering 
                  team is ready to bring your vision to life with precision and speed.
                </p>
                <div className="flex flex-wrap justify-center gap-10">
                  <Link to="/contact" className="bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em] group/btn relative overflow-hidden">
                    <span className="relative z-10">Start a Conversation</span>
                    <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
                  </Link>
                  <Link to="/capabilities" className="bg-white border-2 border-slate-200 text-slate-900 px-16 py-8 rounded-2xl font-bold text-sm hover:border-primary hover:text-primary hover:bg-primary/5 transition-all uppercase tracking-[0.3em] shadow-sm">
                    View Capabilities
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
