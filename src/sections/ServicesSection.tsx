import { FadeIn } from '../components/FadeIn';

const CAPABILITIES = [
  {
    number: '01',
    name: 'CAD & 3D Printing (STL / 3MF / STEP)',
    description:
      'Parametric 3D mechanical CAD designing (Build123d) and 3D-printable part engineering (STL, 3MF, STEP) — including TPU 95A combat-bot chassis, 9.77:1 2-stage 8520 gearboxes, and custom robot mounts.',
  },
  {
    number: '02',
    name: 'PCB Designing (KiCad 10)',
    description:
      'End-to-end schematic capture, custom footprints, high-current power trunks, and 0-DRC/0-ERC 2-layer PCB layouts — swept-delta FLF carrier, 70×90 mm Micromouse 2W, ESP32-C6 GameBox, and 32-sensor femto satellite.',
  },
  {
    number: '03',
    name: 'SMD Assembly & Hardware Bring-Up',
    description:
      'Hands-on SMD (Surface-Mount Device) & through-hole PCB assembly, hot-air/iron soldering, power-rail & continuity validation, and sensor/IMU bench bring-up.',
  },
  {
    number: '04',
    name: 'Embedded C & Verilog HDL',
    description:
      'Bare-metal Embedded C/C++ (STM32F411, RP2040, ESP32-C6) with direct register control, 2.8 kHz PID & state-space LQR loops, alongside Verilog HDL RTL state machines and FPGA architectures.',
  },
  {
    number: '05',
    name: 'Robotics, RF & Full-Stack Systems',
    description:
      'Competition FLF & Micromouse solvers, 1.5 kg combat robotics, 10-ch dual-radio NRF24L01+ / SX1278 LoRa TX/RX, and full-stack AI/web apps (React, TypeScript, FastAPI).',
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
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 transition-all duration-300 hover:pl-3 sm:hover:pl-5 rounded-2xl hover:bg-[#0C0C0C]/[0.025]"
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
