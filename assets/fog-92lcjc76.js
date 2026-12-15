import{Fn as e,On as t,T as n,Zt as r,br as i,dt as a,lr as o,ur as s,ut as c}from"./three.core-CS1JH7kF.js";import{i as l,n as u,r as d}from"./three.module-C0QNxrZS.js";var f=new Float32Array([.3,1500,1/5200,.7]),p=new Float32Array([0,0,0,0]),m=new Float32Array([.3,.9,.3]),h={shadows:1},g=[11,4.5],_=20800;function v(e){let t=new Uint8Array(512),n=new Float32Array(512),r=e>>>0,i=()=>{r=r+1831565813>>>0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};for(let e=0;e<256;e++)t[e]=e;for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}for(let e=0;e<256;e++){t[e+256]=t[e];let r=i()*6.2831853;n[e*2]=Math.cos(r),n[e*2+1]=Math.sin(r)}let a=(e,r,i,a,o)=>{let s=t[t[(e%i+i)%i]+(r%i+i)%i];return n[s*2]*a+n[s*2+1]*o};return(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),o=e-r,s=t-i,c=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),u=a(r,i,n,o,s),d=a(r+1,i,n,o-1,s),f=a(r,i+1,n,o,s-1),p=a(r+1,i+1,n,o-1,s-1);return u+(d-u)*c+(f-u+(u-d+p-f)*c)*l}}function y(){let r=new Uint8Array(131072),i=new Float32Array(65536),o=new Uint32Array(65536);for(let e=0;e<2;e++){let t=v(e===0?20261:90417);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let a=0,o=.5,s=e===0?4:5,c=t(r/256*3+11.3,n/256*3+2.7,3)*.045,l=t(r/256*3+5.1,n/256*3+8.9,3)*.045;for(let e=0;e<5;e++)a+=o*t((r/256+c)*s,(n/256+l)*s,s),s*=2,o*=.5;i[n*256+r]=a}for(let e=0;e<65536;e++)o[e]=e;o.sort((e,t)=>i[e]-i[t]);for(let t=0;t<65536;t++)r[o[t]*2+e]=Math.round(t/65535*255)}let l=new n(r,256,256,t,s);return l.wrapS=l.wrapT=e,l.magFilter=c,l.minFilter=a,l.generateMipmaps=!0,l.anisotropy=8,l.colorSpace=``,l.name=`td-clouds`,l.needsUpdate=!0,l}var b=y(),x=()=>({tdCloudTex:{value:b},tdCloudA:{value:f},tdCloudB:{value:p},tdCloudDir:{value:m}}),S=`
  uniform sampler2D tdCloudTex;
  uniform vec4 tdCloudA, tdCloudB;
  uniform vec3 tdCloudDir;
  float tdCloudField( vec2 p ) {
    vec2 q = ( p + tdCloudB.xy ) * tdCloudA.z;
    return texture2D( tdCloudTex, q ).r * 0.72 + texture2D( tdCloudTex, q * 0.25 + vec2( 0.37, 0.11 ) ).g * 0.28;
  }
  float tdCloudAt( vec2 p ) {
    // 邊緣：舊的（cloudB.z = 0）門檻上下 e - 0.06 ～ e + 0.16；立體的雲開著：中心 e + 0.0275（跟雲團冒出來的地方對齊）、寬 ± 0.11 × cloudB.z
    float e = 1.0 - tdCloudA.x, k = tdCloudB.z > 0.0 ? tdCloudB.z : 1.0, c = e + ( tdCloudB.z > 0.0 ? 0.0275 : 0.05 );
    return smoothstep( c - 0.11 * k, c + 0.11 * k, tdCloudField( p ) );
  }
  float tdCloudShade( vec3 w ) {
    if ( tdCloudA.w < 0.004 ) return 1.0;
    float t = max( tdCloudA.y - w.y, 0.0 ) / tdCloudDir.y;
    return 1.0 - min( tdCloudA.w * ( tdCloudB.w > 0.0 ? tdCloudB.w : 1.0 ), 0.95 ) * tdCloudAt( w.xz + tdCloudDir.xz * t );
  }
`,C=384,w=2,T=C*w,E=new Float32Array([0,0,1/T,0]),D=new Float32Array([0,0,0,0]),O=new Uint8Array(C*C*4),k=new n(O,C,C,r,s);k.magFilter=c,k.minFilter=c,k.generateMipmaps=!1,k.needsUpdate=!0;var A=()=>({tdLampMap:{value:k},tdLampA:{value:E},tdLampB:{value:D}}),j=`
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
`,M={list:null,ver:0},N=class{acc=new Float32Array(C*C*3);hsum=new Float32Array(C*C);wsum=new Float32Array(C*C);cx=1e9;cz=1e9;dirty=!0;wait=0;extraVer=0;touch(){this.dirty=!0}update(e,t,n,r,i,a){if(i<.01)return;M.ver!==this.extraVer&&(this.extraVer=M.ver,this.dirty=!0);let o=Math.max(Math.abs(t-this.cx),Math.abs(r-this.cz))>48;if(!(o||this.dirty))return;let s=performance.now();if(s<this.wait&&!o)return;this.wait=s+300,this.dirty=!1,this.cx=Math.round(t/16)*16,this.cz=Math.round(r/16)*16;let c=this.cx-T/2,l=this.cz-T/2,u=Math.round(n)-127,d=this.acc,f=this.hsum,p=this.wsum;d.fill(0),f.fill(0),p.fill(0);let m=e=>{for(let t=0;t+7<=e.length;t+=7){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=e[t+4],s=e[t+5],m=e[t+6],h=Math.max(0,Math.floor((n-a-c)/w)),g=Math.min(383,Math.ceil((n+a-c)/w)),_=Math.max(0,Math.floor((i-a-l)/w)),v=Math.min(383,Math.ceil((i+a-l)/w));if(h>g||_>v)continue;let y=1/(a*a),b=1/(a*a*.25),x=Math.min(255,Math.max(0,r-u));for(let e=_;e<=v;e++){let t=l+(e+.5)*w-i;for(let r=h;r<=g;r++){let i=c+(r+.5)*w-n,a=i*i+t*t,l=1-a*y;if(l<=0)continue;let u=l*l/(1+a*b),h=e*C+r;d[h*3]+=o*u,d[h*3+1]+=s*u,d[h*3+2]+=m*u,f[h]+=x*u,p[h]+=u}}}};a(c,l,c+T,l+T,m),M.list&&m(M.list);for(let e=0,t=C*C;e<t;e++){let t=p[e],n=e*4;t<=0?O[n]=O[n+1]=O[n+2]=0:(O[n]=Math.min(255,Math.sqrt(d[e*3])*255),O[n+1]=Math.min(255,Math.sqrt(d[e*3+1])*255),O[n+2]=Math.min(255,Math.sqrt(d[e*3+2])*255),O[n+3]=Math.round(f[e]/t))}for(let e=0;e<C;e++)for(let t=0;t<C;t++){let n=e*C+t;if(p[n]>0)continue;let r=-1;t>0&&p[n-1]>0?r=O[(n-1)*4+3]:t<383&&p[n+1]>0?r=O[(n+1)*4+3]:e>0&&p[n-C]>0?r=O[(n-C)*4+3]:e<383&&p[n+C]>0&&(r=O[(n+C)*4+3]),O[n*4+3]=r<0?127:r}E[0]=c,E[1]=l,D[0]=u,k.needsUpdate=!0,e.initTexture(k)}},P=new Float32Array([2.2,1600,25,1]),F=new Float32Array([.0022,26,0,0]),I=new Float32Array([0,36,10,7]),L=new Float32Array([1.3,.15,0,.4]),R=new Float32Array([0,1,0]),z=new Float32Array([.9,.8,.7]),B=new Float32Array([.6,.7,.85]),V=new Float32Array([.3,.45,.8]),H=new Float32Array([.3,.25,.2]),U={uTime:{value:0},uNight:{value:0},uWet:{value:0},uRain:{value:0},uClear:{value:new i},uClearR:{value:0}},W=()=>({tdFogA:{value:P},tdFogH:{value:F},tdFogM:{value:I},tdFogB:{value:L},tdFogSun:{value:R},tdFogWarm:{value:z},tdFogCool:{value:B},tdFogTop:{value:V},tdFogGlow:{value:H},...x(),...A()}),G=`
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
`,K=`
  uniform vec4 tdFogM;
  float tdMistTop( vec2 q ) {
    return tdFogM.y + tdFogM.w * sin( q.x * 0.0047 + sin( q.y * 0.0031 ) * 2.3 ) * sin( q.y * 0.0053 + sin( q.x * 0.0029 ) * 1.9 );
  }
  float tdMistAt( float y, float top ) { return y <= top ? 1.0 : exp( - ( y - top ) / tdFogM.z ); }
  float tdMistF( float y, float top ) { return y <= top ? y - top - tdFogM.z : - tdFogM.z * exp( - ( y - top ) / tdFogM.z ); }
  float tdMistPath( float y0, float y1, float top, float L ) {
    float dy = y1 - y0;
    if ( abs( dy ) < 0.5 ) return L * tdMistAt( 0.5 * ( y0 + y1 ), top );
    return L * ( tdMistF( y1, top ) - tdMistF( y0, top ) ) / dy;
  }
`,q=`
#ifdef USE_FOG
  varying vec3 vFogWorld;
#endif
`,J=`
#ifdef USE_FOG
  vFogWorld = ( mvPosition.xyz - viewMatrix[ 3 ].xyz ) * mat3( viewMatrix );
#endif
`,Y=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying vec3 vFogWorld;
  uniform vec4 tdFogA, tdFogH;
  ${G}
  ${K}
  // 這一段視線的霧裡，谷地的霧佔多少（hazeAmount 填；霧的顏色照它提亮）
  float tdMistK = 0.0;
  // 雲的影子（clouds.ts）：有這個 define 的著色器可以呼叫 tdCloudShade( vFogWorld )
  #define TD_CLOUD_SHADE
  ${S}
  // 這一點的雲影（第一盞平行光算一次，天光也用：立體的雲開著、不是陰天的時候，雲影裡的天光也少一點，低角度看草地、路面才看得出影子）
  float tdCloudSh = 1.0;
  // 晚上路燈照到地上的光（lamps.ts）：tdLampLight( vFogWorld )
  #define TD_LAMPS
  ${j}
  float hazeAmount( vec3 v, float dist ) {
    float d = max( dist - tdFogA.z, 0.0 );
    // 空氣越高越稀：視線中點的高度越高，距離霧越淡（從高處俯瞰不會整片白）
    float hm = max( cameraPosition.y + v.y * 0.5 - 40.0, 0.0 );
    float tau = tdFogA.x * pow( d / tdFogA.y, tdFogB.x ) * mix( 0.3, 1.0, exp( - hm / 260.0 ) );
    // 往下俯瞰（視線往下超過幾度）：穿過的空氣少，遠景的霧淡一點（瞭望台看得到湖）
    tau *= 1.0 - 0.45 * smoothstep( 0.02, 0.12, - v.y / max( dist, 1.0 ) );
    // 高度霧：沿視線積分 = 鏡頭高度的濃度 × 距離 × (1 - e^-k) / k
    if ( tdFogH.x > 0.0 ) {
      // 往下看（從稜線、瞭望台俯瞰山谷）：低處的濃霧只算一部分，不然整個山谷一片白（12-08）
      float hk = clamp( v.y / tdFogH.y, -1.2, 30.0 );
      float hf = abs( hk ) < 1e-3 ? 1.0 - 0.5 * hk : ( 1.0 - exp( - hk ) ) / hk;
      float yc = max( cameraPosition.y - tdFogH.z, -10.0 );
      tau += tdFogH.x * d * exp( - yc / tdFogH.y ) * hf;
    }
    // 清晨谷地的霧（絕對高度的一層；霧頂照那一點的位置）：從瞭望台往下看，湖與谷底在霧裡、山丘冒出來
    tdMistK = 0.0;
    if ( tdFogM.x > 0.0 ) {
      vec3 mp = cameraPosition + v;
      float mt = tdFogM.x * tdMistPath( cameraPosition.y, mp.y, tdMistTop( mp.xz ), d );
      tdMistK = mt / max( tau + mt, 1e-4 );
      tau += mt;
    }
    return 1.0 - exp( - tau );
  }
