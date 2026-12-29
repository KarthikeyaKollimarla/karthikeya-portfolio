import { motion } from 'framer-motion';

interface FloatingSTM32Props {
  className?: string;
  delay?: number;
  duration?: number;
  rotateFrom?: number;
  rotateTo?: number;
  yOffset?: number;
}

export function FloatingSTM32({
  className = '',
  delay = 0,
  duration = 5.5,
  rotateFrom = -8,
  rotateTo = 6,
  yOffset = 14,
}: FloatingSTM32Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{
        opacity: [0.85, 1, 0.85],
        y: [0, -yOffset, 0],
        rotate: [rotateFrom, rotateTo, rotateFrom],
        scale: 1,
      }}
      transition={{
        opacity: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: duration * 1.2, repeat: Infinity, ease: 'easeInOut', delay },
        scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
      }}
      className={`pointer-events-none select-none ${className}`}
      style={{ willChange: 'transform' }}
    >
      <img
        src="/images/stm32-floating.jpg"
        alt="STM32F411 Black Pill microcontroller board"
        draggable={false}
        className="w-full h-auto object-contain rounded-2xl mix-blend-lighten drop-shadow-[0_12px_28px_rgba(96,165,250,0.22)]"
        style={{
          filter: 'contrast(1.12) brightness(0.95)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 72% at 50% 50%, #000 50%, transparent 94%)',
          maskImage:
            'radial-gradient(ellipse 72% 72% at 50% 50%, #000 50%, transparent 94%)',
        }}
      />
    </motion.div>
  );
}
