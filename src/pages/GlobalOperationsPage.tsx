import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Ship, 
  Truck, 
  ShieldCheck, 
  Zap,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Pickaxe,
  Building2,
  Landmark
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Custom Monument Icons for Technical Blueprint Aesthetic
const OperaHouse = ({ size = 24, ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2 20h20" />
    <path d="M7 20c0-3 2-6 5-6s5 3 5 6" />
    <path d="M4 20c0-5 3-9 8-9s8 4 8 9" />
    <path d="M10 14c0-4 2-7 5-7s5 3 5 7" />
  </svg>
);

const BurjKhalifa = ({ size = 24, ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2v20" />
    <path d="M9 22v-4h6v4" />
    <path d="M10 18v-4h4v4" />
    <path d="M11 14v-4h2v4" />
    <path d="M8 22h8" />
  </svg>
);

const EiffelTower = ({ size = 24, ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2v4" />
    <path d="M9 22l3-16 3 16" />
    <path d="M7 22h10" />
    <path d="M10 15h4" />
    <path d="M11 9h2" />
    <path d="M9 22c0-2 1-3 3-3s3 1 3 3" />
  </svg>
);

const Pyramids = ({ size = 24, ...props }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2 20l7-13 7 13H2z" />
    <path d="M12 20l5-9 5 9h-10z" />
    <path d="M9 20l3-5.5" />
  </svg>
);

const GlobalOperationsPage = () => {
  const regions = [
    { 
      name: 'Australia', 
      markets: 'Infrastructure & Mining',
      desc: 'Supporting large-scale mining infrastructure and transport networks with precision-engineered steel components.',
      icon: <OperaHouse />
    },
    { 
      name: 'Middle East', 
      markets: 'UAE, Abu Dhabi, Dubai',
      desc: 'Delivering structural solutions for high-rise hospitality and commercial projects in the GCC region.',
      icon: <BurjKhalifa />
    },
    { 
      name: 'Europe', 
      markets: 'London & Emerging Markets',
      desc: 'Collaborating with European engineering firms for specialized structural fabrication and EPC partnerships.',
      icon: <EiffelTower />
    },
    { 
      name: 'Africa', 
      markets: 'Tanzania, Uganda, Ethiopia',
      desc: 'Powering emerging economies with robust industrial structures and energy infrastructure solutions.',
      icon: <Pyramids />
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/site/global-operations.jpg"
            alt="Global Operations"
            className="w-full h-full object-cover opacity-[0.75]"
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
              International Reach
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-md">
              Global <span className="text-primary italic">Operations</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Headquartered in India with delivered export projects including a staff
              hostel at Rampal, Bangladesh. Available for international engagements
              case-by-case.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Global Presence Grid - Light Mode */}
      <section className="py-32 relative overflow-hidden">
        {/* Technical Grid Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-8">
              Global Command Center
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 tracking-tighter uppercase leading-none">
              International <span className="text-primary italic">Presence</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-[3rem] overflow-hidden shadow-2xl">
            {regions.map((region, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="p-12 bg-white hover:bg-slate-50 transition-all duration-500 group relative overflow-hidden"
              >
                {/* Decorative Background Icon */}
                <div className="absolute -right-10 -bottom-10 text-slate-900/[0.02] group-hover:text-primary/[0.05] transition-colors duration-500">
                  {React.cloneElement(region.icon as React.ReactElement, { size: 240 })}
                </div>
 
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                  {React.cloneElement(region.icon as React.ReactElement, { size: 28 })}
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold font-display text-slate-900 mb-3 group-hover:text-primary transition-colors uppercase tracking-tight">{region.name}</h3>
                  <div className="text-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-8">{region.markets}</div>
                  
                  <p className="text-slate-500 text-sm leading-relaxed font-medium mb-12">
                    {region.desc}
                  </p>
                  
                  {/* Infographic Detail Removed as requested */}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics & Supply Chain - Redesigned */}
      <section className="py-32 relative overflow-hidden">
        {/* Technical Grid Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl group">
                <img 
                  src="/images/industries/logistics-2.jpg" 
                  alt="Logistics" 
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
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary shadow-xl">
                    <Ship size={32} />
                  </div>
                  <div>
                    <div className="text-3xl font-black text-slate-900 font-display italic">GLOBAL</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">Logistics Network</div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[2px] bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Global Supply Chain</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-10 tracking-tighter uppercase leading-[0.9]">
                Integrated <br /> <span className="text-primary italic">Logistics</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 font-medium">
                Our operations are backed by a robust supply chain and logistics network that 
                ensures timely delivery of structural components to any part of the world. 
                We handle everything from international shipping documentation to on-site delivery.
              </p>
              
              <div className="grid gap-6">
                {[
                  { title: 'Shipping Expertise', desc: 'Handling complex maritime and land logistics.' },
                  { title: 'Global Compliance', desc: 'Adhering to international trade standards.' },
                  { title: 'Real-time Tracking', desc: 'Monitoring shipments from fabrication to site.' }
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
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -mr-[400px] -mt-[400px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -ml-[300px] -mb-[300px] animate-pulse delay-1000" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
            <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
            <div className="absolute inset-0 z-0 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-1000">
              <img
                src="/images/site/manufacturing-hub.jpg"
                alt="CTA Background"
                className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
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
                  Global Partnerships
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
                  Ready for Global <br /> <span className="text-primary italic">Partnerships?</span>
                </h2>
                <p className="text-slate-500 text-base mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
                  We collaborate on international projects through structural fabrication exports, 
                  EPC partnerships, and joint venture infrastructure development.
                </p>
                <Link to="/contact" className="inline-block bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em] group/btn relative overflow-hidden">
                  <span className="relative z-10">Start International Consultation</span>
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

export default GlobalOperationsPage;
