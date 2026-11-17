import { modelAtoms, modelBonds } from '@/lib/molecular-model';
import { sphereScene } from '@/config/sphere-scene';

/** A matching first frame, retained when WebGL cannot draw. No dependency on hydration. */
export function MolecularPoster() {
  const project = (point: readonly number[]) => [320 + point[0] * 65, 300 - point[1] * 65];
  return <svg className="molecular-poster" viewBox="0 0 640 600" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="molecular-poster-core" cx="30%" cy="25%" r="80%"><stop stopColor="#f4fbff"/><stop offset=".5" stopColor="#aec8d8"/><stop offset="1" stopColor="#45657d"/></radialGradient>
      <radialGradient id="molecular-poster-light" cx="30%" cy="25%" r="80%"><stop stopColor="#ffffff"/><stop offset=".6" stopColor="#e2edf3"/><stop offset="1" stopColor="#829bab"/></radialGradient>
      <radialGradient id="molecular-poster-accent" cx="30%" cy="25%" r="80%"><stop stopColor="#fff3de"/><stop offset=".55" stopColor="#fac38b"/><stop offset="1" stopColor="#ba7940"/></radialGradient>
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
