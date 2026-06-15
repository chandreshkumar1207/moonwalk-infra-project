import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Building2,
  HelpCircle
} from 'lucide-react';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Project Inquiry', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    const subject = encodeURIComponent(`[Website] ${form.subject} — ${form.name}`);
    window.location.href = `mailto:moonwalk@moonwalkinfra.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/site/contact-banner.jpg" 
            alt="Contact Moonwalk Infra" 
            className="w-full h-full object-cover opacity-[0.65]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-white" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-[0.05]">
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
              Get In Touch
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1]">
              Talk to our <br /> <span className="text-primary italic">Engineering</span> Team
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              For tender enquiries, design briefs, and project consultations — share
              your scope and our team will respond within one working day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-32 relative overflow-hidden">
        {/* Subtle Section Divider */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-primary/50 to-transparent" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="p-12 rounded-[4rem] bg-slate-50 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700">
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Send a Message</h2>
                <p className="text-xs text-slate-500 mb-8">
                  Submitting will open your email client with the message drafted to
                  <a href="mailto:moonwalk@moonwalkinfra.com" className="text-primary font-bold ml-1">moonwalk@moonwalkinfra.com</a>.
                </p>
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="cf-name" className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-4">Full Name</label>
                      <input id="cf-name" required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-slate-900 font-medium" placeholder="Your name" />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="cf-email" className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-4">Email Address</label>
                      <input id="cf-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-slate-900 font-medium" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="cf-phone" className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-4">Phone Number</label>
                      <input id="cf-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all text-slate-900 font-medium" placeholder="+91 ..." />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="cf-subject" className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-4">Subject</label>
                      <div className="relative">
                        <select id="cf-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all appearance-none cursor-pointer text-slate-900 font-medium">
                          <option>Project Inquiry</option>
                          <option>Partnership Opportunity</option>
                          <option>Career Inquiry</option>
                          <option>General Support</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                          <HelpCircle size={18} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="cf-message" className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-4">Message</label>
                    <textarea id="cf-message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none text-slate-900 font-medium" placeholder="Project scope, timeline, location..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-5 rounded-xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all flex items-center justify-center gap-4 group uppercase tracking-[0.3em] relative overflow-hidden">
                    <span className="relative z-10">Send Message</span>
                    <Send size={20} className="relative z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-12"
            >
              <div className="p-12 rounded-[3.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 group">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-10 group-hover:text-primary transition-colors">Office &amp; Plant</h3>
                <div className="flex gap-8">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-primary shrink-0 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Building2 size={28} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-base leading-relaxed font-medium mb-4">
                      Kila No. 19/2, Village Patauda,<br />
                      Tehsil &amp; Dist. Jhajjar,<br />
                      Haryana – 124108
                    </p>
                    <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">3,15,000 sq. ft. facility · 36,000 MT annual capacity</p>
                  </div>
                </div>
              </div>

              <div className="p-12 rounded-[3.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 group">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-10 group-hover:text-primary transition-colors">Direct Contact</h3>
                <div className="space-y-8">
                  <div className="flex items-center gap-8">
                    <div className="w-14 h-14 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                      <Phone size={24} />
                    </div>
                    <a href="tel:+919891057773" className="text-lg font-bold text-slate-900 hover:text-primary transition-colors">+91 98910 57773</a>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="w-14 h-14 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                      <Mail size={24} />
                    </div>
                    <a href="mailto:moonwalk@moonwalkinfra.com" className="text-lg font-bold text-slate-900 hover:text-primary transition-colors break-all">moonwalk@moonwalkinfra.com</a>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="w-14 h-14 rounded-[1.25rem] bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                      <Clock size={24} />
                    </div>
                    <div className="text-lg font-bold text-slate-900">Mon – Sat: 9:00 AM – 6:00 PM</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Common Inquiries
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 tracking-tight">Frequently Asked <span className="text-primary italic">Questions</span></h2>
            <p className="text-base text-slate-500 max-w-2xl mx-auto mt-8 font-medium">
              Quick answers to common inquiries about our services and project execution.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {[
              { q: 'What is your typical project lead time?', a: 'Lead times depend on tonnage, design complexity, and site readiness. Standard PEB warehouses are delivered in 8–12 weeks from design freeze; larger turnkey projects are scoped individually.' },
              { q: 'Do you handle projects outside India?', a: 'Yes. We have delivered export projects including a staff hostel in Rampal, Bangladesh, and can scope international engagements case-by-case.' },
              { q: 'Can you handle turnkey EPC projects?', a: 'Yes. We deliver design-build EPC with structural design, fabrication at our Jhajjar plant, supply logistics, site erection, and commissioning under a single point of responsibility.' },
              { q: 'Which certifications and approvals do you hold?', a: 'We are ISO 9001 certified and RDSO-approved for railway projects. Additional approvals are listed on the Certifications section of the homepage.' }
            ].map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="p-12 bg-white rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 group"
              >
                <div className="flex gap-6 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <HelpCircle size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{faq.q}</h4>
                </div>
                <p className="text-slate-500 text-base font-medium leading-relaxed pl-18">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] md:h-[600px] w-full relative overflow-hidden">
        <iframe
          title="Moonwalk Infraprojects Pvt. LTD. — Patauda, Haryana location map"
          src="https://www.google.com/maps?q=Moonwalk+Infraprojects+Pvt.+LTD.,+Patauda,+Haryana+124108&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="relative z-10"
        />
      </section>
    </div>
  );
};

export default ContactPage;
