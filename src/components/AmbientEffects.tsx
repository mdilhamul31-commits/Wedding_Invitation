import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';

interface PetalSpec {
  id: number;
  leftPercent: number;
  delay: number;
  duration: number;
  size: number;
  driftX: number;
  rotateStart: number;
  rotateEnd: number;
  variant: 'blush' | 'rose' | 'cream';
}

interface DustSpec {
  id: number;
  leftPercent: number;
  topPercent: number;
  size: number;
  delay: number;
  duration: number;
}

const PETAL_COLORS = {
  blush: { fill: '#E4B1AF', highlight: '#F3D2D0', shadow: '#C88D8C' },
  rose: { fill: '#D39291', highlight: '#E8B7B6', shadow: '#B26E6E' },
  cream: { fill: '#F3DFD6', highlight: '#FBF2EE', shadow: '#D8B6AC' },
};

export function FallingRosePetals({
  count = 14,
  active = true,
}: {
  count?: number;
  active?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  const petals = useMemo<PetalSpec[]>(() => {
    const variants: PetalSpec['variant'][] = ['blush', 'rose', 'cream'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      leftPercent: (i * 19 + 7) % 94,
      delay: (i * 1.35) % 10,
      duration: 11 + (i % 5) * 2.4,
      size: 13 + (i % 4) * 3.5,
      driftX: (i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 12),
      rotateStart: (i * 37) % 360,
      rotateEnd: ((i * 37) % 360) + (i % 2 === 0 ? 190 : -170),
      variant: variants[i % variants.length],
    }));
  }, [count]);

  if (!active || prefersReduced) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => {
        const palette = PETAL_COLORS[petal.variant];
        return (
          <motion.div
            key={petal.id}
            className="absolute -top-10 will-change-transform"
            style={{ left: `${petal.leftPercent}%` }}
            initial={{
              y: '-6vh',
              x: 0,
              rotate: petal.rotateStart,
              opacity: 0,
            }}
            animate={{
              y: '108vh',
              x: [0, petal.driftX, -petal.driftX * 0.55, petal.driftX * 0.8],
              rotate: [petal.rotateStart, petal.rotateStart + 90, petal.rotateEnd],
              opacity: [0, 0.72, 0.68, 0.45, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg
              width={petal.size}
              height={petal.size * 1.2}
              viewBox="0 0 24 28"
              fill="none"
            >
              <path
                d="M12 1.5C17.2 4.8 21.8 10.6 20.6 17.5C19.6 23.2 15.2 26.5 11.4 26.2C7.1 25.9 3.2 21.8 3.1 15.6C3 9.7 7.1 4.4 12 1.5Z"
                fill={palette.fill}
              />
              <path
                d="M12 3C15.6 6.2 18.2 10.9 17.4 16.3C16.7 20.3 14.1 22.9 11.6 23.6C13.6 19.8 14.1 14.2 12 3Z"
                fill={palette.highlight}
                opacity="0.55"
              />
              <path
                d="M12 26.2C8.5 25.5 4.8 22.3 4.3 16.8C4 13.3 5.2 10.1 7.2 7.5C6.2 12.6 7.8 20.1 12 26.2Z"
                fill={palette.shadow}
                opacity="0.35"
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
}

export function GoldenLightMotes({ count = 16 }: { count?: number }) {
  const prefersReduced = useReducedMotion();

  const motes = useMemo<DustSpec[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      leftPercent: (i * 23 + 11) % 92,
      topPercent: (i * 17 + 9) % 88,
      size: 3 + (i % 4) * 1.8,
      delay: (i * 0.9) % 6,
      duration: 5 + (i % 4) * 1.8,
    }));
  }, [count]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {motes.map((mote) => (
        <motion.span
          key={mote.id}
          className="absolute rounded-full will-change-transform"
          style={{
            left: `${mote.leftPercent}%`,
            top: `${mote.topPercent}%`,
            width: mote.size,
            height: mote.size,
            background:
              'radial-gradient(circle, rgba(227,196,136,0.85) 0%, rgba(212,175,112,0.28) 60%, transparent 100%)',
          }}
          animate={{
            y: [0, -18, 4, -10, 0],
            x: [0, 8, -6, 4, 0],
            opacity: [0.15, 0.62, 0.25, 0.55, 0.15],
            scale: [0.85, 1.25, 0.9, 1.15, 0.85],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export function AmbientFlyingDove({
  delay = 1.5,
  topPercent = 16,
  direction = 'ltr',
}: {
  delay?: number;
  topPercent?: number;
  direction?: 'ltr' | 'rtl';
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const isLtr = direction === 'ltr';

  return (
    <motion.div
      className="pointer-events-none fixed z-20 will-change-transform"
      style={{ top: `${topPercent}%`, left: 0 }}
      initial={{
        x: isLtr ? '-15vw' : '115vw',
        y: 0,
        opacity: 0,
      }}
      animate={{
        x: isLtr ? ['-15vw', '45vw', '115vw'] : ['115vw', '55vw', '-15vw'],
        y: [14, -22, 6],
        opacity: [0, 0.78, 0.78, 0],
      }}
      transition={{
        duration: 20,
        delay,
        repeat: Infinity,
        repeatDelay: 9,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      <motion.svg
        width="56"
        height="40"
        viewBox="0 0 64 44"
        fill="none"
        style={{ transform: isLtr ? 'scaleX(1)' : 'scaleX(-1)' }}
        animate={{ y: [0, -4, 0], rotate: [-2, 3, -2] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Soft glowing white dove */}
        <path
          d="M12 24C19 21 26 22 33 25C40 27 46 25 51 21C49 26 44 30 37 31C30 32 23 30 16 33C12 34 8 33 5 31C8 29 10 26 12 24Z"
          fill="#FFFDF9"
          opacity="0.92"
        />
        <motion.path
          d="M27 23C24 14 17 7 9 3C16 4 25 9 32 19C35 11 41 6 48 4C43 10 38 17 34 24"
          fill="#FAF4EC"
          stroke="#DCCBB9"
          strokeWidth="0.6"
          animate={{ scaleY: [1, 0.78, 1] }}
          transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 23px' }}
        />
        <circle cx="48.5" cy="20.5" r="3.4" fill="#FFFDF9" />
        <path d="M51.5 20L55 21L51.5 22Z" fill="#C9A57C" />
      </motion.svg>
    </motion.div>
  );
}