#endif
`,X=`
#ifdef USE_FOG
  vec3 fogV = vFogWorld - cameraPosition;
  float fogD = length( fogV );
  float fogFactor = tdFogA.w > 0.5 ? hazeAmount( fogV, fogD ) : smoothstep( fogNear, fogFar, fogD );
  vec3 fogCol = tdFogA.w > 0.5 ? hazeColor( fogV / max( fogD, 1e-3 ) ) : fogColor;
  // 空氣透視（12-09 擁有者：幾百公尺外整片奶白）：霧還沒蓋滿的距離，霧色偏這個時段的天色（天頂的色相、明度不變再暗一點）
  // = 中遠景一層一層偏藍；越接近完全霧掉越回到地平線的天色（遠山照樣融進天空）。晴天白天才有（tdFogB.z）
  // 朝太陽那一側少一點（那邊是暖的散射光，混藍色會變成灰粉紅）
  if ( tdFogB.z > 0.0 && tdFogA.w > 0.5 ) {
    float fogL = dot( fogCol, vec3( 0.3, 0.55, 0.15 ) );
    vec3 fogSky = tdFogTop * ( fogL / max( dot( tdFogTop, vec3( 0.3, 0.55, 0.15 ) ), 1e-4 ) );
    float fogAz = clamp( dot( normalize( vec3( fogV.x, 0.0, fogV.z ) + 1e-5 ), normalize( vec3( tdFogSun.x, 0.0, tdFogSun.z ) + 1e-5 ) ) * 0.5 + 0.5, 0.0, 1.0 );
    float fogK = tdFogB.z * ( 1.0 - fogFactor * fogFactor ) * ( 1.0 - 0.7 * fogAz * fogAz );
    fogCol = mix( fogCol, mix( fogCol, fogSky, tdFogB.w ) * ( 1.0 - 0.16 * tdFogB.z ), fogK );
  }
  // 清晨谷地的霧：被晨光照著的霧海，比遠方的霧亮一點、白一點（份量照這段視線裡谷地的霧佔多少）
  if ( tdMistK > 0.0 && tdFogH.w > 0.0 ) {
    vec3 mistC = fogCol * 1.08 + vec3( dot( fogCol, vec3( 0.3, 0.55, 0.15 ) ) * 0.2 ) + tdFogGlow * 0.3;
    fogCol = mix( fogCol, mistC, tdMistK * tdFogH.w );
  }
  #ifdef TONE_MAPPING
    fogCol = toneMapping( fogCol );
  #endif
  fogCol = linearToOutputTexel( vec4( fogCol, 1.0 ) ).rgb;
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
#endif
`,Z=!1;function Q(){if(Z)return;Z=!0,u.fog_pars_vertex=q,u.fog_vertex=J,u.fog_pars_fragment=Y,u.fog_fragment=X;let e=`getDirectionalLightInfo( directionalLight, directLight );`;u.lights_fragment_begin.includes(e)?u.lights_fragment_begin=u.lights_fragment_begin.replace(e,e+`
		#if defined( TD_CLOUD_SHADE ) && ( UNROLLED_LOOP_INDEX == 0 )
		tdCloudSh = tdCloudShade( vFogWorld );
		directLight.color *= tdCloudSh;
		#endif`):console.warn(`[world] 找不到平行光的著色器片段，雲的影子沒有裝上`);let t=`irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );`;u.lights_fragment_begin.includes(t)?u.lights_fragment_begin=u.lights_fragment_begin.replace(t,`
			#ifdef TD_CLOUD_SHADE
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal ) * ( 1.0 - ( tdCloudB.w > 0.0 ? 0.22 : 0.0 ) * ( 1.0 - tdCloudSh ) * ( 1.0 - smoothstep( 0.5, 0.9, tdCloudA.x ) ) );
			#else
			`+t+`
			#endif`):console.warn(`[world] 找不到天光的著色器片段`);let n=`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );`;u.lights_fragment_begin.includes(n)?u.lights_fragment_begin=u.lights_fragment_begin.replace(n,n+`
	#ifdef TD_LAMPS
	irradiance += tdLampLight( vFogWorld ) * ( 0.62 + 0.38 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
	#endif`):console.warn(`[world] 找不到環境光的著色器片段，路燈照不到地上`),Object.assign(l.fog,W());for(let e of Object.keys(d)){let t=d[e].uniforms;t&&t.fogColor&&Object.assign(t,W())}}Q();function $(){return{...o.clone(l.fog),...W()}}export{h as C,x as E,p as S,b as T,M as _,B as a,_ as b,I as c,$ as d,z as f,E as g,N as h,L as i,R as l,U as m,K as n,H as o,Q as p,P as r,F as s,G as t,V as u,S as v,m as w,f as x,g as y};