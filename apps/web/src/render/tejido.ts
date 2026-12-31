import { NIVEL } from "@biofloppy/sim";
import {
  AdditiveBlending,
  Color,
  type IUniform,
  PlaneGeometry,
  ShaderMaterial,
  Vector2,
} from "three";
import { RELOJ } from "./materiales";
import { TEXTURA_PENDIENTE, TEXTURA_RUIDO } from "./texturas";

/** Lo que comparten las capas del estómago. La escena los actualiza en cada cuadro. */
export const COMUN = {
  uTiempo: RELOJ,
  uRuido: TEXTURA_RUIDO,
  uPendiente: TEXTURA_PENDIENTE,
  /** Dónde está la bacteria. */
  uPos: { value: new Vector2() },
  /** Dónde mira la cámara. */
  uCam: { value: new Vector2() },
  uNube: { value: 0 },
} satisfies Record<string, IUniform>;

const CABECERA = /* glsl */ `
uniform sampler2D uRuido, uPendiente; uniform float uTiempo, uNube; uniform vec2 uPos, uCam;
const float MOCO = ${NIVEL.inicioMoco.toFixed(1)}, EPITELIO = ${NIVEL.inicioEpitelio.toFixed(1)}, FONDO = ${NIVEL.fondo.toFixed(1)};
float hondura(float y){ return clamp((MOCO - y) / (MOCO - EPITELIO), 0., 1.); }
// La frontera entre la luz y el moco ondula despacio.
float borde(vec2 p){ return p.y + (texture2D(uRuido, vec2(p.x * .013 + uTiempo * .004, uTiempo * .003)).r - .5) * 9.; }
float enMoco(vec2 p){ return smoothstep(MOCO + 2.5, MOCO - 3.5, borde(p)); }
float enEpitelio(float y){ return smoothstep(EPITELIO + 18., EPITELIO - 12., y); }
// Color del medio: ámbar en el ácido, violeta en el moco, turquesa donde el pH sube, rosado al final.
vec3 medio(vec2 p, float m){
  float n = texture2D(uRuido, p * .011 + vec2(uTiempo * .003, -uTiempo * .002)).r;
  float alto = exp(p.y * .021);
  vec3 lago = mix(vec3(.10, .026, .006), vec3(.62, .27, .035), alto * (.35 + n * .9));
  float h = hondura(p.y);
  vec3 gel = mix(vec3(.105, .045, .235), vec3(.022, .135, .185), smoothstep(.1, .85, h)) * (.55 + n * .9);
  gel = mix(gel, vec3(.30, .055, .125) * (.55 + n * .8), enEpitelio(p.y));
  return mix(lago, gel, m);
}
float azar1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`;

const VERTICE_MUNDO = /* glsl */ `
varying vec2 vMundo;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vMundo = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`;

/** Medio ancho del corte de la pared, desplegado: fondo, esquina y costado. */
const LARGO_PARED = 36;
const ALTO_PARED = 66;

export const geometriaPared = () => new PlaneGeometry(1, 1, 144, 72);

