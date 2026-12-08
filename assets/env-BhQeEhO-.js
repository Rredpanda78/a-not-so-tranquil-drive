import{$t as e,Ft as t,M as n,N as r,O as i,Pt as a,Qt as o,S as s,_t as c,d as l,en as u,gt as d,h as f,it as p,p as m,q as h,rn as g,rt as _,t as v,tn as y,u as b,vt as x,x as S,xt as ee,yt as te,zt as C}from"./three.module-BX1UE8EF.js";import{S as w,_ as ne,a as re,b as ie,c as ae,f as oe,g as se,h as T,i as E,n as ce,o as le,r as ue,s as de,t as D,u as fe,v as pe,x as me,y as he}from"./fog-B1-1om0N.js";var O={uMoon:{value:new u(0,-1,0)},uSunCol:{value:new f(1,.95,.85)},uSunK:{value:1},uMoonK:{value:0},uStars:{value:0},uCloud:{value:.3},uCam:{value:new u},uCloudLit:{value:new f(1,1,1)},uCloudShade:{value:new f(.7,.72,.8)},uTime:{value:0}},k=`
  varying vec3 vDir;
  void main() {
    vDir = normalize( position );
    vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
    gl_Position = p.xyww;
  }
`,A=`
  ${D}
  ${T}
  uniform vec3 uMoon, uSunCol, uCloudLit, uCloudShade, uCam;
  uniform float uSunK, uMoonK, uStars, uCloud, uTime;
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
    float h = max( y, 0.0 );
    vec3 hz = hazeColor( vec3( d.x, max( y, 0.0 ), d.z ) );
    vec3 c = mix( hz, tdFogTop, pow( h, 0.55 ) * 0.9 );
    // 雲：整個世界共用的那一片（clouds.ts）。從鏡頭沿視線打到雲底的平面，那裡有多厚就畫多厚；
    // 地上的雲影查的是同一片，所以天上看到的雲跟地上的影子對得起來、一起飄
    float occ = 0.0;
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
      // 遠的雲融進地平線的霧色
      float far = smoothstep( 7000.0, 38000.0, t );
      cc = mix( cc, hz, clamp( far * 0.8 + ( 1.0 - smoothstep( 0.0, 0.3, y ) ) * 0.35, 0.0, 1.0 ) );
      float a = dens * smoothstep( 0.004, 0.06, y ) * ( 1.0 - far * 0.45 );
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
    // 星星：方向空間的格子，每格最多一顆
    if ( uStars > 0.01 && y > 0.0 ) {
      vec3 sp = d * 220.0;
      vec3 id = floor( sp );
      float hs = h31( id );
      if ( hs > 0.93 ) {
        vec3 f = fract( sp ) - 0.5;
        float r = length( f );
        float tw = 0.7 + 0.3 * sin( uTime * ( 1.0 + hs * 4.0 ) + hs * 50.0 );
        float b = ( hs - 0.93 ) / 0.07;
        c += mix( vec3( 0.75, 0.82, 1.0 ), vec3( 1.0, 0.9, 0.75 ), fract( hs * 17.0 ) ) * smoothstep( 0.12, 0.0, r ) * ( 0.3 + b * 1.4 ) * tw * uStars * ( 1.0 - occ ) * smoothstep( 0.0, 0.25, y );
      }
    }
    gl_FragColor = vec4( c, 1.0 );
  }
`;function ge(e){let n=new t({vertexShader:k,fragmentShader:A,uniforms:{...O,tdFogSun:{value:de},tdFogWarm:{value:fe},tdFogCool:{value:E},tdFogTop:{value:ae},tdFogGlow:{value:re},tdFogB:{value:ue},...w()},side:1,depthWrite:!1,depthTest:!0,fog:!1}),r=new p(new C(e,48,24),n);return r.frustumCulled=!1,r.renderOrder=-10,r.name=`sky`,r}var j={uAirK:{value:0},uAirCol:{value:new f(1,.9,.75)},uAirSun:{value:new u(0,1,0)},uAirP:{value:new y(150,0,70,.45)}},_e={k:1},M=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,N=`
  uniform sampler2D tDepth;
  uniform sampler2DShadow tShadow;
  uniform mat4 uInvPV, uShadowM;
  uniform vec3 uCam, uAirSun;
  uniform vec4 uAirP;
  varying vec2 vUv;
  ${T}
  void main() {
    float z = texture2D( tDepth, vUv ).x;
    vec4 h = uInvPV * vec4( vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0 );
    vec3 v = h.xyz / h.w - uCam;
    float dist = length( v );
    vec3 dir = v / max( dist, 1e-3 );
    float tMax = min( dist, uAirP.x );
    float dt = tMax / float( STEPS );
    // 每個像素起點錯開一點（之後模糊掉），步數少也不會一圈一圈的
    float t = dt * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    float lit = 0.0, all = 0.0, cl = 1.0;
    for ( int i = 0; i < STEPS; i ++ ) {
      vec3 p = uCam + dir * t;
      vec4 sc = uShadowM * vec4( p, 1.0 );
      float s = 1.0;
      if ( sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0 ) s = texture( tShadow, vec3( sc.xy, sc.z ) );
      // 雲很大一片：每四步查一次就夠
      if ( i % 4 == 0 ) cl = tdCloudShade( p );
      float dens = exp( - max( p.y - uAirP.y, 0.0 ) / uAirP.z );
      lit += s * cl * dens;
      all += dens;
      t += dt;
    }
    float k = dt / uAirP.x;
    // 朝太陽看最亮（Henyey-Greenstein，g = 0.6，正對太陽 = 1），側面、背面留一點
    float cs = dot( dir, uAirSun );
    float ph = 0.16 + 0.84 * 0.064 / pow( max( 1.36 - 1.2 * cs, 0.16 ), 1.5 );
    gl_FragColor = vec4( vec3( ( lit - uAirP.w * all ) * k * ph ), 1.0 );
  }
`,P=class{mat;a=null;b=null;constructor(e,n){this.mat=new t({vertexShader:M,fragmentShader:N,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{STEPS:n},uniforms:{tDepth:{value:e},tShadow:{value:null},uInvPV:{value:new _},uShadowM:{value:new _},uCam:{value:new u},uAirSun:j.uAirSun,uAirP:j.uAirP,...w()}})}render(e,t,r,i,a,o,s){let c=r.shadow.map?r.shadow.map.depthTexture:null;if(j.uAirK.value<.004||!c||!r.castShadow||e.shadowMap.type!==1)return null;let l=Math.max(2,i>>1),u=Math.max(2,a>>1);if(!this.a||!this.b||this.a.width!==l||this.a.height!==u){this.a?.dispose(),this.b?.dispose();let e={type:n,depthBuffer:!1};this.a=new g(l,u,e),this.b=new g(l,u,e),this.a.texture.name=`td-air`}let d=this.mat.uniforms,f=t;return d.uInvPV.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),d.uShadowM.value.copy(r.shadow.matrix),d.uCam.value.setFromMatrixPosition(f.matrixWorld),d.tShadow.value=c,o(this.mat,this.a),s.uniforms.tSrc.value=this.a.texture,s.uniforms.uDir.value.set(1.3/l,0),o(s,this.b),s.uniforms.tSrc.value=this.b.texture,s.uniforms.uDir.value.set(0,1.3/u),o(s,this.a),this.a.texture}dispose(){this.a?.dispose(),this.b?.dispose(),this.mat.dispose()}},F={uExposure:{value:1},uSat:{value:1},uWarm:{value:1},uBloomK:{value:.5},uVignette:{value:.16},uSunUv:{value:new u},uShaft:{value:new f(1,.8,.6)},uShTint:{value:new u},uHiTint:{value:new u},uAspect:{value:1.78},uStreak:{value:0}},I={tRefl:{value:null},uReflM:{value:new _},uReflK:{value:0}},ve=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }
`,ye=`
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
`,be=`
  uniform sampler2D tSrc;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D( tSrc, vUv ).rgb * 0.227;
    c += ( texture2D( tSrc, vUv + uDir * 1.385 ).rgb + texture2D( tSrc, vUv - uDir * 1.385 ).rgb ) * 0.316;
    c += ( texture2D( tSrc, vUv + uDir * 3.231 ).rgb + texture2D( tSrc, vUv - uDir * 3.231 ).rgb ) * 0.07;
    gl_FragColor = vec4( c, 1.0 );
  }
