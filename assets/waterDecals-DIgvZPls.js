import{Gn as e,St as t,X as n,Xn as r,Z as i,c as a,h as o,j as s,yr as c}from"./three.core-CS1JH7kF.js";var l=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iD;
attribute vec4 iE;
uniform float uTime;
varying vec2 vUv;
varying vec4 vCol;
varying vec3 vPar;
varying vec2 vWp;
void main() {
  float age = uTime - iA.w;
  float t = age / max(iC.w, 1e-3);
  vCol = vec4(0.0);
  vUv = vec2(0.0);
  vPar = vec3(0.0);
  vWp = vec2(0.0);
  if (t < 0.0 || t >= 1.0 || iD.a <= 0.0) { gl_Position = vec4(0.0, 0.0, -2.0, 1.0); return; }
  float od = (1.0 - exp(-0.9 * age)) / 0.9;
  vec2 c = iA.xz + iB.xy * od + iB.zw * age;
  float L = iC.y + iE.x * age, Wd = iC.z + iE.y * age;
  float ca = cos(iC.x), sa = sin(iC.x);
  vec2 lp = vec2(position.x * Wd, position.y * L);
  vec2 wp = c + vec2(lp.x * ca + lp.y * sa, -lp.x * sa + lp.y * ca);
  vUv = position.xy;
  vCol = iD;
  vPar = vec3(t, iE.z, iE.w);
  vWp = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp.x, iA.y, wp.y, 1.0);
}`,u=`
uniform vec3 uLight;
varying vec2 vUv;
varying vec4 vCol;
varying vec3 vPar;
varying vec2 vWp;
float tdH21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float tdVn(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(tdH21(i), tdH21(i + vec2(1.0, 0.0)), u.x), mix(tdH21(i + vec2(0.0, 1.0)), tdH21(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
  if (vCol.a <= 0.0) discard;
  float t = vPar.x, type = vPar.y, sd = vPar.z;
  float r = length(vUv);
  if (r > 1.0) discard;
  float a = 0.0;
  vec3 col = vCol.rgb;
  if (type < 0.5) {
    // 泡沫：一塊一塊的泡泡，越老越碎
    float n = tdVn(vWp * 3.1 + sd * 17.0) * 0.6 + tdVn(vWp * 7.7 - sd * 9.0) * 0.4;
    float m = 1.0 - smoothstep(0.4, 1.0, r);
    float thr = mix(0.4, 0.76, t);
    a = m * smoothstep(thr, thr + 0.16, n * 0.72 + (1.0 - r) * 0.36);
    a *= smoothstep(0.0, 0.04, t) * pow(1.0 - t, 1.2);
  } else if (type < 1.5) {
    // 漣漪：一圈，越來越細
    float w = mix(0.16, 0.05, t);
    float band = 1.0 - smoothstep(0.0, w, abs(r - 0.8));
    float n = tdVn(vWp * 4.0 + sd * 13.0);
    a = band * (0.55 + 0.45 * n) * smoothstep(0.0, 0.06, t) * (1.0 - t) * (1.0 - t);
  } else if (type < 2.5) {
    // V 字浪的一段：中間一條亮的浪頭、兩邊碎的白沫；頭尾收掉
    float along = abs(vUv.y), across = abs(vUv.x);
    float end = 1.0 - smoothstep(0.5, 1.0, along);
    float n = tdVn(vWp * 3.7 + sd * 11.0) * 0.6 + tdVn(vWp * 9.1 + sd * 5.0) * 0.4;
    float crest = (1.0 - smoothstep(0.0, mix(0.32, 0.18, t), across)) * (0.65 + 0.35 * n);
    float foam = smoothstep(mix(0.42, 0.72, t), mix(0.6, 0.88, t), n) * (1.0 - smoothstep(0.3, 1.0, across));
    a = end * max(crest * (1.0 - 0.5 * t), foam * 0.85);
    a *= smoothstep(0.0, 0.05, t) * pow(1.0 - t, 1.3);
  } else {
    // 泥沙：褐色的雲，邊緣不規則、裡面濃淡不一
    float n = tdVn(vWp * 0.9 + sd * 7.0) * 0.55 + tdVn(vWp * 2.3 - sd * 3.0) * 0.3 + tdVn(vWp * 5.3) * 0.15;
    float m = 1.0 - smoothstep(0.2, 1.0, r + (n - 0.5) * 0.6);
    a = m * (0.5 + 0.5 * n) * smoothstep(0.0, 0.05, t) * pow(1.0 - t, 0.9);
    col *= 0.8 + 0.4 * n;
  }
  a *= vCol.a;
  if (a < 0.004) discard;
  gl_FragColor = vec4(col * uLight, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,d=class{mesh;max;geo;attrs;A;B;C;D;E;mat;head=0;lo=1/0;hi=-1/0;wrote=0;alive=[0,0,0,0];countT=0;constructor(d){this.max=d;let f=this.geo=new i;f.setAttribute(`position`,new a(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]);let p=()=>{let e=new Float32Array(d*4);return[e,new n(e,4).setUsage(s)]},[m,h]=p(),[g,_]=p(),[v,y]=p(),[b,x]=p(),[S,C]=p();this.A=m,this.B=g,this.C=v,this.D=b,this.E=S;for(let e=0;e<d;e++)m[e*4+3]=-1e6,v[e*4+3]=1;f.setAttribute(`iA`,h),f.setAttribute(`iB`,_),f.setAttribute(`iC`,y),f.setAttribute(`iD`,x),f.setAttribute(`iE`,C),this.attrs=[h,_,y,x,C],f.instanceCount=d,f.boundingSphere=new r(new c,1e9),this.mat=new e({vertexShader:l,fragmentShader:u,uniforms:{uTime:{value:0},uLight:{value:new o(1,1,1)}},transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.mesh=new t(f,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.name=`fx-water-decals`}spawn(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v){let y=this.head;this.head=(y+1)%this.max;let b=y*4,x=this.A,S=this.B,C=this.C,w=this.D,T=this.E;x[b]=t,x[b+1]=n,x[b+2]=r,x[b+3]=e,S[b]=p,S[b+1]=m,S[b+2]=h,S[b+3]=g,C[b]=i,C[b+1]=a,C[b+2]=o,C[b+3]=s,w[b]=l,w[b+1]=u,w[b+2]=d,w[b+3]=f,T[b]=_,T[b+1]=v,T[b+2]=c,T[b+3]=Math.random()*10,y<this.lo&&(this.lo=y),y>this.hi&&(this.hi=y),this.wrote++}update(e,t,n){if(this.mat.uniforms.uTime.value=e,this.mat.uniforms.uLight.value.copy(t),this.wrote>0){let e=this.wrote>=this.max;for(let t of this.attrs)t.clearUpdateRanges(),e?t.addUpdateRange(0,this.max*4):t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0;this.wrote=0,this.lo=1/0,this.hi=-1/0}if(this.countT-=n,this.countT<=0){this.countT=.25,this.alive.fill(0);for(let t=0;t<this.max;t++){let n=t*4;e-this.A[n+3]<this.C[n+3]&&this.alive[this.E[n+2]|0]++}}}clear(){for(let e=0;e<this.max;e++)this.A[e*4+3]=-1e6;this.wrote=this.max}dispose(){this.geo.dispose(),this.mat.dispose()}};export{d as t};