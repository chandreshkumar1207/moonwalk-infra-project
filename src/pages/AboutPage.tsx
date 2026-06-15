import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Target,
  Zap,
  ShieldCheck,
  Star,
  Trophy,
  Users,
  History,
  Globe,
  Award,
  CheckCircle2,
  Shield,
  Weight,
  Maximize,
  Settings,
  Cpu,
  Layers,
  Hammer,
  MapPin
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/site/about-banner.jpg"
            alt="About Moonwalk Infra" 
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
              Our Legacy
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-md">
              A Legacy of <br /> <span className="text-primary italic">Engineering</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Since 2012, we have been at the forefront of India's industrial infrastructure revolution, 
              delivering precision-engineered solutions that stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-l-2 border-primary pl-10"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary mb-6">What Drives Us</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 leading-tight tracking-tight">
                Our <span className="text-primary italic">Mission</span>
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                Add value through prompt delivery, precise designs and complete on-site services — by investing in the right talent, tools, and technology, and providing dependable service to every customer.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-l-2 border-primary pl-10"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary mb-6">Where We're Headed</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8 leading-tight tracking-tight">
                Our <span className="text-primary italic">Vision</span>
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                Become one of the world's most powerful, imaginative and trustworthy manufacturers of pre-engineered buildings.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
            What Drives Us
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight">The four <span className="text-primary italic">Ps</span></h2>
          <p className="text-slate-500 text-base font-medium max-w-2xl mx-auto mb-16">
            Moonwalk's working principles for every project — from the smallest shed to a metro depot.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: 'Precision', desc: 'Design and fabrication to specification — Tekla and Staad detailing to Indian Standards.', icon: <Zap /> },
              { title: 'Perfection', desc: 'Multi-stage inspection across design, fabrication and on-site erection.', icon: <ShieldCheck /> },
              { title: 'Performance', desc: 'Engineered for the load profile, climate and use-case of each structure.', icon: <Award /> },
              { title: 'Punctuality', desc: 'Delivery Before Time — DBT is a stated commitment, not a hope.', icon: <Shield /> }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="p-12 bg-white rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 group"
              >
                <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center text-primary mx-auto mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                  {React.cloneElement(value.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">{value.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section id="infrastructure" className="py-32 overflow-hidden relative">
        {/* Soft warm gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/20 to-white pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          {/* Section header + image — 2 column intro */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[2px] bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Plant &amp; Equipment</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight leading-[1.05]">
                Built for <br /> <span className="text-primary italic">scale &amp; precision</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8 font-medium">
                A 3,15,000 sq. ft. manufacturing plant at Kila No. 19/2,
                Village Patauda, Tehsil &amp; Dist. Jhajjar — running 120+ in-house
                machines and a 300+ strong engineering and erection team.
                Vertical integration across cutting, drilling, forming, finishing,
                shop welding and site erection — nothing material outsourced.
              </p>
              <div className="inline-flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <MapPin size={16} className="text-primary" />
                <div>
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">Plant Address</div>
                  <div className="text-xs font-bold text-slate-800">Patauda, Jhajjar &middot; Haryana 124108</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl shadow-slate-300/50 aspect-[4/3]">
                <img
                  src="/images/site/manufacturing-capabilities.jpg"
                  alt="Patauda fabrication plant"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
              </div>

              {/* Floating callout — bottom-left of image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -left-8 bg-white rounded-[2rem] p-6 shadow-2xl border border-slate-100 max-w-[240px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Settings size={18} />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-black text-slate-900">120+</div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Machines In-house</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating accent circle behind image */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>

          {/* 4-stat grid — full width below the intro */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
            {[
              { val: '36,000',     unit: 'MT',     label: 'Annual Capacity',   icon: <Weight size={22} /> },
              { val: '3,15,000',   unit: 'SQ FT',  label: 'Plant Area',        icon: <Maximize size={22} /> },
              { val: '3,000',      unit: 'TONS',   label: 'Monthly Throughput',icon: <Hammer size={22} /> },
              { val: '300',        unit: '+',      label: 'Engineers & Erectors', icon: <Users size={22} /> }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 hover:shadow-2xl hover:shadow-slate-200/40 hover:border-primary/30 transition-all"
              >
                <div className="text-primary mb-4">{stat.icon}</div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-display font-black text-slate-900 tracking-tight leading-none">{stat.val}</span>
                  <span className="text-sm font-bold text-primary tracking-tight">{stat.unit}</span>
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] leading-tight">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Equipment categories — 4 grouped cards */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-[11px] font-black text-primary uppercase tracking-[0.3em] shrink-0">Equipment Categories</div>
              <div className="h-px flex-1 bg-slate-200" />
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">120+ pieces &middot; 12 lines</div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  group: 'Cutting & Shearing',
                  icon: <Layers size={20} />,
                  items: ['Plasma Cutting (200 AMP)', '13mm Shear', 'Cut-to-Length & Slitting Line']
                },
                {
                  group: 'Drilling & Punching',
                  icon: <Target size={20} />,
                  items: ['CNC Punching & Drilling', 'Radial Drill', 'PTW & auxiliary lines']
                },
                {
                  group: 'Forming & Bending',
                  icon: <Settings size={20} />,
                  items: ['Press Brake', 'C & Z Purlin Roll Forming', '360° Standing Seam Roll Forming', 'Crimping & Curving']
                },
                {
                  group: 'Profiling & Finishing',
                  icon: <Cpu size={20} />,
                  items: ['Sheet Profiling', 'Down Take Pipe', 'Surface preparation (SA 2.5)']
                }
              ].map((cat, ci) => (
                <motion.div
                  key={cat.group}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.06 }}
                  className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/30 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {cat.icon}
                    </div>
                    <div className="text-[11px] font-black text-slate-900 uppercase tracking-[0.18em] leading-tight">
                      {cat.group}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {cat.items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-600 leading-snug">
                        <span className="text-primary mt-1 leading-none">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Software + Standards + Approvals — credential strip (light, warm-tinted to differentiate from equipment cards above) */}
          <div className="bg-gradient-to-br from-orange-50 via-amber-50/60 to-orange-50 border-2 border-primary/15 rounded-[2rem] p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-[120px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-200/30 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none" />

            {/* Strip eyebrow */}
            <div className="relative flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <div className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">Technical Credentials</div>
                <div className="text-xs text-slate-500 font-medium">Software stack · Compliance codes · Public-sector approvals</div>
              </div>
            </div>

            <div className="relative grid md:grid-cols-3 gap-8 pt-6 border-t border-primary/15">
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Design Software</div>
                <div className="flex flex-wrap gap-2">
                  {['Tekla Structures', 'Staad.Pro', '3D Detailing'].map(s => (
                    <span key={s} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 shadow-sm">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Compliance Codes</div>
                <div className="flex flex-wrap gap-2">
                  {['IS 800', 'IS 875', 'IS 1893', 'AWS D1.1'].map(s => (
                    <span key={s} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 shadow-sm">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">Approvals</div>
                <div className="flex flex-wrap gap-2">
                  {['ISO 9001', 'RDSO Approved'].map(s => (
                    <span key={s} className="px-3 py-1.5 bg-primary text-white rounded-full text-xs font-black shadow-md shadow-primary/20">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Quality Section */}
      <section className="py-32 overflow-hidden relative">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50 group">
            <div className="absolute inset-0 opacity-[0.03] z-0 group-hover:opacity-[0.05] transition-opacity duration-1000">
              <img 
                src="/images/site/sector-authority.jpg"
                alt="Safety Background" 
                className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <div className="inline-block px-6 py-3 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.5em] mb-12">
                Our Commitment
              </div>
              <h2 className="text-xl md:text-3xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
                Safety & Quality <br /> <span className="text-primary italic">First</span>
              </h2>
              <p className="text-slate-500 text-sm mb-20 max-w-3xl mx-auto leading-relaxed font-medium">
                We maintain a rigorous Zero Accident Policy and adhere to international quality standards 
                to ensure the safety of our workforce and the longevity of our structures.
              </p>
              <div className="grid md:grid-cols-3 gap-10">
                {[
                  { title: 'ISO 9001 Certified', desc: 'Quality management system certified to the ISO 9001 standard.', icon: <ShieldCheck /> },
                  { title: 'RDSO Approved', desc: 'Approved by the Research Designs & Standards Organisation for Indian Railways projects.', icon: <Shield /> },
                  { title: 'Quality Control', desc: 'Multi-stage inspection across design, fabrication, and on-site erection.', icon: <CheckCircle2 /> }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.8 }}
                    className="p-12 rounded-[3.5rem] bg-white border border-slate-100 text-center group hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
                  >
                    <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center mx-auto mb-8 text-primary group-hover:bg-primary/10 transition-all duration-500 shadow-inner group-hover:shadow-primary/20">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 36, className: "transition-transform duration-500 group-hover:scale-110" })}
                    </div>
                    <h4 className="text-base font-bold mb-4 text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Removed - Now Global */}

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              The Visionaries
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">Our <span className="text-primary italic">Leadership</span></h2>
          </div>

          {/* Leadership — each member rendered as a Manish-style hero block, sides alternating */}
          <div className="max-w-6xl mx-auto space-y-32">
            {[
              {
                name: 'Manish Rustagi',
                role: 'Founder & CEO',
                badge: 'Founder & CEO',
                initials: 'MR',
                photo: '/images/team/manish-rustagi.jpg',
                experience: '20+ years',
                bio: [
                  'A first-generation entrepreneur, technocrat engineer and MBA with over 20 years of on-ground experience in the pre-engineering industry, Manish Rustagi founded Moonwalk Infraprojects to deliver PEB and structural steel work without the trade-offs the sector is known for.',
                  'His view on the industry is direct: "Choosing a dependable PEB partner is extremely important. Many project owners get swayed by low prices and often end up either compromising on quality or watching projects get delayed — which ultimately hampers the overall cost-saving goal."',
                  'Under his leadership, Moonwalk has delivered 250+ projects across domestic and export markets, built a 300+ strong engineering and erection team, and invested in 120+ in-house machines to keep fabrication, design and logistics under one roof.'
                ]
              },
              {
                name: 'Sushil Kumar Nayak',
                role: 'Chief Financial Officer',
                badge: 'Chief Financial Officer',
                initials: 'SN',
                photo: '/images/team/sushil-nayak.jpg',
                experience: '32+ years',
                bio: [
                  'Sushil Kumar Nayak brings 32+ years of corporate finance leadership to Moonwalk Infraprojects. As CFO he is responsible for the company\'s financial strategy, treasury, budgeting, financial reporting, banking relationships, taxation, statutory compliance and corporate governance.',
                  'Prior to joining Moonwalk, he was Senior General Manager — Finance & Accounts at Kabu Projects Pvt. Ltd. (ATMOS) where he led working-capital, export packing credit, factoring and cross-border banking. Before that he was GM Finance at Special Cables Pvt. Ltd. and AGM Finance & Accounts at Richa Industries Ltd. — a BSE-listed PEB and EPC company with annual turnover exceeding ₹300 crore.',
                  'Earlier in his career he spent 14 years (2001–2015) with the Milestones Group as Manager Finance & Accounts, overseeing four group entities in electrical switchgears, HT bus ducts and turnkey electrical solutions. He has also served as Project Manager for SAP Business One implementations, streamlining financial processes across multi-location operations.',
                  'Sushil holds an MBA in Finance from the Delhi Institute of Management & Engineering Studies and a Bachelor of Commerce (Honours) from Utkal University, Bhubaneswar.'
                ]
              },
              {
                name: 'Sunil Kumar',
                role: 'Director — Plant & Projects',
                badge: 'Director — Plant & Projects',
                initials: 'SK',
                photo: '/images/team/sunil-kumar.jpg',
                experience: '13+ years',
                bio: [
                  'Sunil Kumar is the Director — Plant & Projects at Moonwalk Infraprojects, leading the Patauda fabrication facility, project execution teams and quality and safety functions. He is responsible for the seamless coordination between manufacturing and on-site construction across the company\'s portfolio.',
                  'With a strong educational foundation in Civil Engineering, Sunil has built his career through hands-on involvement in the construction and infrastructure sector, progressing from Site Engineer to Director — Plant & Projects. His technical expertise, combined with rigorous field experience, enables him to manage complex projects from planning and fabrication through execution and commissioning.',
                  'Throughout his career he has delivered 200+ projects across industrial facilities, metro infrastructure, data centres, logistics parks, warehousing and institutional developments — supervising multiple fabrication units and leading multidisciplinary teams while keeping a strong focus on quality, safety, productivity and timely project delivery.',
                  'Prior to Moonwalk he held key positions with E-Pack Polymer Pvt. Ltd., Welltech Engineering, Richa Industries Ltd. and JSM Engineers, where he gained comprehensive experience in site management, project coordination, manpower deployment, safety compliance and client management.'
                ]
              },
              {
                name: 'Naveen Kumar',
                role: 'Vice President — Civil Vertical',
                badge: 'VP — Civil Vertical',
                initials: 'NK',
                photo: '/images/team/naveen-kumar.jpg',
                experience: '18+ years',
                bio: [
                  'Naveen Kumar leads the Civil Vertical at Moonwalk Infraprojects, bringing 18+ years of experience in civil construction, EPC project execution and infrastructure development. He has successfully led and delivered projects across logistics parks, build-to-suit warehousing, industrial facilities, residential developments, hospitality projects, academic institutions and commercial developments.',
                  'A 12+ year associate of the founder, Naveen has played an instrumental role in the planning, execution and successful delivery of several landmark projects, contributing significantly to Moonwalk\'s operational excellence and project execution capabilities.',
                  'At Moonwalk he oversees the complete project lifecycle — from concept development, design coordination, planning, procurement and construction management through to quality assurance, safety compliance, contractor management and timely delivery. His expertise encompasses end-to-end EPC and civil infrastructure works, including Civil, MEP, PEB and associated infrastructure development.',
                  'Over the course of his career he has successfully managed and delivered projects exceeding 3 million sq. ft. of built-up area across India, working with leading clients and developers including LOGOS India, Vertical Logistics Park LLP, Unitech Group, Future Supply Chain Solutions, Reliance Industries, Flipkart, Adani Group, DP World, Holiday Inn, Bikanervala Group and Hindustan Power. He holds a B.Tech in Civil Engineering with an additional Diploma in Civil Engineering.'
                ]
              }
            ].map((leader, idx) => {
              const portraitOnLeft = idx % 2 === 0;
              return (
                <div key={leader.name} className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
                  {/* Portrait */}
                  <motion.div
                    initial={{ opacity: 0, x: portraitOnLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className={`lg:col-span-2 relative group ${portraitOnLeft ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="relative rounded-[4rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-slate-200/50 bg-gradient-to-br from-slate-100 to-slate-50">
                      <img
                        src={leader.photo}
                        alt={`${leader.name}, ${leader.role}`}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const wrap = e.currentTarget.parentElement;
                          if (wrap) {
                            e.currentTarget.style.display = 'none';
                            const fb = wrap.querySelector('[data-fallback]') as HTMLElement | null;
                            if (fb) fb.style.display = 'flex';
                          }
                        }}
                      />
                      {/* Initials fallback shown only if image fails to load */}
                      <div
                        data-fallback
                        className="absolute inset-0 hidden items-center justify-center text-[9rem] font-display font-black text-slate-300"
                      >
                        {leader.initials}
                      </div>
                      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <div className="absolute top-6 left-6">
                        <div className="inline-block px-4 py-2 bg-white/95 backdrop-blur-md border border-primary/20 rounded-full text-primary text-[8px] font-bold uppercase tracking-[0.3em] shadow-lg">
                          {leader.badge}
                        </div>
                      </div>
                      <div className="absolute bottom-6 left-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 backdrop-blur-md rounded-full text-white text-[9px] font-black uppercase tracking-[0.25em] shadow-md">
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {leader.experience}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Bio */}
                  <motion.div
                    initial={{ opacity: 0, x: portraitOnLeft ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className={`lg:col-span-3 ${portraitOnLeft ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-2 tracking-tight">{leader.name}</h3>
                    <p className="text-primary font-bold text-[11px] uppercase tracking-[0.3em] mb-10">{leader.role}</p>

                    <div className="space-y-6 text-slate-600 text-base leading-relaxed font-medium">
                      {leader.bio.map((paragraph, pi) => (
                        <p key={pi}>{paragraph}</p>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-32 relative overflow-hidden">
        {/* Subtle Section Divider */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-primary/50 to-transparent" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Our Journey
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">Our <span className="text-primary italic">Journey</span></h2>
          </div>
          <div className="space-y-20 max-w-4xl mx-auto">
            {/* NOTE TO VIKAS: years 2014/2016/2018/2020 are reasonable estimates from the deck timeline.
                Please confirm with Moonwalk and update to actual years before publishing. */}
            {[
              { year: '2012', event: 'Moonwalk Infraprojects founded by Manish Rustagi.' },
              { year: '2014', event: 'Established the 3,15,000 sq. ft. manufacturing plant at Patauda, Jhajjar.' },
              { year: '2016', event: 'ISO 9001 certification awarded.' },
              { year: '2018', event: 'RDSO approval received for Indian Railways projects.' },
              { year: '2020', event: 'First international project delivered — staff hostel, Rampal, Bangladesh.' },
              { year: '2024', event: 'NCRTC Metro Train Depot at Duhai delivered — 1,174 MT steel across 95,000 sq. ft.' },
              { year: '2026', event: '250+ projects delivered across PEB, structural steel, EPC and turnkey — domestic and export.' }
            ].map((milestone, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="flex gap-12 items-start group"
              >
                <div className="text-4xl font-black text-primary/20 font-display shrink-0 w-32 group-hover:text-primary transition-colors duration-500 italic">{milestone.year}</div>
                <div className="pt-4 border-l-2 border-slate-200 pl-12 pb-12 relative group-hover:border-primary transition-colors duration-500">
                  <div className="absolute top-5 -left-[9px] w-4 h-4 rounded-full bg-white border-4 border-slate-200 group-hover:border-primary group-hover:scale-125 transition-all duration-500" />
                  <p className="text-base text-slate-600 font-medium leading-relaxed group-hover:text-slate-900 transition-colors duration-500">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="py-32 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -mr-[400px] -mt-[400px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -ml-[300px] -mb-[300px] animate-pulse delay-1000" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="p-12 md:p-20 rounded-[4rem] bg-slate-50 border border-slate-100 text-slate-900 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl shadow-slate-200/50 relative overflow-hidden group">
            <div className="absolute inset-0 z-0 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-1000">
              <img 
                src="/images/site/industrial-growth.jpg"
                alt="CTA Background" 
                className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="max-w-3xl text-center lg:text-left relative z-10">
              <div className="inline-block px-6 py-3 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.5em] mb-12">
                Partner With Us
              </div>
              <h2 className="text-xl md:text-3xl font-display font-bold mb-12 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">Work with our <br /> <span className="text-primary italic">engineering team</span></h2>
              <p className="text-slate-500 text-sm leading-relaxed font-medium mb-0">
                Share project specifications and we'll respond with a feasibility view,
                indicative timeline and the right point of contact within one working day.
              </p>
            </div>
            <Link to="/contact" className="bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all uppercase tracking-[0.3em] group/btn relative overflow-hidden shrink-0">
              <span className="relative z-10">Work With Us</span>
              <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
