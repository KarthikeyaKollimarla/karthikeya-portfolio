import { useEffect, useRef, useState } from 'react';

interface MediaTile {
  type: 'image' | 'video';
  src: string;
  alt: string;
}

const ROW_1_ITEMS: MediaTile[] = [
  { type: 'video', src: '/videos/hardware-demo.mp4', alt: 'Robotics hardware demo video' },
  { type: 'image', src: '/images/stm32-pcb.jpg', alt: 'STM32F411 active suction robot and PCB' },
  { type: 'image', src: '/images/micromouse-win.jpg', alt: 'Micromouse TechIdeate 3rd place' },
  { type: 'image', src: '/images/micromouse-pcb-top.jpg', alt: 'Micromouse 2W KiCad 10 PCB top' },
  { type: 'image', src: '/images/micromouse-pcb-both.jpg', alt: 'Micromouse 2W PCB front and back' },
  { type: 'image', src: '/images/nagrik-ai.png', alt: 'NAGRIK-AI civic platform' },
  { type: 'image', src: '/images/profile-banner.jpg', alt: 'Embedded Systems & Digital Design' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif', alt: 'Space voyage preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif', alt: 'Codenest preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif', alt: 'Stellar AI preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif', alt: 'ASME preview' },
];

const ROW_2_ITEMS: MediaTile[] = [
  { type: 'image', src: '/images/micromouse-pcb-both.jpg', alt: 'Micromouse 2W 2-layer PCB' },
  { type: 'video', src: '/videos/hardware-demo.mp4', alt: 'Hardware test run video' },
  { type: 'image', src: '/images/stm32-pcb.jpg', alt: 'STM32F411 carrier board' },
  { type: 'image', src: '/images/nagrik-ai.png', alt: 'NAGRIK-AI web interface' },
  { type: 'image', src: '/images/micromouse-win.jpg', alt: 'Micromouse competition award' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif', alt: 'Orbit preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif', alt: 'Nexora preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif', alt: 'Planet orbit preview' },
  { type: 'image', src: 'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif', alt: 'Luminex preview' },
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
