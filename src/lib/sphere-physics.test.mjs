import test from 'node:test';
import assert from 'node:assert/strict';
import { createSphereBodies, stepSphereBodies } from './sphere-physics.ts';
import { modelBonds } from './molecular-model.ts';

test('the model is connected and has one highlighted atom', () => {
  const atoms = createSphereBodies(18);
  assert.equal(atoms.length, 18);
  assert.equal(atoms.filter(atom => atom.accent).length, 1);
  const visited = new Set([0]);
  for (let step = 0; step < atoms.length; step++) for (const [a,b] of modelBonds) {
    if (visited.has(a)) visited.add(b);
    if (visited.has(b)) visited.add(a);
  }
  assert.equal(visited.size, atoms.length);
});

test('molecular rotation stays bounded and bonds retain their lengths', () => {
  const atoms = createSphereBodies(18);
  const length = ([a,b]) => Math.hypot(...atoms[a].position.map((value,axis) => value-atoms[b].position[axis]));
  const lengths = modelBonds.map(length);
  for (let i=0;i<600;i++) stepSphereBodies(atoms, 1/60, i/60, {x:0,y:0,active:false});
  assert.ok(atoms.every(atom => atom.position.every(Number.isFinite) && Math.hypot(...atom.position)<5));
  modelBonds.forEach((bond,index) => assert.ok(Math.abs(length(bond)-lengths[index]) < .03));
});

test('pointer movement changes the view without breaking the scaffold', () => {
  const left = createSphereBodies(18), right = createSphereBodies(18);
  for (let i=0;i<120;i++) {
    stepSphereBodies(left, 1/60, 0, {x:-3,y:1,active:true});
    stepSphereBodies(right, 1/60, 0, {x:3,y:1,active:true});
  }
  const movement = left.map((atom, index) => Math.hypot(...atom.position.map((value, axis) => value - right[index].position[axis])));
  assert.ok(Math.max(...movement) > 1);
});
