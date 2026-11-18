import { capsuleBonds, capsulePoint, modelBonds } from '@/lib/molecular-model';
import { sphereScene as config } from '@/config/sphere-scene';
import { createSphereBodies, stepSphereBodies, type SpherePointer } from '@/lib/sphere-physics';

const vertexSource = `
attribute vec3 aPosition;
uniform mat4 uProjection;
uniform vec3 uCenter;
uniform vec3 uScale;
uniform mat3 uBasis;
uniform vec3 uCamera;
varying vec3 vNormal;
varying vec3 vWorld;
void main() {
  vNormal = normalize(uBasis * (aPosition / uScale));
  vWorld = uBasis * (aPosition * uScale) + uCenter;
  gl_Position = uProjection * vec4(vWorld - uCamera, 1.0);
}`;
const fragmentSource = `
precision highp float;
uniform vec3 uColor;
uniform vec3 uCamera;
uniform float uFillLight;
uniform float uReflectionStrength;
varying vec3 vNormal;
varying vec3 vWorld;
vec3 studio(vec3 r) {
  vec3 base = mix(vec3(0.13, 0.17, 0.21), vec3(0.68, 0.76, 0.82), smoothstep(-0.5, 0.8, r.y));
  float top = pow(max(dot(r, normalize(vec3(-0.5, 1.0, 0.8))), 0.0), 35.0);
  float side = pow(max(dot(r, normalize(vec3(1.0, 0.3, 1.0))), 0.0), 60.0);
  float strip = smoothstep(0.93, 0.985, r.z) * (1.0 - smoothstep(0.0, 0.7, abs(r.x + 0.3)));
  return base + top * vec3(2.7) + side * vec3(1.6, 1.7, 1.8) + strip * vec3(1.1);
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera - vWorld);
  vec3 r = reflect(-v, n);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  float diffuse = max(dot(n, normalize(vec3(-0.5, 1.0, 1.0))), 0.0);
  vec3 reflection = studio(r);
  // The palette is already display-referred RGB. Preserve it instead of applying
  // another tone-map/gamma pass that made the bright first frame turn gray.
  vec3 color = uColor * (uFillLight + (1.0 - uFillLight) * diffuse);
  float specular = pow(max(dot(n, normalize(v + normalize(vec3(-0.5, 1.0, 1.0)))), 0.0), 90.0);
  color = mix(color, vec3(1.0), clamp(specular * 0.5 + fresnel * 0.12, 0.0, 0.7));
  color += reflection * uReflectionStrength;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;

function rgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16 & 255) / 255, (value >> 8 & 255) / 255, (value & 255) / 255];
}

export function mountSphereScene(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) throw new Error('WebGL is unavailable');
  const resources: WebGLShader[] = [];
  function shader(type: number, source: string) {
    const result = gl!.createShader(type);
    if (!result) throw new Error('Unable to create shader');
    resources.push(result);
    gl!.shaderSource(result, source);
    gl!.compileShader(result);
    if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(result) ?? 'Shader compilation failed');
    return result;
  }
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to create WebGL program');
  try {
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Shader linking failed');
  } catch (error) {
    resources.forEach(resource => gl.deleteShader(resource));
    gl.deleteProgram(program);
    throw error;
  }
  gl.useProgram(program);
  const vertices: number[] = [];
  const indices: number[] = [];
  const segments = 36, rings = 24;
  for (let row = 0; row <= rings; row++) for (let col = 0; col <= segments; col++) {
    const phi = row / rings * Math.PI, theta = col / segments * Math.PI * 2;
    vertices.push(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
  }
  for (let row = 0; row < rings; row++) for (let col = 0; col < segments; col++) {
    const a = row * (segments + 1) + col, b = a + segments + 1;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const positions = gl.createBuffer(), triangles = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positions);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  const attribute = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(attribute);
  gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const projection = gl.getUniformLocation(program, 'uProjection');
  const center = gl.getUniformLocation(program, 'uCenter');
  const scale = gl.getUniformLocation(program, 'uScale');
  const basis = gl.getUniformLocation(program, 'uBasis');
  const identity = new Float32Array([1,0,0,0,1,0,0,0,1]);
  const bondColor = rgb(config.bond);
  const color = gl.getUniformLocation(program, 'uColor');
  gl.uniform3f(gl.getUniformLocation(program, 'uCamera'), 0, 0, config.cameraDistance);
  gl.uniform1f(gl.getUniformLocation(program, 'uFillLight'), config.fillLight);
  gl.uniform1f(gl.getUniformLocation(program, 'uReflectionStrength'), config.reflectionStrength);
  // Clear to transparency so the original photograph remains the scene backdrop.
  gl.clearColor(0, 0, 0, 0);
  const bodies = createSphereBodies(config.count);
  const connections = [
    ...modelBonds.map(([a, b]) => ({ a, b, capsule: false })),
    ...capsuleBonds.map(([a, b]) => ({ a, b, capsule: true })),
  ];
  const colors = bodies.map(body => rgb(body.accent ? config.accents[0] : body.light ? config.light : config.core));
  const capsuleColors = bodies.map((_, index) => {
    const [x, y] = capsulePoint(index, bodies.length);
    const upperHalf = x * Math.sin(-.38) + y * Math.cos(-.38) > 0;
    return rgb(upperHalf ? config.capsule.top : config.capsule.bottom);
  });
  const pointer: SpherePointer = { x: 0, y: 0, active: false };
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let accent = 0, previous = 0, time = 0, frame = 0, visible = true, disposed = false;
  let aspect = 1;
  let verifiedFrame = false;
  const fov = config.fieldOfView * Math.PI / 180;

  function draw() {
    if (disposed) return;
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    // Render rounded bonds using the same geometry, stretched along each connection.
    gl!.uniform3fv(color, bondColor);
    for (const { a, b, capsule } of connections) {
      const formation = Math.min(bodies[a].scatter, bodies[b].scatter);
      // Bring in the capsule outline only as atoms approach their paired positions.
      const connection = capsule ? Math.max(0, (formation - .45) / .55) : 1 - formation;
      if (connection < .02) continue;
      const start = bodies[a].position, end = bodies[b].position;
      const delta = end.map((value, axis) => value - start[axis]);
      const length = Math.hypot(...delta);
      if (length < .001) continue;
      const y = delta.map(value => value / length);
      const helper = Math.abs(y[1]) < .9 ? [0,1,0] : [1,0,0];
      const x = [helper[1]*y[2]-helper[2]*y[1], helper[2]*y[0]-helper[0]*y[2], helper[0]*y[1]-helper[1]*y[0]];
      const magnitude = Math.hypot(...x);
      for (let axis=0;axis<3;axis++) x[axis] /= magnitude;
      const z = [x[1]*y[2]-x[2]*y[1], x[2]*y[0]-x[0]*y[2], x[0]*y[1]-x[1]*y[0]];
      gl!.uniformMatrix3fv(basis, false, new Float32Array([...x,...y,...z]));
      gl!.uniform3f(scale, config.bondRadius * connection * connection, length / 2, config.bondRadius * connection * connection);
      gl!.uniform3f(center, (start[0]+end[0])/2, (start[1]+end[1])/2, (start[2]+end[2])/2);
      gl!.drawElements(gl!.TRIANGLES, indices.length, gl!.UNSIGNED_SHORT, 0);
    }
    gl!.uniformMatrix3fv(basis, false, identity);
    bodies.forEach((body, index) => {
      const selected = index === config.inspectionAtoms[accent];
      const size = body.radius * (selected ? 1.12 : 1);
      gl!.uniform3f(scale, size, size, size);
      gl!.uniform3fv(center, body.position);
      gl!.uniform3fv(color, colors[index]);
      gl!.drawElements(gl!.TRIANGLES, indices.length, gl!.UNSIGNED_SHORT, 0);
    });
    if (!verifiedFrame) {
      const error = gl!.getError();
      if (error !== gl!.NO_ERROR) throw new Error(`Molecular scene WebGL error: ${error}`);
      const atom = bodies[0].position;
      const f = Math.min(1, aspect) / Math.tan(fov / 2);
      const depth = config.cameraDistance - atom[2];
      const pixel = new Uint8Array(4);
      const x = Math.max(0, Math.min(canvas.width - 1, Math.round((atom[0] * f / aspect / depth * .5 + .5) * canvas.width)));
      const y = Math.max(0, Math.min(canvas.height - 1, Math.round((atom[1] * f / depth * .5 + .5) * canvas.height)));
      gl!.readPixels(x, y, 1, 1, gl!.RGBA, gl!.UNSIGNED_BYTE, pixel);
      if (!pixel[3]) throw new Error('Molecular scene rendered an empty frame');
      verifiedFrame = true;
    }
    canvas.dataset.ready = 'true';
    canvas.dataset.sceneStatus = 'ready';
  }
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, config.maxPixelRatio);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    aspect = bounds.width / bounds.height;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    const f = Math.min(1, aspect) / Math.tan(fov / 2), near = .1, far = 100;
    gl!.uniformMatrix4fv(projection, false, new Float32Array([
      f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1,
      0, 0, 2 * far * near / (near - far), 0,
    ]));
    draw();
  }
  function tick(now: number) {
    frame = 0;
    if (disposed || !visible || document.hidden || preference.matches) { previous = 0; return; }
    const dt = previous ? Math.min((now - previous) / 1000, .033) : 1 / 60;
    previous = now; time += dt;
    stepSphereBodies(bodies, dt, time, pointer);
    bodies.forEach((body, index) => {
      const molecularColor = rgb(index === config.inspectionAtoms[accent] ? config.accents[0] : body.light ? config.light : config.core);
      for (let axis = 0; axis < 3; axis++) {
        const target = molecularColor[axis] + (capsuleColors[index][axis] - molecularColor[axis]) * body.scatter;
        colors[index][axis] += (target - colors[index][axis]) * (1 - Math.exp(-dt * 5));
      }
    });
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    if (!disposed && visible && !document.hidden && !preference.matches) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else { cancelAnimationFrame(frame); frame = 0; previous = 0; }
  }
  function move(event: PointerEvent) {
    if (preference.matches) return;
    const bounds = canvas.getBoundingClientRect();
    const half = Math.tan(fov / 2) * config.cameraDistance / Math.min(1, aspect);
    pointer.x = ((event.clientX - bounds.left) / bounds.width * 2 - 1) * half * aspect;
    pointer.y = (1 - (event.clientY - bounds.top) / bounds.height * 2) * half;
    pointer.active = true;

  }
  function leave() { pointer.active = false; }
  function release(event: PointerEvent) { if (event.pointerType !== 'mouse') leave(); }
  function cycle() {
    accent = (accent + 1) % config.inspectionAtoms.length;
    if (preference.matches) {
      bodies.forEach((body, index) => { colors[index] = rgb(index === config.inspectionAtoms[accent] ? config.accents[0] : body.light ? config.light : config.core); });
      draw();
    }
  }
  function key(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); cycle(); }
  }
  function loseContext(event: Event) {
    event.preventDefault(); disposed = true; canvas.dataset.ready = 'false'; cancelAnimationFrame(frame);
  }
  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(canvas);
  window.addEventListener('resize', resize);
  const visibilityObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }) : null;
  visibilityObserver?.observe(canvas);
  canvas.addEventListener('pointerenter', move);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('pointercancel', leave);
  canvas.addEventListener('click', cycle);
  canvas.addEventListener('keydown', key);
  canvas.addEventListener('webglcontextlost', loseContext);
  document.addEventListener('visibilitychange', sync);
  preference.addEventListener('change', sync);
  const cleanup = () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect(); visibilityObserver?.disconnect();
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerenter', move);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerup', release);
    canvas.removeEventListener('pointerleave', leave);
    canvas.removeEventListener('pointercancel', leave);
    canvas.removeEventListener('click', cycle);
    canvas.removeEventListener('keydown', key);
    canvas.removeEventListener('webglcontextlost', loseContext);
    document.removeEventListener('visibilitychange', sync);
    preference.removeEventListener('change', sync);
    gl!.deleteBuffer(positions); gl!.deleteBuffer(triangles);
    resources.forEach(resource => gl!.deleteShader(resource));
    gl!.deleteProgram(program);
  };
  try { resize(); sync(); }
  catch (error) { cleanup(); throw error; }
  return cleanup;
}
