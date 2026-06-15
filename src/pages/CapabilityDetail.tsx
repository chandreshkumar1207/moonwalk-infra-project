import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Combine,
  Building,
  Layers,
  Factory,
  MessageSquare,
  PenTool,
  ShoppingCart,
  Hammer,
  Construction,
  HardHat,
  Wrench,
  Trees,
  PencilRuler,
  Settings,
  Target,
  Cpu
} from 'lucide-react';
import { PROJECTS } from '../components/Sections';

type Step = { step: string; title: string; desc: string; deliverable: string; icon: React.ReactElement };
type Detail = {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  icon: React.ReactElement;
  image: string;
  scope: { title: string; items: string[]; icon: React.ReactElement }[];
  specs: { label: string; value: string }[];
  standards: string[];
  process: Step[];
  relatedCategory: 'EPC' | 'PEB' | 'Structural Steel';
};

const CAPABILITY_DETAILS: Record<string, Detail> = {
  epc: {
    slug: 'epc',
    title: 'EPC Construction',
    tagline: 'Engineering, Procurement & Construction under a single point of responsibility',
    intro:
      'Full-scope EPC delivery for industrial and infrastructure projects — from structural design and material planning through civil construction, MEP integration and final handover. Our integrated teams own the project end-to-end, removing coordination overhead between separate vendors and giving the client one accountable partner from concept to commissioning.',
    icon: <Combine />,
    image: '/images/capabilities/epc.jpg',
    scope: [
      {
        title: 'Engineering & Design',
        icon: <PencilRuler size={20} />,
        items: [
          'Structural design and analysis to Indian Standards',
          'BIM modelling and clash detection',
          'MEPF coordination across disciplines',
          'Statutory liaisoning and approvals'
        ]
      },
      {
        title: 'Procurement & Logistics',
        icon: <ShoppingCart size={20} />,
        items: [
          'Vendor evaluation and on-boarding',
          'Material sourcing with COA / mill test certificates',
          'Centralised procurement against project schedule',
          'Inbound logistics and site-staging coordination'
        ]
      },
      {
        title: 'Civil & Structural Execution',
        icon: <HardHat size={20} />,
        items: [
          'Civil works — foundation, RCC, masonry',
          'Steel structure erection and bolting',
          'Crane systems and heavy lifting',
          'Quality control at every milestone'
        ]
      },
      {
        title: 'MEPF & Handover',
        icon: <Wrench size={20} />,
        items: [
          'Mechanical, electrical, plumbing and fire-fighting installation',
          'System testing and commissioning',
          'Snag list closure and clean handover',
          'Post-handover defect liability support'
        ]
      }
    ],
    specs: [
      { label: 'Design Software', value: 'Tekla, Staad, AutoCAD, Revit' },
      { label: 'Steel Grade', value: 'IS 2062 E250 / E350' },
      { label: 'Welding Standards', value: 'AWS D1.1, IS 9595' },
      { label: 'Inspection', value: 'UT / MPI / Ultrasonic' }
    ],
    standards: ['IS 800 — Steel Structures', 'IS 875 — Loads', 'IS 456 — Plain & Reinforced Concrete', 'IS 1893 — Seismic Design'],
    process: [
      { step: '01', title: 'Design & Engineering',  desc: 'Concept design, structural engineering and MEPF coordination.',     deliverable: 'Approved Drawings',           icon: <PencilRuler /> },
      { step: '02', title: 'EPC Construction',      desc: 'Civil works, RCC, masonry and steel structure erection on site.',   deliverable: 'Structure Complete',          icon: <HardHat /> },
      { step: '03', title: 'Sector Fit-Out',        desc: 'Warehousing, industrial, hospitality or institutional fit-out.',    deliverable: 'Sector-Ready Building',       icon: <Building /> },
      { step: '04', title: 'MEPF Services',         desc: 'Mechanical, electrical, plumbing and fire-fighting systems.',       deliverable: 'Building Services Commissioned', icon: <Wrench /> },
      { step: '05', title: 'Landscaping & External',desc: 'Landscaping, external infrastructure and project handover.',        deliverable: 'Site Handover',               icon: <Trees /> }
    ],
    relatedCategory: 'EPC'
  },

  peb: {
    slug: 'peb',
    title: 'PEB & Steel Engineering',
    tagline: 'Pre-engineered buildings and heavy structural steel',
    intro:
      'Pre-engineered building solutions and heavy structural steel for warehouses, industrial sheds, hospitality, multi-storey commercial, hangars and metro infrastructure. Designed using Tekla and Staad detailing to Indian Standards for wind and seismic conditions, fabricated at our 3,15,000 sq. ft. Patauda plant, and erected by our in-house teams.',
    icon: <Building />,
    image: '/images/capabilities/peb-steel.jpg',
    scope: [
      {
        title: 'PEB Buildings',
        icon: <Building size={20} />,
        items: [
          'Custom PEB design and detailing',
          'Primary, secondary and accessory systems',
          'Wall and roof cladding integration',
          'Crane beams and mezzanines'
        ]
      },
      {
        title: 'Heavy Structural Steel',
        icon: <Layers size={20} />,
        items: [
          'Heavy steel girders and trusses',
          'Composite girders and floor systems',
          'High-rise steel frames',
          'Aircraft hangars and large clear-span structures'
        ]
      },
      {
        title: 'Railway & Metro Structures',
        icon: <Construction size={20} />,
        items: [
          'RDSO-approved supplier status',
          'Metro depot and station structures',
          'Loco-sheds and foot-over bridges',
          'Heavy girders for rolling stock maintenance facilities'
        ]
      },
      {
        title: '360° Standing Seam Roof',
        icon: <ShieldCheck size={20} />,
        items: [
          'In-house 360° standing-seam roll-forming machine',
          '10-year leak-proof warranty on roof system',
          'Galvalume coating and energy-efficient profiles',
          'One of the few firms in India offering this in-house'
        ]
      }
    ],
    specs: [
      { label: 'Design Software', value: 'Tekla Structures, Staad.Pro, 3D detailing' },
      { label: 'Annual Capacity', value: '36,000 MT' },
      { label: 'Plant Area',      value: '3,15,000 sq. ft. — Patauda, Jhajjar' },
      { label: 'Approvals',       value: 'RDSO approved, ISO 9001 certified' }
    ],
    standards: ['IS 800 — Steel Structures', 'IS 875 — Loads (Wind, Live, Seismic)', 'IS 1893 — Seismic Design', 'AISC, MBMA (international reference)'],
    process: [
      { step: '01', title: 'Consultation',  desc: 'Technical scoping and feasibility analysis.',          deliverable: 'Project Brief',       icon: <MessageSquare /> },
      { step: '02', title: 'Design & BIM',  desc: '3D modelling and structural simulation in Tekla.',     deliverable: 'Approved Drawings',   icon: <PenTool /> },
      { step: '03', title: 'Procurement',   desc: 'Sourcing of certified steel and accessories.',         deliverable: 'Material Receipt',    icon: <ShoppingCart /> },
      { step: '04', title: 'Fabrication',   desc: 'CNC-driven shop manufacturing in Patauda.',             deliverable: 'Shop Components',     icon: <Hammer /> },
      { step: '05', title: 'Erection',      desc: 'On-site structural assembly and handover.',             deliverable: 'Commissioned Site',   icon: <Construction /> }
    ],
    relatedCategory: 'PEB'
  },

  fabrication: {
    slug: 'fabrication',
    title: 'Structural Fabrication',
    tagline: 'CNC-driven fabrication of heavy industrial components',
    intro:
      'Precision fabrication of heavy industrial components and steel structures at our 3,15,000 sq. ft. Patauda plant. With 120+ in-house machines covering cutting, drilling, forming and finishing, we deliver high-tonnage girders and custom components to specification — without depending on third-party shops for the value-add stages.',
    icon: <Layers />,
    image: '/images/capabilities/fabrication.jpg',
    scope: [
      {
        title: 'Cutting & Shearing',
        icon: <Layers size={20} />,
        items: [
          'Plasma cutting (200 AMP)',
          '13 mm shear',
          'Cut-to-length and slitting line',
          'Profile-perfect edges, minimal waste'
        ]
      },
      {
        title: 'Drilling & Punching',
        icon: <Target size={20} />,
        items: [
          'CNC punching and drilling',
          'Radial drilling',
          'PTW and auxiliary lines',
          'Bolt-hole precision tolerances'
        ]
      },
      {
        title: 'Forming & Bending',
        icon: <Settings size={20} />,
        items: [
          'Press brake',
          'C & Z purlin roll forming with flange punching',
          '360° standing-seam roll forming',
          'Crimping and curving'
        ]
      },
      {
        title: 'Profiling & Finishing',
        icon: <Cpu size={20} />,
        items: [
          'Sheet profiling line',
          'Down-take pipe forming',
          'Surface preparation (SA 2.5)',
          'Coating thickness 30–220 μm (DFT range)'
        ]
      }
    ],
    specs: [
      { label: 'In-house Machines',  value: '120+ pieces of equipment' },
      { label: 'Plant Area',         value: '3,15,000 sq. ft. — Patauda, Jhajjar' },
      { label: 'Monthly Throughput', value: '3,000 tons fabrication' },
      { label: 'Welding Standards',  value: 'AWS D1.1, IS 9595' }
    ],
    standards: ['IS 800 — Steel Structures', 'IS 2062 — Steel Grade', 'AWS D1.1 — Structural Welding', 'IS 9595 — Welding Practice'],
    process: [
      { step: '01', title: 'Shop Drawings',     desc: 'Tekla-detailed shop drawings with material take-off.',  deliverable: 'Cutting Plans',       icon: <PenTool /> },
      { step: '02', title: 'Material Receipt',  desc: 'Mill test certificate verification and tagging.',       deliverable: 'Tagged Inventory',    icon: <ShoppingCart /> },
      { step: '03', title: 'Cutting & Forming', desc: 'CNC cutting, drilling and roll-forming operations.',    deliverable: 'Formed Sections',     icon: <Hammer /> },
      { step: '04', title: 'Welding & QC',      desc: 'Automated welding with UT / MPI inspection.',            deliverable: 'Inspected Assemblies', icon: <ShieldCheck /> },
      { step: '05', title: 'Coating & Dispatch',desc: 'Surface prep, painting and packaged dispatch.',          deliverable: 'Shop Components',     icon: <Settings /> }
    ],
    relatedCategory: 'Structural Steel'
  },

  turnkey: {
    slug: 'turnkey',
    title: 'Integrated Turnkey',
    tagline: 'Design-to-delivery turnkey execution under a single contract',
    intro:
      'Single-point-of-responsibility turnkey projects where Moonwalk owns every phase — concept, design, supply chain, fabrication, civil, structural, MEPF, finishes, commissioning and handover. The client signs one contract and deals with one team; we manage the trade interfaces, schedule and quality so the final building meets its operational brief on day one.',
    icon: <Factory />,
    image: '/images/capabilities/turnkey.jpg',
    scope: [
      {
        title: 'Single-point Ownership',
        icon: <ShieldCheck size={20} />,
        items: [
          'One contract across all trades',
          'One project manager as the client interface',
          'Trade-interface coordination handled in-house',
          'Single warranty across systems'
        ]
      },
      {
        title: 'Design & Engineering',
        icon: <PenTool size={20} />,
        items: [
          'Concept and detailed design',
          'Structural, civil and MEPF engineering',
          'BIM coordination and clash detection',
          'Statutory approvals and liaisoning'
        ]
      },
      {
        title: 'Supply Chain & Build',
        icon: <Factory size={20} />,
        items: [
          'Centralised procurement against project schedule',
          'In-house fabrication at Patauda',
          'Civil works and steel erection',
          'MEPF installation and finishes'
        ]
      },
      {
        title: 'Commissioning & Handover',
        icon: <CheckCircle2 size={20} />,
        items: [
          'System testing and load trials',
          'Operations and maintenance documentation',
          'Operator training and snag closure',
          'Clean handover with as-built drawings'
        ]
      }
    ],
    specs: [
      { label: 'Contract Model',     value: 'Lump-sum / EPCM / Design-Build' },
      { label: 'Project Sectors',    value: 'Hospitality, institutional, industrial, warehousing' },
      { label: 'DBT Guarantee',      value: 'Delivery Before Time commitment' },
      { label: 'Single Warranty',    value: 'Across structure + roof + services' }
    ],
    standards: ['IS 800, IS 875, IS 456, IS 1893', 'NBC 2016 — National Building Code', 'AWS D1.1 — Welding', 'IS 1646 — Fire Safety'],
    process: [
      { step: '01', title: 'Concept Brief',   desc: 'Client brief, site survey and feasibility.',         deliverable: 'Concept Note',        icon: <MessageSquare /> },
      { step: '02', title: 'Detailed Design', desc: 'Structural, civil and MEPF design coordination.',    deliverable: 'IFC Drawings',        icon: <PenTool /> },
      { step: '03', title: 'Procurement',     desc: 'Material sourcing aligned to schedule.',             deliverable: 'Site-Ready Materials', icon: <ShoppingCart /> },
      { step: '04', title: 'Build & Install', desc: 'Civil, structure, MEPF and finishes integrated.',    deliverable: 'Building Built',      icon: <Construction /> },
      { step: '05', title: 'Commission',      desc: 'Testing, training, snag closure and handover.',      deliverable: 'Operations Ready',    icon: <CheckCircle2 /> }
    ],
    relatedCategory: 'EPC'
  }
};

const CapabilityDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const detail = slug ? CAPABILITY_DETAILS[slug] : undefined;

  if (!detail) {
    return <Navigate to="/capabilities" replace />;
  }

  const relatedProjects = PROJECTS.filter(p => p.category === detail.relatedCategory).slice(0, 4);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={detail.image}
            alt=""
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/50 to-white" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] -mr-[200px] -mt-[200px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <Link
            to="/capabilities"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-10 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Capabilities
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                {React.cloneElement(detail.icon, { size: 24 })}
              </div>
              <div className="text-[10px] font-bold text-primary uppercase tracking-[0.4em]">Capability</div>
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-8 tracking-tight leading-[1.05]">
              {detail.title}
            </h1>
            <p className="text-xl md:text-2xl text-primary font-display italic mb-10 leading-snug">
              {detail.tagline}
            </p>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed font-medium">
              {detail.intro}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Scope of services */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="mb-14 max-w-3xl">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              Scope of Services
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
              What we <span className="text-primary italic">deliver</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {detail.scope.map((block, i) => (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-2xl hover:shadow-slate-200/40 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {block.icon}
                  </div>
                  <h4 className="text-lg font-display font-bold text-slate-900">{block.title}</h4>
                </div>
                <ul className="space-y-3">
                  {block.items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600 font-medium leading-relaxed">
                      <CheckCircle2 size={14} className="text-primary shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process flow */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/20 to-white pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              Process Flow
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
              How <span className="text-primary italic">we work</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-12 relative">
            {detail.process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative group"
              >
                {i < detail.process.length - 1 && (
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
                    STEP {step.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 mt-3 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    {React.cloneElement(step.icon, { size: 24 })}
                  </div>
                  <h4 className="text-base font-display font-black text-slate-900 mb-3 uppercase tracking-tight leading-tight">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium mb-6 flex-grow">
                    {step.desc}
                  </p>
                  <div className="pt-4 border-t border-dashed border-slate-200">
                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-[0.25em] mb-1">Deliverable</div>
                    <div className="text-xs font-bold text-primary">{step.deliverable}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs + Standards */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Specs */}
            <div className="bg-white border border-slate-100 rounded-3xl p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-8 pb-5 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Settings size={20} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900">Technical Specifications</h3>
              </div>
              <div className="space-y-5">
                {detail.specs.map(spec => (
                  <div key={spec.label} className="flex justify-between items-baseline gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{spec.label}</div>
                    <div className="text-sm font-bold text-slate-900 text-right">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standards */}
            <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50/40 border border-primary/20 rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-8 pb-5 border-b border-primary/15">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-900">Standards Followed</h3>
                </div>
                <ul className="space-y-3">
                  {detail.standards.map(std => (
                    <li key={std} className="flex items-start gap-3 text-sm text-slate-700 font-medium leading-relaxed">
                      <CheckCircle2 size={14} className="text-primary shrink-0 mt-1" />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-slate-50/50">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
              <div>
                <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                  Related Work
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
                  Projects in <span className="text-primary italic">this category</span>
                </h2>
              </div>
              <Link
                to="/projects"
                className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] inline-flex items-center gap-2 mt-6 md:mt-0 hover:gap-3 transition-all"
              >
                See all projects <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProjects.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={`/projects/${p.id}`}
                    className="block group bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-slate-200/40 transition-all"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-[9px] font-bold text-primary uppercase tracking-[0.25em] mb-3">{p.category}</div>
                      <h4 className="text-base font-display font-bold text-slate-900 leading-tight line-clamp-2 mb-2">{p.title}</h4>
                      <div className="text-xs text-slate-500 font-medium">{p.location}</div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="bg-gradient-to-br from-primary/5 via-orange-50/40 to-primary/10 border border-primary/20 rounded-[3rem] p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <div className="relative max-w-2xl">
              <div className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-6">Talk to our engineers</div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                Have a <span className="text-primary italic">{detail.title}</span> project in scope?
              </h3>
              <p className="text-slate-600 font-medium mb-10 leading-relaxed">
                Share specifications — tonnage, location, timeline — and our team will respond with a feasibility view and indicative timeline within one working day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-[0.3em] hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-3"
                >
                  Request Consultation
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/capabilities"
                  className="border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-[0.3em] hover:border-primary hover:text-primary transition-colors inline-flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={14} />
                  All Capabilities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CapabilityDetail;