`,xe=`
  uniform sampler2D tColor, tBloom1, tBloom2, tBloom3;
  uniform float uExposure, uSat, uWarm, uBloomK, uVignette, uHasBloom, uAspect;
  uniform vec3 uSunUv, uShaft, uShTint, uHiTint;
  uniform float uStreak;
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
    p = mix( vec3( l ), p, uSat * ( 1.0 - 0.16 * mid ) );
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
`,Se=class r{rt;b1a=null;b1b=null;b2a=null;b2b=null;b3a=null;b3b=null;quad;qScene=new a;qCam=new d(-1,1,1,-1,0,1);bright;blur;comp;bloom;reflect=!1;reflectEvery=1;reflectHide=[];reflectSwap=null;get mirrorLikely(){return this.reflOn&&this.reflect}refl=null;vcam=new c;frame=0;reflOn;seen=null;seenAt=-1e9;inMain=!1;sun=null;air=null;constructor(r,i){let a=r.getDrawingBufferSize(new e),s=typeof location<`u`?location.search:``;this.bloom=i!==`low`,this.reflOn=i!==`low`&&!/[?&]refl=0/.test(s),this.reflectEvery=i===`high`?1:2;let c=i!==`low`&&!/[?&]shafts=0/.test(s)?new S(a.x,a.y,o):null;this.rt=new g(a.x,a.y,{type:n,samples:i===`low`?0:4,depthBuffer:!0,...c?{depthTexture:c}:{}}),this.rt.texture.name=`td-post-color`,c&&(this.air=new P(c,i===`high`?24:12));let l=(e,n)=>new t({vertexShader:ve,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=l(ye,{tSrc:{value:null},uTexel:{value:new e}}),this.blur=l(be,{tSrc:{value:null},uDir:{value:new e}}),this.comp=l(xe,{tColor:{value:this.rt.texture},tBloom1:{value:null},tBloom2:{value:null},tBloom3:{value:null},uHasBloom:{value:+!!this.bloom},tAir:{value:null},uAirOn:{value:0},uAirK:j.uAirK,uAirCol:j.uAirCol,uGrain:{value:new e(0,/[?&]grain=0/.test(s)?0:i===`low`?.008:.013)},...F}),this.quad=new p(new te(2,2),this.comp),this.quad.frustumCulled=!1,this.qScene.add(this.quad),this.bloom&&this.makeBloom(a.x,a.y)}makeBloom(e,t){let r={type:n,depthBuffer:!1};for(let e of[this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b])e?.dispose();let i=Math.max(1,Math.round(e/4)),a=Math.max(1,Math.round(t/4)),o=Math.max(1,Math.round(e/8)),s=Math.max(1,Math.round(t/8));this.b1a=new g(i,a,r),this.b1b=new g(i,a,r),this.b2a=new g(o,s,r),this.b2b=new g(o,s,r),this.comp.uniforms.tBloom1.value=this.b1a.texture,this.comp.uniforms.tBloom2.value=this.b2a.texture;let c=Math.max(1,Math.round(e/16)),l=Math.max(1,Math.round(t/16));this.b3a=new g(c,l,r),this.b3b=new g(c,l,r),this.comp.uniforms.tBloom3.value=this.b3a.texture}setSize(e,t){this.rt.setSize(e,t),F.uAspect.value=e/Math.max(1,t),this.bloom&&this.makeBloom(e,t)}renderReflection(e,t,i){let a=i,o=Math.max(2,this.rt.width>>1),s=Math.max(2,this.rt.height>>1);this.refl?(this.refl.width!==o||this.refl.height!==s)&&this.refl.setSize(o,s):(this.refl=new g(o,s,{type:n,depthBuffer:!0}),this.refl.texture.name=`td-reflection`,I.tRefl.value=this.refl.texture),a.updateMatrixWorld();let c=a.matrixWorld.elements,l=this.vcam;l.position.set(c[12],-c[13],c[14]),l.up.set(c[4],-c[5],c[6]),l.lookAt(c[12]-c[8],-(c[13]-c[9]),c[14]-c[10]),l.near=a.near,l.far=a.far,l.projectionMatrix.copy(a.projectionMatrix),l.projectionMatrixInverse.copy(a.projectionMatrixInverse),l.updateMatrixWorld(),I.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse);let u=r.plane.set(r.up,-.05).applyMatrix4(l.matrixWorldInverse),d=r.v4.set(u.normal.x,u.normal.y,u.normal.z,u.constant),f=l.projectionMatrix.elements,p=r.q4;p.x=(Math.sign(d.x)+f[8])/f[0],p.y=(Math.sign(d.y)+f[9])/f[5],p.z=-1,p.w=(1+f[10])/f[14],d.multiplyScalar(2/d.dot(p)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1,f[14]=d.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let m=this.reflectHide.map(e=>e.visible);for(let e of this.reflectHide)e.visible=!1;for(let e of t.children)this.mirrorKeep.has(e)||this.mirrorHide(e);this.reflectSwap?.(!0);let h=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.refl);let _=e.info.render,v=e.info.autoReset?0:_.calls,y=e.info.autoReset?0:_.triangles;e.render(t,l),this.mirrorCalls=_.calls-v,this.mirrorTris=_.triangles-y,e.shadowMap.autoUpdate=h,this.reflectSwap?.(!1);for(let e of this.mHid)e.visible=!0;this.mHid.length=0,this.reflectHide.forEach((e,t)=>e.visible=m[t])}mirrorKeep=new Set;mirrorCalls=0;mirrorTris=0;mHid=[];static hasLight(e){if(e.isLight)return!0;let t=e.children;for(let e=0;e<t.length;e++)if(t[e].visible&&r.hasLight(t[e]))return!0;return!1}mirrorHide(e){if(!e.visible||e.isLight)return;if(!r.hasLight(e)){e.visible=!1,this.mHid.push(e);return}let t=e.children;for(let e=0;e<t.length;e++)this.mirrorHide(t[e])}watchWater(e,n){n.renderOrder=3;let r=typeof location<`u`&&/[?&]seadbg=1/.test(location.search),i=new p(new m(3e3,40).rotateX(-Math.PI/2),new t({vertexShader:`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`void main() { vec2 f = mod( gl_FragCoord.xy, 6.0 ); if ( f.x > 1.0 || f.y > 1.0 ) discard; gl_FragColor = vec4( 60.0, 0.0, 60.0, 1.0 ); }`,colorWrite:r,depthWrite:!1,toneMapped:!1}));i.name=`water-probe`,i.renderOrder=r?4:2,i.frustumCulled=!1,i.position.y=.05,i.visible=!1,(n.parent??n).add(i),this.probe=i,this.seen=new Ce(e.getContext(),i,()=>this.inMain)}probe=null;static plane=new x;static up=new u(0,1,0);static v4=new y;static q4=new y;pass(e,t,n){this.quad.material=e,n.setRenderTarget(t),n.render(this.qScene,this.qCam)}render(t,n,r){let i=t.getDrawingBufferSize(new e);(i.x!==this.rt.width||i.y!==this.rt.height)&&this.setSize(i.x,i.y);let a=t.autoClear;this.frame++;let o=r.position.y;this.seen&&this.seen.poll()&&(this.seenAt=this.frame);let s=!this.seen||this.frame-this.seenAt<30;if(this.reflOn&&this.reflect&&s&&o>.3?((!this.refl||this.frame%this.reflectEvery===0||I.uReflK.value<.5)&&this.renderReflection(t,n,r),I.uReflK.value=1):(I.uReflK.value=0,this.mirrorCalls=0,this.mirrorTris=0),this.probe&&(this.probe.visible=!0,this.probe.position.set(r.position.x,.05,r.position.z),this.probe.updateMatrixWorld()),t.setRenderTarget(this.rt),this.inMain=!0,t.render(n,r),this.inMain=!1,this.probe&&(this.probe.visible=!1),this.bloom&&this.b1a&&this.b1b&&this.b2a&&this.b2b&&(this.bright.uniforms.tSrc.value=this.rt.texture,this.bright.uniforms.uTexel.value.set(1/this.rt.width,1/this.rt.height),this.pass(this.bright,this.b1a,t),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(1/this.b1a.width,0),this.pass(this.blur,this.b1b,t),this.blur.uniforms.tSrc.value=this.b1b.texture,this.blur.uniforms.uDir.value.set(0,1/this.b1a.height),this.pass(this.blur,this.b1a,t),this.blur.uniforms.tSrc.value=this.b1a.texture,this.blur.uniforms.uDir.value.set(2/this.b2a.width,0),this.pass(this.blur,this.b2b,t),this.blur.uniforms.tSrc.value=this.b2b.texture,this.blur.uniforms.uDir.value.set(0,2/this.b2a.height),this.pass(this.blur,this.b2a,t),this.b3a&&this.b3b))for(let e=0;e<2;e++){let n=e===0?2:2.6;this.blur.uniforms.tSrc.value=e===0?this.b2a.texture:this.b3a.texture,this.blur.uniforms.uDir.value.set(n/this.b3a.width,0),this.pass(this.blur,this.b3b,t),this.blur.uniforms.tSrc.value=this.b3b.texture,this.blur.uniforms.uDir.value.set(0,n/this.b3a.height),this.pass(this.blur,this.b3a,t)}{let e=this.air&&this.sun?this.air.render(t,r,this.sun,this.rt.width,this.rt.height,(e,n)=>this.pass(e,n,t),this.blur):null;this.comp.uniforms.tAir.value=e,this.comp.uniforms.uAirOn.value=+!!e}this.comp.uniforms.uGrain.value.x=this.frame%61*7.31,this.pass(this.comp,null,t),t.autoClear=a}dispose(){for(let e of[this.rt,this.b1a,this.b1b,this.b2a,this.b2b,this.b3a,this.b3b,this.refl])e?.dispose();this.rt.depthTexture?.dispose(),this.air?.dispose()}},Ce=class{gl;q;busy=!1;open=!1;drawn=!1;hit=!1;constructor(e,t,n){this.gl=e,this.q=e.createQuery();let r=t.onBeforeRender,i=t.onAfterRender;t.onBeforeRender=(...i)=>{r.apply(t,i),n()&&(this.drawn=!0,this.q&&!this.busy&&!this.open&&(e.beginQuery(e.ANY_SAMPLES_PASSED,this.q),this.open=!0))},t.onAfterRender=(...n)=>{this.open&&(e.endQuery(e.ANY_SAMPLES_PASSED),this.open=!1,this.busy=!0),i.apply(t,n)}}poll(){let e=this.gl;return this.busy&&this.q&&e.getQueryParameter(this.q,e.QUERY_RESULT_AVAILABLE)&&(this.hit=!!e.getQueryParameter(this.q,e.QUERY_RESULT),this.busy=!1),!this.drawn&&!this.busy&&(this.hit=!1),this.drawn=!1,this.hit}};function we(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Te(e,t,n=0){let r=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}var Ee=.5*(Math.sqrt(3)-1),L=(3-Math.sqrt(3))/6,R=new Float32Array([1,-1,1,-1,1,-1,0,0,.7071,-.7071,.7071,-.7071]),z=new Float32Array([0,0,1,1,-1,-1,1,-1,.7071,.7071,-.7071,-.7071]),B=class{perm=new Uint8Array(512);pm12=new Uint8Array(512);constructor(e){let t=we(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}for(let e=0;e<512;e++)this.perm[e]=n[e&255],this.pm12[e]=this.perm[e]%12}noise(e,t){let n=this.perm,r=this.pm12,i=(e+t)*Ee,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*L,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+L,p=l-d+L,m=c-1+2*L,h=l-1+2*L,g=a&255,_=o&255,v=0,y=.5-c*c-l*l;if(y>0){let e=r[g+n[_]];y*=y,v+=y*y*(R[e]*c+z[e]*l)}let b=.5-f*f-p*p;if(b>0){let e=r[g+u+n[_+d]];b*=b,v+=b*b*(R[e]*f+z[e]*p)}let x=.5-m*m-h*h;if(x>0){let e=r[g+1+n[_+1]];x*=x,v+=x*x*(R[e]*m+z[e]*h)}return 70*v}fbm(e,t,n,r=2.03,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise(e*o+l*17.3,t*o-l*9.1),c+=a,a*=i,o*=r;return s/c}},De=(e,t,n)=>e<t?t:e>n?n:e,V=(e,t,n)=>e+(t-e)*n;function H(e,t,n){let r=De((n-e)/(t-e),0,1);return r*r*(3-2*r)}var U={viewDist:1700,night:0,hour:10,nature:1,groundY:0,haze:.3},W=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>({h:e,top:t,cool:n,warm:r,glow:i,sun:a,sunI:o,hemiS:s,hemiG:c,hemiI:l,exp:u,night:d,hz:f,sh:p,hi:m,tk:h}),G=[W(0,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07),W(4.6,923192,2304600,3945826,787974,9414376,.36,5002886,2369078,.92,1.25,1,.6,2763888,16756858,.07),W(5.6,2898554,8023204,15504512,6959648,16750186,.5,8422578,4470840,.82,1.12,.6,1,5917340,16754832,.08),W(6.6,5665458,12298440,16761998,9064488,16757372,1.7,11579612,7362634,1.05,1.05,0,.92,7101092,16763016,.08),W(8.6,6261964,11977438,15915194,4206628,16773340,2.6,13162224,8024664,1.2,1,0,.45,6322344,16770752,.05),W(12,5933776,12110563,15327699,3024930,16774890,2.9,13688050,8157786,1.25,.98,0,.22,6979752,16773336,.035),W(15.5,6261708,11977948,15783608,4075038,16772304,2.7,13423852,8287316,1.2,1,0,.3,6978216,16771272,.045),W(16.8,5932230,13156562,16305304,7358502,16765082,2.8,12372202,8811098,1.1,1.02,0,.56,6972578,16766618,.07),W(17.8,5208256,14334134,16759924,11561512,16751176,3.1,10530530,9071178,.92,1.04,0,.82,7360668,16760944,.08),W(18.55,3949718,11572400,16744048,13127732,16746066,1.9,10920642,7624780,.95,1.08,.25,1,7097494,16746144,.08),W(19.3,1976928,3828872,11172022,4464684,16740416,.3,5927076,2761776,.74,1.16,.85,.9,1993340,13148392,.08),W(20.3,396066,1186878,1844296,0,9414376,.42,4871812,2303540,.95,1.3,1,.42,1846378,16756832,.07)],Oe={clear:{cloud:.26,fogK:1,fogD:1,hK:1,sunK:1,sat:1,rain:0,gray:0,shadow:1},cloudy:{cloud:.8,fogK:1.2,fogD:.6,hK:1.5,sunK:.42,sat:.86,rain:0,gray:.45,shadow:.35},rain:{cloud:.96,fogK:1.6,fogD:.26,hK:2.6,sunK:.22,sat:.74,rain:1,gray:.72,shadow:.15},fog:{cloud:.6,fogK:2.2,fogD:.06,hK:9,sunK:.5,sat:.8,rain:0,gray:.62,shadow:.45}},ke={low:1e4,medium:1e4,high:1e4},Ae={low:[1024,55],medium:[2048,85],high:[4096,120]},je=new f,K=new f,q=new f;function Me(e){let t=(e%24+24)%24,n=0;for(;n<G.length-1&&G[n+1].h<=t;)n++;if(n>=G.length-1)return{a:G[G.length-1],b:G[0],t:0};let r=G[n],i=G[n+1],a=(t-r.h)/(i.h-r.h);return{a:r,b:i,t:a*a*(3-2*a)}}function J(e,t,n,r){return je.setHex(e),K.setHex(t),r.copy(je).lerp(K,n)}function Ne(e,t,n=0){let r=e.r*.3+e.g*.55+e.b*.15;return e.lerp(q.setRGB(r,r*1.01,r*1.05),t).multiplyScalar(1-n)}function Pe(n,o,c){let d=we(99),m=ge(21e3);o.add(m),o.fog=new i(12110048,200,2e3),o.background=null;let g=new s(16777215,2.8),[_,y]=Ae[c];g.castShadow=!0,g.shadow.mapSize.set(_,_),Object.assign(g.shadow.camera,{left:-y,right:y,top:y,bottom:-y,near:1,far:900}),g.shadow.camera.updateProjectionMatrix(),g.shadow.bias=-4e-4,g.shadow.normalBias=0,g.shadow.radius=2;let x=new r(13688050,8157786,1.2);o.add(g,g.target,x);let S=c===`low`?5e3:c===`medium`?9e3:14e3,te=new l,w=new Float32Array(S*2*3),T=new Float32Array(S*2);for(let e=0;e<S;e++){let t=[d(),d(),d()];w.set(t,e*6),w.set(t,e*6+3),T[e*2+1]=1}te.setAttribute(`position`,new b(new Float32Array(S*2*3),3)),te.setAttribute(`aSeed`,new b(w,3)),te.setAttribute(`aEnd`,new b(T,1));let D={uCam:{value:new u},uT:{value:0},uRain:{value:0},uBright:{value:1}},k=new t({uniforms:D,vertexShader:`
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
      void main() { if ( vA < 0.01 ) discard; gl_FragColor = vec4( vec3( 0.72, 0.76, 0.82 ) * uBright, 0.32 * vA ); }`,transparent:!0,depthWrite:!1,fog:!1}),A=new h(te,k);A.frustumCulled=!1,A.visible=!1,A.renderOrder=10,o.add(A);let M=c===`low`?0:c===`medium`?600:1100,N={uCam:{value:new u},uSun:{value:new u(0,1,0)},uT:{value:0},uScale:{value:900},uK:{value:0},uCol:{value:new f(1,.9,.7)}},P=null;if(M>0){let e=new Float32Array(M*3);for(let t=0;t<e.length;t++)e[t]=d();let n=new l;n.setAttribute(`position`,new b(e,3));let r=new t({uniforms:N,vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:2,fog:!1});P=new ee(n,r),P.frustumCulled=!1,P.renderOrder=9,P.name=`motes`,o.add(P)}let I=new u,ve=new v(n),ye=new a,be=new p(new C(50,32,16),m.material);ye.add(be);let xe=null,Ce=-1e9,Te=-99,Ee=-1,L=new Se(n,c);L.sun=g,L.reflectHide.push(A),P&&L.reflectHide.push(P);for(let e of[m,g,g.target,x,A])L.mirrorKeep.add(e);P&&L.mirrorKeep.add(P);let R=`clear`,z=`clear`,B=1,W=13,G=0,K=0,q=new u(0,1,0),Pe=new u(0,-1,0),Y=new u,Fe=new u,X=new u,Ie=new u,Z=new f,Le=new e,Re=ke[c],ze=()=>{let e=Oe[R],t=Oe[z],n=B*B*(3-2*B),r={};for(let i of Object.keys(e))r[i]=V(e[i],t[i],n);return r},Be=()=>{let e=d();return Q.hour>4&&Q.hour<8&&e<.25?`fog`:e<.3?`clear`:e<.65?`cloudy`:e<.92?`rain`:`fog`},Q={dayLength:1440,hour:10,weather:`clear`,rain:0,sunDir:q,autoWeather:!0,timeFlow:!0,sun:g,reflectHide:L.reflectHide,waterAt:null,setReflectSwap(e){L.reflectSwap=e},watchWater(e){L.watchWater(n,e)},mirrorLikely:()=>L.mirrorLikely,mirrorKeep:L.mirrorKeep,mirrorStats:()=>({calls:L.mirrorCalls,tris:L.mirrorTris}),isNight:()=>U.night>.5,setWeather(e){Q.autoWeather=!1,e!==z&&(R=B>.5?z:R,z=e,B=0,Q.weather=e)},setHour(e){Q.hour=(e%24+24)%24,W=Q.hour+3+d()*4},update(e,t){K+=e,Q.timeFlow&&(Q.hour=(Q.hour+e*24/Q.dayLength)%24);let r=Q.hour;if(Q.autoWeather&&Math.abs(r-W%24)<.05){let e=Be();W=r+3+d()*4,e!==z&&(R=B>.5?z:R,z=e,B=0,Q.weather=e)}B=Math.min(1,B+e/30);let i=ze();i.rain*=H(.78,.94,i.cloud),Q.rain=i.rain,G=i.rain>G?Math.min(i.rain,G+e/20):Math.max(i.rain,G-e/90),oe.uWet.value=G,oe.uRain.value=i.rain,oe.uTime.value=K;let a=(Q.hour-6.1)/(18.9-6.1)*Math.PI;q.set(Math.cos(a),Math.sin(a)*.88,Math.sin(a)*.47+.05).normalize(),Pe.set(-q.x*.9,-q.y*.85+.12,-q.z+.35).normalize();let{a:s,b:l,t:u}=Me(Q.hour),f=V(s.night,l.night,u),p=Math.max(f,H(.5,1,i.gray)*.6*(1-f));oe.uNight.value=De(Math.max(p,H(.08,-.06,q.y)),0,1),U.night=oe.uNight.value,U.hour=Q.hour,J(s.top,l.top,u,Z),Ne(Z,i.gray*.8,i.gray*.25),ae.set([Z.r,Z.g,Z.b]),J(s.cool,l.cool,u,Z),Ne(Z,i.gray,i.gray*.12),E.set([Z.r,Z.g,Z.b]),J(s.warm,l.warm,u,Z),Ne(Z,i.gray,i.gray*.12),fe.set([Z.r,Z.g,Z.b]),J(s.glow,l.glow,u,Z).multiplyScalar(1-i.gray*.85),re.set([Z.r,Z.g,Z.b]),de.set([q.x,q.y,q.z]),o.fog.color.setRGB(E[0],E[1],E[2]);let h=V(s.hz,l.hz,u),_=h*V(.42,1,U.nature);U.haze=_;let v=1/(1/V(Re,1900,_**.8)+1/(Re*i.fogD)-1/Re);ce[0]=2.2*i.fogK**.6,ce[1]=v,ue[0]=V(1.3,1,_),ue[1]=V(.1,.6,h)*(1-i.gray*.8),ce[2]=i.fogD<.2?6:30,le[0]=22e-5*i.hK*(f>.5?1.3:1)*(1+7*_**1.5),le[1]=38+i.hK*2+_*14,le[2]=Math.max(0,U.groundY-34),U.viewDist=v*1.7;let y=t;y.isPerspectiveCamera&&y.far<26e3&&(y.far=26e3,y.updateProjectionMatrix()),O.uMoon.value.copy(Pe),J(s.sun,l.sun,u,O.uSunCol.value),O.uSunK.value=(1-i.cloud*.7)*H(-.03,.02,q.y),O.uMoonK.value=H(.3,.9,f)*(1-i.cloud*.8)*H(-.05,.05,Pe.y),O.uStars.value=H(.5,1,f)*(1-i.cloud*.95),O.uCloud.value=i.cloud,O.uTime.value=K;let b=1-f*.82;O.uCloudLit.value.setRGB(1,.97,.94).lerp(je.setRGB(fe[0],fe[1],fe[2]).multiplyScalar(1.4),.35).multiplyScalar(b*(1-i.rain*.45)),O.uCloudShade.value.setRGB(E[0],E[1],E[2]).multiplyScalar(.82*(1-i.rain*.3));let S=q.y>-.02;Y.copy(S?q:Pe);let ee=V(s.sunI,l.sunI,u),te=S?ee*H(-.02,.08,q.y)*i.sunK:.8*H(0,.15,Pe.y)*(1-i.cloud*.5);g.intensity=te,J(s.sun,l.sun,u,g.color),S||g.color.setHex(9414376),g.shadow.intensity=De(i.shadow*(S?.78:.5),0,1),J(s.hemiS,l.hemiS,u,x.color),Ne(x.color,i.gray*.6),J(s.hemiG,l.hemiG,u,x.groundColor),x.intensity=V(s.hemiI,l.hemiI,u)*(1-i.gray*.12),pe[0]=i.cloud,pe[3]=V(.8,.25,H(.35,.95,i.cloud))*ie.shadows,he[0]=(he[0]+se[0]*e)%ne,he[1]=(he[1]+se[1]*e)%ne;{let e=Math.max(Y.y,.12),t=Math.hypot(Y.x,e,Y.z);me.set([Y.x/t,e/t,Y.z/t])}O.uCam.value.copy(t.position);let C=t.position,w=Ae[c][1],T=2*w/Ae[c][0];X.crossVectors(Y,Ie.set(0,1,0)),X.lengthSq()<1e-6&&X.set(1,0,0),X.normalize(),Ie.crossVectors(X,Y).normalize();let k=Fe.set(0,0,-1).applyQuaternion(t.quaternion);k.y=0,k.lengthSq()>1e-6&&k.normalize().multiplyScalar(w*.35);let ge=C.x+k.x,M=C.y,be=C.z+k.z,Se=Math.round((ge*X.x+M*X.y+be*X.z)/T)*T,we=Math.round((ge*Ie.x+M*Ie.y+be*Ie.z)/T)*T,Oe=ge*Y.x+M*Y.y+be*Y.z;g.target.position.set(0,0,0).addScaledVector(X,Se).addScaledVector(Ie,we).addScaledVector(Y,Oe),g.position.copy(g.target.position).addScaledVector(Y,450),g.target.updateMatrixWorld(),A.visible=i.rain>.01,D.uRain.value=i.rain,D.uT.value=K,D.uCam.value.copy(C),D.uBright.value=.35+.65*(1-f),m.position.copy(C),F.uExposure.value=V(s.exp,l.exp,u)*(1+i.gray*.08),F.uSat.value=i.sat*(1-.24*H(.5,1,h)),F.uWarm.value=1-i.gray,F.uBloomK.value=.35+f*.45+h*.22*(1-i.gray),F.uStreak.value=f*(.3+.7*G);let ke=V(s.tk,l.tk,u)*(1-i.gray*.5);J(s.sh,l.sh,u,Z);let $=(Z.r+Z.g+Z.b)/3;F.uShTint.value.set(Z.r-$,Z.g-$,Z.b-$).multiplyScalar(ke*1.5),J(s.hi,l.hi,u,Z),$=(Z.r+Z.g+Z.b)/3,F.uHiTint.value.set(Z.r-$,Z.g-$,Z.b-$).multiplyScalar(ke*.9),I.copy(q).multiplyScalar(5e3).add(C).project(t);let Ve=Fe.set(0,0,-1).applyQuaternion(t.quaternion).dot(q),He=Math.max(Math.abs(I.x),Math.abs(I.y)),Ue=Ve>.05?(1-H(1.05,1.9,He))*H(.05,.3,Ve):0;F.uSunUv.value.set(I.x*.5+.5,I.y*.5+.5,Ue*O.uSunK.value*(.3+.9*h)*(1-i.gray*.7)),F.uShaft.value.copy(O.uSunCol.value).multiplyScalar(.9);{let e=S?H(.03,.14,q.y)*(1-i.gray*.85)*(1-i.rain)*De(g.shadow.intensity*1.3,0,1):0;j.uAirK.value=e*_e.k*(.16+.5*h),j.uAirCol.value.copy(g.color),j.uAirSun.value.copy(q),j.uAirP.value.set(Ae[c][1]*1.5,U.groundY,55+40*h,.45)}{let e=!1,n=Q.waterAt;if(n&&C.y<900){let r=Fe.set(0,0,-1).applyQuaternion(t.quaternion),i=Math.atan2(r.x,r.z);n(C.x,C.z)&&(e=!0);for(let t=0;t<7&&!e;t++){let r=18*2.05**t;for(let t=-2;t<=2&&!e;t++){let a=i+t*.3;n(C.x+Math.sin(a)*r,C.z+Math.cos(a)*r)&&(e=!0)}}}L.reflect=e}if(P){let e=(1-f)*(1-i.rain)*(.35+.9*h)*V(.45,1,U.nature)*(1-i.gray*.5)*H(-.02,.1,q.y);P.visible=e>.02,N.uK.value=e,N.uCam.value.copy(C),N.uSun.value.copy(q),N.uT.value=K,N.uCol.value.copy(O.uSunCol.value).multiplyScalar(.9);let r=t;N.uScale.value=n.getDrawingBufferSize(Le).y/(2*Math.tan((r.fov??60)*Math.PI/360))}let We=z===`clear`?0:z===`cloudy`?1:z===`rain`?2:3,Ge=Math.abs(Q.hour-Te);if(K-Ce>4&&(Ge>.15||B<1&&K-Ce>8||We!==Ee)){Ce=K,Te=Q.hour,B>=1&&(Ee=We);let e=ve.fromScene(ye,0,.1,200);xe?.dispose(),xe=e,o.environment=e.texture}o.environmentIntensity=.25+.75*(1-f)},render(e,t,n){L.render(e,t,n)},resize(e,t){let r=n.getPixelRatio();L.setSize(Math.floor(e*r),Math.floor(t*r))}};return Q}export{Te as a,I as c,De as i,U as n,we as o,B as r,H as s,Pe as t};