import { FadeIn } from '../components/FadeIn';

const CAPABILITIES = [
  {
    number: '01',
    name: 'Embedded C & Bare-Metal',
    description:
      'Writing clean, robust Embedded C/C++ for bare-metal & RTOS environments — direct register manipulation (GPIOA->BSRR), hardware x4 quadrature encoders, and 2.8 kHz PID/LQR control loops on STM32F411 & RP2040.',
  },
  {
    number: '02',
    name: 'Verilog HDL & RTL Design',
    description:
      'Designing and simulating digital circuits using Verilog HDL, architecting state machines in RTL, and exploring FPGA architectures and computer organization.',
  },
  {
    number: '03',
    name: 'Custom PCB Design (KiCad 10)',
    description:
      'Schematic capture, custom footprints, and 0-DRC/0-ERC 2-layer PCB layouts — including a 50×70 mm STM32 active-suction carrier, a 70×90 mm modular Micromouse 2W PCB, and a 32-sensor femto satellite PCB.',
  },
  {
    number: '04',
    name: 'Autonomous Robotics & UAVs',
    description:
      'Building competition-grade Micromouse and Meshmerize line-maze solvers, autonomous search-and-rescue drones, and researching coordinated multi-drone swarm protocols.',
  },
  {
    number: '05',
    name: 'Full-Stack & Leadership',
    description:
      'Built NAGRIK-AI (React 19, TypeScript, FastAPI, Groq/Gemini). Junior Coordinator at IEEE RAS MUJ, ACM, IEEE-AESS, NEXUS & E-Cell. 3rd Place at TechIdeate Micromouse & INSPIRE Award – MANAK (2024).',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-32 md:pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {CAPABILITIES.map((item, i) => (
          <FadeIn key={item.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i < CAPABILITIES.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : 'none',
              }}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
