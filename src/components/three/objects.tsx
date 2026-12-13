"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { useDrawing } from "./papers";

const { damp, lerp, smoothstep } = THREE.MathUtils;
type Still = { still: boolean };

/** Sets an object down on the desk shortly after the scene appears. */
export function Settle({ delay = 0, still, children }: { delay?: number; children: ReactNode } & Still) {
  const ref = useRef<THREE.Group>(null);
  const age = useRef(0);
  useFrame((_, delta) => {
    if (!ref.current) return;
    age.current += Math.min(delta, 0.1);
    const t = still ? 1 : THREE.MathUtils.clamp((age.current - delay) / 0.9, 0, 1);
    const rest = Math.pow(1 - t, 3);
    ref.current.position.y = rest * 0.85;
    ref.current.rotation.z = rest * 0.1;
  });
  return <group ref={ref}>{children}</group>;
}

const points = (list: number[][]) => list.map(([x, y]) => new THREE.Vector2(x, y));

function Rod({ from, to, r }: { from: [number, number]; to: [number, number]; r: number }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return (
    <mesh position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0]} rotation-z={Math.atan2(dy, dx) - Math.PI / 2} castShadow>
      <cylinderGeometry args={[r, r, Math.hypot(dx, dy), 18]} />
      <meshStandardMaterial color="#b98b4e" metalness={0.95} roughness={0.28} />
    </mesh>
  );
}

const SHADE = points([[0.13, 0.62], [0.2, 0.6], [0.26, 0.5], [0.34, 0.36], [0.58, 0], [0.6, -0.02], [0.565, 0], [0.32, 0.35], [0.22, 0.5], [0, 0.56]]);

/** Brass task lamp. It warms up when the page opens; a click turns it off and on. */
export function Lamp({ still, power = 1, ...props }: { power?: number } & Still & ThreeElements["group"]) {
  const [on, setOn] = useState(true);
  const age = useRef(0);
  const glow = useRef(still ? 1 : 0);
  const light = useRef<THREE.SpotLight>(null);
  const bulb = useRef<THREE.MeshStandardMaterial>(null);
  const inner = useRef<THREE.MeshBasicMaterial>(null);
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(-1.45, 0, 0.95);
    return o;
  }, []);
  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.1);
    const t = age.current;
    const lit = on && (still || (t > 1.1 && !(t > 1.2 && t < 1.32)));
    glow.current = still ? Number(lit) : damp(glow.current, Number(lit), lit ? 7 : 12, Math.min(delta, 0.1));
    if (light.current) light.current.intensity = 70 * glow.current * power;
    if (bulb.current) bulb.current.emissiveIntensity = 3.5 * glow.current;
    if (inner.current) inner.current.color.setRGB(0.1 + 0.9 * glow.current, 0.09 + 0.62 * glow.current, 0.08 + 0.3 * glow.current);
  });
  return (
    <group
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        setOn((v) => !v);
      }}
    >
      <mesh position-y={0.05} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.63, 0.1, 56]} />
        <meshStandardMaterial color="#17191a" metalness={0.55} roughness={0.42} />
      </mesh>
      <Rod from={[0, 0.1]} to={[0.5, 1.75]} r={0.032} />
      <Rod from={[0.5, 1.75]} to={[-0.85, 2.85]} r={0.028} />
      {[[0, 0.14], [0.5, 1.75], [-0.85, 2.85]].map(([x, y]) => (
        <mesh key={y} position={[x, y, 0]} rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.085, 0.085, 0.16, 24]} />
          <meshStandardMaterial color="#17191a" metalness={0.55} roughness={0.4} />
        </mesh>
      ))}
      <group position={[-0.85, 2.85, 0]} rotation={[-0.16, 0, -0.34]}>
        <group position-y={-0.66}>
          <mesh castShadow>
            <latheGeometry args={[SHADE, 56]} />
            <meshStandardMaterial color="#1b2620" metalness={0.35} roughness={0.38} side={THREE.DoubleSide} />
          </mesh>
          <mesh position-y={0.17} rotation-x={Math.PI}>
            <coneGeometry args={[0.1, 0.02, 8]} />
            <meshStandardMaterial color="#17191a" />
          </mesh>
          <mesh position-y={0.2}>
            <cylinderGeometry args={[0.2, 0.43, 0.34, 40, 1, true]} />
            <meshBasicMaterial ref={inner} side={THREE.BackSide} />
          </mesh>
          <mesh position-y={0.14}>
            <sphereGeometry args={[0.15, 24, 18]} />
            <meshStandardMaterial ref={bulb} color="#fff3dc" emissive="#ffc27a" emissiveIntensity={0} />
          </mesh>
        </group>
      </group>
      <spotLight ref={light} position={[-1, 2.25, 0.05]} target={target} color="#ffb765" angle={0.78} penumbra={1} distance={9} decay={2} intensity={0} />
      <primitive object={target} />
    </group>
  );
}

