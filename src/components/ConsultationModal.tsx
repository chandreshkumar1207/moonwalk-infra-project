import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Phone, Mail, MapPin } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', projectType: 'EPC Construction', message: '' });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Consultation request] ${form.projectType} — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectType}\n\n${form.message}`);
    window.location.href = `mailto:moonwalk@moonwalkinfra.com?subject=${subject}&body=${body}`;
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[60]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-white rounded-[3rem] shadow-2xl z-[70] overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              {/* Left Side: Info */}
              <div className="p-12 md:p-16 bg-slate-50 text-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-display font-bold mb-6 leading-tight">
                    Request a <span className="text-primary">Consultation</span>
                  </h2>
                  <p className="text-slate-600 text-sm mb-12 leading-relaxed">
                    Connect with our engineering experts to discuss your upcoming infrastructure projects.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-primary">
                        <Phone size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</div>
                        <a href="tel:+919891057773" className="text-sm font-bold text-slate-900 hover:text-primary transition-colors">+91 98910 57773</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-primary">
                        <Mail size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</div>
                        <a href="mailto:moonwalk@moonwalkinfra.com" className="text-sm font-bold text-slate-900 hover:text-primary transition-colors break-all">moonwalk@moonwalkinfra.com</a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 pt-12 border-t border-slate-200">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <MapPin size={18} />
                      </div>
                      <div className="text-xs text-slate-600 font-medium leading-relaxed">
                        <span className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-1">Office &amp; Plant</span>
                        Kila No. 19/2, Village Patauda, Tehsil &amp; Dist. Jhajjar, Haryana – 124108
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="p-12 md:p-16 relative">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close consultation form"
                  className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X size={24} />
                </button>

                <form className="space-y-6" onSubmit={onSubmit}>
                  <div className="space-y-2">
                    <label htmlFor="cm-name" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input id="cm-name" required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="cm-email" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                    <input id="cm-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all" placeholder="you@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="cm-type" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Project Type</label>
                    <select id="cm-type" value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer">
                      <option>EPC Construction</option>
                      <option>PEB &amp; Steel Engineering</option>
                      <option>Integrated Turnkey</option>
                      <option>Warehouse / Logistics Park</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="cm-msg" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Message</label>
                    <textarea id="cm-msg" required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all resize-none" placeholder="Briefly describe your project — tonnage, location, timeline..."></textarea>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Submitting will open your email client with the message drafted to moonwalk@moonwalkinfra.com.
                  </p>
                  <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-sm hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group uppercase tracking-widest">
                    Submit Request
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConsultationModal;
