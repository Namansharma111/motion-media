export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.08 as const,
};

export const fadeUpHeader = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: REVEAL_VIEWPORT,
  transition: { duration: 0.72, ease: SMOOTH_EASE },
};

export const fadeUpItem = (index = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: REVEAL_VIEWPORT,
  transition: {
    duration: 0.72,
    delay: Math.min(index * 0.08, 0.24),
    ease: SMOOTH_EASE,
  },
});
