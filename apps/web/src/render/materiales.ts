import {
  AdditiveBlending,
  Color,
  DoubleSide,
  FrontSide,
  type IUniform,
  NormalBlending,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";

/** Reloj común de todos los shaders. Lo avanza `Lienzo` en cada cuadro. */
export const RELOJ: IUniform<number> = { value: 0 };

export const TINTE = {
  violeta: "#a78bfa",
  violetaHondo: "#5b21b6",
  safranina: "#ff6b9a",
  safraninaHonda: "#b8174f",
  lugol: "#f5b04c",
  malaquita: "#34d3a6",
  metileno: "#5bb8f5",
  noche: "#0b0714",
} as const;

export const RUIDO = /* glsl */ `
float azar3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float ruido(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(
    mix(mix(azar3(i), azar3(i + vec3(1,0,0)), f.x), mix(azar3(i + vec3(0,1,0)), azar3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(azar3(i + vec3(0,0,1)), azar3(i + vec3(1,0,1)), f.x), mix(azar3(i + vec3(0,1,1)), azar3(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
vec3 pendiente(vec3 i){ return vec3(azar3(i), azar3(i + 17.3), azar3(i + 41.7)) * 2. - 1.; }
// Ruido de gradiente, centrado en .5: sin la cuadrícula que deja el de valor.
float ruidoSuave(vec3 p){
  vec3 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  #define G(o) dot(pendiente(i + o), f - o)
  return .5 + .5 * mix(
    mix(mix(G(vec3(0,0,0)), G(vec3(1,0,0)), u.x), mix(G(vec3(0,1,0)), G(vec3(1,1,0)), u.x), u.y),
    mix(mix(G(vec3(0,0,1)), G(vec3(1,0,1)), u.x), mix(G(vec3(0,1,1)), G(vec3(1,1,1)), u.x), u.y),
    u.z);
}
float fbm(vec3 p){ return ruido(p) * .55 + ruido(p * 2.03 + 3.1) * .3 + ruido(p * 4.1 + 7.7) * .15; }
`;

const VERTICE_MEMBRANA = /* glsl */ `
varying vec3 vNormal; varying vec3 vVista; varying vec3 vLocal;
void main(){
  vec4 p = vec4(position, 1.); vec3 n = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vec4 v = modelViewMatrix * p;
  vNormal = normalize(normalMatrix * n); vVista = normalize(-v.xyz); vLocal = p.xyz;
  gl_Position = projectionMatrix * v;
}`;

export interface OpcionesMembrana {
  interior: string;
  borde: string;
  opacidad?: number;
  potencia?: number;
  brillo?: number;
  grano?: number;
  aditiva?: boolean;
  escribeProfundidad?: boolean;
  dobleCara?: boolean;
  /** Reflejo húmedo, de 0 a 1. */
  reflejo?: number;
}

/** Membrana translúcida con luz en el borde, como en microscopía de fluorescencia. */
export function crearMembrana(o: OpcionesMembrana): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: o.escribeProfundidad ?? false,
    side: o.dobleCara ? DoubleSide : FrontSide,
    blending: o.aditiva ? AdditiveBlending : NormalBlending,
    uniforms: {
      uTiempo: RELOJ,
      uInterior: { value: new Color(o.interior) },
      uBorde: { value: new Color(o.borde) },
      uOpacidad: { value: o.opacidad ?? 0.35 },
      uPotencia: { value: o.potencia ?? 2.2 },
      uBrillo: { value: o.brillo ?? 1 },
      uGrano: { value: o.grano ?? 6 },
      uReflejo: { value: o.reflejo ?? 0 },
      uVisible: { value: 1 },
    },
    vertexShader: VERTICE_MEMBRANA,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uOpacidad, uPotencia, uBrillo, uGrano, uReflejo, uVisible;
uniform vec3 uInterior, uBorde;
varying vec3 vNormal; varying vec3 vVista; varying vec3 vLocal;
${RUIDO}
void main(){
  float f = pow(1. - abs(dot(normalize(vNormal), normalize(vVista))), uPotencia);
  float g = fbm(vLocal * uGrano + vec3(0., 0., uTiempo * .12));
  float luz = .55 + .45 * normalize(vNormal).y;
  vec3 c = mix(uInterior * (.55 + g * .8) * (.6 + luz * .6), uBorde * uBrillo, f);
  float r = pow(max(dot(normalize(vNormal), normalize(vec3(-.3, .75, .6) + normalize(vVista))), 0.), 26.) * uReflejo;
  c += mix(uBorde, vec3(1.), .4) * r;
  gl_FragColor = vec4(c, clamp(mix(uOpacidad * (.6 + g * .8), 1., f) + r, 0., 1.) * uVisible);
  #include <colorspace_fragment>
}`,
  });
}

/** Deforma un cilindro a lo largo de X: hélice, ondulación y curva al girar. */
const DOBLAR = /* glsl */ `
uniform float uTiempo, uHelice, uVueltas, uGiro, uOnda, uCurva, uLargo;
vec2 desvio(float x){
  float s = x / uLargo, a = s * 6.2832 * uVueltas + uGiro;
  return vec2(sin(a), cos(a)) * uHelice + vec2(sin(s * 4. - uTiempo * 5.) * uOnda + uCurva * s * s * 4., 0.);
}`;

/** Lo mismo en JavaScript, para colocar los ojos y los flagelos. */
export function desvio(u: Record<string, IUniform>, x: number): [number, number] {
  const n = (k: string) => u[k]?.value as number;
  const s = x / n("uLargo");
  const a = s * Math.PI * 2 * n("uVueltas") + n("uGiro");
  return [
    Math.sin(a) * n("uHelice") +
      Math.sin(s * 4 - RELOJ.value * 5) * n("uOnda") +
      n("uCurva") * s * s * 4,
    Math.cos(a) * n("uHelice"),
  ];
}

export interface OpcionesCuerpo {
  interior: string;
  borde: string;
  largo: number;
  helice: number;
  vueltas: number;
}

export function crearCuerpo(o: OpcionesCuerpo) {
  const uniforms = {
    uTiempo: RELOJ,
    uHelice: { value: o.helice },
    uVueltas: { value: o.vueltas },
    uGiro: { value: 0 },
    uOnda: { value: 0.03 },
    uCurva: { value: 0 },
    uLargo: { value: o.largo },
    uInterior: { value: new Color(o.interior) },
    uBorde: { value: new Color(o.borde) },
    uHerido: { value: 0 },
    /** Ureasa encendida: el citoplasma se ilumina en verde. */
    uUreasa: { value: 0 },
    uVisible: { value: 1 },
  };
  const cuerpo = new ShaderMaterial({
    transparent: true,
    depthWrite: true,
    uniforms,
    vertexShader: /* glsl */ `
${DOBLAR}
varying vec3 vNormal; varying vec3 vVista; varying vec3 vLocal;
void main(){
  vec3 p = position, n = normal;
  vec2 d = desvio(p.x), e = (desvio(p.x + .01) - d) / .01;
  p.yz += d; n.x -= dot(n.yz, e);
  vec4 v = modelViewMatrix * vec4(p, 1.);
  vNormal = normalize(normalMatrix * n); vVista = normalize(-v.xyz); vLocal = position;
  gl_Position = projectionMatrix * v;
}`,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uHerido, uVisible, uUreasa; uniform vec3 uInterior, uBorde;
varying vec3 vNormal; varying vec3 vVista; varying vec3 vLocal;
${RUIDO}
void main(){
  vec3 N = normalize(vNormal), V = normalize(vVista), L = normalize(vec3(-.35, .8, .55));
  float c = abs(dot(N, V)), f = pow(1. - c, 2.4);
  float g = fbm(vLocal * 4.5 + vec3(uTiempo * .2, 0., 0.));
  // Ribosomas y gránulos: motas claras que derivan dentro del citoplasma.
  float motas = smoothstep(.70, .86, ruido(vLocal * 13. + vec3(0., uTiempo * .3, uTiempo * .2)));
  float luz = clamp((dot(N, L) + .5) / 1.5, 0., 1.);
  vec3 col = mix(uInterior * vec3(.34, .26, .55), uInterior * 2.1, luz) * (.66 + g * .66);
  col += uBorde * motas * .30 * c;
  col += vec3(.0, .55, .32) * uUreasa * smoothstep(.5, .75, g) * c * .5;
  // Paso de luz por el borde y dos reflejos: uno seco y otro húmedo.
  col = mix(col, uBorde * 1.15, f * .85);
  vec3 H = normalize(L + V); float h = max(dot(N, H), 0.);
  col += vec3(1., .95, .98) * (pow(h, 90.) * 1.1 + pow(h, 16.) * .16);
  float parpadeo = .5 + .5 * sin(uTiempo * 11.);
  col = mix(col, vec3(1., .16, .3), uHerido * (.3 + .4 * parpadeo) * (.4 + f));
  gl_FragColor = vec4(col, mix(.93, 1., f) * uVisible);
  #include <colorspace_fragment>
}`,
  });
  // Membrana externa: la segunda envoltura de las gramnegativas, separada del cuerpo.
  const envoltura = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms,
    vertexShader: /* glsl */ `
${DOBLAR}
varying vec3 vNormal; varying vec3 vVista;
void main(){
  vec3 p = position + normal * (.095 + sin(position.x * 9. - uTiempo * 3.) * .008), n = normal;
  vec2 d = desvio(p.x), e = (desvio(p.x + .01) - d) / .01;
  p.yz += d; n.x -= dot(n.yz, e);
  vec4 v = modelViewMatrix * vec4(p, 1.);
  vNormal = normalize(normalMatrix * n); vVista = normalize(-v.xyz);
  gl_Position = projectionMatrix * v;
}`,
    fragmentShader: /* glsl */ `
uniform float uVisible, uUreasa; uniform vec3 uBorde; varying vec3 vNormal; varying vec3 vVista;
void main(){
  vec3 N = normalize(vNormal), V = normalize(vVista);
  float f = pow(1. - abs(dot(N, V)), 3.2);
  float r = pow(max(dot(N, normalize(normalize(vec3(-.35, .8, .55)) + V)), 0.), 40.);
  vec3 c = mix(uBorde, vec3(.35, 1., .8), uUreasa * .6) * (f * .75 + r * .22);
  gl_FragColor = vec4(c * uVisible, 1.);
  #include <colorspace_fragment>
}`,
  });
  const nucleoide = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms,
    vertexShader: /* glsl */ `
${DOBLAR}
void main(){ vec3 p = position; p.yz += desvio(p.x); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: /* glsl */ `
uniform vec3 uBorde; uniform float uVisible;
void main(){ gl_FragColor = vec4(uBorde * .5, .5 * uVisible);
  #include <colorspace_fragment>
}`,
  });
  return { cuerpo, envoltura, nucleoide, uniforms };
}

/** Ojo con iris, pupila y reflejo en una sola esfera. */
export function crearOjo(iris: string) {
  return new ShaderMaterial({
    transparent: true,
    uniforms: { uIris: { value: new Color(iris) }, uMirada: { value: new Vector2() } },
    vertexShader: /* glsl */ `varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform vec3 uIris; uniform vec2 uMirada; varying vec3 vN;
