import{Dt as e,J as t,Mt as n,Ot as r,Xt as i,Y as a,Zt as o,b as s,i as c,n as l,r as u}from"./three.module-BX1UE8EF.js";var d=new Float32Array([.3,1500,1/5200,.7]),f=new Float32Array([0,0,0,0]),p=new Float32Array([.3,.9,.3]),m={shadows:1},h=[11,4.5],g=20800;function _(e){let t=new Uint8Array(512),n=new Float32Array(512),r=e>>>0,i=()=>{r=r+1831565813>>>0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};for(let e=0;e<256;e++)t[e]=e;for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}for(let e=0;e<256;e++){t[e+256]=t[e];let r=i()*6.2831853;n[e*2]=Math.cos(r),n[e*2+1]=Math.sin(r)}let a=(e,r,i,a,o)=>{let s=t[t[(e%i+i)%i]+(r%i+i)%i];return n[s*2]*a+n[s*2+1]*o};return(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),o=e-r,s=t-i,c=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),u=a(r,i,n,o,s),d=a(r+1,i,n,o-1,s),f=a(r,i+1,n,o,s-1),p=a(r+1,i+1,n,o-1,s-1);return u+(d-u)*c+(f-u+(u-d+p-f)*c)*l}}function v(){let e=new Uint8Array(131072),i=new Float32Array(65536),c=new Uint32Array(65536);for(let t=0;t<2;t++){let n=_(t===0?20261:90417);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let a=0,o=.5,s=t===0?4:5,c=n(r/256*3+11.3,e/256*3+2.7,3)*.045,l=n(r/256*3+5.1,e/256*3+8.9,3)*.045;for(let t=0;t<5;t++)a+=o*n((r/256+c)*s,(e/256+l)*s,s),s*=2,o*=.5;i[e*256+r]=a}for(let e=0;e<65536;e++)c[e]=e;c.sort((e,t)=>i[e]-i[t]);for(let n=0;n<65536;n++)e[c[n]*2+t]=Math.round(n/65535*255)}let l=new s(e,256,256,r,o);return l.wrapS=l.wrapT=n,l.magFilter=t,l.minFilter=a,l.generateMipmaps=!0,l.anisotropy=8,l.colorSpace=``,l.name=`td-clouds`,l.needsUpdate=!0,l}var y=v(),b=()=>({tdCloudTex:{value:y},tdCloudA:{value:d},tdCloudB:{value:f},tdCloudDir:{value:p}}),x=`
  uniform sampler2D tdCloudTex;
  uniform vec4 tdCloudA, tdCloudB;
  uniform vec3 tdCloudDir;
  float tdCloudField( vec2 p ) {
    vec2 q = ( p + tdCloudB.xy ) * tdCloudA.z;
    return texture2D( tdCloudTex, q ).r * 0.72 + texture2D( tdCloudTex, q * 0.25 + vec2( 0.37, 0.11 ) ).g * 0.28;
  }
  float tdCloudAt( vec2 p ) {
    float e = 1.0 - tdCloudA.x;
    return smoothstep( e - 0.06, e + 0.16, tdCloudField( p ) );
  }
  float tdCloudShade( vec3 w ) {
    if ( tdCloudA.w < 0.004 ) return 1.0;
    float t = max( tdCloudA.y - w.y, 0.0 ) / tdCloudDir.y;
    return 1.0 - tdCloudA.w * tdCloudAt( w.xz + tdCloudDir.xz * t );
  }
`,S=384,C=2,w=S*C,T=new Float32Array([0,0,1/w,0]),E=new Float32Array([0,0,0,0]),D=new Uint8Array(S*S*4),O=new s(D,S,S,e,o);O.magFilter=t,O.minFilter=t,O.generateMipmaps=!1,O.needsUpdate=!0;var k=()=>({tdLampMap:{value:O},tdLampA:{value:T},tdLampB:{value:E}}),A=`
  uniform sampler2D tdLampMap;
  uniform vec4 tdLampA, tdLampB;
  vec3 tdLampLight( vec3 w ) {
    if ( tdLampA.w < 0.003 ) return vec3( 0.0 );
    vec2 uv = ( w.xz - tdLampA.xy ) * tdLampA.z;
    vec2 e = abs( uv - 0.5 );
    float edge = 1.0 - smoothstep( 0.4, 0.49, max( e.x, e.y ) );
    if ( edge <= 0.0 ) return vec3( 0.0 );
    vec4 t = textureLod( tdLampMap, uv, 0.0 );
    float dy = w.y - ( t.a * 255.0 + tdLampB.x );
    float k = smoothstep( -4.5, -1.5, dy ) * ( 1.0 - smoothstep( 3.5, 8.0, dy ) );
    return t.rgb * t.rgb * ( tdLampA.w * edge * k );
  }
`,j=class{acc=new Float32Array(S*S*3);hsum=new Float32Array(S*S);wsum=new Float32Array(S*S);cx=1e9;cz=1e9;dirty=!0;wait=0;touch(){this.dirty=!0}update(e,t,n,r,i,a){if(i<.01)return;let o=Math.max(Math.abs(t-this.cx),Math.abs(r-this.cz))>48;if(!(o||this.dirty))return;let s=performance.now();if(s<this.wait&&!o)return;this.wait=s+300,this.dirty=!1,this.cx=Math.round(t/16)*16,this.cz=Math.round(r/16)*16;let c=this.cx-w/2,l=this.cz-w/2,u=Math.round(n)-127,d=this.acc,f=this.hsum,p=this.wsum;d.fill(0),f.fill(0),p.fill(0),a(c,l,c+w,l+w,e=>{for(let t=0;t+7<=e.length;t+=7){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=e[t+4],s=e[t+5],m=e[t+6],h=Math.max(0,Math.floor((n-a-c)/C)),g=Math.min(383,Math.ceil((n+a-c)/C)),_=Math.max(0,Math.floor((i-a-l)/C)),v=Math.min(383,Math.ceil((i+a-l)/C));if(h>g||_>v)continue;let y=1/(a*a),b=1/(a*a*.25),x=Math.min(255,Math.max(0,r-u));for(let e=_;e<=v;e++){let t=l+(e+.5)*C-i;for(let r=h;r<=g;r++){let i=c+(r+.5)*C-n,a=i*i+t*t,l=1-a*y;if(l<=0)continue;let u=l*l/(1+a*b),h=e*S+r;d[h*3]+=o*u,d[h*3+1]+=s*u,d[h*3+2]+=m*u,f[h]+=x*u,p[h]+=u}}}});for(let e=0,t=S*S;e<t;e++){let t=p[e],n=e*4;t<=0?D[n]=D[n+1]=D[n+2]=0:(D[n]=Math.min(255,Math.sqrt(d[e*3])*255),D[n+1]=Math.min(255,Math.sqrt(d[e*3+1])*255),D[n+2]=Math.min(255,Math.sqrt(d[e*3+2])*255),D[n+3]=Math.round(f[e]/t))}for(let e=0;e<S;e++)for(let t=0;t<S;t++){let n=e*S+t;if(p[n]>0)continue;let r=-1;t>0&&p[n-1]>0?r=D[(n-1)*4+3]:t<383&&p[n+1]>0?r=D[(n+1)*4+3]:e>0&&p[n-S]>0?r=D[(n-S)*4+3]:e<383&&p[n+S]>0&&(r=D[(n+S)*4+3]),D[n*4+3]=r<0?127:r}T[0]=c,T[1]=l,E[0]=u,O.needsUpdate=!0,e.initTexture(O)}},M=new Float32Array([2.2,1600,25,1]),N=new Float32Array([.0022,26,0,0]),P=new Float32Array([1.3,.15,0,0]),F=new Float32Array([0,1,0]),I=new Float32Array([.9,.8,.7]),L=new Float32Array([.6,.7,.85]),R=new Float32Array([.3,.45,.8]),z=new Float32Array([.3,.25,.2]),B={uTime:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0}},V=()=>({tdFogA:{value:M},tdFogH:{value:N},tdFogB:{value:P},tdFogSun:{value:F},tdFogWarm:{value:I},tdFogCool:{value:L},tdFogTop:{value:R},tdFogGlow:{value:z},...b(),...k()}),H=`
  uniform vec3 tdFogSun, tdFogWarm, tdFogCool, tdFogTop, tdFogGlow;
  uniform vec4 tdFogB;
  vec3 hazeColor( vec3 dir ) {
    float up = clamp( dir.y, 0.0, 1.0 );
    vec3 hs = normalize( vec3( tdFogSun.x, 0.0, tdFogSun.z ) + 1e-5 );
    float az = clamp( dot( normalize( vec3( dir.x, 0.0, dir.z ) + 1e-5 ), hs ) * 0.5 + 0.5, 0.0, 1.0 );
    vec3 c = mix( tdFogCool, tdFogWarm, pow( az, 1.7 ) );
    c = mix( c, tdFogTop, smoothstep( 0.0, 0.65, up ) * 0.6 );
    float s = max( dot( dir, tdFogSun ), 0.0 );
    float s2 = s * s, s4 = s2 * s2, s8 = s4 * s4, s16 = s8 * s8;
    c += tdFogGlow * ( s8 * 0.5 + s16 * s16 * 0.9 + s4 * 0.12 * exp( - up * 3.0 ) + ( s2 * 0.6 + s4 * 0.4 ) * tdFogB.y * ( 1.0 - 0.6 * up ) );
    return c;
  }
`,U=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif
`,W=`
#ifdef USE_FOG
  vFogWorld = ( mvPosition.xyz - viewMatrix[ 3 ].xyz ) * mat3( viewMatrix );
