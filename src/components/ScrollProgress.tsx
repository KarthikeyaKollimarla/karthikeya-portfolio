import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, #646973 0%, #BBCCD7 45%, #B600A8 80%, #BE4C00 100%)',
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none"
    />
  );
}
