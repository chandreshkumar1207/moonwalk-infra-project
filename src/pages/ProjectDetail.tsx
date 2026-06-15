import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  ArrowLeft, 
  Calendar, 
  Weight, 
  Maximize, 
  ChevronRight, 
  ChevronLeft,
  Building2,
  HardHat,
  ShieldCheck,
  CheckCircle2,
  X
} from 'lucide-react';
import { PROJECTS } from '../components/Sections';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === Number(id));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Project Not Found</h2>
          <Link to="/projects" className="text-primary font-bold flex items-center gap-2 justify-center">
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = project.gallery || [project.image];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryImages.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="relative py-24 md:py-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link 
              to="/projects" 
              className="inline-flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-12 text-xs font-bold uppercase tracking-[0.3em]"
            >
              <ArrowLeft size={16} />
              Portfolio
            </Link>
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <div className="max-w-4xl">
                <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
                  {project.category}
                </div>
                <h1 className="text-4xl md:text-8xl font-display font-black text-white leading-[0.9] tracking-tighter uppercase mb-10">
                  {project.title}
                </h1>
                <div className="flex flex-wrap gap-8 text-white/60 text-sm font-medium">
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-primary" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 size={18} className="text-primary" />
                    {project.sector}
                  </div>
                </div>
              </div>


            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Left: Summary & Specs */}
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-8 uppercase tracking-tight flex items-center gap-4">
                  Project <span className="text-primary italic">Overview</span>
                  <div className="flex-grow h-px bg-slate-100" />
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  {project.description}
                </p>
              </div>

              {/* Technical Specifications */}
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-10 uppercase tracking-tight flex items-center gap-4">
                  Technical <span className="text-primary italic">Specifications</span>
                  <div className="flex-grow h-px bg-slate-100" />
                </h2>
                <div className="grid sm:grid-cols-2 gap-x-16 gap-y-2">
                  {[
                    { label: 'Structural Type', value: project.category, icon: <HardHat size={20} /> },
                    { label: 'Weight / Area', value: project.stats?.tonnage || project.stats?.area || 'Custom Scale', icon: <Weight size={20} /> },
                    { label: 'Execution Mode', value: project.executionMode || 'Design-Build', icon: <Maximize size={20} /> },
                    { label: 'Quality Standard', value: 'ISO 9001:2015', icon: <ShieldCheck size={20} /> }
                  ].map((spec, i) => (
                    <div key={i} className="flex items-center gap-5 py-5 border-b border-slate-100">
                      <div className="text-primary shrink-0">{spec.icon}</div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{spec.label}</div>
                        <div className="text-lg font-bold text-slate-900 leading-tight">{spec.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Gallery Section */}
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-10 uppercase tracking-tight flex items-center gap-4">
                  Visual <span className="text-primary italic">Gallery</span>
                  <div className="flex-grow h-px bg-slate-100" />
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {galleryImages.map((img, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 0.98 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedIndex(i)}
                      className="cursor-pointer relative aspect-square rounded-[2rem] overflow-hidden group shadow-lg"
                    >
                      <img 
                        src={img} 
                        alt={`${project.title} Gallery ${i + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Maximize className="text-white" size={32} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Sidebar Info */}
            <div className="space-y-10">
              <div>
                <h3 className="text-xl font-bold mb-8 pb-6 border-b border-slate-200 uppercase tracking-widest text-slate-900">Project Highlights</h3>
                <ul className="space-y-5">
                  {[
                    'Design Compliance Check',
                    'Zero-Error Fabrication',
                    'On-Site Safety Protocol',
                    'Technical Documentation',
                    'Client Satisfaction Review'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-medium text-slate-600">
                      <CheckCircle2 size={18} className="text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 rounded-[3.5rem] bg-primary text-white text-center shadow-2xl shadow-primary/40 group overflow-hidden relative">
                <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dust.png')]" />
                <div className="relative z-10">
                  <Building2 size={48} className="mx-auto mb-6 animate-float" />
                  <h3 className="text-2xl font-black mb-4 uppercase leading-tight tracking-tighter">Ready for Your Next Project?</h3>
                  <p className="text-white/80 text-sm mb-8 font-medium leading-relaxed">
                    Consult with our engineering experts today for your infrastructure needs.
                  </p>
                  <Link 
                    to="/contact" 
                    className="w-full bg-white text-primary py-5 rounded-2xl font-bold text-xs uppercase tracking-widest block transition-transform group-hover:scale-105"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox / Fullscreen Image */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute top-10 right-10 text-white hover:text-primary transition-colors bg-white/10 p-4 rounded-full z-[110]"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={32} />
            </motion.button>

            {/* Navigation Buttons */}
            {galleryImages.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 md:left-10 text-white hover:text-primary transition-all bg-white/10 p-4 rounded-full z-[110] hover:scale-110 active:scale-95"
                >
                  <ChevronLeft size={32} />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 md:right-10 text-white hover:text-primary transition-all bg-white/10 p-4 rounded-full z-[110] hover:scale-110 active:scale-95"
                >
                  <ChevronRight size={32} />
                </button>

                {/* Counter */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 font-bold tracking-widest text-xs py-2 px-6 bg-white/10 rounded-full">
                  {selectedIndex + 1} / {galleryImages.length}
                </div>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={selectedIndex}
                initial={{ scale: 0.9, opacity: 0, x: 20 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.9, opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                src={galleryImages[selectedIndex]}
                alt="Project Full View"
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