/** Pliegues gástricos con relieve real, húmedos, iluminados por la luz y por la bacteria. */
export function crearPared() {
  return new ShaderMaterial({
    uniforms: COMUN,
    vertexShader: /* glsl */ `
${CABECERA}
varying vec3 vP, vN, vMedio; varying vec2 vS, vZona; varying float vH;
void corte(float s, out vec3 p, out vec3 n){
  float a = abs(s), g = sign(s);
  if (a < 11.5) { p = vec3(s, 0., -15.); n = vec3(0., 0., 1.); }
  else if (a < 24.066) { float q = (a - 11.5) / 8.; p = vec3(g * (11.5 + 8. * sin(q)), 0., -7. - 8. * cos(q)); n = vec3(-g * sin(q), 0., cos(q)); }
  else { p = vec3(g * 19.5, 0., -7. + (a - 24.066)); n = vec3(-g, 0., 0.); }
}
float relieve(vec2 s){
  float w = texture2D(uRuido, s * vec2(.009, .013)).r - .5;
  // Lomos redondos separados por surcos hondos.
  float onda = sin(s.x * .33 + w * 9. + sin(s.y * .14 + w * 7.) * .75), lomo = pow(onda * onda + .012, .36);
  float fosa = smoothstep(.05, .5, texture2D(uRuido, s * .034).a);
  float grano = texture2D(uRuido, s * .021).r;
  return mix(lomo * 3.1 + grano * 1.1, fosa * 1.6 + grano, smoothstep(MOCO + 4., MOCO - 14., s.y));
}
void main(){
  float y = position.y * ${ALTO_PARED.toFixed(1)} + floor(uCam.y / .91667) * .91667;
  float s = position.x * ${(LARGO_PARED * 2).toFixed(1)};
  vec3 p, n; corte(s, p, n);
  vec2 q = vec2(s, y);
  float h = relieve(q), hx = relieve(q + vec2(.5, 0.)), hy = relieve(q + vec2(0., .5));
  vec3 t = cross(vec3(0., 1., 0.), n);
  p += n * h; p.y = y;
  // Las paredes laterales entran y salen: el borde nunca es una recta.
  float lado = smoothstep(9., 22., abs(s));
  p.x += (texture2D(uRuido, vec2(.3 + sign(s) * .21, y * .011)).r - .5) * mix(3., 9., lado);
  vN = normalize(n - t * (hx - h) * 2. - vec3(0., 1., 0.) * (hy - h) * 2.);
  vP = p; vS = q; vH = h;
  // Lo que cambia despacio se calcula por vértice: hay cien veces menos que píxeles.
  vZona = vec2(enMoco(p.xy), enEpitelio(p.y)); vMedio = medio(p.xy, vZona.x);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
    fragmentShader: /* glsl */ `
${CABECERA}
varying vec3 vP, vN, vMedio; varying vec2 vS, vZona; varying float vH;
void main(){
  vec3 N = normalize(vN), T = normalize(cross(vec3(0., 1., 0.), N)), B = cross(N, T);
  float lejos = clamp(-vP.z / 15., 0., 1.);
  // Lo lejano se lee de un nivel más borroso: profundidad de campo sin coste.
  vec2 q = vS * .040, mm = texture2D(uPendiente, q, lejos * 1.6).rg - .5;
  float g = texture2D(uRuido, q, lejos * 1.6).g;
  N = normalize(N - (T * mm.x + B * mm.y) * mix(2.4, 1.3, lejos));
  vec3 V = normalize(cameraPosition - vP);
  float moco = vZona.x, epi = vZona.y;
  // Surcos en sombra y vasos finos bajo la superficie.
  float surco = smoothstep(.2, 2.6, vH);
  float vasos = moco < .95 ? smoothstep(.45, .9, texture2D(uRuido, vS * vec2(.03, .021) + .4).b) * .5 : 0.;
  vec3 piel = mix(vec3(.66, .125, .13), vec3(.36, .07, .19), moco);
  piel = mix(piel, vec3(.55, .11, .20), epi) * (.75 + g * .5);
  piel = mix(piel, vec3(.30, .008, .03), vasos * (1. - moco));
  vec3 L = normalize(vec3(.28, .8, .62));
  float luz = clamp((dot(N, L) + .4) / 1.4, 0., 1.);
  vec3 clara = mix(vec3(1.25, .95, .68), vec3(.62, .60, 1.), moco);
  vec3 c = piel * (luz * luz * clara * 1.35 + vec3(.16, .035, .075)) * mix(.16, 1., surco);
  float espejo = max(dot(N, normalize(L + V)), 0.), brillo = pow(espejo, 60.) * .42 + pow(espejo, 12.) * .10;
  c += clara * brillo * surco * (1. - moco * .45);
  c += vec3(.75, .16, .20) * pow(1. - max(dot(N, V), 0.), 3.) * .28 * surco;
  // La nube de amoníaco ilumina la pared cercana.
  vec3 haciaLuz = vec3(uPos, 1.5) - vP; float d2 = dot(haciaLuz, haciaLuz);
  float punto = max(dot(N, haciaLuz / sqrt(d2)) * .6 + .4, 0.) / (1. + d2 * .012);
  c += (piel * vec3(1., .55, .7) * .35 + vec3(.01, .30, .19) * uNube) * punto;
  // El líquido refracta la luz de arriba y dibuja redes que se mueven.
  if (moco < .95) {
    float red = texture2D(uRuido, vS * .03 + uTiempo * vec2(.006, .004)).a * texture2D(uRuido, vS * .041 - uTiempo * vec2(.005, .007)).a;
    c += vec3(1., .55, .16) * pow(red * 2.1, 3.) * .34 * exp(vP.y * .028) * surco * (1. - moco);
  }
  float niebla = mix(mix(.12, .74, lejos), mix(.42, .88, lejos), moco);
  c = mix(c, vMedio, niebla);
  gl_FragColor = vec4(c + (azar1(gl_FragCoord.xy) - .5) * .006, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/** Lo que hay entre la pared y la bacteria: rayos de luz en el lago y fibras en el moco. */
export function crearMedio() {
  return new ShaderMaterial({
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
    uniforms: COMUN,
    vertexShader: VERTICE_MUNDO,
    fragmentShader: /* glsl */ `
${CABECERA}
varying vec2 vMundo;
void main(){
  vec2 p = vMundo; float t = uTiempo, m = enMoco(p);
  vec3 suma = vec3(0.); float tapa = 0.;
  if (m < .99) {
    float x = p.x + p.y * .22;
    float rayo = texture2D(uRuido, vec2(x * .017 + t * .002, t * .006)).r * texture2D(uRuido, vec2(x * .043 - t * .003, .4 + t * .004)).r;
    rayo = smoothstep(.20, .52, rayo) * exp(p.y * .034);
    float bruma = texture2D(uRuido, p * vec2(.019, .027) + vec2(t * .008, -t * .005)).r;
    suma += (vec3(1., .60, .18) * rayo * .62 + vec3(.42, .17, .02) * pow(bruma, 3.) * .55) * (1. - m);
    tapa += .16 * bruma * (1. - m);
  }
  if (m > .01) {
    float h = hondura(p.y), epi = enEpitelio(p.y);
    vec2 u = (p - uCam * .28) * vec2(.030, .023) + vec2(t * .0011, t * .0016);
    float f = texture2D(uRuido, u, 1.4).b;
    vec2 g = texture2D(uPendiente, u, 1.4).ba - .5;
    float brillo = clamp(dot(g, vec2(-.5, -.85)) * 3.4, -.25, 1.);
    float hondas = textureLod(uRuido, (p - uCam * .5) * vec2(.052, .040) + .37, 3.).b;
    vec3 tono = mix(vec3(.30, .17, .62), vec3(.07, .34, .42), smoothstep(.1, .85, h));
    tono = mix(tono, vec3(.62, .16, .30), epi);
    float presencia = m * (1. - epi * .72);
    suma += (tono * (f * .62 + hondas * .30) + mix(vec3(.8, .7, 1.), vec3(.5, 1., .95), h) * max(brillo, 0.) * f * .42) * presencia;
    tapa += (f * .42 + hondas * .2) * presencia;
  }
  // La superficie del moco atrapa la luz.
  float b = borde(p) - MOCO;
  suma += vec3(1., .66, .42) * (exp(-abs(b) * 1.5) * .42 + exp(-abs(b) * .32) * .12);
  gl_FragColor = vec4(suma, clamp(tapa, 0., .85));
  #include <colorspace_fragment>
}`,
  });
}

/** Moco por delante de la bacteria. Se abre donde la ureasa sube el pH. */
export function crearGel() {
  return new ShaderMaterial({
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
    uniforms: COMUN,
    vertexShader: VERTICE_MUNDO,
    fragmentShader: /* glsl */ `
${CABECERA}
varying vec2 vMundo;
void main(){
  vec2 p = vMundo; float t = uTiempo;
  float h = hondura(p.y), ph = mix(1.8, 6.8, h);
  float gel = smoothstep(6.2, 3., ph) * smoothstep(MOCO + .5, MOCO - 5., borde(p));
  if (gel < .01) discard;
  vec2 giro = texture2D(uRuido, p * .02 + t * .003).rg - .5;
  float d = length(p - uPos) + giro.x * 5.;
  float r = 1.2 + uNube * 6.6, activa = smoothstep(0., .25, uNube);
  float abierto = mix(1., smoothstep(r * .45, r * 1.08, d), activa);
  // Las fibras se apartan de la bacteria al ablandarse el gel.
  vec2 fuera = (p - uPos) / max(d, .6) * activa * 1.5 * smoothstep(r * 1.7, r * .6, d);
  vec2 u = (p - fuera) * vec2(.026, .020) + giro * .012 + vec2(-t * .0009, t * .0013);
  float f = texture2D(uRuido, u).b;
  vec2 g = texture2D(uPendiente, u).ba - .5;
  float brillo = clamp(dot(g, vec2(-.45, -.9)) * 2.6, 0., 1.);
  float sombra = clamp(dot(g, vec2(.45, .9)) * 2.2, 0., 1.);
  // Una hebra grande y desenfocada muy cerca de la lente.
  float cerca = textureLod(uRuido, (p + uCam * .45) * vec2(.011, .009), 4.2).b;
  vec3 tono = mix(vec3(.36, .22, .74), vec3(.12, .42, .56), smoothstep(.1, .8, h));
  float a = gel * abierto;
  vec3 c = tono * (.07 + f * .62 + cerca * .30) * (1. - sombra * .6) + vec3(.92, .84, 1.) * brillo * f * .85;
  // Frente de licuefacción: el gel brilla justo donde se deshace.
  float frente = activa * exp(-pow((d - r * .82) * 1.1, 2.)) * (.12 + f * 1.4);
  c += vec3(.10, .75, .55) * frente * .5;
  gl_FragColor = vec4(c * a + vec3(.05, .42, .30) * frente * gel * .2, clamp((.10 + f * .62 + cerca * .25) * a, 0., .92));
  #include <colorspace_fragment>
}`,
  });
}

/** Amoníaco alrededor de la bacteria: una bruma que gira, no un aro. */
export function crearNube() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: COMUN,
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
${CABECERA}
varying vec2 vUv;
void main(){
  float d = length(vUv), t = uTiempo;
  if (d > 1. || uNube < .01) discard;
  float a = d * 1.6 - t * .22; mat2 giro = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 q = giro * vUv;
  float n = texture2D(uRuido, q * .19 + t * .012).r, hilos = texture2D(uRuido, q * .24 - t * .009).b;
  float r = .16 + uNube * .62 + (n - .5) * .34;
  float cuerpo = smoothstep(r, r * .1, d);
  float velo = cuerpo * (.10 + pow(n, 2.) * .62 + hilos * .30);
  velo += smoothstep(.20, 0., abs(d - r * .92)) * (.06 + hilos * .34);
  // Moléculas de amoníaco que suben y se apagan.
  vec2 g = vUv * 8. + vec2(sin(t * .7 + vUv.y * 5.) * .2, -t * .55), celda = floor(g);
  float azar = azar1(celda), fase = azar * 6.28 + t * 2.4;
  float mota = smoothstep(.11, .02, length(fract(g) - vec2(.3 + .4 * azar, .5 + .22 * sin(fase))));
  mota *= step(.45, azar) * (.5 + .5 * sin(fase)) * smoothstep(r, r * .6, d);
  float f = smoothstep(0., .15, uNube);
  vec3 c = (vec3(.03, .56, .37) * velo + vec3(.45, 1., .82) * mota * 1.1) * f;
  gl_FragColor = vec4(c, max(c.g, .0));
  #include <colorspace_fragment>
}`,
  });
}

/** Chorro de ácido que atraviesa el moco desde una glándula. */
export function crearChorro(alto: number) {
  return new ShaderMaterial({
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
    uniforms: {
      uTiempo: RELOJ,
      uRuido: TEXTURA_RUIDO,
      uFuerza: { value: 0 },
      uAviso: { value: 0 },
      uAlto: { value: alto },
    },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform sampler2D uRuido; uniform float uTiempo, uFuerza, uAviso, uAlto; varying vec2 vUv;
void main(){
  float y = vUv.y * uAlto, t = uTiempo;
  float curva = (texture2D(uRuido, vec2(.2, y * .011 - t * .02)).r - .5) * .42;
  float x = vUv.x * 2. - 1. + curva;
  // Dedos de ácido que se rizan en los bordes al subir.
  float rizo = texture2D(uRuido, vec2(x * .16 + .3, y * .028 - t * .30)).r;
  float fino = texture2D(uRuido, vec2(x * .30, y * .055 - t * .62)).g;
  float ancho = (.10 + rizo * .62) * mix(.45, 1., uFuerza);
  float cuerpo = smoothstep(ancho, ancho * .35, abs(x));
  float nucleo = smoothstep(ancho * .45, 0., abs(x)) * (.45 + fino * .9);
  float filo = smoothstep(.13, 0., abs(abs(x) - ancho * .8));
  float puntas = smoothstep(0., 5., y + (rizo - .5) * 5.) * smoothstep(0., 3., uAlto - y - rizo * 2.) * smoothstep(1., .72, abs(vUv.x * 2. - 1.));
  vec3 c = mix(vec3(.85, .20, .015), vec3(1., .62, .05), clamp(rizo * .7 + fino * .6, 0., 1.)) * cuerpo;
  c += vec3(1., .80, .32) * nucleo * .75 + vec3(1., .46, .06) * filo * .45;
  float halo = exp(-abs(x) * 3.2) * .22;
  c = (c + vec3(1., .38, .03) * halo) * uFuerza;
  // Antes del chorro, el trayecto se enciende a pulsos.
  float pulso = .55 + .45 * sin(t * 15.);
  float via = exp(-abs(x) * 7.) * (.05 + uAviso * pulso * .62) * (.6 + .4 * sin(y * 1.4 - t * 10.));
  via += exp(-length(vec2(x, vUv.y * uAlto * .4 - .6)) * 1.6) * uAviso * pulso;
  c += vec3(1., .50, .07) * via;
  gl_FragColor = vec4(c, clamp((cuerpo * .72 + nucleo * .2) * uFuerza, 0., .92)) * puntas;
  #include <colorspace_fragment>
}`,
  });
}

/**
 * Corte del epitelio, como en histología: células columnares con el núcleo en
 * la base y la mucina en el ápice, sobre la lámina propia.
 */
export function crearCorte() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: COMUN,
    vertexShader: VERTICE_MUNDO,
    fragmentShader: /* glsl */ `
${CABECERA}
varying vec2 vMundo;
float suelo(float x){ return FONDO + 4.5 * pow(max(abs(cos(x * .314159)), .0004), .7); }
void main(){
  vec2 p = vMundo;
  float y0 = suelo(p.x), caida = clamp((suelo(p.x + .12) - suelo(p.x - .12)) / .24, -1.8, 1.8);
  float d = y0 - p.y;
  if (d < -.5) discard;
  // Las células se inclinan para quedar perpendiculares a la fosita.
  float s = (p.x + caida * max(d, 0.) * .30) / 1.12, id = floor(s), x = fract(s) - .5, azar = azar1(vec2(id, 3.));
  d += (.25 - x * x) * .95 - .12;
  float alfa = smoothstep(0., .07, d);
  if (alfa < .01) discard;
  float alto = 4.9 + azar * .5, v = d / alto;
  vec2 q = vec2(s * .09, d * .08);
  float grano = texture2D(uRuido, q * 1.6).g, celda = texture2D(uRuido, vec2(s, d * .95) * .34 + azar).a;
  vec3 c = mix(vec3(.92, .40, .52), vec3(.50, .085, .22), smoothstep(0., .9, v)) * (.72 + grano * .5);
  c *= .74 + .26 * (1. - 4. * x * x) + azar * .12;
  // Gránulos de mucina en el tercio de arriba.
  float mucina = smoothstep(.06, .16, v) * smoothstep(.50, .34, v) * smoothstep(.5, .36, abs(x));
  c = mix(c, mix(vec3(.50, .24, .66), vec3(.86, .66, .92), smoothstep(.42, .12, celda)), mucina * .7);
  // Núcleo basal con su nucléolo.
  vec2 n = vec2(x / .27, (v - .70 - azar * .04) / .125); float r = length(n);
  vec3 nucleo = mix(vec3(.30, .09, .52), vec3(.085, .018, .20), smoothstep(-.5, 1., n.y + n.x * .4)) * (.7 + grano * .8);
  nucleo += vec3(.5, .3, .8) * smoothstep(.3, .1, length(n - vec2(.2, .1))) * .5;
  c = mix(c, nucleo, smoothstep(1., .86, r));
  float junta = smoothstep(.40, .5, abs(x)); c = mix(c, vec3(1., .66, .74) * .62, junta * .55);
  // Membrana basal y tejido de sostén, con capilares.
  float base = smoothstep(.985, 1.02, v);
  vec2 k = p * .05;
  vec3 sosten = mix(vec3(.30, .045, .12), vec3(.62, .20, .28), texture2D(uRuido, k * vec2(.9, 1.6)).b) * (.6 + texture2D(uRuido, k).r * .5);
  // Capilares: endotelio claro y, dentro, glóbulos rojos que pasan.
  float vaso = texture2D(uRuido, k * .55 + .13).a, luzVaso = smoothstep(.155, .135, vaso);
  float globulo = texture2D(uRuido, k * 3.4 + vec2(uTiempo * .012, 0.)).a;
  vec3 sangre = mix(vec3(.72, .05, .07), vec3(.20, .008, .03), smoothstep(.12, .52, globulo)) * (.65 + .7 * smoothstep(.0, .14, .15 - vaso));
  sosten = mix(sosten, vec3(.86, .40, .48), smoothstep(.20, .165, vaso) * .7);
  sosten = mix(sosten, sangre, luzVaso);
  c = mix(c, sosten, base);
  c = mix(c, vec3(1., .72, .80) * .8, smoothstep(.03, 0., abs(v - 1.)) * .8);
  // Borde de arriba húmedo y caída de luz hacia lo hondo.
  c += vec3(1., .74, .80) * exp(-d * 5.) * .75;
  c *= mix(1., .28, smoothstep(2., 13., d));
  float cerca = 1. / (1. + pow(length(p - uPos), 2.) * .05);
  c += c * cerca * .5;
  gl_FragColor = vec4(c, alfa);
  #include <colorspace_fragment>
}`,
  });
}

