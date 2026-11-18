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

test('hover forms a paired double helix and leaving restores the molecular chain', () => {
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
  for (let i = 0; i < atoms.length; i += 2) {
    const a = atoms[i].position, b = atoms[i + 1].position;
    assert.ok(Math.abs(a[1] - b[1]) < .001);
    assert.ok(Math.abs(a[0] + b[0]) < .001 && Math.abs(a[2] + b[2]) < .001);
    assert.ok(Math.abs(Math.hypot(a[0], a[2]) - 1.65) < .001);
    if (i > 0) assert.ok(a[1] > atoms[i - 2].position[1]);
  }
  for (let i=0;i<300;i++) stepSphereBodies(atoms, 1/60, 0, {x:0,y:0,active:false});
  assert.ok(atoms.every((atom,index) => atom.scatter < .001 && distance(atom.position, resting[index].position) < .001));
});
