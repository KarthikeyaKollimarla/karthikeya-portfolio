import { useEffect, useRef, useState } from 'react';

interface MediaTile {
  type: 'image' | 'video';
  src: string;
  alt: string;
}

const ROW_1_ITEMS: MediaTile[] = [
  { type: 'video', src: '/videos/hardware-demo.mp4', alt: 'Robotics hardware demo video' },
  { type: 'image', src: '/images/stm32-pcb.jpg', alt: 'Still We Rise STM32F411 active suction robot and PCB' },
  { type: 'image', src: '/images/rage-body.png', alt: 'RAGE 1.5kg combat robot Build123d CAD' },
  { type: 'image', src: '/images/femtosat-smd-top.png', alt: '32-sensor FemtoSat LEO assembled SMD PCB' },
  { type: 'image', src: '/images/micromouse-win.jpg', alt: 'Micromouse TechIdeate 3rd place' },
  { type: 'image', src: '/images/micromouse-pcb-top.jpg', alt: 'Micromouse 2W KiCad 10 PCB top' },
  { type: 'image', src: '/images/hammertime-pcb-top.png', alt: 'HammerTime THT PCB layout' },
  { type: 'image', src: '/images/nagrik-ai.png', alt: 'NAGRIK-AI civic platform' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif', alt: 'Space voyage preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif', alt: 'Stellar AI preview' },
];

const ROW_2_ITEMS: MediaTile[] = [
  { type: 'image', src: '/images/still-we-rise-3d.png', alt: 'Still We Rise 50x70mm 3D PCB render' },
  { type: 'image', src: '/images/rage-lid-off.png', alt: 'RAGE 1.5kg combat robot internal electronics CAD' },
  { type: 'image', src: '/images/femtosat-smd-iso.png', alt: 'FemtoSat LEO isometric SMD render' },
  { type: 'image', src: '/images/hammertime-cad.png', alt: 'HammerTime bridge assembly CAD blueprint' },
  { type: 'image', src: '/images/micromouse-pcb-both.jpg', alt: 'Micromouse 2W PCB front and back' },
  { type: 'video', src: '/videos/hardware-demo.mp4', alt: 'Hardware test run video' },
  { type: 'image', src: '/images/profile-banner.jpg', alt: 'Embedded Systems & Digital Design' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif', alt: 'Orbit preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif', alt: 'Planet orbit preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif', alt: 'Celestia preview' },
];

const ROW_1_TRIPLED = [...ROW_1_ITEMS, ...ROW_1_ITEMS, ...ROW_1_ITEMS];
const ROW_2_TRIPLED = [...ROW_2_ITEMS, ...ROW_2_ITEMS, ...ROW_2_ITEMS];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderTile = (item: MediaTile, key: string) => {
    if (item.type === 'video') {
      return (
        <video
          key={key}
          src={item.src}
          autoPlay
          loop
          muted
          playsInline
          aria-label={item.alt}
          className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#141414]"
        />
      );
    }

    return (
      <img
        key={key}
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
      />
    );
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_1_TRIPLED.map((item, idx) => renderTile(item, `row1-${idx}`))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_2_TRIPLED.map((item, idx) => renderTile(item, `row2-${idx}`))}
        </div>
      </div>
    </section>
  );
}
