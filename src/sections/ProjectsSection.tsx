import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import { Award, Cpu, ExternalLink, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { useRef } from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';

interface FeaturedProject {
  number: string;
  category: string;
  name: string;
  summary: string;
  repoUrl: string;
  col1Images: [string, string];
  col2Image: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    number: '01',
    category: 'C++ · KiCad PCB · 2-Stage Gearbox CAD',
    name: 'LH44 v3.0 — 140g FLF Robot',
    summary:
      '140g ultra-fast FLF robot: STM32F411, Swept-Delta KiCad PCB, 9.77:1 2-stage 8520 gearbox CAD (STL/STEP), LQR firmware & 15.67m track optimization, alongside Active Suction & 2.8 kHz PID.',
    repoUrl: 'https://github.com/KarthikeyaKollimarla/lh44-flf-bot',
    col1Images: ['/images/stm32-pcb.jpg', '/images/micromouse-win.jpg'],
    col2Image: '/images/stm32-pcb.jpg',
  },
  {
    number: '02',
    category: 'Python · KiCad 10 · IIT Hyderabad',
    name: 'Pico de Galle — Micromouse 2W',
    summary:
      'Custom 70×90 mm 2-layer modular PCB (0 DRC), Raspberry Pi Pico 2W, 74HC238N & CD4051 multiplexed IR array, MicroPython coupled state-space LQR controller & dynamic floodfill. 3rd Place at TechIdeate 2026.',
    repoUrl: 'https://github.com/KarthikeyaKollimarla/micromouse-maze-explorer-mpy',
    col1Images: ['/images/micromouse-pcb-top.jpg', '/images/micromouse-win.jpg'],
    col2Image: '/images/micromouse-pcb-both.jpg',
  },
  {
    number: '03',
    category: 'TypeScript · React 19 · FastAPI · AI',
    name: 'OFFGRID / NAGRIK-AI Platform',
    summary:
      'AI civic grievance triage platform ("Your City. Your Voice.") with Web Speech API (English, Hindi, Hinglish), Leaflet.heat hotspot mapping, deterministic safety guardrails over Groq/Gemini LLMs & Vercel deployment.',
    repoUrl: 'https://github.com/KarthikeyaKollimarla/OFFGRID-FINAL-',
    col1Images: ['/images/nagrik-ai.png', '/images/profile-banner.jpg'],
    col2Image: '/images/nagrik-ai.png',
  },
];

