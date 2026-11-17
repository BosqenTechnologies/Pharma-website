import { modelAtoms, modelBonds } from '@/lib/molecular-model';
import { sphereScene } from '@/config/sphere-scene';

/** A matching first frame, retained when WebGL cannot draw. No dependency on hydration. */
export function MolecularPoster() {
  const project = (point: readonly number[]) => [320 + point[0] * 65, 300 - point[1] * 65];
  return <svg className="molecular-poster" viewBox="0 0 640 600" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="molecular-poster-core" cx="30%" cy="25%" r="80%"><stop stopColor="#f4fbff"/><stop offset=".5" stopColor={sphereScene.core}/><stop offset="1" stopColor="#1b7fa9"/></radialGradient>
      <radialGradient id="molecular-poster-light" cx="30%" cy="25%" r="80%"><stop stopColor="#ffffff"/><stop offset=".6" stopColor={sphereScene.light}/><stop offset="1" stopColor="#a7cedf"/></radialGradient>
      <radialGradient id="molecular-poster-accent" cx="30%" cy="25%" r="80%"><stop stopColor="#fff3de"/><stop offset=".55" stopColor={sphereScene.accents[0]}/><stop offset="1" stopColor="#d39436"/></radialGradient>
    </defs>
    <g stroke={sphereScene.bond} strokeWidth="9" strokeLinecap="round">{modelBonds.map(([a,b]) => {
      const start=project(modelAtoms[a].position), end=project(modelAtoms[b].position);
      return <line key={`${a}-${b}`} x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]}/>;
    })}</g>
    {modelAtoms.map((atom,index) => {
      const [x,y]=project(atom.position);
      const kind=index===sphereScene.inspectionAtoms[0]?'accent':atom.light?'light':'core';
      return <circle key={index} cx={x} cy={y} r={atom.radius*65} fill={`url(#molecular-poster-${kind})`}/>;
    })}
  </svg>;
}