void main(){
  vec3 N = normalize(vN), M = normalize(vec3(.42 + uMirada.x, uMirada.y, 1.));
  float a = acos(clamp(dot(N, M), -1., 1.));
  vec3 c = mix(vec3(.62, .56, .80), vec3(1.), smoothstep(-.3, .75, N.z));
  float iris = smoothstep(.70, .64, a), pupila = smoothstep(.46, .40, a);
  c = mix(c, uIris * (.6 + .9 * smoothstep(.35, .68, a)), iris);
  c = mix(c, vec3(.012, .006, .03), pupila);
  // El reflejo queda fijo arriba: da vida a la mirada.
  float brillo = smoothstep(.20, .13, length(N.xy - (M.xy * .55 + vec2(.02, .26))));
  c = mix(c, vec3(1.4), brillo * iris);
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

export function crearFlagelos(color: string) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTiempo: RELOJ,
      uFase: { value: 0 },
      uAmplitud: { value: 0.2 },
      uRetraso: { value: 0 },
      uLargo: { value: 3.6 },
      uColor: { value: new Color(color) },
      uVisible: { value: 1 },
    },
    vertexShader: /* glsl */ `
attribute vec3 aBase; attribute vec3 aDir; attribute vec3 aDatos; // s, ángulo, fase
uniform float uTiempo, uFase, uAmplitud, uRetraso, uLargo;
varying float vS;
void main(){
  float s = aDatos.x, a = aDatos.y, f = aDatos.z;
  vec3 d = normalize(mix(aDir, vec3(-1., 0., 0.), smoothstep(0., .35, s)));
  vec3 p = aBase + d * s * uLargo;
  float amp = uAmplitud * smoothstep(0., .25, s) * (1. + s * .5);
  float k = s * 15. - uFase + f;
  p.y += sin(k) * amp + uRetraso * s * s * uLargo + sin(uTiempo * 1.3 + f + s * 3.) * .12 * s;
  p.z += cos(k) * amp;
  float r = mix(.042, .012, s);
  p.y += cos(a) * r; p.z += sin(a) * r;
  vS = s;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor; uniform float uVisible; varying float vS;
void main(){ gl_FragColor = vec4(uColor, (1. - vS * .75) * .9 * uVisible);
  #include <colorspace_fragment>
}`,
  });
}

