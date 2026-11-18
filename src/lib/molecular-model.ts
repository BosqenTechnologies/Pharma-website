export type Point3 = [number, number, number];
export interface ModelAtom { position: Point3; radius: number; light: boolean }

// An abstract two-ring scaffold, not a representation of a particular drug/compound.
const scaffold = [-1.5, 1.5].flatMap((center, ring) => Array.from({ length: 6 }, (_, index) => {
  const angle = index * Math.PI / 3;
  return {
    position: [center + Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, ring ? .5 : -.5] as Point3,
    radius: .38,
    light: index % 3 === 1,
  };
}));
export const modelAtoms: ModelAtom[] = [
  ...scaffold,
  { position: [-3.7, 0, -.5], radius: .48, light: true },
  { position: [-2.5, 2.2, -.5], radius: .33, light: true },
  { position: [-2.5, -2.2, -.5], radius: .43, light: true },
  { position: [3.7, 0, .5], radius: .48, light: true },
  { position: [2.5, 2.2, .5], radius: .54, light: true },
  { position: [2.5, -2.2, .5], radius: .36, light: true },
];
export const modelBonds: readonly (readonly [number, number])[] = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,0],
  [6,7],[7,8],[8,9],[9,10],[10,11],[11,6],
  [0,9], [3,12], [2,13], [4,14], [6,15], [7,16], [11,17],
];

// Capsule outline plus a centre seam for the hover formation.
export const capsuleBonds: readonly (readonly [number, number])[] = [
  ...modelAtoms.map((_, index) => [index, (index + 1) % modelAtoms.length] as const),
  [0, modelAtoms.length / 2],
];

export function capsulePoint(index: number, count: number): Point3 {
  const radius = 1.4, halfStraight = 1.45;
  const arc = Math.PI * radius;
  let distance = index / count * (2 * arc + 4 * halfStraight);
  if (distance < halfStraight) return [radius, distance, 0];
  distance -= halfStraight;
  if (distance < arc) {
    const angle = distance / radius;
    return [radius * Math.cos(angle), halfStraight + radius * Math.sin(angle), 0];
  }
  distance -= arc;
  if (distance < 2 * halfStraight) return [-radius, halfStraight - distance, 0];
  distance -= 2 * halfStraight;
  if (distance < arc) {
    const angle = Math.PI + distance / radius;
    return [radius * Math.cos(angle), -halfStraight + radius * Math.sin(angle), 0];
  }
  return [radius, -halfStraight + distance - arc, 0];
}
