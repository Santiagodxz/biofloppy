import {
  type IUniform,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  type Texture,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";

/**
 * Textura de ruido que se repite sin costura. Se calcula una sola vez en la
 * tarjeta gráfica al abrir la escena: leerla cuesta mucho menos que calcular
 * ruido en cada píxel de cada cuadro.
 *
 * R: nubes suaves. G: relieve de tejido. B: fibras de mucina. A: celdas.
 */
export const TEXTURA_RUIDO: IUniform<Texture | null> = { value: null };
/** Pendiente del relieve (RG) y de las fibras (BA), para iluminarlos con una sola lectura. */
export const TEXTURA_PENDIENTE: IUniform<Texture | null> = { value: null };

const LADO = 1024;
const horneadas = new WeakMap<WebGLRenderer, readonly [WebGLRenderTarget, WebGLRenderTarget]>();

const FRAGMENTO = /* glsl */ `
varying vec2 vUv;
vec2 azar(vec2 p, float s){
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973) + s * .1379);
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}
// Ruido de gradiente con período entero: los bordes opuestos coinciden.
float onda(vec2 p, vec2 per, float s){
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  #define G(o) dot(azar(mod(i + o, per), s) * 2. - 1., f - o)
  return mix(mix(G(vec2(0, 0)), G(vec2(1, 0)), u.x), mix(G(vec2(0, 1)), G(vec2(1, 1)), u.x), u.y);
}
float nubes(vec2 p, vec2 per, float s){
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * onda(p * per, per, s + float(i)); per *= 2.; a *= .5; }
  return v;
}
float cresta(vec2 p, vec2 per, float s, float fino){
  return pow(clamp(1. - abs(onda(p * per, per, s)) * 2.4, 0., 1.), fino);
}
float celdas(vec2 p, float per){
  p *= per; vec2 i = floor(p), f = fract(p); float d = 1.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y), c = o + azar(mod(i + o, vec2(per)), 7.) - f;
    d = min(d, dot(c, c));
  }
  return sqrt(d);
}
void main(){
  vec2 p = vUv;
  vec2 giro = vec2(nubes(p, vec2(3.), 11.), nubes(p, vec2(3.), 23.));
  float suave = .5 + .95 * nubes(p, vec2(4.), 1.);
  float relieve = .5 * cresta(p + giro * .05, vec2(6., 7.), 31., 1.6) + .3 * cresta(p + giro * .04, vec2(15., 17.), 37., 1.4) + .2 * (.5 + onda(p * 43., vec2(43.), 41.));
  vec2 q = p + giro * .16;
  float hebra = cresta(q, vec2(4., 3.), 51., 5.) * (.45 + .9 * suave * suave);
  hebra = max(hebra, .75 * cresta(q + .37, vec2(8., 5.), 57., 9.) * smoothstep(.35, .7, suave));
  hebra = max(hebra, .5 * cresta(p + giro * .09, vec2(17., 11.), 63., 12.) * smoothstep(.62, .3, suave));
  gl_FragColor = vec4(suave, relieve, hebra, celdas(p + giro * .02, 9.));
}`;

const PENDIENTE = /* glsl */ `
uniform sampler2D uRuido; varying vec2 vUv;
void main(){
  const float e = 1.5 / ${LADO.toFixed(1)};
  vec2 x = texture2D(uRuido, vUv + vec2(e, 0.)).gb - texture2D(uRuido, vUv - vec2(e, 0.)).gb;
  vec2 y = texture2D(uRuido, vUv + vec2(0., e)).gb - texture2D(uRuido, vUv - vec2(0., e)).gb;
  gl_FragColor = vec4(x.x, y.x, x.y, y.y) * 3. + .5;
}`;

const crearDestino = () =>
  new WebGLRenderTarget(LADO, LADO, {
    wrapS: RepeatWrapping,
    wrapT: RepeatWrapping,
    magFilter: LinearFilter,
    minFilter: LinearMipmapLinearFilter,
    generateMipmaps: true,
    depthBuffer: false,
  });

/** Prepara las texturas para este lienzo. Se hace una vez por lienzo. */
export function hornearRuido(gl: WebGLRenderer): void {
  let par = horneadas.get(gl);
  if (!par) {
    par = [crearDestino(), crearDestino()];
    const plano = new Mesh(new PlaneGeometry(1, 1));
    plano.frustumCulled = false;
    const escena = new Scene();
    escena.add(plano);
    const camara = new OrthographicCamera();
    const previo = gl.getRenderTarget();
    [FRAGMENTO, PENDIENTE].forEach((fragmentShader, i) => {
      const material = new ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        uniforms: { uRuido: { value: i ? par?.[0].texture : null } },
        vertexShader:
          "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }",
        fragmentShader,
      });
      plano.material = material;
      gl.setRenderTarget(par?.[i] ?? null);
      gl.render(escena, camara);
      material.dispose();
    });
    gl.setRenderTarget(previo);
    plano.geometry.dispose();
    horneadas.set(gl, par);
  }
  TEXTURA_RUIDO.value = par[0].texture;
  TEXTURA_PENDIENTE.value = par[1].texture;
}