export interface OpcionesSolido {
  color?: string;
  /** Tono de la sombra. */
  sombra?: string;
  colorPorVertice?: boolean;
  /** Patrón de pared celular vegetal, para los restos de alimento. */
  vegetal?: boolean;
  /** Color que lo rodea fuera del estómago. Sin él, toma el del medio en ese punto. */
  ambiente?: string;
  brillo?: number;
}

/** Objeto con volumen: luz suave de arriba, reflejo húmedo y borde encendido. */
export function crearSolido(o: OpcionesSolido) {
  return new ShaderMaterial({
    vertexColors: o.colorPorVertice ?? false,
    defines: { ...(o.vegetal && { VEGETAL: "" }), ...(o.ambiente && { AMBIENTE: "" }) },
    uniforms: {
      ...COMUN,
      uColor: { value: new Color(o.color ?? "#ffffff") },
      uSombra: { value: new Color(o.sombra ?? "#1a0b2e") },
      uBrillo: { value: o.brillo ?? 1 },
      uAmbiente: { value: new Color(o.ambiente ?? "#000000") },
    },
    vertexShader: /* glsl */ `
varying vec3 vN, vP, vL, vC, vNL;
void main(){
  vec4 p = vec4(position, 1.); vec3 n = normal; vL = position; vNL = normal; vC = vec3(1.);
  #ifdef USE_COLOR
    vC = color;
  #endif
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p; vP = w.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: /* glsl */ `
${CABECERA}
uniform vec3 uColor, uSombra, uAmbiente; uniform float uBrillo;
varying vec3 vN, vP, vL, vC, vNL;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP), L = normalize(vec3(-.35, .8, .6));
  vec3 base = uColor * vC; float hueco = 1.;
  #ifdef VEGETAL
    vec3 w = pow(abs(normalize(vNL)), vec3(4.)); w /= w.x + w.y + w.z;
    vec3 q = vL * .30;
    vec4 m = texture2D(uRuido, q.yz) * w.x + texture2D(uRuido, q.xz + .3) * w.y + texture2D(uRuido, q.xy + .6) * w.z;
    float muro = smoothstep(.34, .62, m.a);
    base *= .55 + m.r * .75; base = mix(base, base * 1.9 + vec3(.10, .07, .01), muro * .8);
    hueco = mix(.72, 1., muro) * (.7 + m.g * .5);
    N = normalize(N + (m.rgb - .5) * .5);
  #endif
  float luz = clamp((dot(N, L) + .35) / 1.35, 0., 1.);
  vec3 c = mix(base * uSombra * 1.6 + uSombra * .12, base * 1.15, luz) * hueco;
  vec3 H = normalize(L + V);
  c += (pow(max(dot(N, H), 0.), 60.) * .8 + pow(max(dot(N, H), 0.), 12.) * .10) * uBrillo;
  #ifdef AMBIENTE
    c += uAmbiente * pow(1. - max(dot(N, V), 0.), 2.6);
  #else
  vec3 ambiente = medio(vP.xy, smoothstep(MOCO + 2., MOCO - 3., vP.y));
  c += (ambiente * 1.4 + base * .18) * pow(1. - max(dot(N, V), 0.), 2.6);
  vec3 a = vec3(uPos, 1.) - vP;
  c += vec3(.02, .30, .19) * uNube * max(dot(N, normalize(a)), 0.) / (1. + dot(a, a) * .06);
  c = mix(c, ambiente, clamp(-vP.z / 26., 0., .75));
  #endif
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}
