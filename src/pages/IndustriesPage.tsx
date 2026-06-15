import React from 'react';
import { motion } from 'motion/react';
import {
  Construction,
  Building,
  ShoppingCart,
  Factory,
  Building2,
  Plane,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Five-vertical taxonomy from deck slide 9/10 — Railways, Multi-storey, Industrial, Airports, Other.
const VERTICAL_TAXONOMY: { name: string; icon: React.ReactElement; image: string; desc: string; subTypes: string[] }[] = [
  {
    name: 'Railways',
    icon: <Construction />,
    image: '/images/industries/infrastructure.jpg',
    desc: 'RDSO-approved supplier for Indian Railways and metro projects — 20+ metro stations delivered for DMRC, NCRTC and UPMRC, plus the NCRTC Duhai Metro Train Depot (1,174 MT steel, 95,000 sq. ft.).',
    subTypes: ['Loco-sheds', 'Depots', 'Metro Stations', 'Foot-over Bridges', 'Girders']
  },
  {
    name: 'Multi-storey Buildings',
    icon: <Building2 />,
    image: '/images/industries/commercial.jpg',
    desc: 'High-rise PEB and structural steel for hospitality, commercial and institutional towers including Hyatt Place Katra (G+4 and G+10), Hotel Radisson Blu at Kolkata Airport, and the Air India + Boeing Training Centre at Gurgaon.',
    subTypes: ['Showrooms', 'Data Centres', 'Commercial Buildings', 'Offices & Schools', 'Hotels & Hospitals']
  },
  {
    name: 'Industrial Buildings',
    icon: <Factory />,
    image: '/images/industries/industrial.jpg',
    desc: 'Large-span PEB and structural fabrication for warehouses, factory buildings, cold storages and industrial sheds — including the Bihar State Warehousing rollout (~50 lakh sq. ft. across 20+ districts).',
    subTypes: ['Warehouses', 'Factory Buildings', 'Cold Storages', 'Industrial Sheds']
  },
  {
    name: 'Airports',
    icon: <Plane />,
    image: '/images/industries/hospitality.jpg',
    desc: 'Aviation-zone steel structures and pre-engineered terminal buildings — including the Air India + Boeing Training Centre and Hotel Radisson Blu at NSCBI Kolkata Airport.',
    subTypes: ['Hangars', 'Terminal Buildings']
  },
  {
    name: 'Other',
    icon: <ShoppingCart />,
    image: '/images/industries/logistics.jpg',
    desc: 'Pre-engineered structures for ancillary sectors including petrol pumps, indoor stadiums, porta cabins and insulation buildings.',
    subTypes: ['Petrol Pumps', 'Indoor Stadiums', 'Porta Cabins', 'Insulation Buildings']
  }
];

const IndustriesPage = () => {
  const industries = VERTICAL_TAXONOMY.map(v => ({
    name: v.name,
    desc: v.desc,
    icon: v.icon,
    image: v.image,
    subTypes: v.subTypes
  }));

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/industries/commercial-retail.jpg" 
            alt="Industries" 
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
              Sectors We Transform
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-md">
              Industries We <br /> <span className="text-primary italic">Serve</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              PEB and structural steel work for railways, multi-storey, industrial,
              airports, hospitality, institutional and warehouse projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="space-y-20">
            {industries.map((ind, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className={`flex flex-col lg:flex-row gap-20 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:w-1/2 relative">
                  <div className="relative z-10">
                    <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
                      Sector
                    </div>
                    <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 tracking-tighter uppercase leading-[0.9]">
                      {ind.name}
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed mb-10 font-medium max-w-xl">
                      {ind.desc}
                    </p>

                    {/* Sub-types from deck taxonomy */}
                    <div className="mb-12">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">
                        Structures we deliver
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ind.subTypes.map(sub => (
                          <span key={sub} className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold text-slate-700">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link to="/contact" className="inline-flex items-center gap-4 text-primary font-black uppercase tracking-[0.3em] text-[10px] group/link">
                      Discuss Sector Requirements
                      <ArrowRight size={16} className="group-hover/link:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="relative rounded-[4rem] overflow-hidden shadow-2xl group">
                    <img 
                      src={ind.image} 
                      alt={ind.name} 
                      className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-700" />
                    {/* Icon Overlay */}
                    <div className="absolute top-10 right-10 w-24 h-24 rounded-3xl bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      {React.cloneElement(ind.icon as React.ReactElement, { size: 40 })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise Section - Redesigned */}
      <section className="py-32 relative overflow-hidden">
        {/* Technical Grid Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[2px] bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Sector Experience</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-10 tracking-tighter uppercase leading-[0.9]">
                Sector <br /> <span className="text-primary italic">Experience</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
                Each sector brings its own load profiles, regulatory requirements and
                construction tolerances — from high-density floor loads in a data centre
                to wind and seismic compliance on a metro depot. Our design and
                execution teams scope each project against its sector-specific brief.
              </p>

              <div className="grid gap-6">
                {[
                  { title: 'In-house design', desc: 'Tekla and Staad detailing to Indian Standards for wind and seismic conditions.' },
                  { title: 'Delivery Before Time', desc: 'DBT — punctuality built into every PEB engagement.' },
                  { title: 'RDSO approval', desc: 'Approved to bid on Indian Railways and metro projects.' }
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
            </motion.div>

            <div className="relative">
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl group">
                <img 
                  src="/images/site/sector-authority.jpg" 
                  alt="Expertise" 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/5" />
              </div>
              
              {/* Floating Blueprint Stat - Light Mode */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[3rem] text-slate-900 shadow-2xl border border-slate-100 z-20"
              >
                <div className="text-6xl font-black mb-2 font-display italic text-primary">15+</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">Sectors Served</div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries CTA */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -mr-[400px] -mt-[400px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -ml-[300px] -mb-[300px] animate-pulse delay-1000" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
            <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
            <div className="absolute inset-0 z-0 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-1000">
              <img 
                src="/images/industries/infrastructure-2.jpg" 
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
                  Partner With Us
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
                  Ready to Build for Your <br /> <span className="text-primary italic">Industry?</span>
                </h2>
                <p className="text-slate-500 text-base mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
                  Our engineering experts are ready to provide sector-specific insights 
                  and structural solutions for your next project.
                </p>
                <Link to="/contact" className="inline-block bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em] group/btn relative overflow-hidden">
                  <span className="relative z-10">Consult With Our Experts</span>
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

export default IndustriesPage;
