import test from 'node:test';
import assert from 'node:assert/strict';
import { initialRippleMotion, exciteRipple, advanceRipple } from './ripple-motion.ts';

function settle(motion, seconds) {
  for (let i = 0; i < seconds * 60; i++) motion = advanceRipple(motion, 1000 / 60);
  return motion;
}

test('the opening ripple settles to a gentle baseline', () => {
  const opening = initialRippleMotion();
  const idle = settle(opening, 8);
  assert.ok(opening.energy > idle.energy);
  assert.ok(Math.abs(idle.speed - .32) < .01);
});

test('scrolling in either direction accelerates ripples, then they settle again', () => {
  const idle = settle(initialRippleMotion(), 8);
  for (const distance of [120, -120]) {
    const excited = exciteRipple(idle, distance, 16);
    const accelerated = settle(excited, .25);
    assert.ok(accelerated.speed > idle.speed * 2);
    assert.ok(accelerated.energy > idle.energy);
    assert.ok(Math.abs(settle(accelerated, 8).speed - idle.speed) < .01);
  }
});

test('large scroll jumps remain bounded and phases stay valid', () => {
  let motion = initialRippleMotion();
  for (let i = 0; i < 500; i++) {
    motion = advanceRipple(exciteRipple(motion, 100000, 0), 5000);
    assert.ok(motion.energy <= 1 && motion.energy >= 0);
    assert.ok(motion.speed <= 2.17);
    assert.ok(motion.phase >= 0 && motion.phase < 1);
  }
});

test('idle and opening ripples always retain a clearly visible ring', async () => {
  const { rippleRings } = await import('./ripple-motion.ts');
  for (const energy of [0, .85, 1]) {
    for (let phase = 0; phase < 1; phase += .01) {
      const rings = rippleRings({ phase, energy, speed: .32 });
      assert.ok(Math.max(...rings.map(ring => ring.opacity)) > .6);
      assert.ok(rings.every(ring => ring.rx >= 10 && ring.rx <= 82 && ring.ry > 1));
    }
  }
});
