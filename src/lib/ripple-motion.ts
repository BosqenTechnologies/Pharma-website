export interface RippleMotion {
  phase: number;
  energy: number;
  speed: number;
}

export function initialRippleMotion(): RippleMotion {
  return { phase: .08, energy: .85, speed: .85 };
}

export function exciteRipple(motion: RippleMotion, distance: number, elapsedMs: number): RippleMotion {
  const velocity = Math.abs(distance) / Math.max(16, elapsedMs);
  return { ...motion, energy: Math.min(1, motion.energy + Math.min(.75, velocity * .12)) };
}

export function advanceRipple(motion: RippleMotion, elapsedMs: number): RippleMotion {
  const dt = Math.min(50, Math.max(0, elapsedMs)) / 1000;
  const energy = motion.energy * Math.exp(-dt * 1.6);
  const targetSpeed = .32 + energy * 1.85;
  const speed = motion.speed + (targetSpeed - motion.speed) * (1 - Math.exp(-dt * 7));
  return { energy, speed, phase: (motion.phase + dt * speed) % 1 };
}

/** Keep the idle surface readable against the bright highlights in the photograph. */
export function rippleRings(motion: RippleMotion) {
  return [0, 1, 2].map(index => {
    const progress = (motion.phase + index / 3) % 1;
    const radius = 10 + progress * 72;
    return {
      rx: radius,
      ry: radius * (.13 + motion.energy * .05),
      opacity: Math.sin(progress * Math.PI) * (.72 + motion.energy * .23),
    };
  });
}
