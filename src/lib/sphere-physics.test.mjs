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

test('hover forms a capsule outline and leaving restores the molecular chain', () => {
  const atoms = createSphereBodies(18);
  const resting = createSphereBodies(18);
  const distance = (a, b) => Math.hypot(...a.map((value, axis) => value - b[axis]));
  stepSphereBodies(atoms, 1/60, 0, {x:0,y:0,active:true});
  assert.ok(atoms.every(atom => distance(atom.position, atom.anchor) < .3));
  for (let i=0;i<240;i++) {
    stepSphereBodies(atoms, 1/60, 0, {x:1,y:1,active:true});
    stepSphereBodies(resting, 1/60, 0, {x:0,y:0,active:false});
  }
  assert.ok(atoms.every(atom => atom.scatter > .99 && atom.position.every(Number.isFinite) && Math.hypot(...atom.position) < 5));
  // Opposite perimeter atoms stay symmetric, with evenly spaced neighbours.
  for (let i = 0; i < atoms.length / 2; i++) {
    const a = atoms[i].position, b = atoms[i + atoms.length / 2].position;
    assert.ok(Math.hypot(...a.map((value, axis) => value + b[axis])) < .001);
  }
  for (let i = 0; i < atoms.length; i++) {
    const spacing = distance(atoms[i].position, atoms[(i + 1) % atoms.length].position);
    assert.ok(spacing > .7 && spacing < .85);
  }
  for (let i=0;i<300;i++) stepSphereBodies(atoms, 1/60, 0, {x:0,y:0,active:false});
  assert.ok(atoms.every((atom,index) => atom.scatter < .001 && distance(atom.position, resting[index].position) < .001));
});
