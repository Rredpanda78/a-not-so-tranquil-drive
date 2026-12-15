import{B as e,Bt as t,Cr as n,Ft as r,Gn as i,It as a,K as o,Lt as s,O as c,Rt as l,St as u,Wn as d,Zn as f,br as p,c as m,h,k as g,l as _,lt as v,mr as y,p as b,q as x,vr as S,xt as C,yr as w}from"./three.core-CS1JH7kF.js";import{t as T}from"./three.module-C0QNxrZS.js";import{C as ee,E as te,S as ne,a as E,b as re,c as ie,f as D,i as ae,l as oe,m as se,n as ce,o as le,r as ue,s as de,t as fe,u as pe,v as me,w as he,x as ge,y as _e}from"./fog-92lcjc76.js";var O={uMoon:{value:new w(0,-1,0)},uSunCol:{value:new h(1,.95,.85)},uSunK:{value:1},uMoonK:{value:0},uStars:{value:0},uCloud:{value:.3},uMist:{value:0},uCam:{value:new w},uCloudLit:{value:new h(1,1,1)},uCloudShade:{value:new h(.7,.72,.8)},uTime:{value:0},uNear3d:{value:0}},k=`
  varying vec3 vDir;
  void main() {
    vDir = normalize( position );
    vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
    gl_Position = p.xyww;
  }
`,ve=`
  ${fe}
  ${ce}
  ${me}
  uniform vec4 tdFogH;
  uniform vec3 uMoon, uSunCol, uCloudLit, uCloudShade, uCam;
  uniform float uSunK, uMoonK, uStars, uCloud, uTime, uMist, uNear3d;
  varying vec3 vDir;
  float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
  float h31( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
  float vnoise( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    vec2 u = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), u.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), u.x ), u.y );
  }
  float fbm( vec2 p ) {
    float s = 0.0, a = 0.5;
    for ( int i = 0; i < 5; i ++ ) { s += a * vnoise( p ); p = p * 2.07 + 13.1; a *= 0.5; }
    return s;
  }
  void main() {
    vec3 d = normalize( vDir );
    float y = d.y;
    // 星星用的立方體投影（像素大小的導數要在分支外面算）
    vec3 ad = abs( d );
    vec2 fu; float fc;
    if ( ad.x > ad.y && ad.x > ad.z ) { fu = d.yz / ad.x; fc = d.x > 0.0 ? 1.0 : 2.0; }
    else if ( ad.y > ad.z ) { fu = d.xz / ad.y; fc = d.y > 0.0 ? 3.0 : 4.0; }
    else { fu = d.xy / ad.z; fc = d.z > 0.0 ? 5.0 : 6.0; }
    vec2 fuW = fwidth( fu );
    float fuPx = max( fuW.x, fuW.y );
    float h = max( y, 0.0 );
    vec3 hz = hazeColor( vec3( d.x, max( y, 0.0 ), d.z ) );
    vec3 c = mix( hz, tdFogTop, pow( h, 0.55 ) * 0.9 );
    // 雲：整個世界共用的那一片（clouds.ts）。從鏡頭沿視線打到雲底的平面，那裡有多厚就畫多厚；
    // 地上的雲影查的是同一片，所以天上看到的雲跟地上的影子對得起來、一起飄
    float occ = 0.0;
    // 立體的雲開著（clouds3d.ts）：很高的地方（約 7 km）一層淡淡的卷雲，拉長的絲，晴天、少雲的時候才有（積雲後面多一層遠近）
    if ( uNear3d > 0.0 && y > 0.02 && tdCloudA.x < 0.75 ) {
      vec2 pc = uCam.xz + d.xz * ( 7000.0 / y );
      vec2 qc = vec2( pc.x * 0.8 + pc.y * 0.6, pc.y * 0.8 - pc.x * 0.6 ) + tdCloudB.xy * 1.6;
      qc *= vec2( 1.0 / 26000.0, 1.0 / 7000.0 );
      float ci = texture2D( tdCloudTex, qc + vec2( 0.31, 0.77 ) ).g * 0.75 + texture2D( tdCloudTex, qc * vec2( 1.0, 4.0 ) + vec2( 0.6, 0.1 ) ).r * 0.25;
      float cir = smoothstep( 0.74, 0.92, ci ) * ( 1.0 - smoothstep( 0.4, 0.75, tdCloudA.x ) ) * smoothstep( 0.08, 0.4, y ) * ( 1.0 - uMist );
      vec3 cirC = uCloudLit + tdFogGlow * pow( max( dot( d, tdFogSun ), 0.0 ), 4.0 );
      c = mix( c, cirC, cir * 0.2 );
    }
    if ( y > 0.004 && tdCloudA.x > 0.01 ) {
      float t = max( tdCloudA.y - uCam.y, 120.0 ) / y;
      vec2 p = uCam.xz + d.xz * t;
      float n = tdCloudField( p );
      // 邊緣的細節（同一張圖縮小來用）
      vec2 q = ( p + tdCloudB.xy ) * tdCloudA.z;
      float det = texture2D( tdCloudTex, q * 4.0 + vec2( 0.5, 0.2 ) ).g * 0.65 + texture2D( tdCloudTex, q * 11.0 ).r * 0.35;
      float edge = 1.0 - tdCloudA.x;
      float dens = smoothstep( edge - 0.06, edge + 0.16, n + ( det - 0.5 ) * 0.13 );
      // 朝太陽那一側亮、背光那一側與厚的地方暗
      float n2 = tdCloudField( p + normalize( tdFogSun.xz + 1e-4 ) * 240.0 );
      float lit = clamp( 0.62 + ( n - n2 ) * 5.0, 0.0, 1.0 );
      vec3 cc = mix( uCloudShade, uCloudLit, lit );
      cc = mix( cc, uCloudShade * 0.86, smoothstep( 0.55, 1.0, dens ) * 0.4 * ( 1.0 - lit ) );
      float s = max( dot( d, tdFogSun ), 0.0 );
      cc += tdFogGlow * pow( s, 6.0 ) * ( 1.4 - dens ) * 1.2;
      // 立體的雲開著（clouds3d.ts）、陰天：外圈的雲跟立體的雲一樣灰（不然地平線上一條白的）
      if ( uNear3d > 0.0 ) cc = mix( cc, uCloudShade * 1.1, smoothstep( 0.55, 0.9, tdCloudA.x ) * 0.5 );
      // 遠的雲融進地平線的霧色
      float far = smoothstep( 7000.0, 38000.0, t );
      cc = mix( cc, hz, clamp( far * 0.8 + ( 1.0 - smoothstep( 0.0, 0.3, y ) ) * 0.35, 0.0, 1.0 ) );
      float a = dens * smoothstep( 0.004, 0.06, y ) * ( 1.0 - far * 0.45 ) * ( 1.0 - uMist );
      // 近處交給立體的雲（clouds3d.ts）：它在外圈縮小消失的那一段，這裡淡進來。
      // 陰天、下雨留著大部分（立體的雲後面高一層的雲：縫裡看到的是灰的雲，不是一塊一塊藍天）
      if ( uNear3d > 0.0 ) a *= mix( smoothstep( uNear3d * 0.7, uNear3d * 0.95, length( p - uCam.xz ) ), 1.0, smoothstep( 0.55, 0.9, tdCloudA.x ) * 0.85 );
      c = mix( c, cc, a );
      occ = a;
    }
    // 太陽
    float sd = dot( d, tdFogSun );
    float disc = smoothstep( 0.99955, 0.99975, sd );
    c += uSunCol * uSunK * ( disc * 14.0 + pow( max( sd, 0.0 ), 800.0 ) * 1.2 + pow( max( sd, 0.0 ), 120.0 ) * 0.5 ) * ( 1.0 - occ * 0.9 );
    // 月亮
    float md = dot( d, uMoon );
    float mdisc = smoothstep( 0.99935, 0.99952, md );
    float mare = vnoise( d.xz * 380.0 ) * 0.25;
    c = mix( c, vec3( 0.9, 0.93, 1.0 ) * ( 0.85 - mare ) * 1.6, mdisc * uMoonK * ( 1.0 - occ * 0.85 ) );
    c += vec3( 0.5, 0.6, 0.9 ) * uMoonK * pow( max( md, 0.0 ), 200.0 ) * 0.25 * ( 1.0 - occ * 0.6 );
    // 星星與銀河（12-09）：晴天的晚上滿天的星星＋一條淡淡的銀河；雲擋住的地方沒有、靠地平線淡掉
    if ( uStars > 0.01 && y > 0.0 ) {
      float sk = uStars * ( 1.0 - occ ) * smoothstep( 0.0, 0.22, y );
      // 銀河：斜斜跨過天空的一條（大圓），中間亮、兩邊淡，一團一團的，中間一條暗的塵帶
      vec3 nB = vec3( 0.42, 0.38, -0.82 );
      vec3 t1 = normalize( cross( nB, vec3( 0.0, 1.0, 0.0 ) ) ), t2 = cross( nB, t1 );
      float bd = dot( d, nB );
      vec2 bq = vec2( dot( d, t1 ), dot( d, t2 ) );
      float cloudy = fbm( bq * 3.2 + bd * 6.0 + 7.3 );
      float band = exp( - bd * bd / 0.026 ) * ( 0.45 + 0.9 * cloudy );
      band *= 1.0 - 0.55 * exp( - ( bd - 0.025 ) * ( bd - 0.025 ) / 0.0011 ) * smoothstep( 0.4, 0.7, fbm( bq * 7.0 + 3.1 ) );
      // 一邊（銀心那一側）亮一點
      band *= 0.6 + 0.6 * smoothstep( -0.6, 0.9, bq.x );
      c += vec3( 0.42, 0.44, 0.62 ) * band * 0.06 * sk;
      // 星星：方向投影到立方體的六個面、每個面一張格子，每格最多一顆（位置在格子裡隨機）。
      // 大小照像素算（一兩個像素），遠近、解析度都一樣清楚、鏡頭動也不會一閃一閃消失；兩層：很多淡的、少數亮的。銀河裡多一點
      for ( int L = 0; L < 2; L ++ ) {
        float N = L == 0 ? 45.0 : 16.0;
        float th = L == 0 ? 0.9 - band * 0.12 : 0.9;
        vec2 g = fu * N;
        float px = fuPx * N;
        if ( px > 0.5 ) continue;
        vec2 id = floor( g );
        float hs = h21( id + fc * 37.1 + float( L ) * 91.7 );
        if ( hs < th ) continue;
        vec2 o = vec2( h21( id * 1.31 + fc ), h21( id * 0.77 + fc * 5.3 ) ) * 0.8 + 0.1;
        float r = length( fract( g ) - o ) / px;
        float b = ( hs - th ) / ( 1.0 - th );
        float tw = 0.75 + 0.25 * sin( uTime * ( 1.0 + hs * 4.0 ) + hs * 50.0 );
        // r：到星星中心幾個像素
        float s = L == 0 ? ( 1.0 - smoothstep( 0.2, 1.1, r ) ) * ( 0.12 + 0.5 * b * b * b ) : ( 1.0 - smoothstep( 0.3, 1.6, r ) ) * ( 0.7 + 1.8 * b * b ) + exp( - r * 0.9 ) * 0.05 * b;
        c += mix( vec3( 0.75, 0.82, 1.0 ), vec3( 1.0, 0.9, 0.75 ), fract( hs * 17.0 ) ) * s * tw * sk;
      }
    }
    // 清晨谷地的霧（fog.ts 的 fogM）：鏡頭在霧裡的時候，天空靠地平線那一段也被同一層霧蓋住
    // （沿視線往上到無限遠的解析積分），跟遠處完全霧掉的地形是同一個顏色、接得起來；鏡頭在霧上面就沒有
    if ( tdFogM.x > 0.0 ) {
      float mt = y > 0.003 ? tdFogM.x * ( - tdMistF( uCam.y, tdMistTop( uCam.xz ) ) ) / y : 1e3;
      vec3 mistC = hz * 1.08 + vec3( dot( hz, vec3( 0.3, 0.55, 0.15 ) ) * 0.2 ) + tdFogGlow * 0.3;
      c = mix( c, mix( hz, mistC, tdFogH.w ), 1.0 - exp( - mt ) );
    }
    // 起霧：整片天空收進霧色，越靠地平線越完全（遠山與雲都看不見）
    // 霧天的天空：上面稍微亮一點的平平的霧色（沒有雲紋）
    c = mix( c, mix( hz, hz * 1.06 + 0.02, smoothstep( 0.0, 0.8, y ) ), uMist );
    gl_FragColor = vec4( c, 1.0 );
  }
`;function A(e){let t=new i({vertexShader:k,fragmentShader:ve,uniforms:{...O,tdFogSun:{value:oe},tdFogWarm:{value:D},tdFogCool:{value:E},tdFogTop:{value:pe},tdFogGlow:{value:le},tdFogB:{value:ae},tdFogH:{value:de},tdFogM:{value:ie},...te()},side:1,depthWrite:!1,depthTest:!0,fog:!1}),n=new u(new f(e,48,24),t);return n.frustumCulled=!1,n.renderOrder=-10,n.name=`sky`,n}var j={uAirK:{value:0},uAirCol:{value:new h(1,.9,.75)},uAirSun:{value:new w(0,1,0)},uAirP:{value:new p(150,0,70,.45)},uAirM:{value:0},uAirL:{value:new S(1e5,1)}},ye={k:1,low:4.5},M=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,N=`
  uniform sampler2D tDepth;
  uniform sampler2DShadow tShadow;
  uniform mat4 uInvPV, uShadowM;
  uniform vec3 uCam, uAirSun;
  uniform vec4 uAirP;
  uniform float uAirM;
  uniform vec2 uAirL;
  varying vec2 vUv;
  ${me}
  ${ce}
  void main() {
    float z = texture2D( tDepth, vUv ).x;
    vec4 h = uInvPV * vec4( vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0 );
    vec3 v = h.xyz / h.w - uCam;
    float dist = length( v );
    vec3 dir = v / max( dist, 1e-3 );
    float tMax = min( dist, uAirP.x );
    // 每個像素起點錯開一點（之後模糊掉），步數少也不會一圈一圈的
    float jit = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    float lit = 0.0, all = 0.0, cl = 1.0;
    // 清晨谷地的霧：霧頂的高度在這段視線上差不多，查一次（中點）
    float mTop = tdMistTop( uCam.xz + dir.xz * tMax * 0.5 );
    // 12-09 太陽低：近處的空氣算重一點（消光長度 uAirL.x）、步子在近處密一點（t ∝ u^uAirL.y）——
    // 鏡頭附近幾棵樹的影子在一兩百公尺長的視線裡只佔一點點，平均下來就看不出光束；中午 uAirL = (很長, 1) = 原本的等距平均
    for ( int i = 0; i < STEPS; i ++ ) {
      float u = ( float( i ) + 0.02 + 0.96 * jit ) / float( STEPS );
      float t = tMax * pow( u, uAirL.y );
      float dt = tMax * uAirL.y * pow( u, uAirL.y - 1.0 ) / float( STEPS ) * exp( - t / uAirL.x );
      vec3 p = uCam + dir * t;
      vec4 sc = uShadowM * vec4( p, 1.0 );
      float s = 1.0;
      if ( sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0 ) s = texture( tShadow, vec3( sc.xy, sc.z ) );
      // 雲很大一片：每四步查一次就夠
      if ( i % 4 == 0 ) cl = tdCloudShade( p );
      float dens = exp( - max( p.y - uAirP.y, 0.0 ) / uAirP.z );
      if ( uAirM > 0.0 ) dens += uAirM * 1.6 * tdMistAt( p.y, mTop );
      lit += s * cl * dens * dt;
      all += dens * dt;
    }
    // 整段（uAirP.x 那麼長）都照得到、濃度 1 = 1
    float k = 1.0 / ( uAirL.x * ( 1.0 - exp( - uAirP.x / uAirL.x ) ) );
    // 朝太陽看最亮（Henyey-Greenstein，g = 0.6，正對太陽 = 1），側面、背面留一點
    float cs = dot( dir, uAirSun );
    float ph = 0.16 + 0.84 * 0.064 / pow( max( 1.36 - 1.2 * cs, 0.16 ), 1.5 );
    gl_FragColor = vec4( vec3( ( lit - uAirP.w * all ) * k * ph ), 1.0 );
  }
`,be=class{mat;a=null;b=null;constructor(e,t){this.mat=new i({vertexShader:M,fragmentShader:N,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{STEPS:t},uniforms:{tDepth:{value:e},tShadow:{value:null},uInvPV:{value:new C},uShadowM:{value:new C},uCam:{value:new w},uAirSun:j.uAirSun,uAirP:j.uAirP,uAirM:j.uAirM,uAirL:j.uAirL,tdFogM:{value:ie},...te()}})}render(e,t,r,i,a,s,c){let l=r.shadow.map?r.shadow.map.depthTexture:null;if(j.uAirK.value<.004||!l||!r.castShadow||e.shadowMap.type!==1)return null;let u=Math.max(2,i>>1),d=Math.max(2,a>>1);if(!this.a||!this.b||this.a.width!==u||this.a.height!==d){this.a?.dispose(),this.b?.dispose();let e={type:o,depthBuffer:!1};this.a=new n(u,d,e),this.b=new n(u,d,e),this.a.texture.name=`td-air`}let f=this.mat.uniforms,p=t;return f.uInvPV.value.multiplyMatrices(p.matrixWorld,p.projectionMatrixInverse),f.uShadowM.value.copy(r.shadow.matrix),f.uCam.value.setFromMatrixPosition(p.matrixWorld),f.tShadow.value=l,s(this.mat,this.a),c.uniforms.tSrc.value=this.a.texture,c.uniforms.uDir.value.set(1.3/u,0),s(c,this.b),c.uniforms.tSrc.value=this.b.texture,c.uniforms.uDir.value.set(0,1.3/d),s(c,this.a),this.a.texture}dispose(){this.a?.dispose(),this.b?.dispose(),this.mat.dispose()}},P={uExposure:{value:1},uSat:{value:1},uWarm:{value:1},uBloomK:{value:.5},uVignette:{value:.16},uSunUv:{value:new w},uShaft:{value:new h(1,.8,.6)},uShTint:{value:new w},uHiTint:{value:new w},uAspect:{value:1.78},uStreak:{value:0},uMidSat:{value:-.16},uContrast:{value:0}},F={tRefl:{value:null},uReflM:{value:new C},uReflK:{value:0}},xe=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,Se=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    // 4 個取樣平均（縮小時不閃）
    vec3 c = texture2D( tSrc, vUv + uTexel * vec2( -1.0, -1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, -1.0 ) ).rgb
      + texture2D( tSrc, vUv + uTexel * vec2( -1.0, 1.0 ) ).rgb + texture2D( tSrc, vUv + uTexel * vec2( 1.0, 1.0 ) ).rgb;
    c *= 0.25;
    float l = max( c.r, max( c.g, c.b ) );
    c *= smoothstep( 0.9, 2.2, l );
    gl_FragColor = vec4( min( c, vec3( 30.0 ) ), 1.0 );
  }