const POT = points([[0, 0], [0.4, 0], [0.45, 0.03], [0.58, 0.95], [0.585, 1], [0.56, 1.01], [0.53, 0.97], [0.52, 0.86], [0, 0.86]]);

/** One leaf: folded along its rib and drooping towards the tip. */
function leaf(length: number, width: number, droop: number) {
  const g = new THREE.PlaneGeometry(1, 1, 6, 12);
  const p = g.attributes.position;
  const colors: number[] = [];
  const dark = new THREE.Color("#1d3f22");
  const rib = new THREE.Color("#6f9a4c");
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2;
    const v = p.getY(i) + 0.5;
    const half = (width / 2) * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.78)), 0.72);
    const a = droop * v;
    const along = length * (v - 0.12 * droop * v * v);
    p.setXYZ(i, u * half, along * Math.cos(a * 0.6), -along * Math.sin(a * 0.75) + Math.abs(u) * half * 0.32);
    c.copy(dark).lerp(rib, Math.max(0, 1 - Math.abs(u) * 5) * 0.75 + (1 - v) * 0.12);
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

function stem(seed: number, height: number, leaves: number) {
  const parts: THREE.BufferGeometry[] = [];
  const m = new THREE.Matrix4();
  const e = new THREE.Euler();
  for (let i = 0; i < leaves; i++) {
    const f = i / (leaves - 1);
    const g = leaf(lerp(0.95, 0.5, f), lerp(0.5, 0.26, f), 1.1 - f * 0.4);
    e.set(lerp(1.12, 0.28, f), seed + i * 2.4, 0, "YXZ");
    m.makeRotationFromEuler(e).setPosition(0, lerp(0.3, 1, f) * height, 0);
    parts.push(g.applyMatrix4(m));
  }
  const merged = mergeGeometries(parts)!;
  parts.forEach((g) => g.dispose());
  return merged;
}

const STEMS = [
  { at: [0, 0], lean: [0, 0], height: 1.75, leaves: 9 },
  { at: [0.2, 0.1], lean: [0.14, -0.24], height: 1.35, leaves: 7 },
  { at: [-0.19, -0.06], lean: [-0.1, 0.26], height: 1.2, leaves: 7 },
] as const;