#endif
`,G=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying vec3 vFogWorld;
  uniform vec4 tdFogA, tdFogH;
  ${H}
  // 雲的影子（clouds.ts）：有這個 define 的著色器可以呼叫 tdCloudShade( vFogWorld )
  #define TD_CLOUD_SHADE
  ${x}
  // 晚上路燈照到地上的光（lamps.ts）：tdLampLight( vFogWorld )
  #define TD_LAMPS
  ${A}
  float hazeAmount( vec3 v, float dist ) {
    float d = max( dist - tdFogA.z, 0.0 );
    // 空氣越高越稀：視線中點的高度越高，距離霧越淡（從高處俯瞰不會整片白）
    float hm = max( cameraPosition.y + v.y * 0.5 - 40.0, 0.0 );
    float tau = tdFogA.x * pow( d / tdFogA.y, tdFogB.x ) * mix( 0.3, 1.0, exp( - hm / 260.0 ) );
    // 高度霧：沿視線積分 = 鏡頭高度的濃度 × 距離 × (1 - e^-k) / k
    if ( tdFogH.x > 0.0 ) {
      float hk = clamp( v.y / tdFogH.y, -8.0, 30.0 );
      float hf = abs( hk ) < 1e-3 ? 1.0 - 0.5 * hk : ( 1.0 - exp( - hk ) ) / hk;
      float yc = max( cameraPosition.y - tdFogH.z, -10.0 );
      tau += tdFogH.x * d * exp( - yc / tdFogH.y ) * hf;
    }
    return 1.0 - exp( - tau );
  }
#endif
`,K=`
#ifdef USE_FOG
  vec3 fogV = vFogWorld - cameraPosition;
  float fogD = length( fogV );
  float fogFactor = tdFogA.w > 0.5 ? hazeAmount( fogV, fogD ) : smoothstep( fogNear, fogFar, fogD );
  vec3 fogCol = tdFogA.w > 0.5 ? hazeColor( fogV / max( fogD, 1e-3 ) ) : fogColor;
  #ifdef TONE_MAPPING
    fogCol = toneMapping( fogCol );
  #endif
  fogCol = linearToOutputTexel( vec4( fogCol, 1.0 ) ).rgb;
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
#endif
`,q=!1;function J(){if(q)return;q=!0,l.fog_pars_vertex=U,l.fog_vertex=W,l.fog_pars_fragment=G,l.fog_fragment=K;let e=`getDirectionalLightInfo( directionalLight, directLight );`;l.lights_fragment_begin.includes(e)?l.lights_fragment_begin=l.lights_fragment_begin.replace(e,e+`
		#if defined( TD_CLOUD_SHADE ) && ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= tdCloudShade( vFogWorld );
		#endif`):console.warn(`[world] 找不到平行光的著色器片段，雲的影子沒有裝上`);let t=`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );`;l.lights_fragment_begin.includes(t)?l.lights_fragment_begin=l.lights_fragment_begin.replace(t,t+`
	#ifdef TD_LAMPS
	irradiance += tdLampLight( vFogWorld ) * ( 0.62 + 0.38 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
	#endif`):console.warn(`[world] 找不到環境光的著色器片段，路燈照不到地上`),Object.assign(c.fog,V());for(let e of Object.keys(u)){let t=u[e].uniforms;t&&t.fogColor&&Object.assign(t,V())}}J();function Y(){return{...i.clone(c.fog),...V()}}export{b as S,g as _,z as a,m as b,R as c,J as d,B as f,h as g,x as h,L as i,Y as l,T as m,M as n,N as o,j as p,P as r,F as s,H as t,I as u,d as v,p as x,f as y};