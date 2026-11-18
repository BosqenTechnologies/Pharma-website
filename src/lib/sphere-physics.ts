import { capsulePoint, modelAtoms, type Point3 } from './molecular-model.ts';

export interface SphereBody {
  position: Point3;
  anchor: Point3;
  scatter: number;
  radius: number;
  accent: boolean;
  light: boolean;
}
export interface SpherePointer { x: number; y: number; active: boolean }

export function createSphereBodies(count: number): SphereBody[] {
  return modelAtoms.slice(0, count).map((atom, index) => ({
    position: [...atom.position], anchor: [...atom.position], radius: atom.radius,
    scatter: 0, accent: index === 16, light: atom.light,
  }));
}

/** Ease between the rotating scaffold and a gently tilted capsule pattern. */
export function stepSphereBodies(bodies: SphereBody[], elapsed: number, time: number, pointer: SpherePointer) {
  const dt = Math.min(.05, Math.max(0, elapsed));
  const yaw = .35 + Math.sin(time * .18) * .45 + (pointer.active ? pointer.x * .075 : 0);
  const pitch = -.2 + Math.sin(time * .28) * .07 + (pointer.active ? pointer.y * .05 : 0);
  const blend = 1 - Math.exp(-dt * 6);
  for (const [index, body] of bodies.entries()) {
    body.scatter += ((pointer.active ? 1 : 0) - body.scatter) * (1 - Math.exp(-dt * (pointer.active ? 4 : 3)));
    const [x, y, z] = body.anchor;
    const rx = x * Math.cos(yaw) + z * Math.sin(yaw);
    const rz = -x * Math.sin(yaw) + z * Math.cos(yaw);
    const target = [rx, y * Math.cos(pitch) - rz * Math.sin(pitch), y * Math.sin(pitch) + rz * Math.cos(pitch)];
    const [px, py] = capsulePoint(index, bodies.length);
    const tilt = -.38 + Math.sin(time * .24) * .06;
    const turn = .22 + Math.sin(time * .3) * .18 + pointer.x * .025;
    const tiltedX = px * Math.cos(tilt) - py * Math.sin(tilt);
    const pattern = [
      tiltedX * Math.cos(turn),
      px * Math.sin(tilt) + py * Math.cos(tilt),
      -tiltedX * Math.sin(turn),
    ];
    for (let axis = 0; axis < 3; axis++) {
      const destination = target[axis] + (pattern[axis] - target[axis]) * body.scatter;
      body.position[axis] += (destination - body.position[axis]) * blend;
    }
  }
}