/** Halo suave en un plano, siempre detrás de lo que ilumina. */
export function crearHalo(color: string, intensidad = 0.5) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uColor: { value: new Color(color) }, uFuerza: { value: intensidad } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor; uniform float uFuerza; varying vec2 vUv;
void main(){ float d = length(vUv - .5) * 2.; float a = pow(max(1. - d, 0.), 2.4) * uFuerza;
  gl_FragColor = vec4(uColor * a, a);
  #include <colorspace_fragment>
}`,
  });
}

/** Partículas que llenan la vista: la caja se repite alrededor de la cámara. */
export function crearParticulas(color: string, tamano: number, deriva: Vector3, burbuja = false) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    defines: burbuja ? { BURBUJA: "" } : {},
    uniforms: {
      uTiempo: RELOJ,
      uColor: { value: new Color(color) },
      uTamano: { value: tamano },
      uDeriva: { value: deriva },
      uCaja: { value: new Vector3(44, 34, 20) },
      uCentro: { value: new Vector2() },
    },
    vertexShader: /* glsl */ `
uniform float uTiempo, uTamano; uniform vec3 uDeriva, uCaja; uniform vec2 uCentro;
varying float vA;
void main(){
  vec3 c = vec3(uCentro, -3.);
  vec3 p = position * uCaja + uDeriva * uTiempo;
  p.xy += vec2(sin(uTiempo * .5 + position.z * 40.), cos(uTiempo * .4 + position.x * 40.)) * .5;
  p = mod(p - c + uCaja * .5, uCaja) - uCaja * .5 + c;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  float foco = abs(p.z) / 10.;
  vA = mix(.75, .12, clamp(foco, 0., 1.));
  gl_PointSize = uTamano * (.5 + fract(position.x * 91.7)) * (1. + foco * 2.5) * (300. / -v.z);
  gl_Position = projectionMatrix * v;
}`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor; varying float vA;
void main(){
  vec2 q = gl_PointCoord * 2. - 1.; float d = length(q);
  #ifdef BURBUJA
    float a = (smoothstep(.3, .92, d) * smoothstep(1., .92, d) * .5 + smoothstep(.22, .05, length(q - vec2(-.35, -.4)))) * vA;
  #else
    float a = smoothstep(1., .2, d) * vA;
  #endif
  gl_FragColor = vec4(uColor * a, a);
  #include <colorspace_fragment>
}`,
  });
}