/** Rubber plant in a stoneware pot, moving a little as if a window were open. */
export function Plant({ still, ...props }: Still & ThreeElements["group"]) {
  const group = useRef<THREE.Group>(null);
  const geometries = useMemo(() => STEMS.map((s, i) => stem(i * 1.7, s.height, s.leaves)), []);
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);
  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    group.current?.children.forEach((s, i) => {
      const gust = 0.6 + 0.4 * Math.sin(t * 0.23 + i);
      s.rotation.x = STEMS[i].lean[0] + Math.sin(t * 0.9 + i * 1.9) * 0.022 * gust;
      s.rotation.z = STEMS[i].lean[1] + Math.sin(t * 0.7 + i * 2.6) * 0.03 * gust;
    });
  });
  return (
    <group {...props}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[POT, 56]} />
        <meshStandardMaterial color="#b9b2a4" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={0.875} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.52, 32]} />
        <meshStandardMaterial color="#1c130d" roughness={1} />
      </mesh>
      <group ref={group} position-y={0.86}>
        {STEMS.map((s, i) => (
          <group key={i} position={[s.at[0], 0, s.at[1]]} rotation={[s.lean[0], 0, s.lean[1]]}>
            <mesh position-y={s.height / 2} castShadow>
              <cylinderGeometry args={[0.018, 0.034, s.height, 8]} />
              <meshStandardMaterial color="#4d4429" roughness={0.9} />
            </mesh>
            <mesh geometry={geometries[i]} castShadow receiveShadow>
              <meshStandardMaterial vertexColors roughness={0.42} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

class Arch extends THREE.Curve<THREE.Vector3> {
  constructor(private rx: number, private ry: number, private from = 0.06) {
    super();
  }
  getPoint(t: number, out = new THREE.Vector3()) {
    const a = Math.PI * lerp(this.from, 1 - this.from, t);
    return out.set(Math.cos(a) * this.rx, Math.sin(a) * this.ry, 0);
  }
}
const CUP = points([[0, 0.19], [0.3, 0.19], [0.39, 0.16], [0.43, 0.08], [0.43, -0.02], [0.4, -0.08], [0, -0.08]]);

/** Over-ear headphones hanging on a walnut and steel stand. */
export function Headphones(props: ThreeElements["group"]) {
  const band = useMemo(() => new THREE.TubeGeometry(new Arch(0.92, 1.02), 64, 0.07, 12), []);
  const pad = useMemo(() => new THREE.TubeGeometry(new Arch(0.83, 0.92, 0.2), 48, 0.085, 12), []);
  useEffect(
    () => () => {
      band.dispose();
      pad.dispose();
    },
    [band, pad],
  );
  return (
    <group {...props}>
      <mesh position-y={0.06} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.64, 0.12, 56]} />
        <meshStandardMaterial color="#4b3323" roughness={0.55} />
      </mesh>
      <mesh position-y={1.2} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 2.2, 20]} />
        <meshStandardMaterial color="#b4b6b8" metalness={0.92} roughness={0.3} />
      </mesh>
      <mesh position-y={2.27} rotation-x={Math.PI / 2} castShadow>
        <capsuleGeometry args={[0.13, 0.34, 8, 20]} />
        <meshStandardMaterial color="#4b3323" roughness={0.55} />
      </mesh>
      <group position-y={1.53}>
        <mesh geometry={band} scale={[1, 1, 2.1]} castShadow>
          <meshStandardMaterial color="#1a1b1c" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh geometry={pad} scale={[1, 1, 2]} castShadow>
          <meshStandardMaterial color="#2a2320" roughness={0.9} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.88, -0.12, 0]} rotation-z={s * 0.07}>
            <mesh position-y={0.2} castShadow>
              <boxGeometry args={[0.05, 0.5, 0.16]} />
              <meshStandardMaterial color="#b4b6b8" metalness={0.92} roughness={0.3} />
            </mesh>
            <group position-y={-0.26} scale={[1, 1.14, 1]}>
              <mesh rotation-z={-s * (Math.PI / 2)} castShadow>
                <latheGeometry args={[CUP, 48]} />
                <meshStandardMaterial color="#202223" metalness={0.45} roughness={0.36} side={THREE.DoubleSide} />
              </mesh>
              <mesh position-x={s * 0.192} rotation-y={Math.PI / 2}>
                <torusGeometry args={[0.27, 0.012, 10, 48]} />
                <meshStandardMaterial color="#b98b4e" metalness={0.95} roughness={0.25} />
              </mesh>
              <mesh position-x={-s * 0.14} rotation-y={Math.PI / 2} castShadow>
                <torusGeometry args={[0.29, 0.115, 18, 48]} />
                <meshStandardMaterial color="#2a2320" roughness={0.92} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}

