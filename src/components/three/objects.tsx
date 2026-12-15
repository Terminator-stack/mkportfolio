"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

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
export const easeOut = (age: number, seconds: number) => 1 - Math.pow(1 - THREE.MathUtils.smoothstep(age, 0, seconds), 2);
