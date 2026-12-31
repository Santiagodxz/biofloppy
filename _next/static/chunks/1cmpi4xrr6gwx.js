(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43238,49254,a=>{var b=a.i(66910),c=a.i(3500),d=a.i(1742),e=a.i(88177),f=a.i(37482);let g={floppy:{largo:2.3,radio:.52,helice:0,vueltas:1,interior:"#6d28d9",borde:"#c4b5fd",flagelo:"#c4b5fd",iris:"#4c1d95",largoFlagelo:3.6,amplitud:.2,bases:[[-1.3,0,0,-1,0,0],[-.8,.45,0,-.3,1,0],[-.8,-.45,0,-.3,-1,0],[.1,.5,-.1,-.2,1,-.2],[.1,-.5,-.1,-.2,-1,-.2]]},helicobacter:{largo:3,radio:.4,helice:.24,vueltas:1.25,interior:"#c21e5c",borde:"#ffa3c2",flagelo:"#ffc2d6",iris:"#7a0f3d",largoFlagelo:2.9,amplitud:.14,bases:[[-1.75,0,0,-1,0,0],[-1.7,.14,.05,-1,.7,0],[-1.7,-.14,.05,-1,-.7,0],[-1.68,.05,-.14,-1,.3,-.5]]}};a.s(["f",0,function({forma:a,lectura:h,escala:i=1}){let j=g[a],k=(0,d.useRef)(null),l=(0,d.useRef)(null),m=(0,d.useRef)({rumbo:0,iniciado:!1,fase:0,parpadeo:2}),n=(0,d.useMemo)(()=>{var a,b,c;let d,g,h,i,k,l,m=new e.aQ(j.radio,j.largo-j.radio,14,28,36);return m.rotateZ(-Math.PI/2),{capsula:m,nucleoide:(a=j.largo,b=j.radio,d=Array.from({length:40},(c,d)=>{let f=d/40*Math.PI*2;return new e.cE(Math.cos(f)*a*.3+.12*Math.sin(7*f),Math.sin(5*f)*b*.42,Math.cos(6*f+1)*b*.42)}),new e.Dn(new e.$7(d,!0),180,.035,5,!0)),flagelos:(c=j.bases,g=[],h=[],i=[],k=[],c.forEach((a,b)=>{let c=i.length/3;for(let d=0;d<=44;d++)for(let e=0;e<5;e++)if(g.push(a[0]??0,a[1]??0,a[2]??0),h.push(a[3]??0,a[4]??0,a[5]??0),i.push(d/44,e/5*Math.PI*2,1.7*b),d<44){let a=c+5*d+e,b=c+5*d+(e+1)%5;k.push(a,b,a+5,b,b+5,a+5)}}),(l=new e.ld).setAttribute("position",new e.f5(new Float32Array(g),3)),l.setAttribute("aBase",new e.f5(new Float32Array(g),3)),l.setAttribute("aDir",new e.f5(new Float32Array(h),3)),l.setAttribute("aDatos",new e.f5(new Float32Array(i),3)),l.setIndex(k),l),materiales:(0,f.i)(j),materialFlagelos:(0,f.s)(j.flagelo),halo:(0,f.T)(j.interior,.42),ojo:(0,f.X)(j.iris)}},[j]);(0,d.useEffect)(()=>()=>{n.capsula.dispose(),n.nucleoide.dispose(),n.flagelos.dispose(),n.materiales.cuerpo.dispose(),n.materiales.nucleoide.dispose(),n.materiales.envoltura.dispose(),n.ojo.dispose(),n.materialFlagelos.dispose(),n.halo.dispose()},[n]),(0,c.f)((a,b)=>{let c=k.current,d=h.current;if(!c||!d)return;let g=Math.min(b,.05),i=m.current;i.iniciado||(i.rumbo=d.rumbo,i.iniciado=!0);let o=(d.rumbo-i.rumbo)%(2*Math.PI);o>Math.PI&&(o-=2*Math.PI),o<-Math.PI&&(o+=2*Math.PI),i.rumbo+=o*(1-Math.exp(-(5*g)));let p=e.rB.clamp(o,-1.2,1.2);c.position.set(d.x,d.y,0),c.rotation.z=d.rumbo;let q=n.materiales.uniforms;q.uGiro.value-=g*(1.2+9*d.impulso),q.uOnda.value=e.rB.damp(q.uOnda.value,.02+.05*d.impulso,6,g),q.uCurva.value=e.rB.damp(q.uCurva.value,-(.22*p),8,g),q.uHerido.value=e.rB.damp(q.uHerido.value,d.herido,9,g),q.uVisible.value=d.visible,q.uUreasa.value=e.rB.damp(q.uUreasa.value,d.ureasa??0,6,g),i.fase+=g*(2.2+26*d.impulso);let r=n.materialFlagelos.uniforms;if(r.uFase&&(r.uFase.value=i.fase),r.uRetraso&&(r.uRetraso.value=e.rB.damp(r.uRetraso.value,-(.55*p),7,g)),r.uAmplitud&&(r.uAmplitud.value=e.rB.damp(r.uAmplitud.value,j.amplitud*(.55+.7*d.impulso),5,g)),r.uVisible&&(r.uVisible.value=d.visible),l.current){let a=.34*j.largo,[b,c]=(0,f.n)(q,a);l.current.position.set(a,b,c+.74*j.radio),i.parpadeo-=g,i.parpadeo<-.13&&(i.parpadeo=2.4+7.3*f.v.value%2.5),l.current.scale.x=i.parpadeo<0?.12:1;let h=n.ojo.uniforms.uMirada?.value;h?.set(.16*d.impulso,e.rB.clamp(.5*o,-.45,.45)),l.current.visible=d.visible>.5}});let o=.52*j.radio;return(0,b.jsxs)("group",{ref:k,scale:i,children:[(0,b.jsx)("mesh",{material:n.halo,position:[-.2,0,-1],scale:[8.5,6,1],renderOrder:1,children:(0,b.jsx)("planeGeometry",{})}),(0,b.jsx)("mesh",{geometry:n.flagelos,material:n.materialFlagelos,frustumCulled:!1,renderOrder:2}),(0,b.jsx)("mesh",{geometry:n.capsula,material:n.materiales.cuerpo,frustumCulled:!1,renderOrder:3}),(0,b.jsx)("mesh",{geometry:n.nucleoide,material:n.materiales.nucleoide,frustumCulled:!1,renderOrder:4}),(0,b.jsx)("mesh",{geometry:n.capsula,material:n.materiales.envoltura,frustumCulled:!1,renderOrder:5}),(0,b.jsx)("group",{ref:l,children:[o,-o].map(a=>(0,b.jsx)("mesh",{position:[0,a,0],material:n.ojo,renderOrder:6,children:(0,b.jsx)("sphereGeometry",{args:[.5*j.radio,28,20]})},a))})]})}],43238);var h=a.i(51481);a.s(["f",0,function({color:a,deriva:g,centro:i,proporcion:j=1,tamano:k=.16,burbuja:l=!1}){let m=Math.ceil(h.t[(0,h.Y)(a=>a.calidad)].particulas*j),[n,o,p]=g,{geometria:q,material:r}=(0,d.useMemo)(()=>{let b=new e.ld,c=new Float32Array(3*m);for(let a=0;a<c.length;a++)c[a]=Math.abs(43758.5453*Math.sin(127.1*a+3.7))%1;return b.setAttribute("position",new e.f5(c,3)),{geometria:b,material:(0,f.q)(a,k,new e.cE(n,o,p),l)}},[m,a,k,l,n,o,p]);return(0,d.useEffect)(()=>()=>{q.dispose(),r.dispose()},[q,r]),(0,c.f)(()=>{let a=i.current;a&&r.uniforms.uCentro?.value?.set(a.x,a.y)}),(0,b.jsx)("points",{geometry:q,material:r,frustumCulled:!1,renderOrder:8})}],49254)},66601,a=>{var b=a.i(80252),c=a.i(88177),d=a.i(37482),e=a.i(75087);let f={uTiempo:d.v,uRuido:e.t,uPendiente:e.M,uPos:{value:new c.wq},uCam:{value:new c.wq},uNube:{value:0}},g=`
uniform sampler2D uRuido, uPendiente; uniform float uTiempo, uNube; uniform vec2 uPos, uCam;
const float MOCO = ${b.G.inicioMoco.toFixed(1)}, EPITELIO = ${b.G.inicioEpitelio.toFixed(1)}, FONDO = ${b.G.fondo.toFixed(1)};
float hondura(float y){ return clamp((MOCO - y) / (MOCO - EPITELIO), 0., 1.); }
// La frontera entre la luz y el moco ondula despacio.
float borde(vec2 p){ return p.y + (texture2D(uRuido, vec2(p.x * .013 + uTiempo * .004, uTiempo * .003)).r - .5) * 9.; }
float enMoco(vec2 p){ return smoothstep(MOCO + 2.5, MOCO - 3.5, borde(p)); }
float enEpitelio(float y){ return smoothstep(EPITELIO + 18., EPITELIO - 12., y); }
// Color del medio: \xe1mbar en el \xe1cido, violeta en el moco, turquesa donde el pH sube, rosado al final.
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
`,h=`
varying vec2 vMundo;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vMundo = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`;a.s(["I",0,f,"J",0,function(){return new c.Zg({transparent:!0,depthWrite:!1,blending:c.tq,uniforms:f,vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
${g}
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
  // Mol\xe9culas de amon\xedaco que suben y se apagan.
  vec2 g = vUv * 8. + vec2(sin(t * .7 + vUv.y * 5.) * .2, -t * .55), celda = floor(g);
  float azar = azar1(celda), fase = azar * 6.28 + t * 2.4;
  float mota = smoothstep(.11, .02, length(fract(g) - vec2(.3 + .4 * azar, .5 + .22 * sin(fase))));
  mota *= step(.45, azar) * (.5 + .5 * sin(fase)) * smoothstep(r, r * .6, d);
  float f = smoothstep(0., .15, uNube);
  vec3 c = (vec3(.03, .56, .37) * velo + vec3(.45, 1., .82) * mota * 1.1) * f;
  gl_FragColor = vec4(c, max(c.g, .0));
  #include <colorspace_fragment>
}`})},"K",0,function(){return new c.Zg({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:f,vertexShader:h,fragmentShader:`
${g}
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
  // Frente de licuefacci\xf3n: el gel brilla justo donde se deshace.
  float frente = activa * exp(-pow((d - r * .82) * 1.1, 2.)) * (.12 + f * 1.4);
  c += vec3(.10, .75, .55) * frente * .5;
  gl_FragColor = vec4(c * a + vec3(.05, .42, .30) * frente * gel * .2, clamp((.10 + f * .62 + cerca * .25) * a, 0., .92));
  #include <colorspace_fragment>
}`})},"M",0,()=>new c.CQ(1,1,144,72),"Q",0,function(){return new c.Zg({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:f,vertexShader:h,fragmentShader:`
${g}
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
}`})},"a",0,function(){return new c.Zg({uniforms:f,vertexShader:`
${g}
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
  float y = position.y * 66.0 + floor(uCam.y / .91667) * .91667;
  float s = position.x * 72.0;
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
  // Lo que cambia despacio se calcula por v\xe9rtice: hay cien veces menos que p\xedxeles.
  vZona = vec2(enMoco(p.xy), enEpitelio(p.y)); vMedio = medio(p.xy, vZona.x);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:`
${g}
varying vec3 vP, vN, vMedio; varying vec2 vS, vZona; varying float vH;
void main(){
  vec3 N = normalize(vN), T = normalize(cross(vec3(0., 1., 0.), N)), B = cross(N, T);
  float lejos = clamp(-vP.z / 15., 0., 1.);
  // Lo lejano se lee de un nivel m\xe1s borroso: profundidad de campo sin coste.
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
  // La nube de amon\xedaco ilumina la pared cercana.
  vec3 haciaLuz = vec3(uPos, 1.5) - vP; float d2 = dot(haciaLuz, haciaLuz);
  float punto = max(dot(N, haciaLuz / sqrt(d2)) * .6 + .4, 0.) / (1. + d2 * .012);
  c += (piel * vec3(1., .55, .7) * .35 + vec3(.01, .30, .19) * uNube) * punto;
  // El l\xedquido refracta la luz de arriba y dibuja redes que se mueven.
  if (moco < .95) {
    float red = texture2D(uRuido, vS * .03 + uTiempo * vec2(.006, .004)).a * texture2D(uRuido, vS * .041 - uTiempo * vec2(.005, .007)).a;
    c += vec3(1., .55, .16) * pow(red * 2.1, 3.) * .34 * exp(vP.y * .028) * surco * (1. - moco);
  }
  float niebla = mix(mix(.12, .74, lejos), mix(.42, .88, lejos), moco);
  c = mix(c, vMedio, niebla);
  gl_FragColor = vec4(c + (azar1(gl_FragCoord.xy) - .5) * .006, 1.);
  #include <colorspace_fragment>
}`})},"f",0,function(a){return new c.Zg({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,uniforms:{uTiempo:d.v,uRuido:e.t,uFuerza:{value:0},uAviso:{value:0},uAlto:{value:a}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
uniform sampler2D uRuido; uniform float uTiempo, uFuerza, uAviso, uAlto; varying vec2 vUv;
void main(){
  float y = vUv.y * uAlto, t = uTiempo;
  float curva = (texture2D(uRuido, vec2(.2, y * .011 - t * .02)).r - .5) * .42;
  float x = vUv.x * 2. - 1. + curva;
  // Dedos de \xe1cido que se rizan en los bordes al subir.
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
}`})},"l",0,function(a){return new c.Zg({vertexColors:a.colorPorVertice??!1,defines:{...a.vegetal&&{VEGETAL:""},...a.ambiente&&{AMBIENTE:""}},uniforms:{...f,uColor:{value:new c.Es(a.color??"#ffffff")},uSombra:{value:new c.Es(a.sombra??"#1a0b2e")},uBrillo:{value:a.brillo??1},uAmbiente:{value:new c.Es(a.ambiente??"#000000")}},vertexShader:`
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
}`,fragmentShader:`
${g}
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
}`})},"n",0,function(){return new c.Zg({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:h,fragmentShader:`
${g}
varying vec2 vMundo;
float suelo(float x){ return FONDO + 4.5 * pow(max(abs(cos(x * .314159)), .0004), .7); }
void main(){
  vec2 p = vMundo;
  float y0 = suelo(p.x), caida = clamp((suelo(p.x + .12) - suelo(p.x - .12)) / .24, -1.8, 1.8);
  float d = y0 - p.y;
  if (d < -.5) discard;
  // Las c\xe9lulas se inclinan para quedar perpendiculares a la fosita.
  float s = (p.x + caida * max(d, 0.) * .30) / 1.12, id = floor(s), x = fract(s) - .5, azar = azar1(vec2(id, 3.));
  d += (.25 - x * x) * .95 - .12;
  float alfa = smoothstep(0., .07, d);
  if (alfa < .01) discard;
  float alto = 4.9 + azar * .5, v = d / alto;
  vec2 q = vec2(s * .09, d * .08);
  float grano = texture2D(uRuido, q * 1.6).g, celda = texture2D(uRuido, vec2(s, d * .95) * .34 + azar).a;
  vec3 c = mix(vec3(.92, .40, .52), vec3(.50, .085, .22), smoothstep(0., .9, v)) * (.72 + grano * .5);
  c *= .74 + .26 * (1. - 4. * x * x) + azar * .12;
  // Gr\xe1nulos de mucina en el tercio de arriba.
  float mucina = smoothstep(.06, .16, v) * smoothstep(.50, .34, v) * smoothstep(.5, .36, abs(x));
  c = mix(c, mix(vec3(.50, .24, .66), vec3(.86, .66, .92), smoothstep(.42, .12, celda)), mucina * .7);
  // N\xfacleo basal con su nucl\xe9olo.
  vec2 n = vec2(x / .27, (v - .70 - azar * .04) / .125); float r = length(n);
  vec3 nucleo = mix(vec3(.30, .09, .52), vec3(.085, .018, .20), smoothstep(-.5, 1., n.y + n.x * .4)) * (.7 + grano * .8);
  nucleo += vec3(.5, .3, .8) * smoothstep(.3, .1, length(n - vec2(.2, .1))) * .5;
  c = mix(c, nucleo, smoothstep(1., .86, r));
  float junta = smoothstep(.40, .5, abs(x)); c = mix(c, vec3(1., .66, .74) * .62, junta * .55);
  // Membrana basal y tejido de sost\xe9n, con capilares.
  float base = smoothstep(.985, 1.02, v);
  vec2 k = p * .05;
  vec3 sosten = mix(vec3(.30, .045, .12), vec3(.62, .20, .28), texture2D(uRuido, k * vec2(.9, 1.6)).b) * (.6 + texture2D(uRuido, k).r * .5);
  // Capilares: endotelio claro y, dentro, gl\xf3bulos rojos que pasan.
  float vaso = texture2D(uRuido, k * .55 + .13).a, luzVaso = smoothstep(.155, .135, vaso);
  float globulo = texture2D(uRuido, k * 3.4 + vec2(uTiempo * .012, 0.)).a;
  vec3 sangre = mix(vec3(.72, .05, .07), vec3(.20, .008, .03), smoothstep(.12, .52, globulo)) * (.65 + .7 * smoothstep(.0, .14, .15 - vaso));
  sosten = mix(sosten, vec3(.86, .40, .48), smoothstep(.20, .165, vaso) * .7);
  sosten = mix(sosten, sangre, luzVaso);
  c = mix(c, sosten, base);
  c = mix(c, vec3(1., .72, .80) * .8, smoothstep(.03, 0., abs(v - 1.)) * .8);
  // Borde de arriba h\xfamedo y ca\xedda de luz hacia lo hondo.
  c += vec3(1., .74, .80) * exp(-d * 5.) * .75;
  c *= mix(1., .28, smoothstep(2., 13., d));
  float cerca = 1. / (1. + pow(length(p - uPos), 2.) * .05);
  c += c * cerca * .5;
  gl_FragColor = vec4(c, alfa);
  #include <colorspace_fragment>
}`})}])},1575,a=>{function b(a){let b=a+0x6d2b79f5|0,c=Math.imul(b^b>>>15,1|b);return[(((c=c+Math.imul(c^c>>>7,61|c)^c)^c>>>14)>>>0)/0x100000000,b]}let c=(a,b,c)=>Math.min(c,Math.max(b,a));a.s(["D",0,function(a){let c=0|a;return()=>{let[a,d]=b(c);return c=d,a}},"H",0,function(a,b,d){let e=(b-a)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),a+c(e,-d,d)},"S",0,function(a,b,d){let e=c((d-a)/(b-a),0,1);return e*e*(3-2*e)},"T",0,function(a){let b=Math.hypot(a.x,a.y);return b<.12?{x:0,y:0}:b>1?{x:a.x/b,y:a.y/b}:{x:a.x,y:a.y}},"_",0,c,"b",0,b,"e",0,(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),"w",0,(a,b,c)=>a+(b-a)*c,"z",0,1/60])},80252,a=>{var b=a.i(1575);let c={mitadAncho:15,inicioMoco:-60,inicioEpitelio:-168,fondo:-190,radio:.9,velocidad:5.8,anclajesNecesarios:3,alcanceReceptor:3},d=[{x:0,y:-4},{x:0,y:c.inicioMoco+3},{x:0,y:-114},{x:0,y:c.inicioEpitelio+2}],e=[0,1,3],f={luz:0,moco:1,epitelio:2};function g(a){return c.fondo+4.5*Math.abs(Math.cos(a*Math.PI/10))**.7}function h(a,c){let d=(c*b.z/a.periodo+a.desfase)%1;return d<.68?0:(0,b.S)(.68,.73,d)*(1-(0,b.S)(.94,1,d))}function i(a,c){let d=(c*b.z/a.periodo+a.desfase)%1;return d<.5||d>.72?0:(d-.5)/.22}function j(a,c){return c.y>a.arriba||c.y<a.abajo?0:1-(0,b.S)(.6*a.mitad,1.35*a.mitad,Math.abs(c.x-a.x))}function k(a){return a>c.inicioMoco?"luz":a>c.inicioEpitelio?"moco":"epitelio"}function l(a,d,e){let f=(0,b._)((c.inicioMoco-d.y)/(c.inicioMoco-c.inicioEpitelio),0,1),g=(0,b.w)(1.8,6.8,f);for(let c of a.canales){let a=j(c,d)*h(c,e);a>0&&(g=(0,b.w)(g,1.4,a))}return g}function m(a){if("epitelio"===a.zona){let b=a.nivel.receptores.find(b=>b.id===a.receptorCerca);return b?b.lewisB?"adhierete":"otro_receptor":"busca_receptor"}let{pos:b,nivel:c}=a;return a.urea<12&&a.phMedio<6?"busca_urea":c.canales.some(c=>Math.abs(b.x-c.x)<c.mitad+2.2&&b.y<c.arriba+3&&b.y>c.abajo-1&&h(c,a.tic)+i(c,a.tic)>.15)&&a.nube<.6?"espera":"moco"===a.zona?a.fluidez<.6?"ablanda":"avanza":a.phLocal<4?"protegete":"baja"}a.s(["B",0,h,"F",0,function(a,f=0){let h=function(a){let d=(0,b.D)(a),e=c.mitadAncho-2,f=[],h=0;for(let a=-14;a>c.inicioEpitelio+6;a-=11)f.push({id:h++,x:(2*d()-1)*e,y:a-3*d()});let i=[];for(let a=0;a<6;a++){let b=a%2==0?-1:1;i.push({id:a,x:b*(2.5+8*d()),y:-15-7*a-2*d(),r:2.1+1.5*d()})}let j=[];return[[-76,-104],[-98,-128],[-122,-150],[-140,-166]].forEach(([a,b],c)=>{let e=c%2==0?-6.5:6.5;for(let[f,g]of[[0,-4.2],[1,4.6]])j.push({id:2*c+f,x:e+g+(d()-.5)*1.6,mitad:1.5,arriba:a,abajo:b,periodo:4.4+1.2*d(),desfase:.5*f+.2*d()})}),{canales:j,ureas:f,receptores:[!0,!1,!0,!0,!1,!0].map((a,b)=>{let c=-12.5+5*b;return{id:b,x:c,y:g(c)+.4,lewisB:a}}),alimento:i}}(a),i=e[f],j=d[i],m=l(h,j,0);return{nivel:h,tic:0,azar:0|a,terminado:!1,pos:j,rumbo:-Math.PI/2,impulso:0,integridad:100,urea:70,nube:0,ureasaActiva:!1,phMedio:m,phLocal:m,fluidez:1,zona:k(j.y),tramo:f,control:i,proteccion:2,ureasTomadas:new Set,anclados:[],receptorCerca:null,progresoAnclaje:0,atascado:0,accionPrevia:!1,resumen:{ureaGastada:0,lisis:0,intentosCanalCerrado:0,receptoresIncorrectos:0}}},"G",0,c,"N",0,6,"P",0,function(a,e){if(a.terminado)return{estado:a,eventos:[]};let i=[],{nivel:m}=a,n=a.tic+1,o=e.accion&&!a.accionPrevia,p={...a.resumen},q=m.receptores.filter(d=>!a.anclados.includes(d.id)&&(0,b.e)(d,a.pos)<c.alcanceReceptor).sort((c,d)=>(0,b.e)(c,a.pos)-(0,b.e)(d,a.pos))[0]??null,r=0,s=a.anclados,t=null!==q&&e.accion;q&&t&&(q.lewisB?(r=(a.receptorCerca===q.id?a.progresoAnclaje:0)+b.z/1.1)>=1&&(s=[...s,q.id],r=0,i.push({tipo:"anclaje",id:q.id,total:s.length})):o&&(p.receptoresIncorrectos++,i.push({tipo:"receptor_incorrecto",id:q.id})));let u=l(m,a.pos,n),v=u<6,w=e.accion&&null===q,x=w&&v&&a.urea>0;o&&w&&(v?a.urea>0&&i.push({tipo:"ureasa"}):(p.intentosCanalCerrado++,i.push({tipo:"canal_cerrado"})));let y=a.urea;if(x){let a=Math.min(y,17*b.z);y-=a,p.ureaGastada+=a,y<=0&&i.push({tipo:"urea_agotada"})}else y<30&&(y+=3*b.z);let z=(0,b._)(a.nube+(x?2.6:-.5)*b.z,0,1),A=(0,b.w)(u,7.2,.9*z),B=k(a.pos.y),C="luz"===B?1:(0,b.S)(3.2,4.8,A),D=t?{x:0,y:0}:(0,b.T)(e),E=Math.hypot(D.x,D.y),F=E>0?(0,b.H)(a.rumbo,Math.atan2(D.y,D.x),9*b.z):a.rumbo,G=(0,b.w)(.06,1,C),H=c.velocidad*E*G,I=t?{x:0,y:0}:function(a,d,e){let f=e*b.z;if(d.y>c.inicioMoco)return{x:2.1*Math.sin(.55*f+.07*d.y),y:.4*Math.cos(.4*f)};let g=d.y>c.inicioEpitelio?.75:.35;for(let b of a.canales)g+=j(b,d)*h(b,e)*5.5;return{x:0,y:g}}(m,a.pos,n),J=a.pos.x+(Math.cos(F)*H+I.x)*b.z,K=a.pos.y+(Math.sin(F)*H+I.y)*b.z;for(let a of m.alimento){let b=Math.hypot(J-a.x,K-a.y),d=a.r+c.radio;if(b<d){let c=d/(b||1);J=a.x+(J-a.x)*c,K=a.y+(K-a.y)*c}}let L=c.mitadAncho-c.radio;J=(0,b._)(J,-L,L),K=(0,b._)(K,g(J)+c.radio,0);let M={x:J,y:K},N=E>.5&&C<.35&&"luz"!==B?a.atascado+b.z:0;a.atascado<1.2&&N>=1.2&&i.push({tipo:"atrapado"});let O=a.ureasTomadas;for(let a of m.ureas)!O.has(a.id)&&(0,b.e)(a,M)<c.radio+1.1&&(O=new Set(O).add(a.id),y=Math.min(100,y+24),i.push({tipo:"urea_recogida",id:a.id}));let P=a.integridad,Q=Math.max(0,a.proteccion-b.z);0===Q&&(A<4?P-=(4-A)*5*b.z:A>5&&(P=Math.min(100,P+3*b.z)));let R=m.canales.some(a=>j(a,M)*h(a,n)>.5),S=m.canales.some(b=>j(b,a.pos)*h(b,a.tic)>.5);R&&!S&&i.push({tipo:"canal_acido"});let T=a.control;for(;T+1<d.length&&M.y<=d[T+1].y;)T++;let U=z;P<=0&&(i.push({tipo:"lisis",causa:B}),p.lisis++,P=100,y=Math.max(y,60),M=d[T],U=0,Q=2.5);let V=k(M.y);V!==a.zona&&i.push({tipo:"zona",zona:V});let W=Math.max(a.tramo,f[V]);W>a.tramo&&i.push({tipo:"tramo_superado",tramo:a.tramo});let X=s.length>=c.anclajesNecesarios;X&&i.push({tipo:"tramo_superado",tramo:W},{tipo:"victoria"});let[,Y]=(0,b.b)(a.azar);return{estado:{nivel:m,tic:n,azar:Y,terminado:X,pos:M,rumbo:F,impulso:E*(0,b.w)(.35,1,C),integridad:P,urea:y,nube:U,ureasaActiva:x,phMedio:u,phLocal:A,fluidez:C,zona:V,tramo:W,control:T,proteccion:Q,ureasTomadas:O,anclados:s,receptorCerca:q?.id??null,progresoAnclaje:r,atascado:N,accionPrevia:e.accion,resumen:p},eventos:i}},"R",0,i,"T",0,function(a){let{pos:d,nivel:e}=a,f=a=>[...a].sort((a,c)=>(0,b.e)(a,d)-(0,b.e)(c,d))[0]??null;if("epitelio"===a.zona){let g=f(e.receptores.filter(b=>b.lewisB&&!a.anclados.includes(b.id)));return g&&(0,b.e)(g,d)>c.alcanceReceptor?g:null}if("busca_urea"===m(a)){let c=f(e.ureas.filter(b=>!a.ureasTomadas.has(b.id)));if(c&&26>(0,b.e)(c,d))return c}return{x:.6*d.x,y:d.y-20}},"X",0,m,"m",0,g])}]);})()