const STEAM = `
varying vec2 vUv; uniform float uTime;
float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 p=vUv; float t=uTime;
  p.x+=(n(vec2(p.y*2.2-t*.35,t*.1))-.5)*.5*p.y;
  float body=smoothstep(.34,.0,abs(p.x-.5)*(1.25-.45*p.y));
  float wisps=smoothstep(.42,.86,n(vec2(p.x*6.,p.y*2.6-t*.55))*.65+n(vec2(p.x*13.,p.y*5.-t*.9))*.35);
  float a=body*wisps*smoothstep(0.,.16,p.y)*pow(1.-p.y,1.4)*.5;
  gl_FragColor=vec4(vec3(1.,.96,.9),a);
}`;

/** Steam over a hot coffee; always turned towards the viewer. Sits at the rim of a Mug. */
export function Steam({ still, ...props }: Still & ThreeElements["group"]) {
  const ref = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 3 } }), []);
  useFrame(({ camera }, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    if (!still) ((mesh.material as THREE.ShaderMaterial).uniforms.uTime.value as number) += Math.min(delta, 0.1);
    mesh.parent!.rotation.y = Math.atan2(camera.position.x, camera.position.z);
  });
  return (
    <group {...props}>
      <mesh ref={ref} position-y={1.62} raycast={() => null}>
        <planeGeometry args={[0.95, 1.6]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"
          fragmentShader={STEAM}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

const MOTES = 70;

/** Dust drifting through the window light. */
export function Motes({ still }: Still) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const rnd = (n: number) => {
      const v = Math.sin(n * 91.7) * 43758.5453;
      return v - Math.floor(v);
    };
    const pos = Array.from({ length: MOTES * 3 }, (_, i) => [rnd(i + 1) * 8 - 3, rnd(i + 1) * 3.6 + 0.2, rnd(i + 1) * 4 - 2][i % 3]);
    return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }) => {
    if (still || !ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.set(Math.sin(t * 0.07) * 0.6, Math.sin(t * 0.11) * 0.35, Math.cos(t * 0.06) * 0.4);
    ref.current.rotation.y = t * 0.012;
  });
  return (
    <points ref={ref} geometry={geometry} raycast={() => null}>
      <pointsMaterial color="#ffe7c2" size={0.024} transparent opacity={0.4} depthWrite={false} />
    </points>
  );
}

function drawDial(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = "#f4f0e6";
  c.fillRect(0, 0, w, h);
  const font = getComputedStyle(document.body).fontFamily;
  c.translate(w / 2, h / 2);
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (let i = 0; i < 60; i++) {
    c.save();
    c.rotate((i / 60) * Math.PI * 2);
    c.fillStyle = i % 5 ? "#9b958a" : "#1d1c1a";
    c.fillRect(i % 5 ? -2 : -4, -w * 0.46, i % 5 ? 4 : 8, i % 5 ? 12 : 26);
    c.restore();
  }
  c.fillStyle = "#1d1c1a";
  c.font = `600 ${w * 0.092}px ${font}`;
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.fillText(String(i), Math.sin(a) * w * 0.345, -Math.cos(a) * w * 0.345);
  }
  c.font = `600 ${w * 0.042}px ${font}`;
  c.fillStyle = "#3f7a2c";
  c.fillText("KARACHI", 0, w * 0.17);
  c.setTransform(1, 0, 0, 1, 0, 0);
}

/** Karachi is UTC+5 all year. */
const karachiSeconds = () => (Date.now() / 1000 + 5 * 3600) % 43200;

function Hand({ length, width, z, color }: { length: number; width: number; z: number; color: string }) {
  return (
    <mesh position={[0, length / 2 - 0.07, z]}>
      <boxGeometry args={[width, length, 0.012]} />
      <meshStandardMaterial color={color} roughness={0.4} />
    </mesh>
  );
}