const GITHUB_REPOS = [
  {
    title: 'lh44-flf-bot',
    status: 'C++ · Hardware & CAD',
    url: 'https://github.com/KarthikeyaKollimarla/lh44-flf-bot',
    detail:
      'LH44 v3.0 — 140g Ultra-Fast FLF Robot (STM32F411, Swept-Delta KiCad PCB, 9.77:1 2-Stage 8520 Gearbox CAD, LQR Firmware & 15.67m Track).',
  },
  {
    title: 'rage-1.5kg-combat-bot',
    status: 'Python · Build123d CAD',
    url: 'https://github.com/KarthikeyaKollimarla/rage-1.5kg-combat-bot',
    detail:
      'RAGE — 1.5 kg (3 lb) invertible 2WD eggbeater combat robot with TPU 95A chassis, Build123d parametric CAD, STEP/STL 3D print files, and BOM.',
  },
  {
    title: 'flysky-rp2040-tx-rx',
    status: 'C++ · RF & Telemetry',
    url: 'https://github.com/KarthikeyaKollimarla/flysky-rp2040-tx-rx',
    detail:
      '10-channel FlySky-style dual-radio (NRF24L01+ & SX1278 LoRa) RP2040 TX/RX with 1.96" OLED, ILI9341 FPV telemetry TFT, and RX5808 tuner.',
  },
  {
    title: 'esp32c6-spy-gamebox',
    status: 'JS · KiCad 10 PCB',
    url: 'https://github.com/KarthikeyaKollimarla/esp32c6-spy-gamebox',
    detail:
      'ESP32-C6 Spy GameBox, KiCad 10 2-layer carrier PCB, Arduino Mega 2560 USB Web Games & 12-Ch DJ Audio Mixer.',
  },
  {
    title: 'hammer-time-flf-maze',
    status: 'C++ · STM32F411',
    url: 'https://github.com/KarthikeyaKollimarla/hammer-time-flf-maze',
    detail:
      'STM32F411CEU6 Autonomous Maze Solver & Fastest Line Follower (FLF) firmware with active suction, Dijkstra solver & 2.8 kHz PID.',
  },
  {
    title: 'micromouse-maze-explorer-mpy',
    status: 'MicroPython · LQR',
    url: 'https://github.com/KarthikeyaKollimarla/micromouse-maze-explorer-mpy',
    detail:
      'Pico de Galle — Raspberry Pi Pico 2 MicroPython autonomous maze-solving micromouse firmware for IIT Hyderabad Maze Explorer.',
  },
  {
    title: 'terra-horizon-trek-planner',
    status: 'JavaScript · Leaflet',
    url: 'https://github.com/KarthikeyaKollimarla/terra-horizon-trek-planner',
    detail:
      'Interactive trek planner covering 101 trails across India, Bhutan & Nepal with Leaflet explorer map, elevation graphs & A4 print dossiers.',
  },
  {
    title: 'OFFGRID-FINAL- (NAGRIK-AI)',
    status: 'TypeScript · Full-Stack AI',
    url: 'https://github.com/KarthikeyaKollimarla/OFFGRID-FINAL-',
    detail:
      'Full-stack AI-powered civic grievance triage & redressal platform built with React 19, TypeScript, FastAPI, Groq/Gemini & Leaflet.heat.',
  },
  {
    title: 'agriedge-integrated',
    status: 'HTML · Agritech',
    url: 'https://github.com/KarthikeyaKollimarla/agriedge-integrated',
    detail:
      'Smart agriculture & irrigation platform integrating crop disease detection and automated irrigation control.',
  },
  {
    title: 'hostel-essentials',
    status: 'TypeScript · Web App',
    url: 'https://github.com/KarthikeyaKollimarla/hostel-essentials',
    detail:
      'Campus utility and hostel essentials marketplace/management web application.',
  },
  {
    title: 'recurz-repo-1-',
    status: 'Python · Hackathon',
    url: 'https://github.com/KarthikeyaKollimarla/recurz-repo-1-',
    detail: 'Recurz hackathon project built in Python.',
  },
  {
    title: '32-Sensor Femto Sat & SAR Drone',
    status: 'PCB · UAV & Swarm',
    url: 'https://github.com/KarthikeyaKollimarla',
    detail:
      'Under-20g 32-sensor femto satellite PCB, autonomous search-and-rescue drone, swarm drone research & INSPIRE MANAK (2024) Smart Irrigation.',
  },
];

const SOCIETIES = [
  'IEEE RAS MUJ (Robotics and Automation Society)',
  'ACM',
  'IEEE-AESS (Aerospace & Electronic Systems Society)',
  'NEXUS (Satellite Club of MUJ)',
  'E-Cell (Entrepreneurship Cell of MUJ)',
];

