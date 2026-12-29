import { motion } from 'framer-motion';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { FloatingSTM32 } from '../components/FloatingSTM32';
import { Magnet } from '../components/Magnet';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const HERO_TAGS = ['STM32F411', 'Verilog HDL', 'KiCad 10', 'Build123d'];

export function HeroSection() {
  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Engineered Dot-Grid + Cool Studio Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(187, 204, 215, 0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 68%, rgba(100, 140, 185, 0.14) 0%, rgba(182, 0, 168, 0.05) 35%, rgba(12, 12, 12, 0) 68%)',
        }}
      />

      {/* Navbar */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-30"
      >
        <nav className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </motion.header>

      {/* Top-Center Status Pill + Massive Hero Heading */}
      <div className="relative z-20 flex flex-col items-center px-4 sm:px-6 md:px-10 mt-2 sm:mt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-[#141414]/80 px-4 py-1.5 mb-3 sm:mb-4 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#BBCCD7]">
            B.Tech ECE · MUJ · Open to Embedded &amp; RTL Roles
          </span>
        </motion.div>

        <div className="overflow-hidden w-full">
          <FadeIn delay={0.15} y={35} duration={0.85}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full text-center text-[7.5vw] sm:text-[8vw] md:text-[8.3vw] lg:text-[8.5vw] select-none">
              Hi, i&apos;m karthikeya
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Floating Animated STM32 Boards (True Transparent PNG) */}
      <FloatingSTM32
        className="hidden sm:block absolute left-[3%] md:left-[6%] bottom-[22%] z-10 w-[105px] md:w-[145px] lg:w-[175px]"
        delay={0.2}
        duration={5.2}
        rotateFrom={-12}
        rotateTo={4}
        yOffset={14}
      />
      <FloatingSTM32
        className="hidden sm:block absolute right-[3%] md:right-[6%] bottom-[24%] z-10 w-[110px] md:w-[150px] lg:w-[180px]"
        delay={0.8}
        duration={6.0}
        rotateFrom={10}
        rotateTo={-6}
        yOffset={16}
      />

      {/* Centered Magnetic Portrait (True Transparent PNG, cleanly below heading) */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 bottom-0 w-[250px] sm:w-[310px] md:w-[360px] lg:w-[410px] pointer-events-none sm:pointer-events-auto">
        <FadeIn delay={0.4} y={30} duration={0.9}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="/images/hero-portrait.png"
              alt="Karthikeya Kollimarla — Embedded Systems and Digital Design"
              className="w-full max-h-[58vh] object-contain object-bottom select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, #000 84%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, #000 84%, transparent 100%)',
              }}
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <FadeIn delay={0.35} y={20}>
          <div className="flex flex-col gap-2.5">
            <div className="hidden sm:flex flex-wrap gap-1.5">
              {HERO_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/90 border border-[#D7E2EA]/20 bg-[#141414]/75 rounded-full px-2.5 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[270px] md:max-w-[330px]"
              style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
            >
              Embedded Systems &amp; Digital Design — Embedded C, Verilog HDL, RTL &amp; FPGA
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