`,Ce=`
  uniform sampler2D tSrc;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D( tSrc, vUv ).rgb * 0.227;
    c += ( texture2D( tSrc, vUv + uDir * 1.385 ).rgb + texture2D( tSrc, vUv - uDir * 1.385 ).rgb ) * 0.316;
    c += ( texture2D( tSrc, vUv + uDir * 3.231 ).rgb + texture2D( tSrc, vUv - uDir * 3.231 ).rgb ) * 0.07;
    gl_FragColor = vec4( c, 1.0 );
  }
`,we=`
  uniform sampler2D tColor, tBloom1, tBloom2, tBloom3;
  uniform float uExposure, uSat, uWarm, uBloomK, uVignette, uHasBloom, uAspect;
  uniform vec3 uSunUv, uShaft, uShTint, uHiTint;
  uniform float uStreak, uMidSat, uContrast;
  uniform sampler2D tAir;
  uniform float uAirOn, uAirK;
  uniform vec3 uAirCol;
  uniform vec2 uGrain;
  varying vec2 vUv;
  // Khronos PBR Neutral
  vec3 neutral( vec3 color ) {
    const float startCompression = 0.8 - 0.04;
    const float desaturation = 0.15;
    float x = min( color.r, min( color.g, color.b ) );
    float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
    color -= offset;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < startCompression ) return color;
    float d = 1.0 - startCompression;
    float newPeak = 1.0 - d * d / ( peak + d - startCompression );
    color *= newPeak / peak;
    float g = 1.0 - 1.0 / ( desaturation * ( peak - newPeak ) + 1.0 );
    return mix( color, vec3( newPeak ), g );
  }
  vec3 toSRGB( vec3 c ) {
    return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) );
  }
  void main() {
    vec3 c = texture2D( tColor, vUv ).rgb;
    if ( uHasBloom > 0.5 ) {
      c += ( texture2D( tBloom1, vUv ).rgb * 0.55 + texture2D( tBloom2, vUv ).rgb * 0.5 + texture2D( tBloom3, vUv ).rgb * 0.7 ) * uBloomK;
      // 雨後的夜晚：燈、招牌、窗戶的光在濕的地面上往下拖長（從上面的像素取泛光）
      if ( uStreak > 0.01 ) {
        vec3 sk = vec3( 0.0 );
        float sw = 1.0;
        for ( int i = 1; i <= 7; i ++ ) {
          sw *= 0.78;
          sk += texture2D( tBloom1, vUv + vec2( 0.0, float( i ) * 0.014 ) ).rgb * sw;
        }
        c += sk * uStreak * 0.34;
      }
      // 光束：朝太陽的方向在泛光緩衝上取 12 個樣本（樹、房子擋住的地方暗 = 一條一條的光）
      if ( uSunUv.z > 0.002 ) {
        vec2 dl = uSunUv.xy - vUv;
        float len = length( dl * vec2( uAspect, 1.0 ) );
        vec2 stp = dl * min( 1.0, 0.75 / max( len, 1e-3 ) ) / 12.0;
        float jit = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
        vec2 q = vUv + stp * jit;
        vec3 acc = vec3( 0.0 );
        float w = 1.0;
        for ( int i = 0; i < 12; i ++ ) {
          float inside = step( 0.0, q.x ) * step( q.x, 1.0 ) * step( 0.0, q.y ) * step( q.y, 1.0 );
          acc += texture2D( tBloom2, q ).rgb * w * inside;
          q += stp;
          w *= 0.93;
        }
        c += min( acc, vec3( 40.0 ) ) * uShaft * ( uSunUv.z / 12.0 );
      }
    }
    // 空氣裡的光（air.ts）：照得到太陽的空氣加亮、陰影裡的扣掉一點（最多暗三成）
    if ( uAirOn > 0.5 ) c = max( c + uAirCol * ( texture2D( tAir, vUv ).r * uAirK ), c * 0.7 );
    c = neutral( c * uExposure );
    // 調色（在接近螢幕的感知空間）
    vec3 p = sqrt( max( c, 0.0 ) );
    float l = dot( p, vec3( 0.2126, 0.7152, 0.0722 ) );
    float mid = clamp( 1.0 - abs( l - 0.5 ) * 1.6, 0.0, 1.0 );
    p = mix( vec3( l ), p, uSat * ( 1.0 + uMidSat * mid ) );
    // 中間調的對比（白天）：每個色版一條柔和的 S 曲線，中間調稍微拉開、顏色也濃一點；最暗最亮的地方幾乎不動
    if ( uContrast > 0.0 ) {
      vec3 pc = clamp( p, 0.0, 1.0 );
      p += ( pc * pc * ( 3.0 - 2.0 * pc ) - pc ) * uContrast;
    }
    p += vec3( 0.028, 0.012, -0.02 ) * smoothstep( 0.5, 1.0, l ) * uWarm + vec3( -0.006, -0.002, 0.026 ) * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
    p += uShTint * ( 1.0 - smoothstep( 0.05, 0.6, l ) ) + uHiTint * smoothstep( 0.4, 0.95, l );
    p = p * ( vec3( 0.985, 0.975, 0.96 ) - vec3( 0.045, 0.042, 0.062 ) ) + vec3( 0.045, 0.042, 0.062 );
    // 細顆粒（每幀換一張；很淡，主要是把天空、霧的漸層的色階抹掉，暗處多一點、亮處少一點）
    float gr = fract( sin( dot( gl_FragCoord.xy + uGrain.x, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
    p += gr * uGrain.y * ( 1.0 - 0.55 * l );
    // 暗角
    vec2 q = vUv - 0.5;
    p *= 1.0 - uVignette * smoothstep( 0.2, 0.75, dot( q, q ) * 2.0 );
    c = clamp( p * p, 0.0, 1.0 );
    gl_FragColor = vec4( toSRGB( c ), 1.0 );
  }
`,Te=class e{rt;b1a=null;b1b=null;b2a=null;b2b=null;b3a=null;b3b=null;quad;qScene=new d;qCam=new r(-1,1,1,-1,0,1);bright;blur;comp;bloom;reflect=!1;reflectEvery=1;reflectHide=[];reflectSwap=null;get mirrorLikely(){return this.reflOn&&this.reflect}refl=null;vcam=new a;frame=0;reflOn;seen=null;seenAt=-1e9;inMain=!1;sun=null;air=null;constructor(e,t){let r=e.getDrawingBufferSize(new S),a=typeof location<`u`?location.search:``;this.bloom=t!==`low`,this.reflOn=t!==`low`&&!/[?&]refl=0/.test(a),this.reflectEvery=t===`high`?1:2;let s=t!==`low`&&!/[?&]shafts=0/.test(a)?new c(r.x,r.y,y):null;this.rt=new n(r.x,r.y,{type:o,samples:t===`low`?0:4,depthBuffer:!0,...s?{depthTexture:s}:{}}),this.rt.texture.name=`td-post-color`,s&&(this.air=new be(s,t===`high`?24:12));let d=(e,t)=>new i({vertexShader:xe,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=d(Se,{tSrc:{value:null},uTexel:{value:new S}}),this.blur=d(Ce,{tSrc:{value:null},uDir:{value:new S}}),this.comp=d(we,{tColor:{value:this.rt.texture},tBloom1:{value:null},tBloom2:{value:null},tBloom3:{value:null},uHasBloom:{value:+!!this.bloom},tAir:{value:null},uAirOn:{value:0},uAirK:j.uAirK,uAirCol:j.uAirCol,uGrain:{value:new S(0,/[?&]grain=1/.test(a)?t===`low`?.008:.013:0)},...P}),this.quad=new u(new l(2,2),this.comp),this.quad.frustumCulled=!1,this.qScene.add(this.quad),this.bloom&&this.makeBloom(r.x,r.y)}makeBloom(e,t){let r={type:o,depthBuffer:!1};for(let e of[this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b])e?.dispose();let i=Math.max(1,Math.round(e/4)),a=Math.max(1,Math.round(t/4)),s=Math.max(1,Math.round(e/8)),c=Math.max(1,Math.round(t/8));this.b1a=new n(i,a,r),this.b1b=new n(i,a,r),this.b2a=new n(s,c,r),this.b2b=new n(s,c,r),this.comp.uniforms.tBloom1.value=this.b1a.texture,this.comp.uniforms.tBloom2.value=this.b2a.texture;let l=Math.max(1,Math.round(e/16)),u=Math.max(1,Math.round(t/16));this.b3a=new n(l,u,r),this.b3b=new n(l,u,r),this.comp.uniforms.tBloom3.value=this.b3a.texture}setSize(e,t){this.rt.setSize(e,t),P.uAspect.value=e/Math.max(1,t),this.bloom&&this.makeBloom(e,t)}renderReflection(t,r,i){let a=i,s=Math.max(2,this.rt.width>>1),c=Math.max(2,this.rt.height>>1);this.refl?(this.refl.width!==s||this.refl.height!==c)&&this.refl.setSize(s,c):(this.refl=new n(s,c,{type:o,depthBuffer:!0}),this.refl.texture.name=`td-reflection`,F.tRefl.value=this.refl.texture),a.updateMatrixWorld();let l=a.matrixWorld.elements,u=this.vcam;u.position.set(l[12],-l[13],l[14]),u.up.set(l[4],-l[5],l[6]),u.lookAt(l[12]-l[8],-(l[13]-l[9]),l[14]-l[10]),u.near=a.near,u.far=a.far,u.projectionMatrix.copy(a.projectionMatrix),u.projectionMatrixInverse.copy(a.projectionMatrixInverse),u.updateMatrixWorld(),F.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(u.projectionMatrix).multiply(u.matrixWorldInverse);let d=e.plane.set(e.up,-.05).applyMatrix4(u.matrixWorldInverse),f=e.v4.set(d.normal.x,d.normal.y,d.normal.z,d.constant),p=u.projectionMatrix.elements,m=e.q4;m.x=(Math.sign(f.x)+p[8])/p[0],m.y=(Math.sign(f.y)+p[9])/p[5],m.z=-1,m.w=(1+p[10])/p[14],f.multiplyScalar(2/f.dot(m)),p[2]=f.x,p[6]=f.y,p[10]=f.z+1,p[14]=f.w,u.projectionMatrixInverse.copy(u.projectionMatrix).invert();let h=this.reflectHide.map(e=>e.visible);for(let e of this.reflectHide)e.visible=!1;for(let e of r.children)this.mirrorKeep.has(e)||this.mirrorHide(e);this.reflectSwap?.(!0);let g=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.refl);let _=t.info.render,v=t.info.autoReset?0:_.calls,y=t.info.autoReset?0:_.triangles;t.render(r,u),this.mirrorCalls=_.calls-v,this.mirrorTris=_.triangles-y,t.shadowMap.autoUpdate=g,this.reflectSwap?.(!1);for(let e of this.mHid)e.visible=!0;this.mHid.length=0,this.reflectHide.forEach((e,t)=>e.visible=h[t])}mirrorKeep=new Set;mirrorCalls=0;mirrorTris=0;mHid=[];static hasLight(t){if(t.isLight)return!0;let n=t.children;for(let t=0;t<n.length;t++)if(n[t].visible&&e.hasLight(n[t]))return!0;return!1}mirrorHide(t){if(!t.visible||t.isLight)return;if(!e.hasLight(t)){t.visible=!1,this.mHid.push(t);return}let n=t.children;for(let e=0;e<n.length;e++)this.mirrorHide(n[e])}watchWater(e,t){t.renderOrder=3;let n=typeof location<`u`&&/[?&]seadbg=1/.test(location.search),r=new u(new b(3e3,40).rotateX(-Math.PI/2),new i({vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`void main() { vec2 f = mod( gl_FragCoord.xy, 6.0 ); if ( f.x > 1.0 || f.y > 1.0 ) discard; gl_FragColor = vec4( 60.0, 0.0, 60.0, 1.0 ); }`,colorWrite:n,depthWrite:!1,toneMapped:!1}));r.name=`water-probe`,r.renderOrder=n?4:2,r.frustumCulled=!1,r.position.y=.05,r.visible=!1,(t.parent??t).add(r),this.probe=r,this.seen=new Ee(e.getContext(),r,()=>this.inMain)}probe=null;static plane=new s;static up=new w(0,1,0);static v4=new p;static q4=new p;pass(e,t,n){this.quad.material=e,n.setRenderTarget(t),n.render(this.qScene,this.qCam)}render(e,t,n){let r=e.getDrawingBufferSize(new S);(r.x!==this.rt.width||r.y!==this.rt.height)&&this.setSize(r.x,r.y);let i=e.autoClear;this.frame++;let a=n.position.y;this.seen&&this.seen.poll()&&(this.seenAt=this.frame);let o=!this.seen||this.frame-this.seenAt<30;if(this.reflOn&&this.reflect&&o&&a>.3?((!this.refl||this.frame%this.reflectEvery===0||F.uReflK.value<.5)&&this.renderReflection(e,t,n),F.uReflK.value=1):(F.uReflK.value=0,this.mirrorCalls=0,this.mirrorTris=0),this.probe&&(this.probe.visible=!0,this.probe.position.set(n.position.x,.05,n.position.z),this.probe.updateMatrixWorld()),e.setRenderTarget(this.rt),this.inMain=!0,e.render(t,n),this.inMain=!1,this.probe&&(this.probe.visible=!1),this.bloom&&this.b1a&&this.b1b&&this.b2a&&this.b2b&&(this.bright.uniforms.tSrc.value=this.rt.texture,this.bright.uniforms.uTexel.value.set(1/this.rt.width,1/this.rt.height),this.pass(this.bright,this.b1a,e),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(1/this.b1a.width,0),this.pass(this.blur,this.b1b,e),this.blur.uniforms.tSrc.value=this.b1b.texture,this.blur.uniforms.uDir.value.set(0,1/this.b1a.height),this.pass(this.blur,this.b1a,e),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(2/this.b2a.width,0),this.pass(this.blur,this.b2b,e),this.blur.uniforms.tSrc.value=this.b2b.texture,this.blur.uniforms.uDir.value.set(0,2/this.b2a.height),this.pass(this.blur,this.b2a,e),this.b3a&&this.b3b))for(let t=0;t<2;t++){let n=t===0?2:2.6;this.blur.uniforms.tSrc.value=t===0?this.b2a.texture:this.b3a.texture,this.blur.uniforms.uDir.value.set(n/this.b3a.width,0),this.pass(this.blur,this.b3b,e),this.blur.uniforms.tSrc.value=this.b3b.texture,this.blur.uniforms.uDir.value.set(0,n/this.b3a.height),this.pass(this.blur,this.b3a,e)}{let t=this.air&&this.sun?this.air.render(e,n,this.sun,this.rt.width,this.rt.height,(t,n)=>this.pass(t,n,e),this.blur):null;this.comp.uniforms.tAir.value=t,this.comp.uniforms.uAirOn.value=+!!t}this.comp.uniforms.uGrain.value.x=this.frame%61*7.31,this.pass(this.comp,null,e),e.autoClear=i}dispose(){for(let e of[this.rt,this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b,this.refl])e?.dispose();this.rt.depthTexture?.dispose(),this.air?.dispose()}},Ee=class{gl;q;busy=!1;open=!1;drawn=!1;hit=!1;constructor(e,t,n){this.gl=e,this.q=e.createQuery();let r=t.onBeforeRender,i=t.onAfterRender;t.onBeforeRender=(...i)=>{r.apply(t,i),n()&&(this.drawn=!0,this.q&&!this.busy&&!this.open&&(e.beginQuery(e.ANY_SAMPLES_PASSED,this.q),this.open=!0))},t.onAfterRender=(...n)=>{this.open&&(e.endQuery(e.ANY_SAMPLES_PASSED),this.open=!1,this.busy=!0),i.apply(t,n)}}poll(){let e=this.gl;return this.busy&&this.q&&e.getQueryParameter(this.q,e.QUERY_RESULT_AVAILABLE)&&(this.hit=!!e.getQueryParameter(this.q,e.QUERY_RESULT),this.busy=!1),!this.drawn&&!this.busy&&(this.hit=!1),this.drawn=!1,this.hit}};function I(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function De(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var L=.5*(Math.sqrt(3)-1),R=(3-Math.sqrt(3))/6,z=new Float32Array([1,-1,1,-1,1,-1,0,0,.7071,-.7071,.7071,-.7071]),B=new Float32Array([0,0,1,1,-1,-1,1,-1,.7071,.7071,-.7071,-.7071]),Oe=class{perm=new Uint8Array(512);pm12=new Uint8Array(512);constructor(e){let t=I(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<512;e++)this.perm[e]=n[e&255],this.pm12[e]=this.perm[e]%12}noise(e,t){let n=this.perm,r=this.pm12,i=(e+t)*L,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*R,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+R,p=l-d+R,m=c-1+2*R,h=l-1+2*R,g=a&255,_=o&255,v=0,y=.5-c*c-l*l;if(y>0){let e=r[g+n[_]];y*=y,v+=y*y*(z[e]*c+B[e]*l)}let b=.5-f*f-p*p;if(b>0){let e=r[g+u+n[_+d]];b*=b,v+=b*b*(z[e]*f+B[e]*p)}let x=.5-m*m-h*h;if(x>0){let e=r[g+1+n[_+1]];x*=x,v+=x*x*(z[e]*m+B[e]*h)}return 70*v}fbm(e,t,n,r=2.03,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o+l*17.3,t*o-l*9.1),c+=a,a*=i,o*=r;return s/c}},ke=(e,t,n)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n;function H(e,t,n){let r=ke((n-e)/(t-e),0,1);return r*r*(3-2*r)}var U={viewDist:1700,night:0,hour:10,nature:1,groundY:0,haze:.3},W=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>({h:e,top:t,cool:n,warm:r,glow:i,sun:a,sunI:o,hemiS:s,hemiG:c,hemiI:l,exp:u,night:d,hz:f,sh:p,hi:m,tk:h}),G=[W(0,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07),W(4.6,923192,2304600,3945826,787974,9414376,.36,5002886,2369078,.92,1.25,1,.6,2763888,16756858,.07),W(5.6,2898554,8023204,15504512,6959648,16750186,.5,8422578,4470840,.82,1.12,.6,1,5917340,16754832,.08),W(6.6,5665458,12298440,16761998,9064488,16757372,1.7,11579612,7362634,1.05,1.05,0,.92,7101092,16763016,.08),W(8.6,6261964,11977438,15915194,4206628,16773340,2.6,13162224,8024664,1.2,1,0,.45,6322344,16770752,.05),W(12,5933776,12110563,15327699,3024930,16774890,2.9,13688050,8157786,1.25,.98,0,.22,6979752,16773336,.035),W(15.5,6261708,11977948,15783608,4075038,16772304,2.7,13423852,8287316,1.2,1,0,.3,6978216,16771272,.045),W(16.8,5932742,13158088,16306330,7358502,16763274,2.8,12372202,8811098,1.1,1.02,0,.45,6057120,16765072,.068),W(17.8,5273788,13810854,16760944,11037226,16752714,3.1,11056350,9072204,.95,1.04,0,.6,5399708,16760944,.072),W(18.55,4149910,12624794,16751196,13132844,16747602,1.9,11053252,7757900,.95,1.08,.25,.8,5004436,16752752,.05),W(19.3,1976928,3828872,11172022,4464684,16740416,.3,5927076,2761776,.74,1.16,.85,.9,1993340,13148392,.08),W(20.3,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07)],Ae={clear:{cloud:.26,fogK:1,fogD:1,hK:1,sunK:1,sat:1,rain:0,gray:0,shadow:1,mist:1},cloudy:{cloud:.8,fogK:1.2,fogD:.6,hK:1.5,sunK:.42,sat:.86,rain:0,gray:.45,shadow:.35,mist:.8},rain:{cloud:.96,fogK:1.6,fogD:.26,hK:2.6,sunK:.22,sat:.74,rain:1,gray:.72,shadow:.15,mist:0},fog:{cloud:.6,fogK:2.2,fogD:.06,hK:9,sunK:.5,sat:.8,rain:0,gray:.62,shadow:.45,mist:0}},je={low:5200,medium:5200,high:5200},Me={low:[1024,55],medium:[2048,85],high:[4096,120]},Ne=new h,K=new h,Pe=new h;function Fe(e){let t=(e%24+24)%24,n=0;for(;n<G.length-1&&G[n+1].h<=t;)n++;if(n>=G.length-1)return{a:G[G.length-1],b:G[0],t:0};let r=G[n],i=G[n+1],a=(t-r.h)/(i.h-r.h);return{a:r,b:i,t:a*a*(3-2*a)}}function q(e,t,n,r){return Ne.setHex(e),K.setHex(t),r.copy(Ne).lerp(K,n)}function Ie(e,t,n=0){let r=e.r*.3+e.g*.55+e.b*.15;return e.lerp(Pe.setRGB(r,r*1.01,r*1.05),t).multiplyScalar(1-n)}var J=[[0,792128,1581646,.5],[5.2,792128,1581646,.5],[6.2,9075372,16752752,.35],[8.5,11059940,15131872,.35],[12,10271976,14477042,.5],[15,11058912,15784120,.3],[16.5,13150368,16751194,.5],[18.3,12615802,16740416,.62],[18.9,10119834,16738896,.62],[19.25,6966430,11559066,.68],[19.8,2763376,4864640,.55],[20.5,792128,1581646,.5],[24,792128,1581646,.5]],Le=new h,Y=new h;function Re(e,t,n){let r=(e%24+24)%24,i=0;for(;i<J.length-2&&J[i+1][0]<=r;)i++;let a=J[i],o=J[i+1],s=ke((r-a[0])/(o[0]-a[0]),0,1);return s=s*s*(3-2*s),t.copy(Le.setHex(a[1])).lerp(Y.setHex(o[1]),s),n.copy(Le.setHex(a[2])).lerp(Y.setHex(o[2]),s),V(a[3],o[3],s)}function ze(e,t,n){let r=(e[0]*.3+e[1]*.55+e[2]*.15)/Math.max(1e-4,t.r*.3+t.g*.55+t.b*.15);e[0]+=(t.r*r-e[0])*n,e[1]+=(t.g*r-e[1])*n,e[2]+=(t.b*r-e[2])*n}var Be=new h,Ve=new h;function He(e){return H(18.55,19,e)*(1-H(19.8,20.35,e))}function Ue(e,t){let n=e[0]*.3+e[1]*.55+e[2]*.15;for(let r=0;r<3;r++)e[r]+=(n-e[r])*t}function We(e){return H(6.8,8.2,e)*(1-H(18.3,18.6,e))}function Ge(e){return H(16,16.8,e)*(1-H(18.3,18.6,e))}function Ke(e){return H(4.7,5.5,e)*(1-H(6.9,8.5,e))}var X={clear:1,aer:.9,aerHue:.4,contrast:.2,midSat:.08,warm:.5,mist:1,rays:1.5,shade:.8,noon:1,adapt:.28},qe=1;function Je(n,r,a){let o=I(99),s=A(21e3);r.add(s),r.fog=new e(12110048,200,2e3),r.background=null;let c=new g(16777215,2.8),[l,p]=Me[a];c.castShadow=!0,c.shadow.mapSize.set(l,l),Object.assign(c.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:1,far:900}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-4e-4,c.shadow.normalBias=0,c.shadow.radius=2;let y=new x(13688050,8157786,1.2);r.add(c,c.target,y);let b=a===`low`?5e3:a===`medium`?9e3:14e3,C=new _,te=new Float32Array(b*2*3),ce=new Float32Array(b*2);for(let e=0;e<b;e++){let t=[o(),o(),o()];te.set(t,e*6),te.set(t,e*6+3),ce[e*2+1]=1}C.setAttribute(`position`,new m(new Float32Array(b*2*3),3)),C.setAttribute(`aSeed`,new m(te,3)),C.setAttribute(`aEnd`,new m(ce,1));let fe={uCam:{value:new w},uT:{value:0},uRain:{value:0},uBright:{value:1}},me=new i({uniforms:fe,vertexShader:`
      uniform vec3 uCam; uniform float uT, uRain;
      attribute vec3 aSeed; attribute float aEnd;
      varying float vA;
      void main() {
        vec3 box = vec3( 56.0, 34.0, 56.0 );
        vec3 vel = vec3( 1.6, -15.0, 0.8 );
        vec3 p = aSeed * box + vel * uT;
        p = mod( p - uCam + box * 0.5, box ) - box * 0.5 + uCam;
        p -= vel * 0.032 * aEnd;
        vA = step( fract( aSeed.x * 7.13 + aSeed.z * 3.71 ), uRain ) * ( 0.5 + 0.5 * aEnd );
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      }`,fragmentShader:`
      uniform float uBright;
      varying float vA;
      void main() { if ( vA < 0.01 ) discard; gl_FragColor = vec4( vec3( 0.72, 0.76, 0.82 ) * uBright, 0.32 * vA ); }`,transparent:!0,depthWrite:!1,fog:!1}),k=new v(C,me);k.frustumCulled=!1,k.visible=!1,k.renderOrder=10,r.add(k);let ve=typeof location>`u`||!/[?&]motes=1/.test(location.search)||a===`low`?0:a===`medium`?600:1100,M={uCam:{value:new w},uSun:{value:new w(0,1,0)},uT:{value:0},uScale:{value:900},uK:{value:0},uCol:{value:new h(1,.9,.7)}},N=null;if(ve>0){let e=new Float32Array(ve*3);for(let t=0;t<e.length;t++)e[t]=o();let n=new _;n.setAttribute(`position`,new m(e,3));let a=new i({uniforms:M,vertexShader:`
        uniform vec3 uCam, uSun; uniform float uT, uScale, uK;
        varying float vA;
        void main() {
          vec3 box = vec3( 26.0, 12.0, 26.0 );
          vec3 s = position;
          vec3 p = s * box + vec3( 0.22, 0.04, 0.1 ) * uT
            + vec3( sin( uT * 0.31 + s.y * 40.0 ), sin( uT * 0.23 + s.x * 37.0 ) * 0.6, cos( uT * 0.27 + s.z * 31.0 ) ) * 0.4;
          p = mod( p - uCam + box * 0.5, box ) - box * 0.5 + uCam;
          vec4 mv = viewMatrix * vec4( p, 1.0 );
          float d = - mv.z;
          gl_Position = projectionMatrix * mv;
          float sz = ( 0.016 + 0.03 * fract( s.x * 91.7 ) ) * uScale / max( d, 0.5 );
          gl_PointSize = clamp( sz, 1.0, 9.0 );
          vec3 vd = normalize( p - uCam );
          float fw = pow( max( dot( vd, uSun ), 0.0 ), 3.0 );
          float tw = 0.6 + 0.4 * sin( uT * ( 1.5 + s.z * 3.0 ) + s.x * 60.0 );
          vA = uK * ( 0.2 + 1.6 * fw ) * tw * smoothstep( 0.8, 2.5, d ) * ( 1.0 - smoothstep( 9.0, 13.0, d ) ) * min( 1.0, sz );
        }`,fragmentShader:`
        uniform vec3 uCol;
        varying float vA;
        void main() {
          float a = smoothstep( 0.5, 0.12, length( gl_PointCoord - 0.5 ) ) * vA;
          if ( a < 0.004 ) discard;
          gl_FragColor = vec4( uCol * a, 1.0 );
        }`,transparent:!0,depthWrite:!1,blending:2,fog:!1});N=new t(n,a),N.frustumCulled=!1,N.renderOrder=9,N.name=`motes`,r.add(N)}let be=new w,F=new T(n),xe=new d,Se=new u(new f(50,32,16),s.material);xe.add(Se);let Ce=null,we=-1e9,Ee=-99,De=-1,L=new Te(n,a);L.sun=c,L.reflectHide.push(k),N&&L.reflectHide.push(N);for(let e of[s,c,c.target,y,k])L.mirrorKeep.add(e);N&&L.mirrorKeep.add(N);let R=`clear`,z=`clear`,B=1,Oe=13,W=0,G=0,K=new w(0,1,0),Pe=new w(0,-1,0),J=new w,Le=new w,Y=new w,Je=new w,Z=new h,Ye=new S,Xe=je[a],Ze=()=>{let e=Ae[R],t=Ae[z],n=B*B*(3-2*B),r={};for(let i of Object.keys(e))r[i]=V(e[i],t[i],n);return r},Qe=()=>{let e=o();return Q.hour>4&&Q.hour<8&&e<.25?`fog`:e<.3?`clear`:e<.65?`cloudy`:e<.92?`rain`:`fog`},Q={dayLength:2400,hour:10,weather:`clear`,rain:0,sunDir:K,autoWeather:!0,timeFlow:!0,sun:c,reflectHide:L.reflectHide,waterAt:null,setReflectSwap(e){L.reflectSwap=e},watchWater(e){L.watchWater(n,e)},mirrorLikely:()=>L.mirrorLikely,mirrorKeep:L.mirrorKeep,mirrorStats:()=>({calls:L.mirrorCalls,tris:L.mirrorTris}),look:X,air:ye,isNight:()=>U.night>.5,setWeather(e){Q.autoWeather=!1,e!==z&&(R=B>.5?z:R,z=e,B=0,Q.weather=e)},setHour(e){Q.hour=(e%24+24)%24,Oe=Q.hour+3+o()*4},update(e,t){G+=e,Q.timeFlow&&(Q.hour=(Q.hour+e*24/Q.dayLength)%24);let i=Q.hour;if(Q.autoWeather&&Math.abs(i-Oe%24)<.05){let e=Qe();Oe=i+3+o()*4,e!==z&&(R=B>.5?z:R,z=e,B=0,Q.weather=e)}B=Math.min(1,B+e/30);let l=Ze();l.rain*=H(.78,.94,l.cloud),Q.rain=l.rain,W=l.rain>W?Math.min(l.rain,W+e/20):Math.max(l.rain,W-e/90),se.uWet.value=W,se.uRain.value=l.rain,se.uTime.value=G;let u=(Q.hour-6.1)/(18.9-6.1)*Math.PI;K.set(Math.cos(u),Math.sin(u)*.88,Math.sin(u)*.47+.05).normalize(),Pe.set(-K.x*.9,-K.y*.85+.12,-K.z+.35).normalize();let{a:d,b:f,t:p}=Fe(Q.hour),m=V(d.night,f.night,p),h=Math.max(m,H(.5,1,l.gray)*.6*(1-m));se.uNight.value=ke(Math.max(h,H(.08,-.06,K.y)),0,1),U.night=se.uNight.value,U.hour=Q.hour,q(d.top,f.top,p,Z),Ie(Z,l.gray*.8,l.gray*.25),pe.set([Z.r,Z.g,Z.b]),q(d.cool,f.cool,p,Z),Ie(Z,l.gray,l.gray*.12),E.set([Z.r,Z.g,Z.b]),q(d.warm,f.warm,p,Z),Ie(Z,l.gray,l.gray*.12),D.set([Z.r,Z.g,Z.b]),q(d.glow,f.glow,p,Z).multiplyScalar(1-l.gray*.85),le.set([Z.r,Z.g,Z.b]),oe.set([K.x,K.y,K.z]);{let e=Re(Q.hour,Be,Ve)*(1-H(.2,.6,l.gray));ze(E,Be,e),ze(D,Ve,e);let t=He(Q.hour)*.5;t>0&&(Ue(E,t),Ue(D,t));let n=H(-.05,.1,K.y)*(1-l.gray);for(let e=0;e<3;e++)D[e]*=1+.14*n,E[e]*=1-.05*n}r.fog.color.setRGB(E[0],E[1],E[2]);let g=V(d.hz,f.hz,p),_=g*V(.42,1,U.nature);U.haze=_;let v=We(Q.hour),b=Ge(Q.hour),x=(1-H(0,.45,l.gray))*v*X.clear,S=1/(1/V(Xe,1900+700*x,_**.8)+1/(Xe*l.fogD)-1/Xe);ue[0]=2.2*l.fogK**.6,ue[1]=S,ae[0]=V(1.3,1,_)+x*V(.2,.1,_),ae[1]=V(.1,.6,g)*(1-l.gray*.8),ae[2]=x*X.aer,ae[3]=X.aerHue,ue[2]=l.fogD<.2?6:30+50*x,de[0]=22e-5*l.hK*(m>.5?1.3:1)*(1+7*_**1.5)*(1-.4*x),de[1]=38+l.hK*2+_*14,de[2]=Math.max(0,U.groundY-34);{let e=Ke(Q.hour)*l.mist*X.mist;ie[0]=.0045*e,ie[1]=24+8*(1-H(6.4,8.2,Q.hour)),ie[2]=6+4*e,ie[3]=8,de[3]=e>0?H(-.04,.1,K.y):0,ue[0]*=1-.3*e,j.uAirM.value=e}U.viewDist=S*1.7;let C=t;C.isPerspectiveCamera&&C.far<26e3&&(C.far=26e3,C.updateProjectionMatrix()),O.uMoon.value.copy(Pe),q(d.sun,f.sun,p,O.uSunCol.value),O.uSunK.value=(1-l.cloud*.7)*H(-.03,.02,K.y),O.uMoonK.value=H(.3,.9,m)*(1-l.cloud*.8)*H(-.05,.05,Pe.y),O.uStars.value=H(.5,1,m)*(1-H(.45,.95,l.cloud)),O.uCloud.value=l.cloud,O.uMist.value=ke((l.hK-1.3)/6,0,1),O.uTime.value=G;let w=1-m*.82;O.uCloudLit.value.setRGB(1,.97,.94).lerp(Ne.setRGB(D[0],D[1],D[2]).multiplyScalar(1.4),.35).multiplyScalar(w*(1-l.rain*.45)),O.uCloudShade.value.setRGB(E[0],E[1],E[2]).multiplyScalar(.82*(1-l.rain*.3));let T=K.y>-.02;J.copy(T?K:Pe);let te=V(d.sunI,f.sunI,p),ce=T?te*H(-.02,.08,K.y)*l.sunK:.8*H(0,.15,Pe.y)*(1-l.cloud*.5);c.intensity=ce,q(d.sun,f.sun,p,c.color),T||c.color.setHex(9414376);let me=T?(1-H(.15,.42,K.y))*H(0,.05,K.y)*X.shade*(1-l.gray):0,ve=T?H(.4,.75,K.y)*X.noon*(1-l.gray):0;c.intensity=ce*(1+.12*ve),c.shadow.intensity=ke(l.shadow*(T?.78+.17*me+.14*ve:.5),0,1),q(d.hemiS,f.hemiS,p,y.color),Ie(y.color,l.gray*.6),q(d.hemiG,f.hemiG,p,y.groundColor),y.intensity=V(d.hemiI,f.hemiI,p)*(1-l.gray*.12)*(1-.22*me-.22*ve),ge[0]=l.cloud,ge[3]=V(.8,.25,H(.35,.95,l.cloud))*ee.shadows,ne[0]=(ne[0]+_e[0]*e)%re,ne[1]=(ne[1]+_e[1]*e)%re;{let e=Math.max(J.y,.12),t=Math.hypot(J.x,e,J.z);he.set([J.x/t,e/t,J.z/t])}O.uCam.value.copy(t.position);let A=t.position,Se=Me[a][1],Te=2*Se/Me[a][0];Y.crossVectors(J,Je.set(0,1,0)),Y.lengthSq()<1e-6&&Y.set(1,0,0),Y.normalize(),Je.crossVectors(Y,J).normalize();let I=Le.set(0,0,-1).applyQuaternion(t.quaternion);I.y=0,I.lengthSq()>1e-6&&I.normalize().multiplyScalar(Se*.35);let Ae=A.x+I.x,je=A.y,$e=A.z+I.z,et=Math.round((Ae*Y.x+je*Y.y+$e*Y.z)/Te)*Te,tt=Math.round((Ae*Je.x+je*Je.y+$e*Je.z)/Te)*Te,nt=Ae*J.x+je*J.y+$e*J.z;c.target.position.set(0,0,0).addScaledVector(Y,et).addScaledVector(Je,tt).addScaledVector(J,nt),c.position.copy(c.target.position).addScaledVector(J,450),c.target.updateMatrixWorld(),k.visible=l.rain>.01,fe.uRain.value=l.rain,fe.uT.value=G,fe.uCam.value.copy(A),fe.uBright.value=.35+.65*(1-m),s.position.copy(A),P.uExposure.value=V(d.exp,f.exp,p)*(1+l.gray*.08),P.uSat.value=l.sat*(1-.24*H(.5,1,g)),P.uMidSat.value=V(-.16,X.midSat,v*(1-.6*l.gray)),P.uContrast.value=X.contrast*v*(1-.5*l.gray),P.uWarm.value=(1-l.gray)*(1+X.warm*b),P.uBloomK.value=.1+m*.35+g*.08*(1-l.gray),P.uStreak.value=m*(.3+.7*W);let rt=V(d.tk,f.tk,p)*(1-l.gray*.5);q(d.sh,f.sh,p,Z);let $=(Z.r+Z.g+Z.b)/3;P.uShTint.value.set(Z.r-$,Z.g-$,Z.b-$).multiplyScalar(rt*1.5),q(d.hi,f.hi,p,Z),$=(Z.r+Z.g+Z.b)/3,P.uHiTint.value.set(Z.r-$,Z.g-$,Z.b-$).multiplyScalar(rt*.9*(1-.5*He(Q.hour))),be.copy(K).multiplyScalar(5e3).add(A).project(t);let it=Le.set(0,0,-1).applyQuaternion(t.quaternion).dot(K),at=Math.max(Math.abs(be.x),Math.abs(be.y)),ot=it>.05?(1-H(1.05,1.9,at))*H(.05,.3,it):0,st=T?1-H(.15,.42,K.y):0;P.uSunUv.value.set(be.x*.5+.5,be.y*.5+.5,ot*O.uSunK.value*(.3+.9*g)*(1-l.gray*.7)*(1+X.rays*st)),P.uShaft.value.copy(O.uSunCol.value).multiplyScalar(.9);{let t=ot*O.uSunK.value*(1-l.gray)*H(-.02,.1,K.y),n=1-X.adapt*t*(.55+.45*st);qe+=(n-qe)*(1-Math.exp(-e*(n<qe?2.5:1.1))),P.uExposure.value*=qe}{let e=T?H(0,.07,K.y)*(1-l.gray*.85)*(1-l.rain)*ke(c.shadow.intensity*1.3,0,1):0;j.uAirK.value=e*ye.k*(.16+.5*g)*(1+ye.low*st);{let e=H(0,.6,Math.max(st,Ke(Q.hour)*l.mist));j.uAirL.value.set(e>0?45*(4e3/45)**(1-e):1e5,1+e)}j.uAirCol.value.copy(c.color),j.uAirSun.value.copy(K),j.uAirP.value.set(Me[a][1]*1.5,U.groundY,55+40*g,.45+.3*st)}{let e=!1,n=Q.waterAt;if(n&&A.y<900){let r=Le.set(0,0,-1).applyQuaternion(t.quaternion),i=Math.atan2(r.x,r.z);n(A.x,A.z)&&(e=!0);for(let t=0;t<7&&!e;t++){let r=18*2.05**t;for(let t=-2;t<=2&&!e;t++){let a=i+t*.3;n(A.x+Math.sin(a)*r,A.z+Math.cos(a)*r)&&(e=!0)}}}L.reflect=e}if(N){let e=(1-m)*(1-l.rain)*(.35+.9*g)*V(.45,1,U.nature)*(1-l.gray*.5)*H(-.02,.1,K.y);N.visible=e>.02,M.uK.value=e,M.uCam.value.copy(A),M.uSun.value.copy(K),M.uT.value=G,M.uCol.value.copy(O.uSunCol.value).multiplyScalar(.9);let r=t;M.uScale.value=n.getDrawingBufferSize(Ye).y/(2*Math.tan((r.fov??60)*Math.PI/360))}let ct=z===`clear`?0:z===`cloudy`?1:z===`rain`?2:3,lt=Math.abs(Q.hour-Ee);if(G-we>4&&(lt>.15||B<1&&G-we>8||ct!==De)){we=G,Ee=Q.hour,B>=1&&(De=ct);let e=F.fromScene(xe,0,.1,200);Ce?.dispose(),Ce=e,r.environment=e.texture}r.environmentIntensity=.25+.75*(1-m)},render(e,t,n){L.render(e,t,n)},resize(e,t){let r=n.getPixelRatio();L.setSize(Math.floor(e*r),Math.floor(t*r))}};return Q}export{ke as a,H as c,Oe as i,F as l,U as n,De as o,X as r,I as s,Je as t,O as u};