interface StickyCardProps {
  project: FeaturedProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
}: StickyCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              {project.number}
            </span>
            <div>
              <p className="text-[#D7E2EA]/60 text-xs sm:text-sm uppercase tracking-widest">
                {project.category}
              </p>
              <h3 className="text-[#D7E2EA] font-semibold uppercase text-lg sm:text-2xl md:text-3xl tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.repoUrl} label="GitHub Repo" />
        </div>

        <p className="text-[#D7E2EA]/75 font-light text-xs sm:text-sm md:text-base max-w-4xl mb-5">
          {project.summary}
        </p>

        {/* Bottom Row: 2-column image grid (40% / 60%) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 sm:gap-4">
          <div className="md:col-span-2 flex flex-col gap-3 sm:gap-4">
            <img
              src={project.col1Images[0]}
              alt={`${project.name} preview 1`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.col1Images[1]}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <div className="md:col-span-3">
            <img
              src={project.col2Image}
              alt={`${project.name} showcase`}
              loading="lazy"
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{
                maxHeight:
                  'calc(clamp(130px, 16vw, 230px) + clamp(160px, 22vw, 340px) + 1rem)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Sticky Stacking Project Cards */}
      <div ref={containerRef} className="relative">
        {FEATURED_PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={FEATURED_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* Complete GitHub & Hardware Archive */}
      <div id="projects-archive" className="max-w-6xl mx-auto mt-20 sm:mt-28">
        <FadeIn delay={0} y={30}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-[#D7E2EA]/15 pb-6">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                GitHub Repositories &amp; Hardware Builds
              </p>
              <h3 className="text-2xl sm:text-4xl font-bold uppercase text-[#D7E2EA] tracking-tight mt-1">
                All Projects &amp; CAD / PCB Repos
              </h3>
            </div>
            <a
              href="https://github.com/KarthikeyaKollimarla"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#BBCCD7] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              github.com/KarthikeyaKollimarla
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GITHUB_REPOS.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.04} y={20}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-6 flex flex-col justify-between gap-4 hover:border-[#D7E2EA]/60 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Cpu className="w-4 h-4 text-[#BBCCD7]" />
                    <span className="text-[11px] uppercase tracking-widest text-[#BBCCD7] border border-[#D7E2EA]/25 rounded-full px-3 py-0.5">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold uppercase text-[#D7E2EA] tracking-tight mb-2 flex items-center justify-between gap-2">
                    <span className="truncate">{item.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 shrink-0 transition-opacity" />
                  </h4>
                  <p className="text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Experience & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <FadeIn delay={0.1} y={25}>
            <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-6 sm:p-8 h-full">
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                Working Experience
              </p>
              <h4 className="text-xl font-bold uppercase text-[#D7E2EA] mb-4">
                Junior Coordinator
              </h4>
              <ul className="space-y-2 text-sm text-[#D7E2EA]/80 font-light">
                {SOCIETIES.map((org) => (
                  <li key={org} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BBCCD7]" />
                    {org}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} y={25}>
            <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-6 sm:p-8 h-full">
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                Honors &amp; Recognition
              </p>
              <h4 className="text-xl font-bold uppercase text-[#D7E2EA] mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#BBCCD7]" />
                Achievements
              </h4>
              <ul className="space-y-3 text-sm text-[#D7E2EA]/80 font-light">
                <li>
                  <strong className="font-medium text-[#D7E2EA]">
                    3rd Place — Micromouse Competition (TechIdeate 2026)
                  </strong>{' '}
                  at Manipal University Jaipur (IEEE RAS MUJ)
                </li>
                <li>
                  <strong className="font-medium text-[#D7E2EA]">
                    INSPIRE Award – MANAK (2024)
                  </strong>{' '}
                  for Smart Irrigation Module — awarded by DST, Govt. of India &amp; National Innovation Foundation (NIF)
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Contact Footer */}
      <footer
        id="contact"
        className="max-w-6xl mx-auto mt-24 pt-12 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-6"
      >
        <div>
          <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
            Karthikeya Kollimarla · Jaipur, Rajasthan, India
          </p>
          <p className="text-lg sm:text-xl font-medium text-[#D7E2EA] mt-1">
            karthikeyakollimarla1302@gmail.com
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/KarthikeyaKollimarla"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-5 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/karthikeya-kollimarla-545887395/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-5 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/karthikeyaaaaa/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-5 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </a>
          <ContactButton
            href="mailto:karthikeyakollimarla1302@gmail.com"
            label="Email Me"
          />
          <a
            href="mailto:karthikeyakollimarla1302@gmail.com"
            aria-label="Mail"
            className="sr-only"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </section>
  );
}
