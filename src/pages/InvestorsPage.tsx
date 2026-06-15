import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  ShieldCheck,
  FileText,
  Building2,
  Mail,
  Phone,
  Calendar,
  Award,
  Users,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const InvestorsPage = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Image backdrop with strong light gradient so text remains legible */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/site/industrial-growth.jpg"
            alt=""
            className="w-full h-full object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/60 to-white" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent" />
        </div>

        {/* Decorative orange glow corners */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -mr-[200px] -mt-[200px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -ml-[200px] -mb-[200px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-10">
              Investor Relations
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-slate-900 mb-10 tracking-tight leading-[1.05]">
              Building the next phase <br />
              <span className="text-primary italic">together</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium mb-12">
              Moonwalk Infraprojects Pvt. Ltd. is preparing for a public issue.
              This page consolidates the operational information that prospective
              investors and existing stakeholders may find useful as the process
              progresses.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-slate-200 rounded-full text-[11px] font-bold text-slate-600 uppercase tracking-[0.3em] shadow-sm">
              <Calendar size={14} className="text-primary" />
              IPO status — placeholder, to be updated
            </div>
          </motion.div>
        </div>
      </section>

      {/* IPO Disclaimer Banner — SEBI compliance */}
      <section className="bg-amber-50 border-y border-amber-200 py-6">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-start gap-4">
          <AlertCircle className="text-amber-700 shrink-0 mt-0.5" size={20} />
          <p className="text-sm text-amber-900 font-medium leading-relaxed">
            <strong>Important:</strong> This page is for general informational
            purposes only and does not constitute an offer to sell or a solicitation
            of an offer to buy any securities. Any decision to invest must be made
            solely on the basis of the company's Draft Red Herring Prospectus / Red
            Herring Prospectus / Prospectus filed with SEBI. Investments in the
            securities market are subject to market risks; read all scheme-related
            documents carefully before investing.
          </p>
        </div>
      </section>

      {/* Investment Highlights — operational facts only */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              At a Glance
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
              Operational <span className="text-primary italic">highlights</span>
            </h2>
            <p className="text-slate-500 text-base font-medium">
              The figures below are operational facts as of date. Audited financial
              information will be available in the Draft Red Herring Prospectus when
              filed with SEBI.
            </p>
          </div>

          {/* Hero stat — 250+ Projects with rich context */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-primary/10 via-orange-50/60 to-primary/5 border-2 border-primary/20 rounded-[2.5rem] p-10 md:p-14 mb-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-32 -mt-32 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-200/30 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none" />

            <div className="relative grid md:grid-cols-12 gap-10 items-center">
              {/* Number block */}
              <div className="md:col-span-5">
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
                    <Award size={26} />
                  </div>
                  <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Headline Stat</div>
                </div>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-7xl md:text-8xl font-display font-black text-slate-900 tracking-tight leading-none">250</span>
                  <span className="text-4xl md:text-5xl font-display font-black text-primary leading-none">+</span>
                </div>
                <div className="text-base font-black text-slate-900 uppercase tracking-[0.25em]">Projects Delivered</div>
              </div>

              {/* Context block */}
              <div className="md:col-span-7 md:border-l md:border-primary/20 md:pl-10">
                <p className="text-base md:text-lg text-slate-700 font-medium leading-relaxed mb-6">
                  Across <span className="text-primary font-bold">PEB</span>, <span className="text-primary font-bold">structural steel</span>, <span className="text-primary font-bold">EPC</span> and <span className="text-primary font-bold">turnkey</span> — delivered for 80+ clients spanning metros, depots, airports, warehousing, manufacturing, hospitality, education, real estate and public sector.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { val: '20+', sub: 'Metro stations delivered for DMRC, NCRTC, UPMRC' },
                    { val: '50 Lakh', sub: 'Sq. ft. of warehousing for Bihar State (20+ districts)' },
                    { val: '1', sub: 'India\'s first Boeing simulator training centre' }
                  ].map(b => (
                    <div key={b.val} className="bg-white/80 backdrop-blur-sm border border-primary/15 rounded-2xl p-4">
                      <div className="text-lg font-display font-black text-slate-900 mb-1 leading-tight">{b.val}</div>
                      <div className="text-[10px] text-slate-500 font-medium leading-snug">{b.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 5 supporting stats — richer cards with subtitle context */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { val: '36,000',   unit: 'MT',    label: 'Annual Capacity',     sub: 'Fabrication output at Patauda plant',                icon: <TrendingUp size={22} /> },
              { val: '3,15,000', unit: 'SQ FT', label: 'Plant Area',          sub: 'Built-up area at Kila No. 19/2, Jhajjar',           icon: <Building2 size={22} /> },
              { val: '300',      unit: '+',     label: 'Engineers & Erectors',sub: 'In-house engineering and site execution team',       icon: <Users size={22} /> },
              { val: '120',      unit: '+',     label: 'In-house Machines',   sub: 'Cutting, drilling, forming and finishing lines',     icon: <ShieldCheck size={22} /> },
              { val: '12',       unit: '+',     label: 'Years in Operation',  sub: 'Founded 2012 by Manish Rustagi',                     icon: <Calendar size={22} /> }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-white border border-slate-100 rounded-2xl p-6 hover:border-primary/30 hover:shadow-2xl hover:shadow-slate-200/30 hover:-translate-y-1 transition-all duration-500 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  {stat.icon}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-2xl md:text-3xl font-display font-black text-slate-900 leading-none">{stat.val}</span>
                  <span className="text-sm font-bold text-primary leading-none">{stat.unit}</span>
                </div>
                <div className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] leading-tight mb-3">{stat.label}</div>
                <div className="text-[11px] text-slate-500 font-medium leading-snug mt-auto">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Moonwalk — qualitative narrative */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                The Business
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight mb-8 leading-tight">
                Integrated PEB, structural steel <br />and EPC under <span className="text-primary italic">one roof</span>
              </h2>
              <p className="text-slate-600 text-base font-medium leading-relaxed mb-6">
                Moonwalk Infraprojects is an ISO 9001-certified and RDSO-approved
                manufacturer of pre-engineered buildings and structural steel,
                serving railway, metro, industrial, hospitality and institutional
                projects across India with selective export work.
              </p>
              <p className="text-slate-600 text-base font-medium leading-relaxed">
                The company operates a 3,15,000 sq. ft. fabrication plant at
                Patauda, Jhajjar, with 36,000 MT of annual capacity, 120+ in-house
                machines, and an in-house design team detailing on Tekla and Staad
                to Indian Standards for wind and seismic conditions.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Vertically integrated operations',
                  desc: 'Design, fabrication, logistics and erection delivered under a single point of responsibility.'
                },
                {
                  title: 'RDSO approval for railway projects',
                  desc: 'Eligibility to bid on Indian Railways and metro corporation tenders — a defensible position for forward order book.'
                },
                {
                  title: 'Diversified end-market exposure',
                  desc: 'Railways, multi-storey, industrial, airports and hospitality across 9 broad client categories — reducing single-sector risk.'
                },
                {
                  title: 'Track record across marquee projects',
                  desc: 'NCRTC Duhai Metro Depot, Air India + Boeing Training Centre, Bihar State Warehousing, Hyatt Place Katra, Sify Noida Data Centre.'
                }
              ].map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-6 bg-white rounded-2xl border border-slate-100 flex gap-5"
                >
                  <div className="w-1 bg-primary rounded-full shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{point.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{point.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IPO Details — journey timeline + grouped detail cards */}
      <section className="py-24 relative overflow-hidden">
        {/* Soft gradient + glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50/30 to-white pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              The Issue
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
              IPO <span className="text-primary italic">journey</span>
            </h2>
            <p className="text-slate-500 text-base font-medium">
              Updated as filings progress. Refer to the DRHP / RHP / Prospectus on
              SEBI's website (sebi.gov.in) and the lead manager's filings page for
              the binding details.
            </p>
          </div>

          {/* IPO Stage Timeline */}
          {(() => {
            const STAGES = [
              { key: 'pre-drhp',    title: 'Pre-DRHP',          desc: 'Internal preparation' },
              { key: 'drhp',        title: 'DRHP Filed',        desc: 'Filed with SEBI' },
              { key: 'sebi-review', title: 'SEBI Review',       desc: 'Observations awaited' },
              { key: 'rhp',         title: 'RHP Filed',         desc: 'Price band announced' },
              { key: 'open',        title: 'Issue Open',        desc: 'Subscription window' },
              { key: 'listed',      title: 'Listed',            desc: 'Trading on exchange' }
            ];
            const currentStageKey = 'pre-drhp'; // Update this as filings progress
            const currentIdx = STAGES.findIndex(s => s.key === currentStageKey);
            return (
              <div className="mb-20">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-6 text-center">Process Status</div>
                <div className="relative">
                  {/* Connector line behind the dots */}
                  <div className="absolute top-5 left-0 w-full h-[2px] bg-slate-200 hidden md:block" />
                  {/* Filled portion up to current stage */}
                  <div
                    className="absolute top-5 left-0 h-[2px] bg-primary hidden md:block transition-all duration-700"
                    style={{ width: `${(currentIdx / (STAGES.length - 1)) * 100}%` }}
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 relative">
                    {STAGES.map((stage, i) => {
                      const isCurrent = i === currentIdx;
                      const isCompleted = i < currentIdx;
                      const isPending = i > currentIdx;
                      return (
                        <motion.div
                          key={stage.key}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.08 }}
                          className="flex flex-col items-center text-center"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs mb-4 relative z-10 transition-all ${
                              isCurrent
                                ? 'bg-primary text-white shadow-lg shadow-primary/40 ring-4 ring-primary/20'
                                : isCompleted
                                ? 'bg-primary text-white'
                                : 'bg-white border-2 border-slate-200 text-slate-400'
                            }`}
                          >
                            {isCompleted ? '✓' : i + 1}
                            {isCurrent && (
                              <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
                            )}
                          </div>
                          <div className={`text-[11px] font-black uppercase tracking-[0.15em] mb-1.5 ${isPending ? 'text-slate-400' : 'text-slate-900'}`}>
                            {stage.title}
                          </div>
                          <div className={`text-[10px] font-medium ${isPending ? 'text-slate-300' : 'text-slate-500'}`}>
                            {stage.desc}
                          </div>
                          {isCurrent && (
                            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-full text-[8px] font-black text-primary uppercase tracking-widest">
                              <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                              Current
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Three grouped detail blocks */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* The Offer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-shadow"
            >
              <div className="flex items-center gap-3 mb-8 pb-5 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Block 1</div>
                  <div className="text-base font-bold text-slate-900">The Offer</div>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { label: 'Issue Type',      value: 'To be confirmed', sub: 'Mainboard / SME route' },
                  { label: 'Stock Exchanges', value: 'To be confirmed', sub: 'BSE / NSE' },
                  { label: 'Issue Size',      value: 'To be confirmed', sub: 'Fresh issue + OFS structure' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="text-xs text-slate-400 font-medium italic">{item.sub}</div>
                    </div>
                    <div className="text-sm font-display font-bold text-slate-900 text-right shrink-0">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pricing & Listing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-shadow"
            >
              <div className="flex items-center gap-3 mb-8 pb-5 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Block 2</div>
                  <div className="text-base font-bold text-slate-900">Pricing &amp; Listing</div>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { label: 'Price Band',   value: 'To be announced', sub: 'Published with RHP' },
                  { label: 'Lot Size',     value: 'To be announced', sub: 'Published with RHP' },
                  { label: 'Listing Date', value: 'To be announced', sub: 'Subject to SEBI approval' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="text-xs text-slate-400 font-medium italic">{item.sub}</div>
                    </div>
                    <div className="text-sm font-display font-bold text-slate-900 text-right shrink-0">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Issue Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-shadow"
            >
              <div className="flex items-center gap-3 mb-8 pb-5 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Users size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Block 3</div>
                  <div className="text-base font-bold text-slate-900">Issue Management</div>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { label: 'Lead Manager (BRLM)',    value: 'To be confirmed', sub: 'Book Running Lead Manager' },
                  { label: 'Registrar to the Issue', value: 'To be confirmed', sub: 'For application status' },
                  { label: 'Compliance Officer',     value: 'To be appointed', sub: 'For investor grievances' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="text-xs text-slate-400 font-medium italic">{item.sub}</div>
                    </div>
                    <div className="text-sm font-display font-bold text-slate-900 text-right shrink-0">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Corporate Governance */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              Governance
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
              Board &amp; <span className="text-primary italic">governance</span>
            </h2>
            <p className="text-slate-500 text-base font-medium">
              Board composition, statutory auditors, secretarial auditors and
              registrar details will be published here as the company transitions
              to a public limited entity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-white border border-slate-100">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] mb-6">Board of Directors</h3>
              <div className="space-y-4">
                {/* Confirmed Executive Directors */}
                {[
                  { initials: 'MR', name: 'Manish Rustagi', role: 'Founder & Managing Director', confirmed: true },
                  { initials: 'SK', name: 'Sunil Kumar',    role: 'Whole-time Director — Plant & Projects', confirmed: true }
                ].map(d => (
                  <div key={d.name} className="flex items-start gap-4 pb-4 border-b border-slate-100">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">{d.initials}</div>
                    <div>
                      <div className="font-bold text-slate-900">{d.name}</div>
                      <div className="text-xs font-bold text-primary uppercase tracking-widest mt-1">{d.role}</div>
                    </div>
                  </div>
                ))}

                {/* Independent Directors — placeholders (statutory minimum for listed entity) */}
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold shrink-0">?</div>
                    <div>
                      <div className="font-bold text-slate-400">To be appointed</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Independent Director</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 italic mt-4">
                Independent Directors will be appointed in accordance with SEBI LODR — minimum one-third of total Board strength for a listed entity.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-100">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] mb-6">Key Managerial Personnel &amp; Advisors</h3>
              <div className="space-y-5">
                {[
                  { role: 'Chief Financial Officer',                     name: 'Sushil Kumar Nayak' },
                  { role: 'Company Secretary &amp; Compliance Officer',  name: 'To be appointed' },
                  { role: 'Statutory Auditors',                          name: 'To be confirmed' },
                  { role: 'Secretarial Auditors',                        name: 'To be confirmed' },
                  { role: 'Internal Auditors',                           name: 'To be confirmed' },
                  { role: 'Registrar &amp; Transfer Agent',              name: 'To be appointed post-listing' },
                  { role: 'Depositories',                                name: 'NSDL / CDSL — post-listing' }
                ].map((item, i) => {
                  const isConfirmed = !item.name.toLowerCase().includes('to be') && !item.name.toLowerCase().includes('post-listing');
                  return (
                    <div key={i} className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-100 last:border-0">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest" dangerouslySetInnerHTML={{ __html: item.role }} />
                      <div
                        className={`text-sm font-bold text-right ${isConfirmed ? 'text-slate-900' : 'text-slate-400'}`}
                        dangerouslySetInnerHTML={{ __html: item.name }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents & Filings */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              Documents
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
              Filings &amp; <span className="text-primary italic">downloads</span>
            </h2>
            <p className="text-slate-500 text-base font-medium">
              Statutory documents will appear here as they are filed. For binding
              information always refer to the version filed with SEBI on sebi.gov.in.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Draft Red Herring Prospectus (DRHP)', status: 'Pending filing' },
              { name: 'Red Herring Prospectus (RHP)',         status: 'Pending' },
              { name: 'Prospectus',                            status: 'Pending' },
              { name: 'Company Profile (Brochure)',            status: 'Available — request via email' },
              { name: 'Memorandum of Association',             status: 'Available on request' },
              { name: 'Articles of Association',               status: 'Available on request' },
              { name: 'Code of Conduct for Directors &amp; KMP',   status: 'To be published pre-listing' },
              { name: 'Insider Trading Code',                  status: 'To be published pre-listing' },
              { name: 'Whistle Blower Policy',                 status: 'To be published pre-listing' },
              { name: 'Related Party Transactions Policy',     status: 'To be published pre-listing' },
              { name: 'Annual Reports',                        status: 'Published post-listing' },
              { name: 'Quarterly Results',                     status: 'Published post-listing' }
            ].map((doc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.03, 0.2) }}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-primary shrink-0">
                    <FileText size={20} />
                  </div>
                  <div className="flex-grow">
                    <div className="font-bold text-slate-900 text-sm leading-tight mb-2" dangerouslySetInnerHTML={{ __html: doc.name }} />
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{doc.status}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Contact */}
      <section className="py-24 relative overflow-hidden">
        {/* Soft warm gradient backdrop with a faint facility image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/site/steel-fabrication-facility.jpg"
            alt=""
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50" />
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] -mr-[200px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                Investor Contact
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight mb-8 leading-tight">
                For investor queries &amp; <br /><span className="text-primary italic">grievances</span>
              </h2>
              <p className="text-slate-600 text-base font-medium leading-relaxed mb-10">
                Investor relations and grievance redressal contact details below.
                During the issue period additional contacts (registrar, lead
                manager, SEBI SCORES) will be published here.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Investor Relations</div>
                    <a href="mailto:investors@moonwalkinfra.com" className="text-base font-bold text-slate-900 hover:text-primary transition-colors break-all">
                      investors@moonwalkinfra.com
                    </a>
                    <p className="text-xs text-slate-400 italic mt-1">Email to be created by Moonwalk before launch</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Company</div>
                    <a href="tel:+919891057773" className="text-base font-bold text-slate-900 hover:text-primary transition-colors">+91 98910 57773</a>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Registered Office</div>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">
                      Kila No. 19/2, Village Patauda,<br />
                      Tehsil &amp; Dist. Jhajjar,<br />
                      Haryana – 124108
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-10 shadow-lg shadow-slate-200/40">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-6">Grievance Redressal Mechanism</h3>
              <ol className="space-y-5 text-sm text-slate-700 leading-relaxed font-medium">
                <li className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">1</span>
                  <span>Write to Investor Relations at the email above. We aim to respond within 7 working days.</span>
                </li>
                <li className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">2</span>
                  <span>If unresolved, escalate to the Compliance Officer (details published once appointed).</span>
                </li>
                <li className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">3</span>
                  <span>Investors may also approach the Registrar to the Issue (details to be published with RHP) for issue-related queries such as allotment, refund and credit of shares.</span>
                </li>
                <li className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">4</span>
                  <span>Unresolved complaints may be lodged with SEBI through the SCORES platform at <a href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-primary font-bold">scores.sebi.gov.in</a>.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Final disclaimer */}
      <section className="py-16 border-t border-slate-100">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Disclaimer</h3>
          <div className="space-y-4 text-xs text-slate-500 font-medium leading-relaxed">
            <p>
              The content on this page is for general information only and does not
              constitute an offer to sell, a solicitation of an offer to buy, or a
              recommendation of any securities of Moonwalk Infraprojects Pvt. Ltd.
              No public offering of securities is being made hereby. Any offer or
              sale of securities will be made only by means of the Prospectus filed
              with the Securities and Exchange Board of India and the registered
              Stock Exchanges.
            </p>
            <p>
              Operational figures stated above (project counts, capacity, plant
              area, headcount) are unaudited management estimates as of date and
              are provided for general reference. Investors are advised to rely
              only on the financial information disclosed in the company's filings
              with SEBI for any investment decision.
            </p>
            <p>
              <strong className="text-slate-700">Investments in securities market
              are subject to market risks. Read all scheme-related documents
              carefully before investing.</strong>
            </p>
            <p>
              This page does not contain any forward-looking statements within the
              meaning of applicable securities laws. Any references to future
              plans, opportunities or growth are aspirational and not assurances.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">← Back to Home</Link>
            <Link to="/contact" className="hover:text-primary transition-colors inline-flex items-center gap-2">
              Contact Investor Relations <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InvestorsPage;
