import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  ArrowRight, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  ShieldCheck,
  Shield,
  Zap,
  Trophy,
  Star,
  CheckCircle2,
  Settings,
  History,
  Globe,
  Layers,
  Maximize,
  Cpu,
  Construction,
  Building,
  Weight,
  Rocket,
  HardHat,
  Award,
  ExternalLink,
  ShoppingCart,
  Send,
  Combine,
  Factory,
  Target,
  Check
} from 'lucide-react';

// --- Types ---
export interface Project {
  id: number;
  title: string;
  description: string;
  client: string;
  location: string;
  sector: string;
  executionMode: string;
  image: string;
  gallery?: string[];
  category: 'Structural Steel' | 'EPC' | 'PEB';
  stats?: {
    tonnage?: string;
    area?: string;
    duration?: string;
  };
}

// --- Data ---
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Pataudi",
    description: "A pre-engineered structure designed and erected by Moonwalk Infra in Pataudi, Haryana. The project was executed with precision structural engineering, ensuring full compliance with load specifications and site conditions. The PEB methodology enabled efficient factory fabrication and accelerated on-site erection without compromising structural integrity.",
    client: "Industrial Client",
    location: "Pataudi, Haryana",
    sector: "Industrial Infrastructure",
    executionMode: "Design-Build",
    image: '/images/pataudi/banner.jpg',
    gallery: [
      '/images/pataudi/gallery-01.jpg',
      '/images/pataudi/gallery-02.jpg',
      '/images/pataudi/gallery-03.jpg',
      '/images/pataudi/gallery-04.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 2,
    title: "AMS",
    description: "A purpose-built, pre-engineered warehouse facility delivered for AMS at Jamalpur, Pataudi. Moonwalk Infra engineered the structure to optimise clear-span internal space, facilitating unobstructed storage and material handling operations. The PEB system ensured efficient factory fabrication and rapid on-site erection within the required project schedule.",
    client: "AMS",
    location: "Jamalpur, Pataudi, Haryana",
    sector: "Industrial Warehousing",
    executionMode: "Design-Build",
    image: '/images/ams-1/banner.jpg',
    gallery: [
      '/images/ams-1/gallery-01.jpg',
      '/images/ams-1/gallery-02.jpg',
      '/images/ams-1/gallery-03.jpg',
      '/images/ams-1/gallery-04.jpg',
      '/images/ams-1/gallery-05.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 3,
    title: "ATC Tower",
    description: "A structurally engineered ATC Tower designed and erected by Moonwalk Infra to meet stringent telecommunications and load-bearing specifications. The tower structure was precision-fabricated using pre-engineered steel components, incorporating wind load analysis, antenna mounting provisions, and foundation design. Every structural element was executed in compliance with applicable safety and quality standards.",
    client: "Telecom Infrastructure",
    location: "India",
    sector: "Telecommunications Infrastructure",
    executionMode: "Design-Build",
    image: '/images/atc-tower/banner.jpg',
    gallery: [
      '/images/atc-tower/gallery-01.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 4,
    title: "Staff Hostel, Rampal — Bangladesh",
    description: "Moonwalk's first international project — a pre-engineered staff hostel delivered at Rampal, Bangladesh. The structure houses field personnel deployed on long-running site operations, using durable steel framing and weather-resistant construction suited to coastal Bangladeshi climate. Designed for rapid assembly and long-term structural reliability.",
    client: "Field Operations, Rampal",
    location: "Rampal, Bangladesh",
    sector: "Residential Field Infrastructure — Export",
    executionMode: "Design-Build",
    image: '/images/bangladesh-hostel-building/banner.jpg',
    gallery: [
      '/images/bangladesh-hostel-building/gallery-01.jpg',
      '/images/bangladesh-hostel-building/gallery-02.jpg',
      '/images/bangladesh-hostel-building/gallery-03.jpg',
      '/images/bangladesh-hostel-building/gallery-04.jpg',
      '/images/bangladesh-hostel-building/gallery-05.jpg',
      '/images/bangladesh-hostel-building/gallery-06.jpg',
      '/images/bangladesh-hostel-building/gallery-07.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 5,
    title: "GNS",
    description: "A high-capacity pre-engineered warehouse spanning 9,500 sq. ft. delivered for GNS at Heraheri, Pataudi. Moonwalk Infra engineered the facility to provide wide clear spans and optimised column placement, enabling efficient warehousing and logistics operations. Precision fabrication and systematic erection ensured the structure met all load and durability requirements.",
    client: "GNS",
    location: "Heraheri, Pataudi, Haryana",
    sector: "Industrial Warehousing",
    executionMode: "Design-Build",
    image: '/images/gns/banner.jpg',
    gallery: [
      '/images/gns/gallery-01.jpg',
      '/images/gns/gallery-02.jpg',
      '/images/gns/gallery-03.jpg',
      '/images/gns/gallery-04.jpg',
      '/images/gns/gallery-05.jpg',
      '/images/gns/gallery-06.jpg'
    ],
    stats: { area: '9,500 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 6,
    title: "Kakralia",
    description: "A 9,000 sq. ft. pre-engineered warehouse structure executed for the Kakralia project in Haryana. Moonwalk Infra applied its PEB methodology to deliver a structurally sound facility with optimised internal clearances for storage and operational flexibility. The project was completed adhering to strict quality and safety benchmarks throughout the fabrication and erection phases.",
    client: "Industrial Client",
    location: "Kakralia, Haryana",
    sector: "Industrial Warehousing",
    executionMode: "Design-Build",
    image: '/images/kakralia-warehousing/banner.jpg',
    gallery: [
      '/images/kakralia-warehousing/gallery-01.jpg',
      '/images/kakralia-warehousing/gallery-02.jpg',
      '/images/kakralia-warehousing/gallery-03.jpg',
      '/images/kakralia-warehousing/gallery-04.jpg'
    ],
    stats: { area: '9,000 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 7,
    title: "Shree Satguru Enterprises",
    description: "A 7,500 sq. ft. pre-engineered warehouse facility delivered for Shree Satguru Enterprises. Moonwalk Infra engineered a structurally efficient PEB warehouse solution, providing maximum usable floor space with minimal internal obstructions. The project was executed with precision fabrication and systematic on-site assembly, ensuring timely completion and structural reliability.",
    client: "Shree Satguru Enterprises",
    location: "India",
    sector: "Industrial Warehousing",
    executionMode: "Design-Build",
    image: '/images/shree-satguru-enterprises/banner.jpg',
    gallery: [
      '/images/shree-satguru-enterprises/gallery-01.jpg',
      '/images/shree-satguru-enterprises/gallery-02.jpg',
      '/images/shree-satguru-enterprises/gallery-03.jpg',
      '/images/shree-satguru-enterprises/gallery-04.jpg',
      '/images/shree-satguru-enterprises/gallery-05.jpg'
    ],
    stats: { area: '7,500 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 8,
    title: "SS Developers and Resources",
    description: "An 11,000 sq. ft. pre-engineered warehouse structure executed for SS Developers and Resources in Pataudi. Moonwalk Infra engineered this large-span facility to deliver maximum clear floor area, supporting the client's storage and operations infrastructure. Structural modelling ensured optimal load-bearing capacity across the full span, with erection completed to the client's timeline and quality specifications.",
    client: "SS Developers and Resources",
    location: "Pataudi, Haryana",
    sector: "Real Estate & Industrial",
    executionMode: "Design-Build",
    image: '/images/ss-developers-and-resources/banner.jpg',
    gallery: [
      '/images/ss-developers-and-resources/gallery-01.jpg',
      '/images/ss-developers-and-resources/gallery-02.jpg',
      '/images/ss-developers-and-resources/gallery-03.jpg',
      '/images/ss-developers-and-resources/gallery-04.jpg',
      '/images/ss-developers-and-resources/gallery-05.jpg'
    ],
    stats: { area: '11,000 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 9,
    title: "SUEZ",
    description: "A pre-engineered industrial facility executed for SUEZ at Saket, Delhi NCR. Moonwalk Infra delivered a robust structural steel system engineered to support heavy industrial process requirements, including floor load considerations, equipment mounting provisions, and compliance with industrial safety regulations. The structure was designed and erected for long-term operational durability in a demanding industrial environment.",
    client: "SUEZ",
    location: "Saket, Delhi NCR",
    sector: "Industrial Infrastructure",
    executionMode: "Design-Build",
    image: '/images/suez/banner.jpg',
    gallery: [
      '/images/suez/gallery-01.jpg',
      '/images/suez/gallery-02.jpg',
      '/images/suez/gallery-03.jpg',
      '/images/suez/gallery-04.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 10,
    title: "Turtle Bay Resort",
    description: "Modern structural steel highlights and architectural features for the Turtle Bay Resort development at Udipi, Karnataka. Moonwalk Infra's engineering approach involved meticulous planning and execution to meet the client's stringent infrastructure requirements. We utilised advanced structural modelling to ensure every component was optimised for load-bearing capacity and architectural integrity.",
    client: "Hospitality Group",
    location: "Udipi, Karnataka",
    sector: "Hospitality Group",
    executionMode: "Turnkey Delivery",
    image: '/images/turtle-bay-resorts/banner.jpg',
    gallery: [
      '/images/turtle-bay-resorts/gallery-01.jpg',
      '/images/turtle-bay-resorts/gallery-02.jpg',
      '/images/turtle-bay-resorts/gallery-03.jpg',
      '/images/turtle-bay-resorts/gallery-04.jpg'
    ],
    category: 'EPC'
  },
  {
    id: 11,
    title: "Vertical Infra",
    description: "A compact 3,000 sq. ft. pre-engineered warehouse structure delivered for Vertical Infra at Patauda, Haryana. Moonwalk Infra engineered this facility to maximise functional floor space within a compact footprint, ensuring structural efficiency and swift erection timelines. The PEB approach enabled a cost-effective yet durable structural solution tailored to the client's operational requirements.",
    client: "Vertical Infra",
    location: "Patauda, Haryana",
    sector: "Infrastructure & Warehousing",
    executionMode: "Design-Build",
    image: '/images/vertical-infra/banner.jpg',
    gallery: [
      '/images/vertical-infra/gallery-01.jpg',
      '/images/vertical-infra/gallery-02.jpg',
      '/images/vertical-infra/gallery-03.jpg',
      '/images/vertical-infra/gallery-04.jpg',
      '/images/vertical-infra/gallery-05.jpg'
    ],
    stats: { area: '3,000 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 12,
    title: "Sify Data Centre, Noida",
    description: "Pre-engineered steel structure delivered for the Sify Technologies data centre in Noida. Engineered to data-centre requirements: elevated floor load capacities, precise column grids for server-rack placement, and structural provisions for MEP integration. Components fabricated and erected to data-centre tolerances.",
    client: "Sify Technologies",
    location: "Noida, Uttar Pradesh",
    sector: "Data Centre Infrastructure",
    executionMode: "Design-Build",
    image: '/images/marktech/banner.jpg',
    gallery: [
      '/images/marktech/gallery-01.jpg',
      '/images/marktech/gallery-02.jpg',
      '/images/marktech/gallery-03.jpg',
      '/images/marktech/gallery-04.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 13,
    title: "Hyatt Place Katra — G+4",
    description: "Ground+4 multi-storey pre-engineered steel structure for Hyatt Place at Katra, Jammu & Kashmir — 5,346 sq. ft. of built-up area. Each level engineered for the load profile and inter-floor connectivity of a mid-rise hospitality facility, with the PEB approach used to accelerate the construction schedule.",
    client: "Hyatt Hotels",
    location: "Katra, Jammu & Kashmir",
    sector: "Hospitality",
    executionMode: "Design-Build",
    image: '/images/klassik/banner.jpg',
    gallery: [
      '/images/klassik/gallery-01.jpg',
      '/images/klassik/gallery-02.jpg',
      '/images/klassik/gallery-03.jpg'
    ],
    stats: { area: '5,346 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 14,
    title: "Hyatt Place Katra — G+10",
    description: "Ground+10 high-rise pre-engineered structure for Hyatt Place at Katra — 12,187 sq. ft. of built-up area. Structural modelling accounted for multi-floor load distribution, lateral stability, and wind force analysis applicable to high-rise PEB construction in a Himalayan-foothill location.",
    client: "Hyatt Hotels",
    location: "Katra, Jammu & Kashmir",
    sector: "Hospitality",
    executionMode: "Design-Build",
    image: '/images/espace/banner.jpg',
    gallery: [
      '/images/espace/gallery-01.jpg',
      '/images/espace/gallery-02.jpg',
      '/images/espace/gallery-03.jpg',
      '/images/espace/gallery-04.jpg'
    ],
    stats: { area: '12,187 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 15,
    title: "Hotel Radisson Blu",
    description: "A 5,697 sq. ft. multi-storey pre-engineered steel structure delivered for Hotel Radisson Blu at NSCBI Airport, Kolkata. Moonwalk Infra engineered this airport-adjacent hospitality facility to meet structural and regulatory requirements specific to the aviation zone, including load compliance, spatial precision, and integration with the surrounding airport infrastructure.",
    client: "Radisson Hotel Group",
    location: "NSCBI Airport, Kolkata, West Bengal",
    sector: "Hospitality Group",
    executionMode: "Design-Build",
    image: '/images/geeta-nagar/banner.jpg',
    gallery: [
      '/images/geeta-nagar/gallery-01.jpg',
      '/images/geeta-nagar/gallery-02.jpg',
      '/images/geeta-nagar/gallery-03.jpg',
      '/images/geeta-nagar/gallery-04.jpg'
    ],
    stats: { area: '5,697 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 16,
    title: "Air India + Boeing Training Centre — India's first Boeing simulator facility",
    description: "Multi-storey pre-engineered steel structure executed for the Air India and Boeing joint training centre on Sector 75 SPR Road, Gurgaon — India's first dedicated Boeing simulator training centre. Moonwalk delivered the institutional facility with open floor plan configurations, live-load provisions sized for simulator equipment, and adherence to aviation-training facility standards.",
    client: "Air India + Boeing (joint training facility)",
    location: "Sector 75 SPR Road, Gurgaon, Haryana",
    sector: "Aviation Training Infrastructure",
    executionMode: "Design-Build",
    image: '/images/ace-site/banner.jpg',
    gallery: [
      '/images/ace-site/gallery-01.jpg',
      '/images/ace-site/gallery-02.jpg',
      '/images/ace-site/gallery-03.jpg',
      '/images/ace-site/gallery-04.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 17,
    title: "Welspun Block-D",
    description: "A 4,000 sq. ft. pre-engineered warehouse block delivered for Welspun at Helimandi, Pataudi. Moonwalk Infra engineered Block-D as part of a larger industrial facility complex, ensuring structural consistency with adjacent blocks while meeting the specific load and span requirements of this phase. Precision fabrication and phased erection ensured full compliance with Welspun's manufacturing and storage facility standards.",
    client: "Welspun Group",
    location: "Helimandi, Pataudi, Haryana",
    sector: "Industrial & Manufacturing",
    executionMode: "Design-Build",
    image: '/images/welspun/banner.jpg',
    gallery: [
      '/images/welspun/gallery-01.jpg',
      '/images/welspun/gallery-02.jpg',
      '/images/welspun/gallery-03.jpg',
      '/images/welspun/gallery-04.jpg'
    ],
    stats: { area: '4,000 sq. ft.' },
    category: 'PEB'
  },
  {
    id: 18,
    title: "NCRTC Metro Train Depot, Duhai — 1,174 MT steel, 95,000 sq. ft.",
    description: "Metro rolling-stock maintenance depot for NCRTC (National Capital Region Transport Corporation) at Duhai, Sahibabad — 95,000 sq. ft. structure fabricated using 1,174 MT of steel. Engineered for heavy overhead crane loads, wide clear spans for train access, and the safety and regulatory standards applicable to public metro infrastructure.",
    client: "NCRTC — National Capital Region Transport Corporation",
    location: "Duhai, Sahibabad, Uttar Pradesh",
    sector: "Metro & Railway Infrastructure",
    executionMode: "Design-Build",
    image: '/images/metro-site/banner.jpg',
    gallery: [
      '/images/metro-site/gallery-01.jpg',
      '/images/metro-site/gallery-02.jpg',
      '/images/metro-site/gallery-03.jpg',
      '/images/metro-site/gallery-04.jpg'
    ],
    category: 'PEB'
  },
  {
    id: 19,
    title: "Welspun Block-A",
    description: "A 9,000 sq. ft. pre-engineered warehouse block delivered for Welspun at Tauru, Haryana. Moonwalk Infra executed Block-A with a focus on maximising internal clear space to support Welspun's large-scale storage and material handling operations. The PEB structure was precision-fabricated and erected to align with the client's operational requirements and quality benchmarks.",
    client: "Welspun Group",
    location: "Tauru, Haryana",
    sector: "Industrial & Manufacturing",
    executionMode: "Design-Build",
    image: '/images/ams-2/banner.jpg',
    gallery: [
      '/images/ams-2/gallery-01.jpg',
      '/images/ams-2/gallery-02.jpg',
      '/images/ams-2/gallery-04.jpg',
      '/images/ams-2/gallery-05.jpg',
      '/images/ams-2/gallery-06.jpg',
      '/images/ams-2/gallery-07.jpg'
    ],
    stats: { area: '9,000 sq. ft.' },
    category: 'PEB'
  }
];

export const CAPABILITIES = [
  {
    title: 'EPC Project Delivery',
    description: 'Comprehensive Engineering, Procurement, and Construction services for industrial and infrastructure projects.',
    longDescription: 'We deliver end-to-end EPC scope — structural design, material planning, procurement, civil construction, and MEP integration — under a single point of responsibility for industrial and infrastructure projects.',
    icon: <Combine className="w-8 h-8" />,
    features: ['Structural Design', 'Material Planning', 'Civil Construction', 'MEP & Fire Safety'],
    image: '/images/capabilities/epc.jpg'
  },
  {
    title: 'Structural Steel Engineering',
    description: 'Specialized provider of heavy steel fabrication, multi-storey buildings, and complex bridge structures.',
    longDescription: 'Our engineering team specializes in high-complexity steel structures, including multi-storey commercial buildings, heavy industrial bridges, and specialized aircraft hangars. We utilize advanced BIM modeling and structural analysis to ensure every component meets global safety and performance standards.',
    icon: <Building className="w-8 h-8" />,
    features: ['Heavy Steel Bridges', 'Composite Girders', 'Aircraft Hangars', 'Hospitals & Malls'],
    image: '/images/capabilities/structural-steel.jpg'
  },
  {
    title: 'Structural Fabrication',
    description: 'Advanced fabrication services for heavy industrial components and specialized steel structures.',
    longDescription: 'Operating from our 3,15,000 sq. ft. facility in Patauda, Jhajjar, we deliver precision fabrication for heavy industrial components. Our automated CNC cutting, drilling, and welding systems produce high-tonnage girders and custom components to specification.',
    icon: <Settings className="w-8 h-8" />,
    features: ['CNC Cutting & Drilling', 'Automated Welding', 'Heavy Girders', 'Custom Components'],
    image: '/images/capabilities/fabrication.jpg'
  },
  {
    title: 'Integrated Turnkey Projects',
    description: 'Design-to-delivery turnkey execution ensuring greater control over cost, timelines, and quality.',
    longDescription: 'Our turnkey approach offers a single point of responsibility across the full project lifecycle — from concept design and supply chain management to site installation and final commissioning, executed against agreed quality and safety standards.',
    icon: <Factory className="w-8 h-8" />,
    features: ['Concept Design', 'Supply Chain Management', 'Project Commissioning', 'Site Installation'],
    image: '/images/capabilities/turnkey.jpg'
  }
];

export const STATS = [
  { label: 'Projects Delivered', value: '250', suffix: '+', icon: <Trophy /> },
  { label: 'Annual Capacity', value: '36,000', suffix: 'MT', icon: <Weight /> },
  { label: 'Engineers & Erectors', value: '300', suffix: '+', icon: <HardHat /> },
  { label: 'Plant Area', value: '3,15,000', suffix: 'SQ FT', icon: <Maximize /> },
  { label: 'In-house Machines', value: '120', suffix: '+', icon: <Settings /> },
  { label: 'Years in Operation', value: '12', suffix: '+', icon: <Award /> }
];

// --- Custom Monument Icons ---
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

// --- Section Components ---

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/site/banner-1.jpg"
          className="w-full h-full object-cover origin-top-left scale-[1.1]"
        >
          <source src="/images/hero/home-banner.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Content Section */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 w-full py-12 md:py-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-bold uppercase tracking-[0.5em] mb-12">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              EPC · PEB · Structural Steel
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-black text-white leading-[0.9] mb-12 tracking-tighter drop-shadow-2xl">
              Pre-engineered <br />
              <span className="text-primary italic font-extrabold">buildings</span> <br />
              <span className="text-white/90">built to specification</span>
            </h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
              250+ projects delivered across PEB, structural steel and EPC. ISO 9001
              certified and RDSO approved. 36,000 MT annual fabrication capacity at our
              Patauda, Jhajjar plant.
            </p>
            <div className="flex flex-wrap justify-center gap-10">
              <button className="relative overflow-hidden bg-primary text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all flex items-center gap-4 group uppercase tracking-[0.3em] z-10">
                <span className="relative z-10">Request Consultation</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-16 py-8 rounded-2xl font-bold text-sm hover:bg-white hover:text-slate-900 transition-all flex items-center gap-4 group uppercase tracking-[0.3em] shadow-sm hover:shadow-xl">
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                Company Profile
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const About = () => {
  return (
    <section id="about" className="py-32 overflow-hidden relative">
      {/* Decorative Background Removed - Now Global */}

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-8 flex flex-col pt-12">
                <div className="relative group overflow-hidden rounded-[4rem] shadow-2xl">
                  <img
                    src="/images/site/about-collage-1.jpg"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt="Steel Structure"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
                  <Trophy className="w-16 h-16 mb-8 relative z-10 text-primary" />
                  <div className="text-3xl font-bold font-display mb-3 relative z-10 text-slate-900">12+</div>
                  <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 relative z-10">Years in Operation</div>
                </motion.div>
              </div>
              <div className="space-y-8 h-full flex flex-col">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-primary/5 transition-colors" />
                  <div className="flex gap-4 mb-8 relative z-10">
                    <ShieldCheck className="w-12 h-12 text-primary" />
                    <Shield className="w-12 h-12 text-slate-100" />
                  </div>
                  <div className="text-base font-bold text-slate-900 leading-tight mb-6 relative z-10">Certifications &amp; Approvals</div>
                  <div className="space-y-3 relative z-10">
                    {['ISO 9001:2015', 'ISO 14001:2015', 'ISO 45001:2018'].map(iso => (
                      <div key={iso} className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {iso}
                      </div>
                    ))}
                  </div>
                </motion.div>
                <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl">
                  <img 
                    src="/images/site/about-collage-2.jpg"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt="Fabrication"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden xl:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Star size={24} />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-900">Top Rated</div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">EPC Partner India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-[2px] bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">About Moonwalk Infra</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-[1] tracking-tight">
              Engineering <br /> Infrastructure For <br /> <span className="text-primary italic">Industrial Growth</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-10 font-medium">
              Founded in 2012, Moonwalk Infra has grown into a trusted engineering and infrastructure partner. 
              We combine engineering expertise, advanced fabrication capabilities, and execution discipline 
              to deliver complex projects for global organizations.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-12">
              {[
                { title: 'Engineering Precision', desc: 'Advanced systems ensuring structural accuracy.', icon: <Target className="text-primary" /> },
                { title: 'Reliable Execution', desc: 'Single-point partner from design to completion.', icon: <Zap className="text-primary" /> },
                { title: 'Industry Compliance', desc: 'Strict adherence to global safety standards.', icon: <ShieldCheck className="text-primary" /> },
                { title: 'Customer Delight', desc: 'Focused approach to exceed client expectations.', icon: <Star className="text-primary" /> }
              ].map((pillar, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 15 }}
                  className="group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-all duration-500">
                    {React.cloneElement(pillar.icon as React.ReactElement, { className: "transition-transform duration-500 group-hover:scale-110" })}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">{pillar.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Capabilities = () => {
  return (
    <section id="capabilities" className="py-32 relative overflow-hidden">
      {/* Background Pattern Removed - Now Global */}

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/5 border border-primary/10 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Our Core Capabilities
            </div>
            <h2 className="text-3xl md:text-6xl font-display font-bold text-slate-900 mb-10 leading-[1] tracking-tight">
              Integrated Solutions Across <br /> <span className="text-primary italic">Engineering</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed font-medium">
              Moonwalk Infra delivers end-to-end infrastructure solutions with a focus on 
              heavy structural steel and complex EPC project delivery.
            </p>
          </motion.div>
        </div>

        <div className="space-y-24">
          {CAPABILITIES.map((cap: any, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="relative rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/3]">
                  <img 
                    src={cap.image} 
                    alt={cap.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                {/* Decorative Badge */}
                <div className={`absolute -bottom-10 ${i % 2 === 0 ? '-right-10' : '-left-10'} bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 hidden xl:block z-20`}>
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                      {React.cloneElement(cap.icon as React.ReactElement, { size: 32 })}
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-1">Capability Phase</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-[2px] bg-primary" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">{cap.title}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-10 leading-[1.1] tracking-tight">
                  {cap.title.split(' ').map((word: string, idx: number) => idx === cap.title.split(' ').length - 1 ? <span key={idx} className="text-primary italic">{word}</span> : word + ' ')}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-12 font-medium">
                  {cap.longDescription || cap.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-8 mb-16">
                  {cap.features.map((feature: string, j: number) => (
                    <div key={j} className="flex items-center gap-4 group/item">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">
                        <CheckCircle2 size={18} />
                      </div>
                      <span className="text-sm font-bold text-slate-700 uppercase tracking-widest">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/capabilities" className="inline-flex items-center gap-4 text-primary font-bold text-xs uppercase tracking-[0.3em] group/link">
                  Learn More About This Capability
                  <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Projects = () => {
  const [filter, setFilter] = useState<'All' | 'Structural Steel' | 'EPC' | 'PEB'>('All');
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const featuredProjects = filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Decorative Background Removed - Now Global */}
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[2px] bg-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Portfolio</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-bold text-slate-900 leading-[1.1] tracking-tight drop-shadow-sm">
                Project <br /> <span className="text-primary italic">Portfolio</span>
              </h2>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap gap-3 bg-white p-3 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100"
          >
            {['All', 'PEB', 'EPC'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-10 py-4 rounded-xl text-[11px] font-bold transition-all uppercase tracking-widest ${
                  filter === cat ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-primary hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {featuredProjects.map((project, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                key={project.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 border border-slate-100 flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/95 backdrop-blur-md px-4 py-2 border border-primary/20 rounded-full text-[9px] font-black uppercase tracking-widest text-primary shadow-xl">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <Link to={`/projects/${project.id}`} className="w-full bg-primary text-white py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl">
                      View Details
                      <ExternalLink size={14} />
                    </Link>
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold font-display text-slate-900 mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2.5 text-slate-400 text-xs font-bold uppercase tracking-widest leading-none">
                      <MapPin size={14} className="text-primary" />
                      {project.location}
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto pt-8 border-t border-slate-50 flex flex-col gap-4">
                    {project.stats ? (
                      <div className="grid grid-cols-2 gap-8">
                        {project.stats.tonnage && (
                          <div>
                            <div className="text-xl font-black text-slate-900 font-display">{project.stats.tonnage}</div>
                            <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">Steel Weight</div>
                          </div>
                        )}
                        {project.stats.area && (
                          <div>
                            <div className="text-xl font-black text-slate-900 font-display">{project.stats.area}</div>
                            <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">Total Area</div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="py-2">
                        <div className="text-[10px] text-slate-300 uppercase font-black tracking-widest">Infrastructure Project</div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <Link to="/projects" className="inline-flex items-center gap-4 bg-slate-900 text-white px-16 py-8 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-slate-900/40 transition-all uppercase tracking-[0.3em] group">
            View All Projects
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export const Manufacturing = () => {
  return (
    <section id="manufacturing" className="py-28 overflow-hidden relative">
      {/* Decorative Elements Removed - Now Global */}
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-[2px] bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Manufacturing Plant</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-slate-900 mb-10 leading-[1.1] tracking-tight drop-shadow-sm">
              Patauda, Jhajjar <br /> <span className="text-primary italic">Fabrication</span> Plant
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-12 font-medium">
              3,15,000 sq. ft. of built-up fabrication space at Kila No. 19/2, Village Patauda,
              Tehsil &amp; Dist. Jhajjar — Haryana. 36,000 MT annual capacity, 3,000 tons/month
              fabrication throughput, and 120+ in-house machines covering the full steel
              fabrication value chain. Detailing in Tekla and Staad to Indian Standards for
              wind and seismic conditions.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
              {[
                { val: '36,000', label: 'MT Capacity', icon: <Weight size={24} /> },
                { val: '3,15,000', label: 'Sq. Ft. Area', icon: <Maximize size={24} /> },
                { val: '120+', label: 'Machines', icon: <Settings size={24} /> },
                { val: '3,000', label: 'Tons/Month', icon: <Cpu size={24} /> }
              ].map((stat, i) => (
                <div key={i} className="p-6 md:p-8 bg-white rounded-[2rem] border border-slate-100 text-center hover:shadow-2xl transition-all duration-500 group">
                  <div className="text-primary mb-4 flex justify-center group-hover:rotate-12 transition-transform">{stat.icon}</div>
                  <div className="text-lg md:text-xl font-bold text-slate-900 font-display leading-tight">{stat.val}</div>
                  <div className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <h4 className="font-bold text-slate-900 uppercase tracking-[0.4em] text-[11px] mb-8 flex items-center gap-4">
                <div className="w-8 h-px bg-slate-200" />
                In-House Equipment
              </h4>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  {
                    group: 'Cutting & Shearing',
                    icon: <Layers size={18} />,
                    items: ['Plasma Cutting (200 AMP)', '13mm Shear', 'Cut-to-Length & Slitting Line']
                  },
                  {
                    group: 'Drilling & Punching',
                    icon: <Target size={18} />,
                    items: ['CNC Punching & Drilling', 'Radial Drill', 'PTW & auxiliary lines']
                  },
                  {
                    group: 'Forming & Bending',
                    icon: <Settings size={18} />,
                    items: ['Press Brake', 'C & Z Purlin Roll Forming with Flange Punching', '360° Standing Seam Roll Forming', 'Crimping & Curving']
                  },
                  {
                    group: 'Profiling',
                    icon: <Cpu size={18} />,
                    items: ['Sheet Profiling', 'Down Take Pipe']
                  }
                ].map((group, gi) => (
                  <div
                    key={gi}
                    className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        {group.icon}
                      </div>
                      <div className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em]">
                        {group.group}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {group.items.map(item => (
                        <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                          <span className="text-primary mt-1.5 leading-none">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] shrink-0">Software</div>
                  <div className="text-xs font-bold text-slate-700">Tekla · Staad · 3D Detailing</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] shrink-0">Compliance</div>
                  <div className="text-xs font-bold text-slate-700">IS Wind &amp; Seismic Codes</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl group"
            >
              <img
                src="/images/site/steel-fabrication-facility.jpg"
                alt="Manufacturing Plant" 
                className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-12 -right-12 bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <HardHat size={40} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 font-display">Safety First</div>
                  <div className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-2">Zero Accident Policy</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const GlobalOperations = () => {
  return (
    <section id="global" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/welspun/banner.jpg" 
          className="w-full h-full object-cover opacity-[0.05]"
          alt="Global Network Background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/5 border border-primary/10 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Global Operations
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-10 tracking-tight leading-[1.1] text-slate-900 drop-shadow-sm">
              Building International <br /> <span className="text-primary italic">Readiness</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed font-medium">
              Moonwalk Infra is expanding its capabilities to support international engineering 
              partnerships and project execution across emerging markets.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { region: 'Australia', markets: 'Infrastructure & Mining', icon: <OperaHouse size={32} /> },
            { region: 'Middle East', markets: 'UAE, Abu Dhabi, Dubai', icon: <BurjKhalifa size={32} /> },
            { region: 'Europe', markets: 'London & Emerging Markets', icon: <EiffelTower size={32} /> },
            { region: 'Africa', markets: 'Tanzania, Uganda, Ethiopia', icon: <Pyramids size={32} /> }
          ].map((loc, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -15 }}
              className="p-10 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Decorative Background Icon */}
              <div className="absolute -right-10 -bottom-10 text-slate-900/[0.02] group-hover:text-primary/[0.05] transition-colors duration-500 pointer-events-none">
                {React.cloneElement(loc.icon as React.ReactElement, { size: 200 })}
              </div>

              {/* Global Reach Badge */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-primary text-[8px] font-black uppercase tracking-widest">
                  Global Reach
                </div>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                {React.cloneElement(loc.icon as React.ReactElement, { size: 28 })}
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 font-display text-slate-900 uppercase tracking-tight group-hover:text-primary transition-colors">{loc.region}</h3>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">{loc.markets}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-16 rounded-[4rem] bg-white border border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-16 shadow-2xl shadow-slate-200/50 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors" />
          <div className="max-w-2xl text-center lg:text-left relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold font-display mb-8 text-slate-900 leading-tight">Ready for Global <br /> <span className="text-primary italic">Partnerships</span></h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              We collaborate on projects through structural fabrication exports, EPC partnerships, 
              and joint venture infrastructure development.
            </p>
          </div>
          <Link to="/contact" className="relative overflow-hidden bg-primary text-white px-14 py-7 rounded-2xl font-bold text-sm hover:shadow-2xl hover:shadow-primary/40 transition-all shrink-0 uppercase tracking-[0.2em] group/btn z-10">
            <span className="relative z-10">Discuss Projects</span>
            <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export const Certifications = () => {
  return (
    <section id="certifications" className="py-28 relative overflow-hidden bg-white">
      {/* Subtle technical background details */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/5 border border-primary/10 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Trust & Quality Assurance
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Certifications <br /> &amp; <span className="text-primary italic">Approvals</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              Our engineering discipline is validated by international benchmarks, 
              applied across design, fabrication and on-site execution.
            </p>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-6">
          {[
            { name: 'ISO 9001:2015', icon: <ShieldCheck /> },
            { name: 'ISO 14001:2015', icon: <Shield /> },
            { name: 'ISO 45001:2018', icon: <ShieldCheck /> },
            { name: 'MES Approved', icon: <Award /> },
            { name: 'RDSO Certified', icon: <CheckCircle2 /> },
            { name: 'DMRC Approved', icon: <Building2 /> },
            { name: 'UPRNN Listed', icon: <Check /> }
          ].map((cert, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group"
            >
              <div className="h-full bg-white rounded-3xl border border-slate-100 p-8 flex flex-col items-center justify-center text-center hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-slate-50">
                  <div className="h-full bg-primary/20 w-0 group-hover:w-full transition-all duration-700" />
                </div>
                
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                  {React.cloneElement(cert.icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
                </div>

                <div className="text-[11px] font-black text-slate-900 uppercase tracking-widest leading-tight mb-4 min-h-[30px] flex items-center justify-center">
                  {cert.name}
                </div>
                
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full border border-green-100/50">
                  <div className="w-1 h-1 rounded-full bg-green-500" />
                  <span className="text-[8px] font-black text-green-600 uppercase tracking-widest">Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Highlights = () => {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="relative">
          {/* Horizontal connector line passing through the icon centres */}
          <div className="absolute top-8 left-0 w-full h-[1px] bg-slate-100 hidden md:block" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-14 gap-x-4 relative">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.06, 0.3), duration: 0.6 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Node dot on the connector line, behind the icon */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-primary bg-white z-0 hidden md:block" />

                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-sm relative z-10 group hover:bg-primary/5 transition-colors">
                  {React.cloneElement(stat.icon as React.ReactElement, { size: 26, strokeWidth: 1.75 })}
                </div>

                {/* Label */}
                <div className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mt-7 mb-5 leading-tight min-h-[28px] flex items-center px-1">
                  {stat.label}
                </div>

                {/* Number + Suffix */}
                <div className="flex flex-col items-center gap-3">
                  <span className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight leading-none hover:text-primary transition-colors duration-500">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-black text-primary italic uppercase tracking-[0.3em] bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                    {stat.suffix}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Credential strip */}
        <div className="mt-14 pt-8 border-t border-slate-100 flex flex-wrap gap-x-8 gap-y-3 justify-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
          <span>ISO 9001 Certified</span>
          <span className="text-slate-200">·</span>
          <span>RDSO Approved</span>
          <span className="text-slate-200">·</span>
          <span>EPC · PEB · Structural Steel</span>
          <span className="text-slate-200">·</span>
          <span>Patauda, Jhajjar Plant</span>
        </div>
      </div>
    </section>
  );
};


export const Industries = () => {
  const industries = [
    { name: 'Infrastructure', desc: 'Bridges, Metros, and Transport hubs.', icon: <Construction />, image: '/images/industries/infrastructure.jpg' },
    { name: 'Hospitality', desc: 'Hotel and resort structures.', icon: <Building />, image: '/images/industries/hospitality.jpg' },
    { name: 'Logistics', desc: 'Large-scale warehousing and hubs.', icon: <ShoppingCart />, image: '/images/industries/logistics.jpg' },
    { name: 'Industrial', desc: 'Manufacturing plants and factories.', icon: <Factory />, image: '/images/industries/industrial.jpg' },
    { name: 'Commercial', desc: 'High-rise offices and retail malls.', icon: <Building2 />, image: '/images/industries/commercial.jpg' },
    { name: 'Energy', desc: 'Power plants and utility structures.', icon: <Zap />, image: '/images/industries/energy.jpg' }
  ];

  return (
    <section id="industries" className="py-28 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-5 py-2.5 bg-primary/5 border border-primary/10 rounded-full text-primary text-[11px] font-bold uppercase tracking-[0.4em] mb-8">
              Industries We Serve
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-slate-900 mb-10 tracking-tight leading-[1.1] drop-shadow-sm">
              Engineering Solutions for <br /> <span className="text-primary italic">Diverse Sectors</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed font-medium">
              From complex transport infrastructure to high-density logistics hubs, we deliver 
              precision-engineered structures that power global industries.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -15 }}
              className="group relative rounded-[3.5rem] overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={ind.image} 
                  alt={ind.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Sector Focus Badge */}
                <div className="absolute top-8 left-8">
                  <div className="inline-block px-4 py-2 bg-white/90 backdrop-blur-md border border-primary/20 rounded-full text-primary text-[9px] font-bold uppercase tracking-[0.3em] shadow-lg">
                    Sector Focus
                  </div>
                </div>
              </div>
              <div className="p-10 relative">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary shadow-xl mb-8 -mt-20 relative z-10 group-hover:shadow-primary/20 transition-all duration-500 border border-slate-50">
                  {React.cloneElement(ind.icon as React.ReactElement, { size: 28, className: "transition-transform duration-500 group-hover:scale-110" })}
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 mb-4 group-hover:text-primary transition-colors">{ind.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium line-clamp-2">{ind.desc}</p>
                <div className="flex items-center justify-between">
                  <Link to="/industries" className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest text-[10px] group/link">
                    Learn More
                    <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-500">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Client list sourced from Moonwalk corporate decks (slide 34 deck 1, slides 42–43 deck 2).
// `logo` points to a local file copied directly from the deck's media folder, so the
// brand mark always matches what Moonwalk publishes elsewhere. `domain` is kept as a
// hint for the favicon cascade fallback for any client without a deck logo.
type ClientEntry = { name: string; logo?: string; domain?: string };
const CLIENT_CATEGORIES: { label: string; clients: ClientEntry[] }[] = [
  {
    label: 'Metros, Depots & Airports',
    clients: [
      { name: 'NCRTC',                       logo: '/images/clients/image189.png' },
      { name: 'UPMRC',                       logo: '/images/clients/image190.png' },
      { name: 'URC',                         logo: '/images/clients/image188.jpeg' },
      { name: 'Zetwerk',                     logo: '/images/clients/image193.jpeg' },
      { name: 'Siscol',                      logo: '/images/clients/image194.jpeg' },
      { name: 'Afcons',                      logo: '/images/clients/image195.jpeg' },
      { name: 'Delhi International Airport', logo: '/images/clients/image244.png'  }
    ]
  },
  {
    label: 'Warehouses',
    clients: [
      { name: 'Amazon',         logo: '/images/clients/image141.jpeg' },
      { name: 'DP World',       logo: '/images/clients/image158.jpeg' },
      { name: 'Delhivery',      logo: '/images/clients/image155.jpeg' },
      { name: 'Gati',           logo: '/images/clients/image145.jpeg' },
      { name: 'OM Logistics',   logo: '/images/clients/image147.png'  },
      { name: 'LOGOS',          logo: '/images/clients/image159.jpeg' },
      { name: 'RLM',            logo: '/images/clients/image149.jpeg' },
      { name: 'Vijay Sales',    logo: '/images/clients/image146.jpeg' },
      { name: 'FSC',            logo: '/images/clients/image144.jpeg' },
      { name: 'Vertical Infra', logo: '/images/clients/image157.jpeg' },
      { name: 'Investors Hub',  logo: '/images/clients/image148.jpeg' },
      { name: 'DEEP',           logo: '/images/clients/image142.png'  }
    ]
  },
  {
    label: 'Manufacturing Units',
    clients: [
      { name: 'Oppo',                    logo: '/images/clients/image196.jpeg' },
      { name: 'Patanjali',               logo: '/images/clients/image197.jpeg' },
      { name: 'Motherson',               logo: '/images/clients/image212.jpeg' },
      { name: 'VOITH',                   logo: '/images/clients/image211.jpeg' },
      { name: 'AVON',                    logo: '/images/clients/image203.jpeg' },
      { name: 'ACE',                     logo: '/images/clients/image200.jpeg' },
      { name: 'Bansal Trading Company',  logo: '/images/clients/image206.jpeg' },
      { name: 'Mark Tech Polymers',      logo: '/images/clients/image163.jpeg' },
      { name: 'Rana Construction',       logo: '/images/clients/image164.jpeg' },
      { name: 'Shree Krishna Industries',logo: '/images/clients/image214.jpeg' },
      { name: 'Ottoman',                 logo: '/images/clients/image207.jpeg' },
      { name: 'Ekta Rice Land',          logo: '/images/clients/image208.jpeg' },
      { name: 'Tegamen',                 logo: '/images/clients/image205.jpeg' },
      { name: 'CitiArt',                 logo: '/images/clients/image162.jpeg' },
      { name: 'DEC Home',                logo: '/images/clients/image213.jpeg' },
      { name: 'Bluecraft Reno',          logo: '/images/clients/image199.jpeg' }
    ]
  },
  {
    label: 'Industrial Sheds',
    clients: [
      { name: 'Ferron',  logo: '/images/clients/image169.jpeg' },
      { name: 'Vimal',   logo: '/images/clients/image170.jpeg' },
      { name: 'BG',      logo: '/images/clients/image174.jpeg' },
      { name: 'Topgrow', logo: '/images/clients/image173.jpeg' }
    ]
  },
  {
    label: 'Cold Storage',
    clients: [
      { name: 'Khushi Agro', logo: '/images/clients/image185.jpeg' },
      { name: 'Fruit Mont',  logo: '/images/clients/image187.jpeg' }
    ]
  },
  {
    label: 'Data Centres, Resorts, Water Treatment, Power & Showrooms',
    clients: [
      { name: 'SUEZ',       logo: '/images/clients/image177.jpeg' },
      { name: 'Audi',       logo: '/images/clients/image179.jpeg' },
      { name: 'Turtle Bay', logo: '/images/clients/image180.jpeg' },
      { name: 'AIPL',       logo: '/images/clients/image178.jpeg' },
      { name: 'G.S. Pharma',logo: '/images/clients/image183.jpeg' }
    ]
  },
  {
    label: 'Educational Institutions',
    clients: [
      { name: 'Miranda House (DU)',          logo: '/images/clients/image229.png' },
      { name: 'XLRI',                        logo: '/images/clients/image223.png' },
      { name: 'Allenhouse Group of Colleges',logo: '/images/clients/image230.png' },
      { name: 'Little Flower Convent School',logo: '/images/clients/image220.png' },
      { name: 'Pearl Global',                logo: '/images/clients/image232.png' },
      { name: 'JRG',                         logo: '/images/clients/image222.png' },
      { name: 'Pragati',                     logo: '/images/clients/image231.png' },
      { name: 'DMP Duraline',                logo: '/images/clients/image234.png' },
      { name: 'Manifold',                    logo: '/images/clients/image227.png' },
      { name: 'Cotton Craft',                logo: '/images/clients/image226.png' },
      { name: 'Busch',                       logo: '/images/clients/image225.png' },
      { name: 'Vertical Limits',             logo: '/images/clients/image224.png' }
    ]
  },
  {
    label: 'Real Estate',
    clients: [
      { name: 'DLF',                  logo: '/images/clients/image238.png' },
      { name: 'Unitech Group',        logo: '/images/clients/image241.png' },
      { name: 'Indiabulls Home Loans',logo: '/images/clients/image240.png' },
      { name: 'Ansal API',            logo: '/images/clients/image242.png' },
      { name: 'Puri Constructions',   logo: '/images/clients/image236.png' },
      { name: 'Chintels',             logo: '/images/clients/image237.png' },
      { name: 'Sun City',             logo: '/images/clients/image239.png' },
      { name: 'Anand Group',          logo: '/images/clients/image235.png' },
      { name: 'Tulip',                logo: '/images/clients/image245.png' },
      { name: 'Housing Board Haryana',logo: '/images/clients/image243.png' }
    ]
  },
  {
    label: 'Other',
    clients: [
      { name: 'EMAAR',     logo: '/images/clients/image246.png' },
      { name: 'ireo',      logo: '/images/clients/image248.png' },
      { name: 'Krrish',    logo: '/images/clients/image257.png' },
      { name: 'Safexpress',logo: '/images/clients/image259.png' },
      { name: 'Berggruen', logo: '/images/clients/image249.png' },
      { name: 'Delphi',    logo: '/images/clients/image253.png' },
      { name: 'SMI',       logo: '/images/clients/image254.png' },
      { name: 'AssetMax',  logo: '/images/clients/image255.png' },
      { name: 'CPWD',      logo: '/images/clients/image256.png' },
      { name: 'Sevenedge', logo: '/images/clients/image258.png' },
      { name: 'Pragati',   logo: '/images/clients/image252.png' },
      { name: 'MALL',      logo: '/images/clients/image247.png' }
    ]
  }
];

// Renders a client tile with the logo + name side-by-side. Logos are hosted locally
// in /images/clients/ (extracted from the corporate deck), so no external lookup is
// required for the deck-sourced clients. For any client without a local logo, the
// tile falls back to a clean name-only pill.
const ClientTile: React.FC<{ name: string; logo?: string }> = ({ name, logo }) => {
  const [failed, setFailed] = useState(!logo);

  if (failed || !logo) {
    return (
      <div className="bg-white border border-slate-200 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-700 whitespace-nowrap shrink-0 hover:border-primary hover:text-primary transition-colors h-[72px] flex items-center">
        {name}
      </div>
    );
  }

  return (
    <div
      className="bg-white border border-slate-200 rounded-xl shrink-0 hover:border-primary hover:shadow-md transition-all h-[72px] flex items-center gap-3 px-4 pr-5"
      title={name}
    >
      <div className="w-12 h-12 flex items-center justify-center shrink-0">
        <img
          src={logo}
          alt={name}
          onError={() => setFailed(true)}
          className="max-h-12 max-w-full object-contain"
        />
      </div>
      <span className="text-sm font-bold text-slate-700 whitespace-nowrap">{name}</span>
    </div>
  );
};

export const Clientele = () => {
  return (
    <section id="clients" className="py-28 bg-slate-50/50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto mb-16 px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
            Our Clients
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-6">
            Delivered for <span className="text-primary italic">60+ clients</span> across nine sectors
          </h2>
          <p className="text-slate-500 text-base leading-relaxed font-medium">
            Selected names from our project history across metros and airports,
            warehouses, manufacturing, hospitality, education, real estate and
            general industry.
          </p>
        </div>
      </div>

      {/* Each row scrolls at slightly different speeds.
          Odd rows scroll right→left; even rows scroll left→right (animation-direction: reverse).
          Hovering pauses the strip. */}
      <div className="space-y-10">
        {CLIENT_CATEGORIES.map((cat, ci) => {
          const speed = 35 + ((ci * 7) % 21);
          const direction = ci % 2 === 0 ? 'normal' : 'reverse';
          return (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-4">
                <div className="flex items-center gap-4">
                  <div className="text-[11px] font-black text-primary uppercase tracking-[0.3em] shrink-0">
                    {cat.label}
                  </div>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
              </div>
              <div className="marquee">
                <div
                  className="marquee-track"
                  style={{
                    animationDuration: `${speed}s`,
                    animationDirection: direction
                  }}
                >
                  {/* Render the list twice for a seamless loop */}
                  {[...cat.clients, ...cat.clients].map((client, ni) => (
                    <ClientTile
                      key={`${client.name}-${ni}`}
                      name={client.name}
                      logo={client.logo}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export const FromTheFounder = () => {
  return (
    <section className="py-28 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-slate-900 text-white rounded-[3rem] overflow-hidden grid md:grid-cols-5"
        >
          {/* Portrait */}
          <div className="md:col-span-2 relative bg-slate-800 aspect-[4/5] md:aspect-auto">
            <img
              src="/images/team/manish-rustagi.jpg"
              alt="Manish Rustagi, Founder & CEO, Moonwalk Infraprojects"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quote */}
          <div className="md:col-span-3 p-12 md:p-16 flex flex-col justify-center">
            <div className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-8">
              From the Founder
            </div>
            <p className="text-xl md:text-2xl font-display leading-snug mb-10 text-white/90">
              <span className="text-primary text-5xl leading-none align-top mr-2">&ldquo;</span>
              Choosing a dependable PEB partner is extremely important. Many project
              owners get swayed by low prices and often end up either compromising
              on quality or watching projects get delayed — which ultimately hampers
              the overall cost-saving goal.
              <span className="text-primary text-5xl leading-none ml-2">&rdquo;</span>
            </p>
            <div className="border-t border-white/20 pt-6">
              <div className="text-base font-bold text-white">Manish Rustagi</div>
              <div className="text-xs font-bold text-primary uppercase tracking-widest mt-1">
                Founder &amp; CEO, Moonwalk Infraprojects
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', projectType: 'PEB Engineering', message: '' });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Website] ${form.projectType} enquiry — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectType}\n\n${form.message}`);
    window.location.href = `mailto:moonwalk@moonwalkinfra.com?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-primary/50 to-transparent" />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-slate-50 rounded-[4rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 bg-white">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-[2px] bg-primary" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-primary">Get In Touch</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-bold text-slate-900 mb-10 tracking-tight leading-[1.1]">
                  Let's Build Your <br /> <span className="text-primary italic">Next Landmark</span>
                </h2>
                <p className="text-slate-500 text-base leading-relaxed mb-16 font-medium">
                  Share your project scope — tonnage, location, timeline — and our
                  engineering team will respond within one working day.
                </p>

                <div className="space-y-12">
                  {[
                    { icon: <Mail />, title: 'Email Us', detail: 'moonwalk@moonwalkinfra.com', sub: 'Response within 1 working day', href: 'mailto:moonwalk@moonwalkinfra.com' },
                    { icon: <Phone />, title: 'Call Us', detail: '+91 98910 57773', sub: 'Mon – Sat, 9am – 6pm', href: 'tel:+919891057773' },
                    { icon: <MapPin />, title: 'Visit Us', detail: 'Patauda, Haryana 124108', sub: 'Office & Plant — Kila No. 19/2', href: 'https://www.google.com/maps/search/?api=1&query=Moonwalk+Infraprojects+Pvt.+LTD.,+Patauda,+Haryana+124108' }
                  ].map((item, i) => (
                    <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex gap-8 group cursor-pointer">
                      <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary/10 transition-all duration-500 shadow-sm shrink-0">
                        {React.cloneElement(item.icon as React.ReactElement, { size: 28, className: "transition-transform duration-500 group-hover:scale-110" })}
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">{item.title}</div>
                        <div className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors break-all">{item.detail}</div>
                        <div className="text-sm text-slate-400 mt-1 font-medium">{item.sub}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="p-16 lg:p-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
              <motion.div 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <form className="space-y-8" onSubmit={onSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label htmlFor="cs-name" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-4">Full Name</label>
                      <input id="cs-name" required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm font-medium" placeholder="Your name" />
                    </div>
                    <div className="space-y-2.5">
                      <label htmlFor="cs-email" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-4">Email Address</label>
                      <input id="cs-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm font-medium" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <label htmlFor="cs-type" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-4">Project Type</label>
                    <select id="cs-type" value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })} className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm appearance-none cursor-pointer font-medium">
                      <option>PEB Engineering</option>
                      <option>Structural Steel</option>
                      <option>EPC Project</option>
                      <option>Warehouse / Logistics Park</option>
                      <option>Hospitality / Institutional</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2.5">
                    <label htmlFor="cs-msg" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-4">Message</label>
                    <textarea id="cs-msg" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-white border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm h-40 resize-none font-medium" placeholder="Project scope, location, timeline..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-5 rounded-xl font-bold text-sm uppercase tracking-[0.3em] hover:shadow-2xl hover:shadow-primary/40 transition-all relative overflow-hidden group">
                    <span className="relative z-10">Send Message</span>
                    <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