/** Brass desk clock that shows the real time in Karachi. */
export function Clock({ still, ...props }: Still & ThreeElements["group"]) {
  const dial = useDrawing(drawDial, 768, 768);
  const hour = useRef<THREE.Group>(null);
  const minute = useRef<THREE.Group>(null);
  const second = useRef<THREE.Group>(null);
  useFrame(() => {
    const s = karachiSeconds();
    if (hour.current) hour.current.rotation.z = (-s / 43200) * Math.PI * 2;
    if (minute.current) minute.current.rotation.z = (-(s % 3600) / 3600) * Math.PI * 2;
    if (second.current) second.current.rotation.z = (-(s % 60) / 60) * Math.PI * 2;
  });
  return (
    <group {...props}>
      <group position-y={0.83} rotation-x={-0.1}>
        <mesh rotation-x={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.76, 0.7, 0.36, 64]} />
          <meshStandardMaterial color="#1b2620" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position-z={0.185} castShadow>
          <torusGeometry args={[0.745, 0.045, 18, 72]} />
          <meshStandardMaterial color="#b98b4e" metalness={0.95} roughness={0.25} />
        </mesh>
        <mesh position-z={0.186}>
          <circleGeometry args={[0.72, 64]} />
          <meshStandardMaterial map={dial} roughness={0.75} />
        </mesh>
        <group ref={hour}><Hand length={0.42} width={0.05} z={0.2} color="#1d1c1a" /></group>
        <group ref={minute}><Hand length={0.62} width={0.034} z={0.215} color="#1d1c1a" /></group>
        {!still && <group ref={second}><Hand length={0.68} width={0.012} z={0.23} color="#4f9a2e" /></group>}
        <mesh position-z={0.225} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.035, 0.035, 0.04, 20]} />
          <meshStandardMaterial color="#b98b4e" metalness={0.95} roughness={0.25} />
        </mesh>
      </group>
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.11, 0]} rotation-z={x * 0.7} castShadow>
          <cylinderGeometry args={[0.05, 0.035, 0.26, 14]} />
          <meshStandardMaterial color="#b98b4e" metalness={0.95} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

/** Walnut picture frame leaning back on its strut. `map` is a square photo cropped to the opening. */
export function PhotoStand({ map, ...props }: { map: THREE.Texture } & ThreeElements["group"]) {
  const w = 2.5;
  const h = 3.1;
  const b = 0.13;
  const photo = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, h);
    const image = map.image as HTMLImageElement;
    const s = Math.min(1, w / h / (image.width / image.height));
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 0.5 + (uv.getX(i) - 0.5) * s);
    return g;
  }, [map]);
  useEffect(() => () => photo.dispose(), [photo]);
  const wood = <meshStandardMaterial color="#3d281b" roughness={0.48} />;
  return (
    <group {...props}>
      <group rotation-x={-0.16} position-y={h / 2 + b}>
        {[-1, 1].map((s) => (
          <RoundedBox key={`v${s}`} args={[b, h + b * 2, 0.17]} radius={0.018} position={[(s * (w + b)) / 2, 0, 0]} castShadow>
            {wood}
          </RoundedBox>
        ))}
        {[-1, 1].map((s) => (
          <RoundedBox key={`h${s}`} args={[w, b, 0.17]} radius={0.018} position={[0, (s * (h + b)) / 2, 0]} castShadow>
            {wood}
          </RoundedBox>
        ))}
        <mesh position-z={-0.04} castShadow>
          <boxGeometry args={[w, h, 0.04]} />
          <meshStandardMaterial color="#211812" roughness={0.9} />
        </mesh>
        <mesh geometry={photo} position-z={0.012}>
          <meshStandardMaterial map={map} emissive="#ffffff" emissiveMap={map} emissiveIntensity={0.3} roughness={0.24} envMapIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/** Sealed letter. */
export function Envelope(props: ThreeElements["group"]) {
  const flap = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.08, 0.7).lineTo(1.08, 0.7).lineTo(0.07, -0.13).quadraticCurveTo(0, -0.18, -0.07, -0.13).closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005, bevelSegments: 2 });
  }, []);
  useEffect(() => () => flap.dispose(), [flap]);
  return (
    <group {...props}>
      <RoundedBox args={[2.18, 0.04, 1.42]} radius={0.016} position-y={0.02} castShadow receiveShadow>
        <meshStandardMaterial color="#e2d9c6" roughness={0.92} />
      </RoundedBox>
      <mesh geometry={flap} rotation-x={-Math.PI / 2} position-y={0.043} castShadow>
        <meshStandardMaterial color="#ebe3d2" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.072, 0.07]} castShadow>
        <cylinderGeometry args={[0.16, 0.175, 0.045, 28]} />
        <meshStandardMaterial color="#3f6b1f" roughness={0.36} />
      </mesh>
      <mesh position={[0, 0.095, 0.07]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.115, 0.012, 10, 36]} />
        <meshStandardMaterial color="#4d8126" roughness={0.36} />
      </mesh>
    </group>
  );
}

