import { modelAtoms, type Point3 } from './molecular-model.ts';

export interface SphereBody {
  position: Point3;
  anchor: Point3;
  radius: number;
  accent: boolean;
  light: boolean;
}
export interface SpherePointer { x: number; y: number; active: boolean }

export function createSphereBodies(count: number): SphereBody[] {
  return modelAtoms.slice(0, count).map((atom, index) => ({
    position: [...atom.position], anchor: [...atom.position], radius: atom.radius,
    accent: index === 16, light: atom.light,
  }));
}

/** Rotate the connected scaffold as a unit, keeping its bond lengths stable. */
export function stepSphereBodies(bodies: SphereBody[], elapsed: number, time: number, pointer: SpherePointer) {
  const dt = Math.min(.05, Math.max(0, elapsed));
  const yaw = .35 + Math.sin(time * .18) * .45 + (pointer.active ? pointer.x * .075 : 0);
  const pitch = -.2 + Math.sin(time * .28) * .07 + (pointer.active ? pointer.y * .05 : 0);
  const blend = 1 - Math.exp(-dt * 6);
  for (const body of bodies) {
    const [x, y, z] = body.anchor;
    const rx = x * Math.cos(yaw) + z * Math.sin(yaw);
    const rz = -x * Math.sin(yaw) + z * Math.cos(yaw);
    const target = [rx, y * Math.cos(pitch) - rz * Math.sin(pitch), y * Math.sin(pitch) + rz * Math.cos(pitch)];
    for (let axis = 0; axis < 3; axis++) body.position[axis] += (target[axis] - body.position[axis]) * blend;
  }
}
