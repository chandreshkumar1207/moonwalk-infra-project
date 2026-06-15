import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Combine,
  Building,
  Factory,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Target,
  Layers,
  MessageSquare,
  PenTool,
  ShoppingCart,
  Hammer,
  Construction,
  PencilRuler,
  HardHat,
  Wrench,
  Trees
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CapabilitiesPage = () => {
  const [activeFlow, setActiveFlow] = useState<'peb' | 'epc' | 'fabrication' | 'turnkey'>('peb');
  const capabilities = [
    {
      id: 'epc',
      title: 'EPC Construction',
      description: 'Comprehensive Engineering, Procurement, and Construction services for large-scale industrial and infrastructure projects.',
      icon: <Combine />,
      image: '/images/capabilities/epc.jpg',
      features: [
        'End-to-end project management',
        'Structural design and engineering',
        'Material procurement and logistics',
        'Civil and MEP execution'
      ]
    },
    {
      id: 'peb',
      title: 'PEB & Steel Engineering',
      description: 'Specialized Pre-Engineered Building solutions and heavy structural steel engineering for complex architectures.',
      icon: <Building />,
      image: '/images/capabilities/peb-steel.jpg',
      features: [
        'Custom PEB design and fabrication',
        'Heavy structural steel girders',
        'High-rise steel structures',
        'Complex bridge fabrication'
      ]
    },
    {
      id: 'fabrication',
      title: 'Structural Fabrication',
      description: 'Fabrication of heavy industrial components and steel structures at our Patauda, Jhajjar plant using CNC cutting, drilling and automated welding.',
      icon: <Layers />,
      image: '/images/capabilities/fabrication.jpg',
      features: [
        'CNC Cutting & Drilling',
        'Automated Welding Systems',
        'Heavy Industrial Girders',
        'Custom Steel Components'
      ]
    },
    {
      id: 'turnkey',
      title: 'Integrated Turnkey',
      description: 'Design-to-delivery turnkey execution with a single point of responsibility — from structural design through commissioning.',
      icon: <Factory />,
      image: '/images/capabilities/turnkey.jpg',
      features: [
        'Concept to commissioning',
        'Integrated supply chain',
        'On-site installation and testing',
        'Post-completion support'
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/site/capabilities-banner.jpg" 
            alt="Capabilities" 
            className="w-full h-full object-cover opacity-[0.75]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-white/40 to-white" />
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
              Our Expertise
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-md">
              Our <br /> <span className="text-primary italic">Capabilities</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Delivering integrated EPC, PEB, and Turnkey solutions 
              that redefine industrial standards through precision and scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Capabilities */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative rounded-[3rem] bg-white border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 overflow-hidden flex flex-col"
              >
                {/* HERO IMAGE with title overlay */}
                <div className="relative h-[280px] overflow-hidden">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Dark gradient at the bottom for title legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                  {/* Section index pill — top right */}
                  <div className="absolute top-6 right-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-primary text-[9px] font-black uppercase tracking-[0.3em] shadow-lg">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      0{i + 1}
                    </div>
                  </div>

                  {/* Floating icon badge — bottom left */}
                  <div className="absolute bottom-6 left-6 w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-xl border border-white/40 group-hover:scale-110 transition-transform duration-500">
                    {React.cloneElement(cap.icon as React.ReactElement, { size: 24 })}
                  </div>

                  {/* Title overlaid on image */}
                  <div className="absolute bottom-6 right-6 left-24">
                    <h2 className="text-2xl md:text-3xl font-display font-black text-white tracking-tight uppercase leading-tight text-right">
                      {cap.title}
                    </h2>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-10 lg:p-12 flex flex-col flex-grow">
                  <p className="text-slate-600 text-base leading-relaxed mb-8 font-medium">
                    {cap.description}
                  </p>

                  {/* Feature bullets — 2 columns, tighter */}
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-10">
                    {cap.features.map((feature, j) => (
                      <div key={j} className="flex items-start gap-3 text-slate-700 font-bold text-xs leading-snug">
                        <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Inline spec strip — single horizontal row */}
                  <div className="grid grid-cols-4 bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden mb-8">
                    {[
                      { label: 'Standard',  value: 'IS / ISO' },
                      { label: 'Precision', value: '± 0.5 mm' },
                      { label: 'Capacity',  value: '36K MT' },
                      { label: 'Tech',      value: 'CNC / BIM' }
                    ].map((spec, si) => (
                      <div
                        key={spec.label}
                        className={`px-4 py-4 text-center ${si < 3 ? 'border-r border-slate-100' : ''}`}
                      >
                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5">{spec.label}</div>
                        <div className="text-[11px] font-display font-black text-slate-900 leading-tight">{spec.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTAs — primary link to detail page, secondary link to contact */}
                  <div className="mt-auto pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/capabilities/${cap.id}`}
                      className="inline-flex items-center gap-3 bg-primary text-white px-5 py-3 rounded-xl font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-primary-dark hover:gap-4 transition-all"
                    >
                      Learn More
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold text-[10px] uppercase tracking-[0.3em] transition-colors"
                    >
                      Technical Inquiry
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Lifecycle — PEB / EPC toggle */}
      <section className="py-32 relative overflow-hidden">
        {/* Soft gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/20 to-white pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-8">
              Project Lifecycle
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 tracking-tighter uppercase leading-none">
              From concept <br /> to <span className="text-primary italic">commissioning</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
              Two parallel workflows — pre-engineered structures and full-scope
              EPC builds. Toggle below to see the stages for each.
            </p>
          </div>

          {/* Workflow tab toggle — 4 options, wraps on mobile */}
          <div className="flex justify-center mb-16">
            <div className="inline-flex flex-wrap justify-center p-1.5 bg-slate-100 border border-slate-200 rounded-full gap-1">
              {([
                { key: 'peb',         label: 'PEB' },
                { key: 'epc',         label: 'EPC' },
                { key: 'fabrication', label: 'Fabrication' },
                { key: 'turnkey',     label: 'Turnkey' }
              ] as const).map(t => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveFlow(t.key)}
                  className={`relative px-5 md:px-6 py-2.5 md:py-3 text-[10px] md:text-[11px] font-black uppercase tracking-[0.25em] rounded-full transition-all duration-300 ${
                    activeFlow === t.key
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {(() => {
            const PEB_STEPS = [
              { step: '01', title: 'Consultation',  desc: 'Technical scoping and feasibility analysis.',  icon: <MessageSquare />, deliverable: 'Project Brief' },
              { step: '02', title: 'Design & BIM',  desc: '3D modelling and structural simulation.',       icon: <PenTool />,       deliverable: 'Approved Drawings' },
              { step: '03', title: 'Procurement',   desc: 'Sourcing of certified steel and components.',   icon: <ShoppingCart />,  deliverable: 'Material Receipt' },
              { step: '04', title: 'Fabrication',   desc: 'CNC-driven shop manufacturing in Patauda.',     icon: <Hammer />,        deliverable: 'Shop Components' },
              { step: '05', title: 'Erection',      desc: 'On-site structural assembly and handover.',     icon: <Construction />,  deliverable: 'Commissioned Site' }
            ];
            const EPC_STEPS = [
              { step: '01', title: 'Design & Engineering', desc: 'Concept design, structural engineering and MEP coordination.', icon: <PencilRuler />, deliverable: 'Approved Drawings' },
              { step: '02', title: 'EPC Construction',     desc: 'Civil and structural construction on site.',                   icon: <HardHat />,     deliverable: 'Structure Complete' },
              { step: '03', title: 'Sector Fit-Out',       desc: 'Warehousing, industrial, hospitality, institutional builds.',  icon: <Building />,    deliverable: 'Sector-Ready Building' },
              { step: '04', title: 'MEPF Services',        desc: 'Mechanical, electrical, plumbing and fire-fighting systems.',  icon: <Wrench />,      deliverable: 'Building Services Commissioned' },
              { step: '05', title: 'Landscaping & External',desc: 'Landscaping, external infrastructure and project handover.',  icon: <Trees />,       deliverable: 'Site Handover' }
            ];
            const FAB_STEPS = [
              { step: '01', title: 'Shop Drawings',      desc: 'Tekla-detailed shop drawings with material take-off.',   icon: <PenTool />,      deliverable: 'Cutting Plans' },
              { step: '02', title: 'Material Receipt',   desc: 'Mill test certificate verification and tagging.',        icon: <ShoppingCart />, deliverable: 'Tagged Inventory' },
              { step: '03', title: 'Cutting & Forming',  desc: 'CNC cutting, drilling and roll-forming operations.',     icon: <Hammer />,       deliverable: 'Formed Sections' },
              { step: '04', title: 'Welding & QC',       desc: 'Automated welding with UT / MPI inspection.',            icon: <ShieldCheck />,  deliverable: 'Inspected Assemblies' },
              { step: '05', title: 'Coating & Dispatch', desc: 'Surface prep, painting and packaged dispatch.',          icon: <Layers />,       deliverable: 'Shop Components' }
            ];
            const TURNKEY_STEPS = [
              { step: '01', title: 'Concept Brief',    desc: 'Client brief, site survey and feasibility.',           icon: <MessageSquare />, deliverable: 'Concept Note' },
              { step: '02', title: 'Detailed Design',  desc: 'Structural, civil and MEPF design coordination.',      icon: <PenTool />,        deliverable: 'IFC Drawings' },
              { step: '03', title: 'Procurement',      desc: 'Material sourcing aligned to project schedule.',       icon: <ShoppingCart />,   deliverable: 'Site-Ready Materials' },
              { step: '04', title: 'Build & Install',  desc: 'Civil, structure, MEPF and finishes integrated.',      icon: <Construction />,   deliverable: 'Building Built' },
              { step: '05', title: 'Commission',       desc: 'Testing, training, snag closure and handover.',        icon: <CheckCircle2 />,   deliverable: 'Operations Ready' }
            ];
            const STEPS =
              activeFlow === 'peb'         ? PEB_STEPS :
              activeFlow === 'epc'         ? EPC_STEPS :
              activeFlow === 'fabrication' ? FAB_STEPS :
                                             TURNKEY_STEPS;
            return (
              <div key={activeFlow} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-12 relative">
                {STEPS.map((item, i) => (
                  <motion.div
                    key={`${activeFlow}-${item.step}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="relative group"
                  >
                    {i < STEPS.length - 1 && (
                      <svg
                        className="hidden lg:block absolute top-1/2 -translate-y-1/2 -right-2 z-0 text-slate-300 group-hover:text-primary transition-colors duration-500"
                        width="20" height="14" viewBox="0 0 20 14" fill="none"
                      >
                        <path d="M0 7 L13 7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                        <path d="M12 2 L18 7 L12 12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}

                    <div className="relative bg-white border border-slate-100 rounded-3xl p-7 shadow-sm hover:shadow-2xl hover:shadow-slate-200/40 hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 h-full flex flex-col">
                      <div className="absolute -top-4 left-7 px-3 py-1 bg-primary text-white rounded-full text-[10px] font-black tracking-widest shadow-md">
                        STEP {item.step}
                      </div>

                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 mt-3 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
                      </div>

                      <h4 className="text-base font-display font-black text-slate-900 mb-3 uppercase tracking-tight leading-tight">
                        {item.title}
                      </h4>

                      <p className="text-xs text-slate-500 leading-relaxed font-medium mb-6 flex-grow">
                        {item.desc}
                      </p>

                      <div className="pt-4 border-t border-dashed border-slate-200">
                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-[0.25em] mb-1">Deliverable</div>
                        <div className="text-xs font-bold text-primary">{item.deliverable}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Capacity & Scale Section - Redesigned */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-[3rem] overflow-hidden shadow-2xl">
                <div className="bg-white p-2">
                  <img src="/images/capabilities/structural-steel.jpg" className="w-full h-full object-cover rounded-[2rem]" alt="Steel Work" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-white p-2">
                  <img src="/images/welspun/banner.jpg" className="w-full h-full object-cover rounded-[2rem]" alt="Factory" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-white p-2 col-span-2 aspect-video">
                  <img src="/images/bangladesh-hostel-building/banner.jpg" className="w-full h-full object-cover rounded-[2rem]" alt="Infrastructure" referrerPolicy="no-referrer" />
                </div>
              </div>
              
              {/* Floating Blueprint Stat - Light Mode */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[3rem] text-slate-900 shadow-2xl border border-slate-100 z-20"
              >
                <div className="text-6xl font-black mb-2 font-display italic text-primary">36K</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">MT Annual Capacity</div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[2px] bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Scale & Precision</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-10 tracking-tighter uppercase leading-[0.9]">
                High Volume <br /> <span className="text-primary italic">Zero Error</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
                Our manufacturing facility is engineered for high-volume output while maintaining 
                micro-level precision. We utilize automated submerged arc welding and CNC 
                plasma cutting to ensure every component is perfect.
              </p>
              
              <div className="grid gap-6">
                {[
                  { title: 'Automated Production', desc: 'Robotic integration across all fabrication lines.' },
                  { title: 'Digital Inspection', desc: 'Real-time weld logging and ultrasonic testing.' },
                  { title: 'Expert Engineering', desc: 'Specialized team for complex mega-projects.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-8 p-8 bg-white rounded-3xl border border-slate-100 group hover:border-primary transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <div className="flex-grow">
                      <h5 className="font-black text-slate-900 text-lg uppercase tracking-tight group-hover:text-primary transition-colors">{item.title}</h5>
                      <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards - Redesigned */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-8">
                Quality Assurance
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-10 tracking-tighter uppercase leading-[0.9]">
                Zero Defect <br /> <span className="text-primary italic">Tolerance</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
                Our multi-stage inspection process ensures that every structural component 
                meets international safety and durability standards.
              </p>
              
              <div className="space-y-4">
                {[
                  { label: 'Raw Material Testing',  display: '100%',       bar: 100 },
                  { label: 'Weld Quality (UT/MPI)', display: '100%',       bar: 100 },
                  { label: 'Dimensional Accuracy',  display: '99.9%',      bar: 99.9 },
                  { label: 'Coating Thickness',     display: '30–220μm',   bar: 100 }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                      <span className="text-xl font-black text-slate-900 font-display italic">{item.display}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.bar}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'Raw Material', value: '100%',      sub: 'Ultrasonic Tested' },
                { label: 'Welding',      value: 'X-Ray',     sub: 'Quality Checked' },
                { label: 'Tolerance',    value: '±1mm',      sub: 'Precision Guaranteed' },
                { label: 'Coating',      value: '30–220μm',  sub: 'DFT Range' }
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className="aspect-square rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-center shadow-sm hover:border-primary hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
                >
                  <div className="absolute -right-4 -top-4 text-primary/5 group-hover:text-primary/10 transition-colors">
                    <ShieldCheck size={120} />
                  </div>
                  <div className="text-3xl font-black text-primary mb-2 group-hover:scale-110 transition-transform font-display italic">{stat.value}</div>
                  <div className="text-[10px] font-bold text-slate-900 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-[8px] text-slate-400 uppercase tracking-widest font-bold">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced Layout */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-8"
            >
              Strategic Advantage
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 tracking-tighter uppercase leading-none"
            >
              Why Partner <span className="text-primary italic">With Us?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 max-w-2xl mx-auto text-lg font-medium"
            >
              Domain experience, integrated fabrication, and a track record of 250+ delivered projects.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'In-house Design',
                desc: '300+ structural engineering and erection professionals. Detailing on Tekla and Staad to Indian Standards for wind and seismic conditions.',
                icon: <ShieldCheck />,
                accent: 'bg-blue-500'
              },
              {
                title: 'Delivery Before Time',
                desc: 'DBT — our Delivery Before Time Guarantee. Promptness and punctuality built into every PEB project to protect the overall cost-saving goal.',
                icon: <Zap />,
                accent: 'bg-primary'
              },
              {
                title: '360° Standing Seam Roof',
                desc: 'In-house 360° standing seam machine and a 10-year leak-proof warranty on the roof system — one of the few firms in India with this capability.',
                icon: <Target />,
                accent: 'bg-orange-500'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group relative p-12 rounded-[3.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary mb-10 shadow-xl group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                    {React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
                  </div>
                  
                  <h4 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-primary transition-colors uppercase tracking-tight leading-none">
                    {item.title}
                  </h4>
                  
                  <p className="text-slate-500 text-base leading-relaxed font-medium mb-10">
                    {item.desc}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-1 rounded-full bg-slate-200 group-hover:bg-primary transition-colors" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-primary transition-colors">Core Philosophy</span>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 w-full h-1.5 ${item.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities CTA */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -mr-[400px] -mt-[400px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -ml-[300px] -mb-[300px] animate-pulse delay-1000" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
            <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
            <div className="absolute inset-0 z-0 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-1000">
              <img 
                src="/images/site/industrial-growth-2.jpg"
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
                  Start Your Journey
                </div>
                <h2 className="text-xl md:text-3xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
                  Ready to Build Your <br /> <span className="text-primary italic">Next Landmark?</span>
                </h2>
                <p className="text-slate-500 text-sm mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
                  Our engineering team is ready to provide a detailed consultation and 
                  technical proposal for your infrastructure requirements.
                </p>
                <Link to="/contact" className="inline-block bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em] group/btn relative overflow-hidden">
                  <span className="relative z-10">Get a Technical Quote</span>
                  <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CapabilitiesPage;
