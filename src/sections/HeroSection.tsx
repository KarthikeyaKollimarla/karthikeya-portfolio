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

export function HeroSection() {
  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 62%, rgba(187, 204, 215, 0.08) 0%, rgba(12, 12, 12, 0) 58%)',
        }}
      />

      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-20">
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
      </FadeIn>

      {/* Massive Hero Heading — sized so the final 'A' never clips */}
      <div className="overflow-hidden px-4 sm:px-6 md:px-10 relative z-0">
        <FadeIn delay={0.15} y={40} duration={0.85}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full text-center text-[7.5vw] sm:text-[8vw] md:text-[8.3vw] lg:text-[8.5vw] mt-4 sm:mt-2 md:-mt-3 select-none">
            Hi, i&apos;m karthikeya
          </h1>
        </FadeIn>
      </div>

      {/* Floating Animated STM32 Boards */}
      <FloatingSTM32
        className="hidden sm:block absolute left-[5%] md:left-[8%] top-[44%] z-10 w-[90px] md:w-[130px] lg:w-[155px]"
        delay={0.2}
        duration={5.2}
        rotateFrom={-12}
        rotateTo={4}
        yOffset={16}
      />
      <FloatingSTM32
        className="hidden sm:block absolute right-[5%] md:right-[8%] top-[40%] z-10 w-[95px] md:w-[140px] lg:w-[165px]"
        delay={0.8}
        duration={6.0}
        rotateFrom={10}
        rotateTo={-6}
        yOffset={18}
      />

      {/* Centered Magnetic Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[270px] sm:w-[350px] md:w-[420px] lg:w-[490px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none sm:pointer-events-auto">
        <FadeIn delay={0.5} y={30} duration={0.9}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="/images/hero-portrait.jpg"
              alt="Karthikeya Kollimarla — Embedded Systems and Digital Design"
              className="w-full h-auto object-contain select-none mix-blend-lighten"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 78% 86% at 50% 48%, #000 58%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 78% 86% at 50% 48%, #000 58%, transparent 100%)',
              }}
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[320px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            Embedded Systems &amp; Digital Design — Embedded C, Verilog HDL, RTL, STM32 &amp; FPGA
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
