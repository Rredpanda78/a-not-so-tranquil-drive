import{$t as e,Ft as t,M as n,N as r,O as i,Pt as a,Qt as o,S as s,_t as c,d as l,en as u,gt as d,h as f,it as p,p as m,q as h,rn as g,rt as _,t as v,tn as y,u as b,vt as x,x as S,xt as ee,yt as te,zt as C}from"./three.module-BX1UE8EF.js";import{C as ne,S as re,T as ie,_ as ae,a as w,b as oe,c as se,f as T,i as ce,l as le,m as ue,n as E,o as de,r as fe,s as pe,t as me,u as he,v as ge,x as _e,y as ve}from"./fog-CovTZWcw.js";var D={uMoon:{value:new u(0,-1,0)},uSunCol:{value:new f(1,.95,.85)},uSunK:{value:1},uMoonK:{value:0},uStars:{value:0},uCloud:{value:.3},uMist:{value:0},uCam:{value:new u},uCloudLit:{value:new f(1,1,1)},uCloudShade:{value:new f(.7,.72,.8)},uTime:{value:0},uNear3d:{value:0}},O=`
  varying vec3 vDir;
  void main() {
    vDir = normalize( position );
    vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
    gl_Position = p.xyww;
  }
`,ye=`
  ${me}
  ${E}
  ${ae}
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
`;function k(e){let n=new t({vertexShader:O,fragmentShader:ye,uniforms:{...D,tdFogSun:{value:le},tdFogWarm:{value:T},tdFogCool:{value:w},tdFogTop:{value:he},tdFogGlow:{value:de},tdFogB:{value:ce},tdFogH:{value:pe},tdFogM:{value:se},...ie()},side:1,depthWrite:!1,depthTest:!0,fog:!1}),r=new p(new C(e,48,24),n);return r.frustumCulled=!1,r.renderOrder=-10,r.name=`sky`,r}var A={uAirK:{value:0},uAirCol:{value:new f(1,.9,.75)},uAirSun:{value:new u(0,1,0)},uAirP:{value:new y(150,0,70,.45)},uAirM:{value:0},uAirL:{value:new e(1e5,1)}},be={k:1,low:4.5},j=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,M=`
  uniform sampler2D tDepth;
  uniform sampler2DShadow tShadow;
  uniform mat4 uInvPV, uShadowM;
  uniform vec3 uCam, uAirSun;
  uniform vec4 uAirP;
  uniform float uAirM;
  uniform vec2 uAirL;
  varying vec2 vUv;
  ${ae}
  ${E}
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
`,xe=class{mat;a=null;b=null;constructor(e,n){this.mat=new t({vertexShader:j,fragmentShader:M,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{STEPS:n},uniforms:{tDepth:{value:e},tShadow:{value:null},uInvPV:{value:new _},uShadowM:{value:new _},uCam:{value:new u},uAirSun:A.uAirSun,uAirP:A.uAirP,uAirM:A.uAirM,uAirL:A.uAirL,tdFogM:{value:se},...ie()}})}render(e,t,r,i,a,o,s){let c=r.shadow.map?r.shadow.map.depthTexture:null;if(A.uAirK.value<.004||!c||!r.castShadow||e.shadowMap.type!==1)return null;let l=Math.max(2,i>>1),u=Math.max(2,a>>1);if(!this.a||!this.b||this.a.width!==l||this.a.height!==u){this.a?.dispose(),this.b?.dispose();let e={type:n,depthBuffer:!1};this.a=new g(l,u,e),this.b=new g(l,u,e),this.a.texture.name=`td-air`}let d=this.mat.uniforms,f=t;return d.uInvPV.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),d.uShadowM.value.copy(r.shadow.matrix),d.uCam.value.setFromMatrixPosition(f.matrixWorld),d.tShadow.value=c,o(this.mat,this.a),s.uniforms.tSrc.value=this.a.texture,s.uniforms.uDir.value.set(1.3/l,0),o(s,this.b),s.uniforms.tSrc.value=this.b.texture,s.uniforms.uDir.value.set(0,1.3/u),o(s,this.a),this.a.texture}dispose(){this.a?.dispose(),this.b?.dispose(),this.mat.dispose()}},N={uExposure:{value:1},uSat:{value:1},uWarm:{value:1},uBloomK:{value:.5},uVignette:{value:.16},uSunUv:{value:new u},uShaft:{value:new f(1,.8,.6)},uShTint:{value:new u},uHiTint:{value:new u},uAspect:{value:1.78},uStreak:{value:0},uMidSat:{value:-.16},uContrast:{value:0}},P={tRefl:{value:null},uReflM:{value:new _},uReflK:{value:0}},Se=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,Ce=`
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
`,we=`
  uniform sampler2D tSrc;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D( tSrc, vUv ).rgb * 0.227;
    c += ( texture2D( tSrc, vUv + uDir * 1.385 ).rgb + texture2D( tSrc, vUv - uDir * 1.385 ).rgb ) * 0.316;
    c += ( texture2D( tSrc, vUv + uDir * 3.231 ).rgb + texture2D( tSrc, vUv - uDir * 3.231 ).rgb ) * 0.07;
    gl_FragColor = vec4( c, 1.0 );
  }
`,Te=`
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
`,Ee=class r{rt;b1a=null;b1b=null;b2a=null;b2b=null;b3a=null;b3b=null;quad;qScene=new a;qCam=new d(-1,1,1,-1,0,1);bright;blur;comp;bloom;reflect=!1;reflectEvery=1;reflectHide=[];reflectSwap=null;get mirrorLikely(){return this.reflOn&&this.reflect}refl=null;vcam=new c;frame=0;reflOn;seen=null;seenAt=-1e9;inMain=!1;sun=null;air=null;constructor(r,i){let a=r.getDrawingBufferSize(new e),s=typeof location<`u`?location.search:``;this.bloom=i!==`low`,this.reflOn=i!==`low`&&!/[?&]refl=0/.test(s),this.reflectEvery=i===`high`?1:2;let c=i!==`low`&&!/[?&]shafts=0/.test(s)?new S(a.x,a.y,o):null;this.rt=new g(a.x,a.y,{type:n,samples:i===`low`?0:4,depthBuffer:!0,...c?{depthTexture:c}:{}}),this.rt.texture.name=`td-post-color`,c&&(this.air=new xe(c,i===`high`?24:12));let l=(e,n)=>new t({vertexShader:Se,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=l(Ce,{tSrc:{value:null},uTexel:{value:new e}}),this.blur=l(we,{tSrc:{value:null},uDir:{value:new e}}),this.comp=l(Te,{tColor:{value:this.rt.texture},tBloom1:{value:null},tBloom2:{value:null},tBloom3:{value:null},uHasBloom:{value:+!!this.bloom},tAir:{value:null},uAirOn:{value:0},uAirK:A.uAirK,uAirCol:A.uAirCol,uGrain:{value:new e(0,/[?&]grain=1/.test(s)?i===`low`?.008:.013:0)},...N}),this.quad=new p(new te(2,2),this.comp),this.quad.frustumCulled=!1,this.qScene.add(this.quad),this.bloom&&this.makeBloom(a.x,a.y)}makeBloom(e,t){let r={type:n,depthBuffer:!1};for(let e of[this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b])e?.dispose();let i=Math.max(1,Math.round(e/4)),a=Math.max(1,Math.round(t/4)),o=Math.max(1,Math.round(e/8)),s=Math.max(1,Math.round(t/8));this.b1a=new g(i,a,r),this.b1b=new g(i,a,r),this.b2a=new g(o,s,r),this.b2b=new g(o,s,r),this.comp.uniforms.tBloom1.value=this.b1a.texture,this.comp.uniforms.tBloom2.value=this.b2a.texture;let c=Math.max(1,Math.round(e/16)),l=Math.max(1,Math.round(t/16));this.b3a=new g(c,l,r),this.b3b=new g(c,l,r),this.comp.uniforms.tBloom3.value=this.b3a.texture}setSize(e,t){this.rt.setSize(e,t),N.uAspect.value=e/Math.max(1,t),this.bloom&&this.makeBloom(e,t)}renderReflection(e,t,i){let a=i,o=Math.max(2,this.rt.width>>1),s=Math.max(2,this.rt.height>>1);this.refl?(this.refl.width!==o||this.refl.height!==s)&&this.refl.setSize(o,s):(this.refl=new g(o,s,{type:n,depthBuffer:!0}),this.refl.texture.name=`td-reflection`,P.tRefl.value=this.refl.texture),a.updateMatrixWorld();let c=a.matrixWorld.elements,l=this.vcam;l.position.set(c[12],-c[13],c[14]),l.up.set(c[4],-c[5],c[6]),l.lookAt(c[12]-c[8],-(c[13]-c[9]),c[14]-c[10]),l.near=a.near,l.far=a.far,l.projectionMatrix.copy(a.projectionMatrix),l.projectionMatrixInverse.copy(a.projectionMatrixInverse),l.updateMatrixWorld(),P.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse);let u=r.plane.set(r.up,-.05).applyMatrix4(l.matrixWorldInverse),d=r.v4.set(u.normal.x,u.normal.y,u.normal.z,u.constant),f=l.projectionMatrix.elements,p=r.q4;p.x=(Math.sign(d.x)+f[8])/f[0],p.y=(Math.sign(d.y)+f[9])/f[5],p.z=-1,p.w=(1+f[10])/f[14],d.multiplyScalar(2/d.dot(p)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1,f[14]=d.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let m=this.reflectHide.map(e=>e.visible);for(let e of this.reflectHide)e.visible=!1;for(let e of t.children)this.mirrorKeep.has(e)||this.mirrorHide(e);this.reflectSwap?.(!0);let h=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.refl);let _=e.info.render,v=e.info.autoReset?0:_.calls,y=e.info.autoReset?0:_.triangles;e.render(t,l),this.mirrorCalls=_.calls-v,this.mirrorTris=_.triangles-y,e.shadowMap.autoUpdate=h,this.reflectSwap?.(!1);for(let e of this.mHid)e.visible=!0;this.mHid.length=0,this.reflectHide.forEach((e,t)=>e.visible=m[t])}mirrorKeep=new Set;mirrorCalls=0;mirrorTris=0;mHid=[];static hasLight(e){if(e.isLight)return!0;let t=e.children;for(let e=0;e<t.length;e++)if(t[e].visible&&r.hasLight(t[e]))return!0;return!1}mirrorHide(e){if(!e.visible||e.isLight)return;if(!r.hasLight(e)){e.visible=!1,this.mHid.push(e);return}let t=e.children;for(let e=0;e<t.length;e++)this.mirrorHide(t[e])}watchWater(e,n){n.renderOrder=3;let r=typeof location<`u`&&/[?&]seadbg=1/.test(location.search),i=new p(new m(3e3,40).rotateX(-Math.PI/2),new t({vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`void main() { vec2 f = mod( gl_FragCoord.xy, 6.0 ); if ( f.x > 1.0 || f.y > 1.0 ) discard; gl_FragColor = vec4( 60.0, 0.0, 60.0, 1.0 ); }`,colorWrite:r,depthWrite:!1,toneMapped:!1}));i.name=`water-probe`,i.renderOrder=r?4:2,i.frustumCulled=!1,i.position.y=.05,i.visible=!1,(n.parent??n).add(i),this.probe=i,this.seen=new De(e.getContext(),i,()=>this.inMain)}probe=null;static plane=new x;static up=new u(0,1,0);static v4=new y;static q4=new y;pass(e,t,n){this.quad.material=e,n.setRenderTarget(t),n.render(this.qScene,this.qCam)}render(t,n,r){let i=t.getDrawingBufferSize(new e);(i.x!==this.rt.width||i.y!==this.rt.height)&&this.setSize(i.x,i.y);let a=t.autoClear;this.frame++;let o=r.position.y;this.seen&&this.seen.poll()&&(this.seenAt=this.frame);let s=!this.seen||this.frame-this.seenAt<30;if(this.reflOn&&this.reflect&&s&&o>.3?((!this.refl||this.frame%this.reflectEvery===0||P.uReflK.value<.5)&&this.renderReflection(t,n,r),P.uReflK.value=1):(P.uReflK.value=0,this.mirrorCalls=0,this.mirrorTris=0),this.probe&&(this.probe.visible=!0,this.probe.position.set(r.position.x,.05,r.position.z),this.probe.updateMatrixWorld()),t.setRenderTarget(this.rt),this.inMain=!0,t.render(n,r),this.inMain=!1,this.probe&&(this.probe.visible=!1),this.bloom&&this.b1a&&this.b1b&&this.b2a&&this.b2b&&(this.bright.uniforms.tSrc.value=this.rt.texture,this.bright.uniforms.uTexel.value.set(1/this.rt.width,1/this.rt.height),this.pass(this.bright,this.b1a,t),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(1/this.b1a.width,0),this.pass(this.blur,this.b1b,t),this.blur.uniforms.tSrc.value=this.b1b.texture,this.blur.uniforms.uDir.value.set(0,1/this.b1a.height),this.pass(this.blur,this.b1a,t),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(2/this.b2a.width,0),this.pass(this.blur,this.b2b,t),this.blur.uniforms.tSrc.value=this.b2b.texture,this.blur.uniforms.uDir.value.set(0,2/this.b2a.height),this.pass(this.blur,this.b2a,t),this.b3a&&this.b3b))for(let e=0;e<2;e++){let n=e===0?2:2.6;this.blur.uniforms.tSrc.value=e===0?this.b2a.texture:this.b3a.texture,this.blur.uniforms.uDir.value.set(n/this.b3a.width,0),this.pass(this.blur,this.b3b,t),this.blur.uniforms.tSrc.value=this.b3b.texture,this.blur.uniforms.uDir.value.set(0,n/this.b3a.height),this.pass(this.blur,this.b3a,t)}{let e=this.air&&this.sun?this.air.render(t,r,this.sun,this.rt.width,this.rt.height,(e,n)=>this.pass(e,n,t),this.blur):null;this.comp.uniforms.tAir.value=e,this.comp.uniforms.uAirOn.value=+!!e}this.comp.uniforms.uGrain.value.x=this.frame%61*7.31,this.pass(this.comp,null,t),t.autoClear=a}dispose(){for(let e of[this.rt,this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b,this.refl])e?.dispose();this.rt.depthTexture?.dispose(),this.air?.dispose()}},De=class{gl;q;busy=!1;open=!1;drawn=!1;hit=!1;constructor(e,t,n){this.gl=e,this.q=e.createQuery();let r=t.onBeforeRender,i=t.onAfterRender;t.onBeforeRender=(...i)=>{r.apply(t,i),n()&&(this.drawn=!0,this.q&&!this.busy&&!this.open&&(e.beginQuery(e.ANY_SAMPLES_PASSED,this.q),this.open=!0))},t.onAfterRender=(...n)=>{this.open&&(e.endQuery(e.ANY_SAMPLES_PASSED),this.open=!1,this.busy=!0),i.apply(t,n)}}poll(){let e=this.gl;return this.busy&&this.q&&e.getQueryParameter(this.q,e.QUERY_RESULT_AVAILABLE)&&(this.hit=!!e.getQueryParameter(this.q,e.QUERY_RESULT),this.busy=!1),!this.drawn&&!this.busy&&(this.hit=!1),this.drawn=!1,this.hit}};function F(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Oe(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var I=.5*(Math.sqrt(3)-1),L=(3-Math.sqrt(3))/6,R=new Float32Array([1,-1,1,-1,1,-1,0,0,.7071,-.7071,.7071,-.7071]),z=new Float32Array([0,0,1,1,-1,-1,1,-1,.7071,.7071,-.7071,-.7071]),ke=class{perm=new Uint8Array(512);pm12=new Uint8Array(512);constructor(e){let t=F(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<512;e++)this.perm[e]=n[e&255],this.pm12[e]=this.perm[e]%12}noise(e,t){let n=this.perm,r=this.pm12,i=(e+t)*I,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*L,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+L,p=l-d+L,m=c-1+2*L,h=l-1+2*L,g=a&255,_=o&255,v=0,y=.5-c*c-l*l;if(y>0){let e=r[g+n[_]];y*=y,v+=y*y*(R[e]*c+z[e]*l)}let b=.5-f*f-p*p;if(b>0){let e=r[g+u+n[_+d]];b*=b,v+=b*b*(R[e]*f+z[e]*p)}let x=.5-m*m-h*h;if(x>0){let e=r[g+1+n[_+1]];x*=x,v+=x*x*(R[e]*m+z[e]*h)}return 70*v}fbm(e,t,n,r=2.03,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o+l*17.3,t*o-l*9.1),c+=a,a*=i,o*=r;return s/c}},B=(e,t,n)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n;function H(e,t,n){let r=B((n-e)/(t-e),0,1);return r*r*(3-2*r)}var U={viewDist:1700,night:0,hour:10,nature:1,groundY:0,haze:.3},W=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>({h:e,top:t,cool:n,warm:r,glow:i,sun:a,sunI:o,hemiS:s,hemiG:c,hemiI:l,exp:u,night:d,hz:f,sh:p,hi:m,tk:h}),G=[W(0,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07),W(4.6,923192,2304600,3945826,787974,9414376,.36,5002886,2369078,.92,1.25,1,.6,2763888,16756858,.07),W(5.6,2898554,8023204,15504512,6959648,16750186,.5,8422578,4470840,.82,1.12,.6,1,5917340,16754832,.08),W(6.6,5665458,12298440,16761998,9064488,16757372,1.7,11579612,7362634,1.05,1.05,0,.92,7101092,16763016,.08),W(8.6,6261964,11977438,15915194,4206628,16773340,2.6,13162224,8024664,1.2,1,0,.45,6322344,16770752,.05),W(12,5933776,12110563,15327699,3024930,16774890,2.9,13688050,8157786,1.25,.98,0,.22,6979752,16773336,.035),W(15.5,6261708,11977948,15783608,4075038,16772304,2.7,13423852,8287316,1.2,1,0,.3,6978216,16771272,.045),W(16.8,5932742,13158088,16306330,7358502,16763274,2.8,12372202,8811098,1.1,1.02,0,.45,6057120,16765072,.068),W(17.8,5273788,13810854,16760944,11037226,16752714,3.1,11056350,9072204,.95,1.04,0,.6,5399708,16760944,.072),W(18.55,4149910,12624794,16751196,13132844,16747602,1.9,11053252,7757900,.95,1.08,.25,.8,5004436,16752752,.05),W(19.3,1976928,3828872,11172022,4464684,16740416,.3,5927076,2761776,.74,1.16,.85,.9,1993340,13148392,.08),W(20.3,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07)],Ae={clear:{cloud:.26,fogK:1,fogD:1,hK:1,sunK:1,sat:1,rain:0,gray:0,shadow:1,mist:1},cloudy:{cloud:.8,fogK:1.2,fogD:.6,hK:1.5,sunK:.42,sat:.86,rain:0,gray:.45,shadow:.35,mist:.8},rain:{cloud:.96,fogK:1.6,fogD:.26,hK:2.6,sunK:.22,sat:.74,rain:1,gray:.72,shadow:.15,mist:0},fog:{cloud:.6,fogK:2.2,fogD:.06,hK:9,sunK:.5,sat:.8,rain:0,gray:.62,shadow:.45,mist:0}},je={low:5200,medium:5200,high:5200},Me={low:[1024,55],medium:[2048,85],high:[4096,120]},Ne=new f,K=new f,Pe=new f;function Fe(e){let t=(e%24+24)%24,n=0;for(;n<G.length-1&&G[n+1].h<=t;)n++;if(n>=G.length-1)return{a:G[G.length-1],b:G[0],t:0};let r=G[n],i=G[n+1],a=(t-r.h)/(i.h-r.h);return{a:r,b:i,t:a*a*(3-2*a)}}function q(e,t,n,r){return Ne.setHex(e),K.setHex(t),r.copy(Ne).lerp(K,n)}function Ie(e,t,n=0){let r=e.r*.3+e.g*.55+e.b*.15;return e.lerp(Pe.setRGB(r,r*1.01,r*1.05),t).multiplyScalar(1-n)}var J=[[0,792128,1581646,.5],[5.2,792128,1581646,.5],[6.2,9075372,16752752,.35],[8.5,11059940,15131872,.35],[12,10271976,14477042,.5],[15,11058912,15784120,.3],[16.5,13150368,16751194,.5],[18.3,12615802,16740416,.62],[18.9,10119834,16738896,.62],[19.25,6966430,11559066,.68],[19.8,2763376,4864640,.55],[20.5,792128,1581646,.5],[24,792128,1581646,.5]],Le=new f,Y=new f;function Re(e,t,n){let r=(e%24+24)%24,i=0;for(;i<J.length-2&&J[i+1][0]<=r;)i++;let a=J[i],o=J[i+1],s=B((r-a[0])/(o[0]-a[0]),0,1);return s=s*s*(3-2*s),t.copy(Le.setHex(a[1])).lerp(Y.setHex(o[1]),s),n.copy(Le.setHex(a[2])).lerp(Y.setHex(o[2]),s),V(a[3],o[3],s)}function ze(e,t,n){let r=(e[0]*.3+e[1]*.55+e[2]*.15)/Math.max(1e-4,t.r*.3+t.g*.55+t.b*.15);e[0]+=(t.r*r-e[0])*n,e[1]+=(t.g*r-e[1])*n,e[2]+=(t.b*r-e[2])*n}var Be=new f,Ve=new f;function He(e){return H(18.55,19,e)*(1-H(19.8,20.35,e))}function Ue(e,t){let n=e[0]*.3+e[1]*.55+e[2]*.15;for(let r=0;r<3;r++)e[r]+=(n-e[r])*t}function We(e){return H(6.8,8.2,e)*(1-H(18.3,18.6,e))}function Ge(e){return H(16,16.8,e)*(1-H(18.3,18.6,e))}function Ke(e){return H(4.7,5.5,e)*(1-H(6.9,8.5,e))}var X={clear:1,aer:.9,aerHue:.4,contrast:.2,midSat:.08,warm:.5,mist:1,rays:1.5,shade:.8,noon:1,adapt:.28},qe=1;function Z(n,o,c){let d=F(99),m=k(21e3);o.add(m),o.fog=new i(12110048,200,2e3),o.background=null;let g=new s(16777215,2.8),[_,y]=Me[c];g.castShadow=!0,g.shadow.mapSize.set(_,_),Object.assign(g.shadow.camera,{left:-y,right:y,top:y,bottom:-y,near:1,far:900}),g.shadow.camera.updateProjectionMatrix(),g.shadow.bias=-4e-4,g.shadow.normalBias=0,g.shadow.radius=2;let x=new r(13688050,8157786,1.2);o.add(g,g.target,x);let S=c===`low`?5e3:c===`medium`?9e3:14e3,te=new l,ie=new Float32Array(S*2*3),ae=new Float32Array(S*2);for(let e=0;e<S;e++){let t=[d(),d(),d()];ie.set(t,e*6),ie.set(t,e*6+3),ae[e*2+1]=1}te.setAttribute(`position`,new b(new Float32Array(S*2*3),3)),te.setAttribute(`aSeed`,new b(ie,3)),te.setAttribute(`aEnd`,new b(ae,1));let E={uCam:{value:new u},uT:{value:0},uRain:{value:0},uBright:{value:1}},me=new t({uniforms:E,vertexShader:`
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
      void main() { if ( vA < 0.01 ) discard; gl_FragColor = vec4( vec3( 0.72, 0.76, 0.82 ) * uBright, 0.32 * vA ); }`,transparent:!0,depthWrite:!1,fog:!1}),O=new h(te,me);O.frustumCulled=!1,O.visible=!1,O.renderOrder=10,o.add(O);let ye=typeof location>`u`||!/[?&]motes=1/.test(location.search)||c===`low`?0:c===`medium`?600:1100,j={uCam:{value:new u},uSun:{value:new u(0,1,0)},uT:{value:0},uScale:{value:900},uK:{value:0},uCol:{value:new f(1,.9,.7)}},M=null;if(ye>0){let e=new Float32Array(ye*3);for(let t=0;t<e.length;t++)e[t]=d();let n=new l;n.setAttribute(`position`,new b(e,3));let r=new t({uniforms:j,vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:2,fog:!1});M=new ee(n,r),M.frustumCulled=!1,M.renderOrder=9,M.name=`motes`,o.add(M)}let xe=new u,P=new v(n),Se=new a,Ce=new p(new C(50,32,16),m.material);Se.add(Ce);let we=null,Te=-1e9,De=-99,Oe=-1,I=new Ee(n,c);I.sun=g,I.reflectHide.push(O),M&&I.reflectHide.push(M);for(let e of[m,g,g.target,x,O])I.mirrorKeep.add(e);M&&I.mirrorKeep.add(M);let L=`clear`,R=`clear`,z=1,ke=13,W=0,G=0,K=new u(0,1,0),Pe=new u(0,-1,0),J=new u,Le=new u,Y=new u,Z=new u,Q=new f,Je=new e,Ye=je[c],Xe=()=>{let e=Ae[L],t=Ae[R],n=z*z*(3-2*z),r={};for(let i of Object.keys(e))r[i]=V(e[i],t[i],n);return r},Ze=()=>{let e=d();return $.hour>4&&$.hour<8&&e<.25?`fog`:e<.3?`clear`:e<.65?`cloudy`:e<.92?`rain`:`fog`},$={dayLength:2400,hour:10,weather:`clear`,rain:0,sunDir:K,autoWeather:!0,timeFlow:!0,sun:g,reflectHide:I.reflectHide,waterAt:null,setReflectSwap(e){I.reflectSwap=e},watchWater(e){I.watchWater(n,e)},mirrorLikely:()=>I.mirrorLikely,mirrorKeep:I.mirrorKeep,mirrorStats:()=>({calls:I.mirrorCalls,tris:I.mirrorTris}),look:X,air:be,isNight:()=>U.night>.5,setWeather(e){$.autoWeather=!1,e!==R&&(L=z>.5?R:L,R=e,z=0,$.weather=e)},setHour(e){$.hour=(e%24+24)%24,ke=$.hour+3+d()*4},update(e,t){G+=e,$.timeFlow&&($.hour=($.hour+e*24/$.dayLength)%24);let r=$.hour;if($.autoWeather&&Math.abs(r-ke%24)<.05){let e=Ze();ke=r+3+d()*4,e!==R&&(L=z>.5?R:L,R=e,z=0,$.weather=e)}z=Math.min(1,z+e/30);let i=Xe();i.rain*=H(.78,.94,i.cloud),$.rain=i.rain,W=i.rain>W?Math.min(i.rain,W+e/20):Math.max(i.rain,W-e/90),ue.uWet.value=W,ue.uRain.value=i.rain,ue.uTime.value=G;let a=($.hour-6.1)/(18.9-6.1)*Math.PI;K.set(Math.cos(a),Math.sin(a)*.88,Math.sin(a)*.47+.05).normalize(),Pe.set(-K.x*.9,-K.y*.85+.12,-K.z+.35).normalize();let{a:s,b:l,t:u}=Fe($.hour),f=V(s.night,l.night,u),p=Math.max(f,H(.5,1,i.gray)*.6*(1-f));ue.uNight.value=B(Math.max(p,H(.08,-.06,K.y)),0,1),U.night=ue.uNight.value,U.hour=$.hour,q(s.top,l.top,u,Q),Ie(Q,i.gray*.8,i.gray*.25),he.set([Q.r,Q.g,Q.b]),q(s.cool,l.cool,u,Q),Ie(Q,i.gray,i.gray*.12),w.set([Q.r,Q.g,Q.b]),q(s.warm,l.warm,u,Q),Ie(Q,i.gray,i.gray*.12),T.set([Q.r,Q.g,Q.b]),q(s.glow,l.glow,u,Q).multiplyScalar(1-i.gray*.85),de.set([Q.r,Q.g,Q.b]),le.set([K.x,K.y,K.z]);{let e=Re($.hour,Be,Ve)*(1-H(.2,.6,i.gray));ze(w,Be,e),ze(T,Ve,e);let t=He($.hour)*.5;t>0&&(Ue(w,t),Ue(T,t));let n=H(-.05,.1,K.y)*(1-i.gray);for(let e=0;e<3;e++)T[e]*=1+.14*n,w[e]*=1-.05*n}o.fog.color.setRGB(w[0],w[1],w[2]);let h=V(s.hz,l.hz,u),_=h*V(.42,1,U.nature);U.haze=_;let v=We($.hour),y=Ge($.hour),b=(1-H(0,.45,i.gray))*v*X.clear,S=1/(1/V(Ye,1900+700*b,_**.8)+1/(Ye*i.fogD)-1/Ye);fe[0]=2.2*i.fogK**.6,fe[1]=S,ce[0]=V(1.3,1,_)+b*V(.2,.1,_),ce[1]=V(.1,.6,h)*(1-i.gray*.8),ce[2]=b*X.aer,ce[3]=X.aerHue,fe[2]=i.fogD<.2?6:30+50*b,pe[0]=22e-5*i.hK*(f>.5?1.3:1)*(1+7*_**1.5)*(1-.4*b),pe[1]=38+i.hK*2+_*14,pe[2]=Math.max(0,U.groundY-34);{let e=Ke($.hour)*i.mist*X.mist;se[0]=.0045*e,se[1]=24+8*(1-H(6.4,8.2,$.hour)),se[2]=6+4*e,se[3]=8,pe[3]=e>0?H(-.04,.1,K.y):0,fe[0]*=1-.3*e,A.uAirM.value=e}U.viewDist=S*1.7;let ee=t;ee.isPerspectiveCamera&&ee.far<26e3&&(ee.far=26e3,ee.updateProjectionMatrix()),D.uMoon.value.copy(Pe),q(s.sun,l.sun,u,D.uSunCol.value),D.uSunK.value=(1-i.cloud*.7)*H(-.03,.02,K.y),D.uMoonK.value=H(.3,.9,f)*(1-i.cloud*.8)*H(-.05,.05,Pe.y),D.uStars.value=H(.5,1,f)*(1-H(.45,.95,i.cloud)),D.uCloud.value=i.cloud,D.uMist.value=B((i.hK-1.3)/6,0,1),D.uTime.value=G;let te=1-f*.82;D.uCloudLit.value.setRGB(1,.97,.94).lerp(Ne.setRGB(T[0],T[1],T[2]).multiplyScalar(1.4),.35).multiplyScalar(te*(1-i.rain*.45)),D.uCloudShade.value.setRGB(w[0],w[1],w[2]).multiplyScalar(.82*(1-i.rain*.3));let C=K.y>-.02;J.copy(C?K:Pe);let ie=V(s.sunI,l.sunI,u),ae=C?ie*H(-.02,.08,K.y)*i.sunK:.8*H(0,.15,Pe.y)*(1-i.cloud*.5);g.intensity=ae,q(s.sun,l.sun,u,g.color),C||g.color.setHex(9414376);let me=C?(1-H(.15,.42,K.y))*H(0,.05,K.y)*X.shade*(1-i.gray):0,ye=C?H(.4,.75,K.y)*X.noon*(1-i.gray):0;g.intensity=ae*(1+.12*ye),g.shadow.intensity=B(i.shadow*(C?.78+.17*me+.14*ye:.5),0,1),q(s.hemiS,l.hemiS,u,x.color),Ie(x.color,i.gray*.6),q(s.hemiG,l.hemiG,u,x.groundColor),x.intensity=V(s.hemiI,l.hemiI,u)*(1-i.gray*.12)*(1-.22*me-.22*ye),oe[0]=i.cloud,oe[3]=V(.8,.25,H(.35,.95,i.cloud))*re.shadows,_e[0]=(_e[0]+ge[0]*e)%ve,_e[1]=(_e[1]+ge[1]*e)%ve;{let e=Math.max(J.y,.12),t=Math.hypot(J.x,e,J.z);ne.set([J.x/t,e/t,J.z/t])}D.uCam.value.copy(t.position);let k=t.position,Ce=Me[c][1],Ee=2*Ce/Me[c][0];Y.crossVectors(J,Z.set(0,1,0)),Y.lengthSq()<1e-6&&Y.set(1,0,0),Y.normalize(),Z.crossVectors(Y,J).normalize();let F=Le.set(0,0,-1).applyQuaternion(t.quaternion);F.y=0,F.lengthSq()>1e-6&&F.normalize().multiplyScalar(Ce*.35);let Ae=k.x+F.x,je=k.y,Qe=k.z+F.z,$e=Math.round((Ae*Y.x+je*Y.y+Qe*Y.z)/Ee)*Ee,et=Math.round((Ae*Z.x+je*Z.y+Qe*Z.z)/Ee)*Ee,tt=Ae*J.x+je*J.y+Qe*J.z;g.target.position.set(0,0,0).addScaledVector(Y,$e).addScaledVector(Z,et).addScaledVector(J,tt),g.position.copy(g.target.position).addScaledVector(J,450),g.target.updateMatrixWorld(),O.visible=i.rain>.01,E.uRain.value=i.rain,E.uT.value=G,E.uCam.value.copy(k),E.uBright.value=.35+.65*(1-f),m.position.copy(k),N.uExposure.value=V(s.exp,l.exp,u)*(1+i.gray*.08),N.uSat.value=i.sat*(1-.24*H(.5,1,h)),N.uMidSat.value=V(-.16,X.midSat,v*(1-.6*i.gray)),N.uContrast.value=X.contrast*v*(1-.5*i.gray),N.uWarm.value=(1-i.gray)*(1+X.warm*y),N.uBloomK.value=.1+f*.35+h*.08*(1-i.gray),N.uStreak.value=f*(.3+.7*W);let nt=V(s.tk,l.tk,u)*(1-i.gray*.5);q(s.sh,l.sh,u,Q);let rt=(Q.r+Q.g+Q.b)/3;N.uShTint.value.set(Q.r-rt,Q.g-rt,Q.b-rt).multiplyScalar(nt*1.5),q(s.hi,l.hi,u,Q),rt=(Q.r+Q.g+Q.b)/3,N.uHiTint.value.set(Q.r-rt,Q.g-rt,Q.b-rt).multiplyScalar(nt*.9*(1-.5*He($.hour))),xe.copy(K).multiplyScalar(5e3).add(k).project(t);let it=Le.set(0,0,-1).applyQuaternion(t.quaternion).dot(K),at=Math.max(Math.abs(xe.x),Math.abs(xe.y)),ot=it>.05?(1-H(1.05,1.9,at))*H(.05,.3,it):0,st=C?1-H(.15,.42,K.y):0;N.uSunUv.value.set(xe.x*.5+.5,xe.y*.5+.5,ot*D.uSunK.value*(.3+.9*h)*(1-i.gray*.7)*(1+X.rays*st)),N.uShaft.value.copy(D.uSunCol.value).multiplyScalar(.9);{let t=ot*D.uSunK.value*(1-i.gray)*H(-.02,.1,K.y),n=1-X.adapt*t*(.55+.45*st);qe+=(n-qe)*(1-Math.exp(-e*(n<qe?2.5:1.1))),N.uExposure.value*=qe}{let e=C?H(0,.07,K.y)*(1-i.gray*.85)*(1-i.rain)*B(g.shadow.intensity*1.3,0,1):0;A.uAirK.value=e*be.k*(.16+.5*h)*(1+be.low*st);{let e=H(0,.6,Math.max(st,Ke($.hour)*i.mist));A.uAirL.value.set(e>0?45*(4e3/45)**(1-e):1e5,1+e)}A.uAirCol.value.copy(g.color),A.uAirSun.value.copy(K),A.uAirP.value.set(Me[c][1]*1.5,U.groundY,55+40*h,.45+.3*st)}{let e=!1,n=$.waterAt;if(n&&k.y<900){let r=Le.set(0,0,-1).applyQuaternion(t.quaternion),i=Math.atan2(r.x,r.z);n(k.x,k.z)&&(e=!0);for(let t=0;t<7&&!e;t++){let r=18*2.05**t;for(let t=-2;t<=2&&!e;t++){let a=i+t*.3;n(k.x+Math.sin(a)*r,k.z+Math.cos(a)*r)&&(e=!0)}}}I.reflect=e}if(M){let e=(1-f)*(1-i.rain)*(.35+.9*h)*V(.45,1,U.nature)*(1-i.gray*.5)*H(-.02,.1,K.y);M.visible=e>.02,j.uK.value=e,j.uCam.value.copy(k),j.uSun.value.copy(K),j.uT.value=G,j.uCol.value.copy(D.uSunCol.value).multiplyScalar(.9);let r=t;j.uScale.value=n.getDrawingBufferSize(Je).y/(2*Math.tan((r.fov??60)*Math.PI/360))}let ct=R===`clear`?0:R===`cloudy`?1:R===`rain`?2:3,lt=Math.abs($.hour-De);if(G-Te>4&&(lt>.15||z<1&&G-Te>8||ct!==Oe)){Te=G,De=$.hour,z>=1&&(Oe=ct);let e=P.fromScene(Se,0,.1,200);we?.dispose(),we=e,o.environment=e.texture}o.environmentIntensity=.25+.75*(1-f)},render(e,t,n){I.render(e,t,n)},resize(e,t){let r=n.getPixelRatio();I.setSize(Math.floor(e*r),Math.floor(t*r))}};return $}export{B as a,H as c,ke as i,P as l,U as n,Oe as o,X as r,F as s,Z as t,D as u};