/** Brass padlock. The shackle drops and clicks shut shortly after the page opens. */
export function Padlock({ still, ...props }: Still & ThreeElements["group"]) {
  const shackle = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const age = useRef(0);
  const bar = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    const arc = new THREE.CatmullRomCurve3(Array.from({ length: 17 }, (_, i) => new THREE.Vector3(Math.cos((i / 16) * Math.PI) * 0.46, 0.62 + Math.sin((i / 16) * Math.PI) * 0.46, 0)));
    path.add(new THREE.LineCurve3(new THREE.Vector3(0.46, -0.35, 0), new THREE.Vector3(0.46, 0.62, 0)));
    path.add(arc);
    path.add(new THREE.LineCurve3(new THREE.Vector3(-0.46, 0.62, 0), new THREE.Vector3(-0.46, 0.05, 0)));
    return new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, 72, 0.105, 18);
  }, []);
  useEffect(() => () => bar.dispose(), [bar]);
  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.1);
    const t = still ? 99 : age.current;
    // Open and turned aside, swings back, then drops into the body.
    const swing = 1 - THREE.MathUtils.smootherstep(t, 1.5, 2.3);
    const drop = 1 - Math.pow(smoothstep(t, 2.35, 2.6), 2);
    if (shackle.current) {
      shackle.current.rotation.y = -swing * 1.15;
      shackle.current.position.y = 1.02 + drop * 0.5;
    }
    const knock = t > 2.6 ? Math.exp(-(t - 2.6) * 7) * Math.sin((t - 2.6) * 34) * 0.035 : 0;
    if (body.current) body.current.rotation.z = knock;
  });
  const steel = <meshStandardMaterial color="#c3c6c8" metalness={0.95} roughness={0.2} />;
  return (
    <group {...props}>
      <group ref={body}>
        {/* The long leg of the shackle is the hinge. */}
        <group ref={shackle} position={[0.46, 1.02, 0]}>
          <mesh geometry={bar} position-x={-0.46} castShadow>
            {steel}
          </mesh>
        </group>
        <RoundedBox args={[1.6, 1.44, 0.62]} radius={0.12} smoothness={6} position-y={0.74} castShadow receiveShadow>
          <meshStandardMaterial color="#b98b4e" metalness={0.92} roughness={0.3} />
        </RoundedBox>
        {[0.2, 1.28].map((y) => (
          <RoundedBox key={y} args={[1.63, 0.06, 0.65]} radius={0.025} position-y={y}>
            <meshStandardMaterial color="#8c6633" metalness={0.92} roughness={0.36} />
          </RoundedBox>
        ))}
        <mesh position={[0, 0.74, 0.312]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.24, 0.26, 0.03, 40]} />
          <meshStandardMaterial color="#d9bd8c" metalness={0.35} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.79, 0.329]}>
          <circleGeometry args={[0.07, 24]} />
          <meshStandardMaterial color="#0c0c0c" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.69, 0.329]}>
          <planeGeometry args={[0.055, 0.17]} />
          <meshStandardMaterial color="#0c0c0c" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

/** Laptop picture for the page that does not exist. */
export function drawLost(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = "#0b0d0c";
  c.fillRect(0, 0, w, h);
  const font = getComputedStyle(document.body).fontFamily;
  c.textAlign = "center";
  c.fillStyle = "#9ce61a";
  c.font = `800 ${h * 0.44}px ${font}`;
  c.fillText("404", w / 2, h * 0.58);
  c.fillStyle = "#ffffff";
  c.font = `600 ${h * 0.06}px ${font}`;
  c.fillText("Nothing on this desk", w / 2, h * 0.74);
}

const CHAT = [
  { me: false, text: ["Hi! I need a dashboard for my", "business. Can you help?"] },
  { me: true, text: ["Absolutely. Share the idea and I'll", "send a plan, timeline and quote."] },
] as const;
const LENGTHS = CHAT.map((m) => m.text.join("").length);

/** A short conversation being typed on the laptop. Redrawn only when a character changes. */
export function useChatScreen(still: boolean) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 800;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 12;
    return texture;
  }, []);
  const live = useRef<THREE.CanvasTexture>(null);
  const drawn = useRef(-1);
  useEffect(() => {
    live.current = texture;
    drawn.current = -1;
    return () => texture.dispose();
  }, [texture]);
  useFrame(({ clock }) => {
    const t = still ? 8 : clock.elapsedTime % 15;
    const typed = CHAT.map((_, i) => THREE.MathUtils.clamp(Math.floor((t - 1.2 - i * 3.2) * 26), 0, LENGTHS[i]));
    const caret = Math.floor(t * 2) % 2;
    const key = typed[0] + typed[1] * 100 + caret * 10000;
    const target = live.current;
    if (!target || key === drawn.current) return;
    drawn.current = key;
    const c = (target.image as HTMLCanvasElement).getContext("2d")!;
    const font = getComputedStyle(document.body).fontFamily;
    const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    };
    const say = (s: string, x: number, y: number, size: number, weight: number, color: string) => {
      c.font = `${weight} ${size}px ${font}`;
      c.fillStyle = color;
      c.fillText(s, x, y);
    };
    c.fillStyle = "#0b0d0c";
    c.fillRect(0, 0, 1280, 800);
    box(0, 0, 1280, 116, 0, "#141715");
    box(48, 28, 60, 60, 30, "#80c200");
    say("MK", 61, 67, 26, 800, "#0b0d0c");
    say("Mirsub Khan", 132, 55, 32, 700, "#ffffff");
    say("Available for new projects", 132, 88, 22, 500, "#9ce61a");
    let y = 176;
    CHAT.forEach((m, i) => {
      if (!typed[i]) return;
      let left = typed[i];
      const x = m.me ? 48 : 552;
      box(x, y, 680, 168, 30, m.me ? "#6da500" : "#262b28");
      m.text.forEach((line, l) => {
        say(line.slice(0, Math.max(0, left)), x + 36, y + 70 + l * 52, 36, 600, "#ffffff");
        left -= line.length;
      });
      y += 208;
    });
    box(48, 664, 1184, 92, 24, "#181c1a");
    say("Tell me about your project", 84, 721, 30, 500, "#8d958f");
    if (caret) box(80, 692, 3, 38, 1, "#9ce61a");
    box(1148, 678, 70, 64, 16, "#80c200");
    c.fillStyle = "#0b0d0c";
    c.beginPath();
    c.moveTo(1168, 692);
    c.lineTo(1202, 710);
    c.lineTo(1168, 728);
    c.lineTo(1175, 710);
    c.fill();
    target.needsUpdate = true;
  });
  return texture;
}

/** 0 to 1 over `seconds`, easing out; used for the opening camera move. */
export const easeOut = (age: number, seconds: number) => 1 - Math.pow(1 - smoothstep(age, 0, seconds), 2);
