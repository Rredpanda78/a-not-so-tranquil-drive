import{At as e,Bt as t,Cr as n,Et as r,Fn as i,G as a,Gn as o,H as s,Hn as c,It as l,K as u,Lt as d,Nn as f,Q as p,R as m,Rt as h,St as g,T as _,Zt as v,br as y,c as b,dt as x,h as S,l as ee,m as te,o as ne,ur as re,ut as C,vr as ie,xt as ae,yr as oe}from"./three.core-CS1JH7kF.js";import{n as se}from"./three.module-C0QNxrZS.js";import{d as ce,m as le,y as ue}from"./fog-92lcjc76.js";import{a as w,c as T,i as de,l as fe}from"./env-DCfndoZ2.js";import{g as pe}from"./flora-BZBRfrDJ.js";import{b as me,c as he,i as ge,n as _e,o as ve,r as ye,u as be,y as xe}from"./map-CU-84cI7.js";var E=4096,D=4096,O=E/2,k=D/2,Se=E,A=E,j=D,Ce=e=>e>=-2048&&e<2048?e:e-A*Math.floor((e+O)/A),we=e=>e>=-2048&&e<2048?e:e-j*Math.floor((e+k)/j),Te=e=>e-A*Math.round(e/A),Ee=e=>e-j*Math.round(e/j),De=e=>e>=288?0:.5*(1-T(0,288,e));function Oe(e,t,n){t=Ce(t),n=we(n);let r=De(O-Math.abs(t)),i=De(k-Math.abs(n));if(r===0&&i===0)return e(t,n);let a=t<0?t+A:t-A,o=n<0?n+j:n-j,s=(1-r)*(1-i)*e(t,n);return r>0&&(s+=r*(1-i)*e(a,n)),i>0&&(s+=(1-r)*i*e(t,o)),r>0&&i>0&&(s+=r*i*e(a,o)),s}function ke(e){let t=2*Math.PI/A;return 38+4*Math.sin(2*t*e+.6)+2.5*Math.sin(5*t*e+2.1)}var Ae=e=>e>=288?0:1-T(0,288,e);function je(e,t,n){t=Ce(t),n=we(n);let r=Ae(O-Math.abs(t)),i=Ae(k-Math.abs(n)),a=r>=1&&i>=1?0:e(t,n);return r>0&&(a+=(ke(n)-a)*r),i>0&&(a+=(ke(t)-a)*i),a}var M=1024,Me=20261208,Ne=[[270,190,300,200],[120,260,190,140],[430,90,150,110]],N=[[-1035,-1450,6,152,30],[-1002,-1354,8,140,16],[-996,-1328,8,96,16],[-975,-1230,9,84,14],[-950,-1110,10,66,18],[-905,-985,11,48,40],[-840,-850,12,35,60],[-760,-700,13,27.62,70],[-560,-560,13,25.92,70],[-380,-430,14,24.41,70],[-220,-280,14,22.96,70],[-90,-130,15,21.67,70],[30,-10,17,20.58,70],[90,60,20,20,70]],Pe=[[1385,-70,195,450],[1300,230,160,190],[1440,-380,150,150]],P={x:1395,z:140,r:62},F={x:1395,z0:470,z1:190,w:9},Fe=[[1140,1010,90,48],[1310,1120,120,66],[1470,960,80,58],[1240,1350,105,52],[1480,1290,70,92],[1040,1250,62,40],[1370,1500,85,40]],I={x:1280,z:1220,rx:420,rz:430,y:21.8};function Ie(e,t){let n=1e9;for(let[r,i,a,o]of Ne)n=Math.min(n,(Math.hypot((e-r)/a,(t-i)/o)-1)*Math.min(a,o));return n+9*Math.sin(e*.017+Math.sin(t*.011)*2)*Math.sin(t*.019+1.3)}function Le(e,t){if(e<1e3||t>760||t<-700)return 1e9;let n=1e9;for(let[r,i,a,o]of Pe)n=Math.min(n,(Math.hypot((e-r)/a,(t-i)/o)-1)*Math.min(a,o));n+=11*Math.sin(e*.013+Math.sin(t*.009)*2)*Math.sin(t*.017+.4),n=Math.max(n,P.r+8*Math.sin(Math.atan2(t-P.z,e-P.x)*3+1)-Math.hypot(e-P.x,t-P.z));let r=w(t,F.z1,F.z0);return n=Math.max(n,F.w-Math.hypot(e-F.x,t-r)),n}function Re(e,t){if(Math.abs(e-I.x)>I.rx+60||Math.abs(t-I.z)>I.rz+60)return 1e9;let n=1e9;for(let[r,i,a,o]of Fe)n=Math.min(n,(Math.hypot((e-r)/a,(t-i)/o)-1)*Math.min(a,o));return n+6*Math.sin(e*.04+Math.sin(t*.03)*2)*Math.sin(t*.05+2.3)}function ze(e,t){let n=Math.min(Ie(e,t),Re(e,t)),r=Le(e,t);return{sd:Math.min(n,r),big:r<n}}var Be={d:0,y:0,w:0,bw:70};function Ve(e,t){let n=1e9,r=20,i=12,a=70;for(let o=1;o<N.length;o++){let s=N[o-1],c=N[o],l=c[0]-s[0],u=c[1]-s[1],d=l*l+u*u,f=w(((e-s[0])*l+(t-s[1])*u)/d,0,1),p=Math.hypot(e-s[0]-l*f,t-s[1]-u*f);p<n&&(n=p,r=s[3]+(c[3]-s[3])*f,i=s[2]+(c[2]-s[2])*f,a=s[4]+(c[4]-s[4])*f)}Be.bw=a,Be.d=n+3*Math.sin(e*.031+t*.023);{let n=Math.min(O-Math.abs(e),k-Math.abs(t));n<428&&(Be.d+=600*(1-T(248,428,n)))}return Be.y=r,Be.w=i,Be}function He(e,t){return Ve(e,t).y}function Ue(e,t,n){let r=Ve(e,t);return r.d-r.w<40?n-r.y:-1e9}function We(e,t){let n=Ve(e,t);return Math.min(Ie(e,t),n.d-n.w,Le(e,t),Re(e,t))}var L={ax:250,az:-1050,bx:1050,bz:-420,h:118,sig:370},R=(()=>{let e=L.bx-L.ax,t=L.bz-L.az,n=Math.hypot(e,t);return{ux:e/n,uz:t/n,len:n}})(),z=(e,t)=>[L.ax+R.ux*e+R.uz*t,L.az+R.uz*e-R.ux*t],Ge=[[60,760,110,7],[-330,230,260,9],[260,575,200,17],[-760,240,300,14],[520,900,260,16],[-300,950,240,12],[900,620,280,22],[-900,-200,320,26]],Ke=640,qe=-1e3,Je=40,Ye=26,Xe=[[-1700,-1390,130],[-1200,-1440,225],[-700,-1445,235],[-200,-1470,240],[300,-1450,210],[760,-1395,135],[1150,-1310,110],[1500,-1260,50]],Ze=[[-1180,-1475,190,255],[-120,-1500,210,235],[380,-1470,190,205],[1060,-1335,150,95],[-1210,-990,190,45]],Qe=[[-560,-1430,260,110],[790,-1400,210,95]],B={x:-720,z:1380,r:125},V={z:1585,x0:-300,x1:580,w:40},H={x:1330,z:-1150,r:150,floor:62},$e=[[1290,-1120,10,46,7],[1370,-1150,200,40,6],[1320,-1190,110,36,5]],U={x:1060,z:-960,r:70},et=[[-1500,330],[-1450,-900],[-300,-1180],[560,-1190],[1240,-820],[1560,560],[880,1150],[150,1330],[-1035,1452],[-200,-600]],tt=[[B.x,B.z,B.r],[U.x,U.z,U.r],...et.map(([e,t])=>[e,t,34])],nt=new Map;function rt(e,t,n){let r=1e9,i=0,a=0;for(let o=1;o<e.length;o++){let s=e[o-1],c=e[o],l=c[0]-s[0],u=c[1]-s[1],d=w(((t-s[0])*l+(n-s[1])*u)/(l*l+u*u),0,1),f=Math.hypot(t-s[0]-l*d,n-s[1]-u*d);f<r&&(r=f,i=s[2]+(c[2]-s[2])*d,a=s[1]+u*d)}return{d:r,v:i,zc:a}}function it(e,t,n){let r=0;if(t<-900){let i=rt(Xe,e,t),a=t>i.zc?440:370,o=i.d/a;if(o<1){let a=(1-o*o)*(1-o*o);r+=i.v*a*(1+.14*n.a(e/320,t/320)),r+=46*a*a*(1-Math.abs(n.b(e/210+7,t/210-3)))}}for(let[i,a,o,s]of Ze){let c=Math.hypot(e-i,t-a)/o;c<2.4&&(r+=s*Math.exp(-c*c)*(1+.1*n.b(e/90,t/90)))}for(let[n,i,a,o]of Qe){let s=Math.hypot(e-n,t-i)/a;s<2.2&&(r-=o*Math.exp(-s*s))}{let i=(1-T(-1500,-1220,e))*(.3+.7*T(-1990,-1640,e));if(i>0){let a=(.3+.7*T(70,300,Math.abs(t-730+40*Math.sin(e/130))))*(.35+.65*T(60,260,Math.abs(t+740+30*Math.sin(e/110))));r+=i*a*Math.max(0,48+62*n.fbm(e/520+9,t/520+4,3))}}{let i=T(880,1120,e)*T(-640,-860,t);i>0&&(r+=i*Math.max(0,30+38*n.fbm(e/480-3,t/480+8,3)));let a=Math.hypot(e-H.x-40,t-H.z+60)/260;a<2&&(r+=60*Math.exp(-a*a*1.6))}{let i=T(980,1180,t);i>0&&(r+=i*(7*n.fbm(e/520-6,t/520+2,2)+3))}{let n=Math.hypot(e-P.x,t-P.z)/48;n<2.5&&(r+=14*Math.exp(-n*n))}return r}function at(e,t,n){let r=ct(e,t,n);for(let i=0;i<tt.length;i++){let[a,o,s]=tt[i],c=Math.hypot(e-a,t-o);if(c>s*1.9)continue;let l=nt.get(i);l===void 0&&nt.set(i,l=ct(a,o,n)),r+=(l-r)*(1-T(s*.9,s*1.9,c))}{let i=V,a=Math.max(i.x0-e,e-i.x1,0),o=Math.abs(t-i.z),s=(1-T(i.w,i.w+60,o))*(1-T(0,90,a));if(s>0){let e=nt.get(-1);e===void 0&&nt.set(-1,e=(ct(i.x0,i.z,n)+ct(i.x1,i.z,n)+ct((i.x0+i.x1)/2,i.z,n))/3),r+=(e-r)*s}}{let n=Math.hypot(e-H.x,t-H.z);if(n<H.r+40){let i=Math.max(0,n-55),a=H.floor+7*Math.floor(i/12)+7*T(.7,1,i/12%1);r>a&&(r=a+(r-a)*T(H.r-10,H.r+40,n));for(let[n,i,a,o,s]of $e){let c=a*Math.PI/180,l=Math.cos(c),u=Math.sin(c),d=e-n,f=t-i,p=d*l+f*u,m=-d*u+f*l;p>0&&p<o+10&&Math.abs(m)<16&&(r+=s*(p<o?p/o:1-(p-o)/10)*(1-T(8,16,Math.abs(m))))}}}{let i=Math.hypot((e-I.x)/I.rx,(t-I.z)/I.rz)+.08*n.b(e/150,t/150);i<1.15&&(r+=(I.y+.5*n.b(e/60,t/60)-r)*(1-T(.8,1.15,i)));let a=Re(e,t),o=21.1;a<30&&(r=o+(r-o)*T(-3,26,a))}{let n=Math.min(Ie(e,t),Le(e,t)),i=21.1,a=T(-6,105,n);r=i+(r-i)*a}return r}var ot=null;function st(){if(ot)return ot;let e=[];for(let t of Mt)if(t.bench)for(let n=1;n<t.pts.length;n++){let r=t.pts[n-1],i=t.pts[n];r.length<3||i.length<3||r[2]!==r[2]||i[2]!==i[2]||r[3]===1&&i[3]===1||e.push(r[0],r[1],r[2],i[0],i[1],i[2],t.bench[0],t.bench[1])}return ot=new Float64Array(e)}function ct(e,t,n){let r=25+.004*Math.max(0,-e-t)+4*n.fbm(e/1100,t/1100,2)+2.2*n.b(e/420,t/420);for(let[n,i,a,o]of Ge){let s=Math.hypot(e-n,t-i)/a;s<1.6&&(r+=o*Math.exp(-s*s*2.2))}{let i=e-L.ax,a=t-L.az,o=i*R.ux+a*R.uz,s=-i*R.uz+a*R.ux,c=T(-250,300,o)*(1-T(R.len-150,R.len+220,o)),l=Math.sqrt(s*s+1600)-40,u=s<0?Math.max(0,1-l/620)**1.6:Math.exp(-((s/L.sig)**2));r+=L.h*c*u*(1+.12*n.a(e/260,t/260))}r+=it(e,t,n);{let n=st(),i=0,a=0,o=0;for(let r=0;r<n.length;r+=8){let s=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=n[r+4],f=n[r+5],p=n[r+6],m=p+n[r+7];if(e<Math.min(s,u)-m||e>Math.max(s,u)+m||t<Math.min(c,d)-m||t>Math.max(c,d)+m)continue;let h=u-s,g=d-c,_=w(((e-s)*h+(t-c)*g)/(h*h+g*g),0,1),v=Math.hypot(e-s-h*_,t-c-g*_);if(v>=m)continue;let y=1-T(p,m,v),b=y/(1+(v/8)**4);i+=b,a+=b*(l+(f-l)*_),y>o&&(o=y)}i>0&&(r+=(a/i-r)*o)}{let n=Math.abs(t-Ke),i=Math.max(qe-e,e-Je,0),a=(1-T(30,110,n))*(1-T(0,120,i));r+=(Ye-r)*a}{let n=Ve(e,t),i=n.y+1.1,a=T(n.w-4,n.w+n.bw+(n.bw<40?.06:.25)*Math.max(0,r-i),n.d);r=i+(r-i)*a}return r}function lt(e,t){return Math.round(w(.3-We(e,t)/40,0,1)*255)}var ut={x:1900,z:-5600,r:3e3,h:1500};function dt(e,t){let n=ut,r=e-n.x,i=t-n.z,a=Math.hypot(r,i);if(a>n.r)return 0;let o=Math.atan2(i,r),s=a/n.r,c=1+(.1*Math.sin(5*o+.7)+.07*Math.sin(9*o+2.1)+.05*Math.sin(16*o+.4))*T(.12,.55,s);return n.h*(1-s**1.4)**2.1*c}var ft=[[-650,-820,560,330,1],[-1e3,-350,260,380,.9],[700,-620,420,330,1],[330,-930,380,220,1],[860,150,200,360,1],[640,300,110,140,.85],[-150,-420,160,110,.8],[-960,900,220,160,.9],[700,960,260,140,.9],[-80,1e3,160,90,.8],[-1560,-150,420,1250,1],[-1450,1250,330,380,.95],[-900,-1250,420,260,.95],[-150,-1220,500,200,.9],[560,-1250,330,200,.9],[-600,-1700,700,160,.85],[400,-1720,600,150,.85],[1300,-1050,420,330,1],[1650,-900,200,450,.9],[1700,0,120,520,.85],[1e3,-450,130,170,.9],[-300,1480,130,80,.9],[420,1260,150,70,.9],[1e3,1700,200,110,.85],[-1050,1700,160,110,.85],[-60,1800,300,90,.8],[900,1350,70,120,.7],[1600,1150,90,200,.7]],pt=[[...z(815,0),95],[...z(800,-110),120],[...z(780,-230),140],[...z(760,-360),150],[...z(740,-490),150],[...z(830,110),110],[...z(850,220),110],[...z(870,-262),120],[720,-200,130],[640,-90,130],[580,0,110],[-540,-830,62],[U.x,U.z,U.r+20],[H.x,H.z,H.r+30],[B.x,B.z,B.r+30],...et.map(([e,t])=>[e,t,48])],mt=[[-1205,130,115],[-1150,-390,85],[-1090,-860,100],[-800,-745,120],[-330,-455,80],[1140,-170,110],[655,300,95],[-300,1445,95],[430,1250,105],[-880,1065,100]];function ht(e,t){let n=0;for(let[r,i,a]of mt){let o=Te(e-r),s=Ee(t-i);if(Math.abs(o)>a*1.3||Math.abs(s)>a*1.3)continue;let c=Math.atan2(s,o),l=a*(1+.17*Math.sin(c*3+r*.011)+.08*Math.sin(c*7+i*.013));n=Math.max(n,1-T(l*.55,l,Math.hypot(o,s)))}return n}function gt(e,t,n){let r=0;for(let[i,a,o,s,c]of ft){let l=Math.hypot((e-i)/o,(t-a)/s)+.22*n(e/160,t/160);r=Math.max(r,c*(1-T(.82,1,l)))}r=Math.max(r,.6*ht(e,t));for(let[i,a,o]of pt)r*=T(o*.7,o*1.15,Math.hypot(e-i,t-a)+14*n(e/40,t/40));return t>V.z-90&&t<V.z+90&&e>V.x0-120&&e<V.x1+120&&(r=0),r}var W=(e,t,n,r,i,a=`nature`)=>({id:e,zh:t,x:n,z:r,r:0,urb:0,mix:{},lv:i,kind:a}),G=[W(`lake`,`靜湖`,290,170,0,`water`),W(`river`,`鮭溪`,-520,-520,1,`water`),W(`ridge`,`雪松嶺`,760,-760,0),W(`farm`,`草原農場`,-600,500,1,`city`),W(`chapel`,`小教堂`,80,760,2,`city`),W(`meadow`,`大草原`,-300,250,1),W(`cabin`,`林間小屋`,-540,-840,2,`city`),W(`pass`,`雲杉隘口`,-650,-1405,0),W(`peak`,`鷹岩峰`,-1180,-1475,1),W(`peak2`,`老熊峰`,-120,-1500,1),W(`gorge`,`瀑布峽谷`,-960,-1240,1,`water`),W(`biglake`,`大湖`,1385,-60,0,`water`),W(`island`,`小島`,P.x,P.z,2),W(`wetland`,`蘆葦濕地`,1280,1220,1,`water`),W(`farmland`,`南方農地`,100,1450,0),W(`hamlet`,`十字路口`,B.x,B.z,1,`city`),W(`forest`,`古林丘陵`,-1500,100,0),W(`airstrip`,`舊跑道`,140,V.z,2,`city`),W(`quarry`,`採石場`,H.x,H.z,2,`city`),W(`camp`,`伐木營地`,U.x,U.z,2,`city`)],_t=[[-720,360,200,120]],vt=[[-640,748,85,108]],yt=(e,t,n,r,i,a,o)=>({key:e,kind:t,lanes:n,laneWidth:r,speed:i,surface:a,shoulder:0,park:0,walk:0,strip:0,center:`none`,grade:.08,win:60,flat:2,lights:0,prio:5,...o}),bt={country:yt(`country`,`mountain`,1,3,60,`asphalt`,{grade:.1,win:70,flat:1.6,prio:1}),gravel:yt(`gravel`,`dirt`,1,2.5,50,`gravel`,{grade:.16,win:36,flat:1,prio:3}),dirt:yt(`dirt`,`dirt`,1,1.9,40,`dirt`,{grade:.17,win:30,flat:.8,prio:4}),trail:yt(`trail`,`trail`,1,2.4,30,`dirt`,{grade:.25,win:16,flat:.8,prio:9}),gravel2:yt(`gravel2`,`dirt`,1,2.5,50,`gravel`,{grade:.12,win:40,flat:1,prio:3}),runway:yt(`runway`,`mountain`,2,7.5,60,`asphalt`,{grade:.02,win:200,flat:3,prio:2})},xt=e=>e.lanes*e.laneWidth+e.shoulder+e.park;function St(e,t,n,r,i,a=3.4){let o=Math.hypot(n,r),s=n/o,c=r/o,l=He(e,t)+a;return[[e-s*i*.5,t-c*i*.5,l,1],[e+s*i*.5,t+c*i*.5,l,1]]}function Ct(){let e=[[851,-450]];for(let[t,n,r]of[[600,-350,-1]])e.push([t,n],[t+r*30,n+20],[t,n+40]);return e.push([800,-280],[870,-262]),e.map(([e,t])=>z(e,t))}var wt=`~影子`,Tt=(e,t,n)=>({...e,name:e.name+wt,pts:e.pts.map(e=>[e[0]+t,e[1]+n,...e.slice(2)])}),Et=(e,t,n)=>[e,Tt(e,t,n)];function Dt(e,t,n,r,i,a){let o=[],s=r,c=e;o.push([e,n[0],s]);for(let r=0;r<n.length;r++){let l=r===n.length-1&&a!==void 0?a:c===e?t:e;if(Math.abs(l-c)>200&&o.push([(c+l)/2,n[r]+(r%2?6:-6),s+i[r]*Math.abs(l-c)/2]),s+=i[r]*Math.abs(l-c),o.push([l,n[r],s]),r===n.length-1)break;let u=Math.abs(n[r+1]-n[r])/2,d=Math.sign(l-c),f=Math.sign(n[r+1]-n[r]),p=(n[r]+n[r+1])/2,m=(i[r]+i[r+1])/2;for(let e of[Math.PI/4,Math.PI/2,3*Math.PI/4])s+=m*u*(Math.PI/4),o.push([l+d*u*Math.sin(e),p-f*u*Math.cos(e),s]);s+=m*u*(Math.PI/4),o.push([l,n[r+1],s]),c=l}return{pts:o,y:s}}var Ot=(()=>{let e=Dt(-1150,-1335,[-800,-885],36,[.09,.09]),t=[...e.pts],n=e.y,r=[[-1112,-903],[-1096,-950],[-1100,-1030],[-1105,-1100],[-1080,-1144]],i=-1150,a=-885;for(let[e,o]of r)n+=.088*Math.hypot(e-i,o-a),t.push([e,o,n]),i=e,a=o;let o=n,s=[[-1064,-1151,o,1],[-884,-1160,o,1]],c=Dt(-868,-470,[-1165,-1240,-1315,-1395,-1465,-1535,-1605,-1675],o,[.09,.09,.09,0,-.095,-.095,-.095,-.095],-705),l=[];n=c.y,i=-705,a=-1675;for(let[e,t]of[[-748,-1690],[-766,-1725],[-768,-1770]])n-=.07*Math.hypot(e-i,t-a),l.push([e,t,n]),i=e,a=t;return[...t,...s,...c.pts.slice(1),...l]})(),kt=(()=>{let e=Dt(800,620,[-1450,-1530],105,[-.085,-.085],715),t=[...e.pts],n=e.y,r=715,i=-1530;for(let[e,a]of[[752,-1565],[766,-1620],[768,-1700],[768,-1770]])n-=.085*Math.hypot(e-r,a-i),t.push([e,a,Math.max(n,46)]),r=e,i=a;return t})(),At=[-1120,690],jt=[1180,-700],Mt=[{name:`谷地路直線`,style:`country`,straight:!0,noCut:!0,pts:[[-980,Ke],[0,Ke]]},{name:`谷地路`,style:`country`,noCut:!0,pts:[[0,Ke],[150,598],[300,486],[450,438],[590,376],[690,230],[712,30],[670,-100],[640,-169]]},{name:`船屋小路`,style:`dirt`,noCut:!0,pts:[[300,486],[268,446],[242,404]]},{name:`湖岸碎石路`,style:`gravel`,noCut:!0,bridge:`trestle`,pts:[[640,-169],[470,-168],[260,-128],[90,-165],[-50,-238],...St(-153,-203,-.95,.34,44),[-255,-166],[-390,-110],[-560,-50],[-720,90],[-830,290],[-905,480],[-980,Ke]]},{name:`林間土路`,style:`dirt`,noCut:!0,bridge:`girder`,pts:[[-560,-50],[-605,-250],[-640,-440],[-648,-572],...St(-660,-630,-.25,-.97,40),[-675,-700],[-640,-775],[-580,-808],[-545,-815]]},{name:`雪松嶺山路`,style:`gravel`,noCut:!0,pts:Ct()},...Et({name:`南北主路`,style:`country`,noCut:!0,bridge:`truss`,bench:[12,90],pts:[At,[-1170,480],[-1185,200],[-1170,-150],[-1145,-500],...Ot,[-768,-1840],[-768,-1960],[-768,-2048],[-768,-2196],[-768,-2336],[-764,-2476],[-742,-2596],[B.x,B.z-D]]},0,D),{name:`小村路`,style:`country`,noCut:!0,pts:[[B.x,B.z],[-748,1200],[-860,1e3],[-1010,830],At]},...Et({name:`東西主路`,style:`country`,noCut:!0,pts:[[590,376],[760,470],[950,560],[1150,600],[F.x,605],[1500,650],[1580,720],[1660,766],[1760,768],[1900,768],[2048,768],[2196,768],[2336,768],[2456,752],[2576,716],[2676,690],[2796,708],[2896,704],[At[0]+E,At[1]],[3116,Ke]]},-4096,0),...Et({name:`東西碎石路`,style:`gravel2`,noCut:!0,pts:[[712,30],[900,-80],[1090,-210],[1172,-380],[1200,-560],jt,[1400,-745],[1580,-766],[1760,-768],[1900,-768],[2048,-768],[2196,-768],[2336,-768],[2496,-760],[2576,-712],[2676,-790],[2776,-700],[2866,-600],[2957,-525]]},-4096,0),...Et({name:`南北碎石路`,style:`gravel2`,noCut:!0,bridge:`trestle`,bench:[10,60],pts:[jt,[1110,-880,77],[U.x,U.z,80],[980,-1120,91],[880,-1270,101],[800,-1380,106],...kt,[768,-1840],[768,-1960],[768,-2048],[768,-2196],[768,-2336],[780,-2456],[870,-2616],[1e3,-2766],[1110,-2896],[1150,-3001],[1150,-3022,22.6,1],[1150,-3150,22.6,1],[1150,-3236],[1150,-3376],[1150,-3496]]},0,D),{name:`農路`,style:`gravel2`,noCut:!0,pts:[[-1010,1445],[-860,1400],[B.x,B.z],[-400,1372],[-100,1335],[150,1330]]},{name:`教堂南路`,style:`gravel2`,noCut:!0,pts:[[0,Ke],[-30,820],[-20,1e3],[-40,1180],[-100,1335]]},{name:`堤道`,style:`gravel2`,noCut:!0,straight:!0,pts:[[F.x,605],[F.x,200]]},{name:`舊跑道`,style:`runway`,noCut:!0,straight:!0,pts:[[V.x0,V.z],[V.x1,V.z]]},{name:`跑道小路`,style:`dirt`,noCut:!0,pts:[[150,1330],[196,1440],[232,V.z]]},{name:`採石場小路`,style:`dirt`,noCut:!0,pts:[[1110,-880],[1230,-990],[1290,-1075],[1318,-1128]]},{name:`淺灘小路`,style:`dirt`,noCut:!0,pts:[[-640,-440],[-540,-470],[-440,-522],[-330,-590],[-205,-600]]},{name:`淺灘林道`,style:`dirt`,noCut:!0,pts:[[-640,-775],[-760,-792],[-900,-800],[-1050,-785],[-1149,-762]]}],Nt=[],Pt=`東西主路`,Ft=`南北主路`,It=!1;function Lt(e){It=e}var Rt=()=>It,zt=()=>typeof location<`u`&&/[?&]wraptest=1/.test(location.search),Bt=[],Vt=z(870,-262),Ht=[{id:`lookout`,name:`雪松嶺瞭望塔`,x:Vt[0],z:Vt[1],reveal:2600},{id:`lakeshore`,name:`靜湖北岸`,x:260,z:-110,reveal:900}],K=(e,t,n,r,i,a={})=>({id:e,x:t,z:n,rot:r,r:i,...a}),Ut=[[258,402],[-576,-826],z(858,-284),[-680,-1381],[1387,191],[1162,1098],[-732,1370],[-1240,719]],Wt=9,q=(e,t,n,r,i,a,o={})=>({id:e,x:t,z:n,rot:r,r:i,fit:a,...o}),Gt=[q(`farmhouse`,-560,590,0,9,40),q(`barn`,-660,520,90,13,50),q(`farm_silo`,-700,488,0,4,40),q(`lumber_shed`,-505,520,0,6,40),...Array.from({length:12},(e,t)=>K(`farm_fence`,-652+t*4.05,614,0,2,{variant:0})),K(`mailbox_rural`,-592,626,0,1),K(`boathouse`,222,377,180,8,{y:20,variant:1}),K(`dock_finger`,236,373,90,3,{y:20}),K(`kayak`,241,364,80,2,{y:20.05,variant:0}),K(`mailbox_rural`,306,478,230,1),...Array.from({length:11},(e,t)=>K(`farm_fence`,150+t*4.05*.83,520-t*4.05*.56,34,2,{variant:0})),q(`cabin`,-520,-838,150,7,40),q(`lumber_shed`,-560,-856,150,5,40,{variant:1}),q(`church`,70,742,180,9,50),...Ut.flatMap(([e,t],n)=>[K(`campfire`,e,t,0,1.2,n>=3?{variant:0,clear:Wt}:{variant:0}),K(`bench_log`,e+2.6,t+.4,90+n*20,1.2,{variant:0}),K(`bench_log`,e-1.2,t+2.4,20+n*15,1.2,{variant:0})]),K(`kayak`,-156,-240,40,2,{variant:0}),q(`lookout_tower`,...z(885,-228),0,5,30),q(`cabin`,830,120,-90,7,60,{variant:1}),q(`picnic_shelter`,240,-88,0,6,40),...Jt()];function Kt(e,t,n,r,i,a,o,s,c={},l=[]){let u=[];for(let d=0;d<a;d++)l.includes(d)||u.push(K(e,t+r*d,n+i*d,o,s,c));return u}function qt(e,t,n){let r=[];for(let i of e){let[e,a,o,s]=Fe[i];for(let c=0;c<t;c++){let l=c/t*6.283+i*.9;for(let t=.7;t<1.5;t+=.02){let i=e+Math.cos(l)*o*t,u=a+Math.sin(l)*s*t;if(!(We(i,u)<.6)){Math.abs(i-n)>9&&(r.push(K(`cattails`,i,u,c*47,1,{variant:c%2})),r.push(K(`cattails`,i+Math.sin(l)*2.6,u-Math.cos(l)*2.6,c*47+90,1,{variant:(c+1)%2,scale:.8})));break}}}}return r}function Jt(){let e=U;return[K(`general_store`,-698,1362,0,9,{variant:0}),K(`oil_drums`,-706,1371,20,1.2,{variant:0}),K(`car_pickup`,-688,1373,90,3,{variant:2}),K(`barn`,-655,1356,0,11,{variant:0}),K(`tractor`,-638,1352,200,3,{variant:0}),...Kt(`farm_fence`,-642,1370,4.05,0,7,0,2,{variant:0}),...Kt(`farm_fence`,-614,1368,0,-4.05,6,90,2,{variant:0}),K(`house_craftsman`,-694,1398,180,9,{variant:1}),K(`garage`,-678,1397,180,5,{variant:0}),...Kt(`fence_picket`,-700.5,1388.5,2.45,0,6,0,1.3,{variant:0},[2]),K(`mailbox_rural`,-704,1384.6,180,1,{variant:1}),K(`farmhouse`,-775,1371,0,9,{variant:1}),K(`mailbox_rural`,-765,1381,0,1,{variant:0}),K(`house_craftsman`,-760,1408,180,9,{variant:3}),K(`false_front_shop`,-711,1316,-90,9,{variant:2}),K(`cabin`,-748,1452,90,7,{variant:0}),K(`produce_stand`,-640,1385,180,3,{variant:1}),K(`sign_stop`,-737,1387,-90,1),K(`sign_stop`,-704,1376,90,1),K(`log_deck`,e.x-26,e.z+15,119,14,{variant:1}),K(`log_stack`,1078,-985,119,6,{variant:2}),K(`log_stack`,1068,-1003,119,6,{variant:0}),K(`lumber_shed`,1100,-955,-61,12,{variant:0}),K(`log_truck`,1038,-970,-151,9,{variant:0}),K(`log_truck`,1088,-935,29,9,{variant:1}),K(`outhouse`,1114,-983,-60,1.5,{variant:1}),...[[1010,-930,0],[1105,-1003,1],[1025,-1002,0],[1040,-915,0],[1e3,-975,2],[1118,-1012,0],[1086,-1020,1],[1012,-1010,0]].map(([e,t,n],r)=>K(`stump`,e,t,r*53,2,{variant:n})),...[[1300,-1175,3],[1355,-1185,2],[1378,-1128,1],[1286,-1142,0],[1366,-1162,3],[1312,-1196,1],[1388,-1178,0]].map(([e,t,n],r)=>K(`boulder`,e,t,r*71,3,{variant:n})),...[[1325,-1168],[1345,-1150],[1296,-1128],[1372,-1146]].map(([e,t],n)=>K(`rock_cluster`,e,t,n*40,2,{variant:n%3})),K(`conveyor`,1336,-1206,180,5,{variant:0}),K(`garage`,1352,-1118,200,5,{variant:3}),K(`oil_drums`,1344,-1113,0,1.2,{variant:2}),K(`hangar`,330,1540,0,16,{variant:1}),K(`garage`,285,1546,0,5,{variant:2}),K(`windsock`,-250,1548,0,1.5),K(`oil_drums`,352,1561,0,1.2,{variant:0}),K(`oil_drums`,357,1564,40,1.2,{variant:2}),K(`oil_drums`,300,1559,0,1.2,{variant:1}),...Kt(`delineator`,F.x-4.3,215,0,25,11,0,.4,{variant:0}),...Kt(`delineator`,F.x+4.3,227,0,25,10,180,.4,{variant:0}),...Kt(`rock_cluster`,F.x-7.2,240,0,50,5,30,1.5,{variant:0}),...Kt(`rock_cluster`,F.x+7.2,262,0,50,4,110,1.5,{variant:2}),...qt([0,1,3],9,1150)]}var Yt=[],Xt=[],Zt=[],Qt=[{name:`草原捷徑`,pts:[[-400,652],[-410,1e3],[-400,1365]],w:10},{name:`濕地捷徑`,pts:[[1e3,585],[985,950],[948,1220],[998,1326]],w:10},{name:`南谷捷徑`,pts:[[760,478],[380,760],[-12,995]],w:10}],$t=[],en=[],tn=!1,nn=[];function rn(e){if(!e||tn)return;tn=!0;let t=me(St);for(let e=Gt.length-1;e>=0;e--){let n=Gt[e];t.some(e=>rt(e.pts.map(e=>[e[0],e[1],0]),n.x,n.z).d<n.r*.7+3.5)&&(nn.push(`${n.id}@${Math.round(n.x)},${Math.round(n.z)}`),Gt.splice(e,1))}Mt.push(...t),tt.push(...he),pt.push(..._e),Gt.push(...xe()),G.push(...be),an.push(...ye),on.push(...ve),sn.push(...ge),ot=null}var an=[],on=[],sn=[],cn=()=>typeof document<`u`&&(document.documentElement.dataset.mode===`haul`||document.documentElement.dataset.mode===`outdoor`),ln=E/32+1,un=D/32+1,dn={dem:null,cov:null,wet:null};function fn(e){if(e.length<8||e[0]!==84||e[1]!==68)return;let t=e[4]|e[5]<<8,n=e[6]|e[7]<<8,r=t*n;if(t!==257||n!==257)return;let i=new Uint8Array(r),a=new Uint8Array(r),o=8;for(let t of[i,a])for(let n=0;n<r&&o+1<e.length;o+=2)t.fill(e[o+1],n,n+e[o]),n+=e[o];dn.cov=i,dn.wet=a}async function pn(){if(dn.dem)return;let e=globalThis;if(e.__TD_DEM)dn.dem=e.__TD_DEM,e.__TD_COAST&&fn(e.__TD_COAST);else try{let e=await fetch(new URL(new URL(`dem-DKhKzbQN.bin`,import.meta.url).href,``+import.meta.url));if(e.ok){let t=new Uint16Array(await e.arrayBuffer());t.length===ln*un&&(dn.dem=t)}let t=await fetch(new URL(new URL(`coast-DTW2-LAR.bin`,import.meta.url).href,``+import.meta.url));t.ok&&fn(new Uint8Array(await t.arrayBuffer()))}catch(e){console.warn(`[world] 地形高度檔讀不到，改用平地`,e)}}var J=66049,mn=256,hn=256,gn=(e,t)=>e>=0&&e<t?e:e-t*Math.floor(e/t);function _n(e,t,n){let r=gn((t+O)/16,mn),i=gn((n+k)/16,hn),a=Math.min(mn-1,Math.floor(r)),o=Math.min(hn-1,Math.floor(i)),s=r-a,c=i-o,l=a>0?a-1:mn-1,u=a+1,d=a+2<=mn?a+2:1,f=o>0?o-1:hn-1,p=o+1,m=o+2<=hn?o+2:1,h=s*s,g=h*s,_=c*c,v=_*c,y=-.5*g+h-.5*s,b=1.5*g-2.5*h+1,x=-1.5*g+2*h+.5*s,S=.5*g-.5*h,ee=-.5*v+_-.5*c,te=1.5*v-2.5*_+1,ne=-1.5*v+2*_+.5*c,re=.5*v-.5*_,C=f*257,ie=e[C+l]*y+e[C+a]*b+e[C+u]*x+e[C+d]*S;C=o*257;let ae=e[C+l]*y+e[C+a]*b+e[C+u]*x+e[C+d]*S;C=p*257;let oe=e[C+l]*y+e[C+a]*b+e[C+u]*x+e[C+d]*S;C=m*257;let se=e[C+l]*y+e[C+a]*b+e[C+u]*x+e[C+d]*S;return ie*ee+ae*te+oe*ne+se*re}function vn(e,t,n){let r=gn((t+O)/16,mn),i=gn((n+k)/16,hn),a=Math.min(mn-1,Math.floor(r)),o=Math.min(hn-1,Math.floor(i)),s=r-a,c=i-o,l=o*257+a,u=e[l]+(e[l+1]-e[l])*s;return u+(e[l+257]+(e[l+257+1]-e[l+257])*s-u)*c}var yn=class{sd;hard;land;rug;urb;forest;farm;place;nA=new de(Me);nB=new de(Me+7);nC=new de(Me+13);wet;constructor(e){this.sd=e?.sd??new Float32Array(J),this.hard=e?.hard??new Uint8Array(J),this.land=e?.land??new Float32Array(J),this.rug=e?.rug??new Uint8Array(J),this.urb=e?.urb??new Uint8Array(J),this.forest=e?.forest??new Uint8Array(J),this.farm=e?.farm??new Uint8Array(J),this.place=e?.place??new Uint8Array(J).fill(255),this.wet=e?.wet??dn.wet??new Uint8Array(J)}data(){return{sd:this.sd,hard:this.hard,land:this.land,rug:this.rug,urb:this.urb,forest:this.forest,farm:this.farm,place:this.place,wet:this.wet}}buildBase(){this.rasterWater(),this.rasterLand()}stamp(e,t,n,r,i,a,o,s){let c=this.sd,l=this.hard,u=this.nB,d=Math.max(0,Math.floor((e-220+O)/16)),f=Math.min(256,Math.ceil((n+220+O)/16)),p=Math.max(0,Math.floor((t-220+k)/16)),m=Math.min(256,Math.ceil((r+220+k)/16)),h=a?255:0;for(let e=p;e<=m;e++){let t=-k+e*16;for(let n=d;n<=f;n++){let r=-O+n*16,a=s(r,t);if(a>250)continue;o>0&&(a+=o*u.fbm(r/240,t/240,3));let d=e*257+n;i?-a>c[d]&&(c[d]=-a,a<100&&(l[d]=h)):a<c[d]&&(c[d]=a,a<100&&(l[d]=h))}}}coastSd(e){let t=this.sd,n=22.6272,r=new Float32Array(J),i=new Float32Array(J);for(let t=0;t<J;t++){let n=e[t]>=128;r[t]=n?0:1e6,i[t]=n?1e6:0}for(let e of[r,i]){for(let t=0;t<257;t++)for(let r=0;r<257;r++){let i=t*257+r,a=e[i];r>0&&e[i-1]+16<a&&(a=e[i-1]+16),t>0&&(e[i-257]+16<a&&(a=e[i-257]+16),r>0&&e[i-257-1]+n<a&&(a=e[i-257-1]+n),r<256&&e[i-257+1]+n<a&&(a=e[i-257+1]+n)),e[i]=a}for(let t=256;t>=0;t--)for(let r=256;r>=0;r--){let i=t*257+r,a=e[i];r<256&&e[i+1]+16<a&&(a=e[i+1]+16),t<256&&(e[i+257]+16<a&&(a=e[i+257]+16),r<256&&e[i+257+1]+n<a&&(a=e[i+257+1]+n),r>0&&e[i+257-1]+n<a&&(a=e[i+257-1]+n)),e[i]=a}}for(let n=0;n<J;n++){let a=e[n],o=a>0&&a<255?(.5-a/255)*16:a>=128?-(i[n]-8):r[n]-8;o>220&&(o=220),t[n]=o}}rasterWater(){if(this.sd.fill(220),!$t.length){let e=this.wet=new Uint8Array(J);for(let t=0;t<257;t++){let n=-k+t*16;for(let r=0;r<257;r++)e[t*257+r]=Math.round(Oe(lt,-O+r*16,n))}return}let e=dn.cov;e&&this.coastSd(e);for(let t of $t){let n=!!t.land,r=!!t.hard;if(!e||t.keep||r){if(t.t===`chain`){let e=t.p;for(let t=0;t<Math.max(1,e.length-1);t++){let i=e[t],a=e[Math.min(t+1,e.length-1)],o=i[0],s=i[1],c=i[2],l=a[0]-o,u=a[1]-s,d=a[2]-c,f=l*l+u*u||1e-6,p=Math.max(c,a[2]),m=r||n?0:Math.min(16,Math.min(c,a[2])*.22);this.stamp(Math.min(o,a[0])-p,Math.min(s,a[1])-p,Math.max(o,a[0])+p,Math.max(s,a[1])+p,n,r,m,(e,t)=>{let n=w(((e-o)*l+(t-s)*u)/f,0,1);return Math.hypot(e-o-l*n,t-s-u*n)-(c+d*n)})}}else if(t.t===`box`){let e=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2,a=t.r??0,o=(t.x1-t.x0)/2-a,s=(t.z1-t.z0)/2-a;this.stamp(t.x0,t.z0,t.x1,t.z1,n,r,r?0:14,(t,n)=>{let r=Math.abs(t-e)-o,c=Math.abs(n-i)-s;return Math.hypot(Math.max(r,0),Math.max(c,0))+Math.min(Math.max(r,c),0)-a})}else{let{x:e,z:i,rx:a,rz:o}=t,s=Math.min(a,o);this.stamp(e-a,i-o,e+a,i+o,n,r,r?0:10,(t,n)=>(Math.hypot((t-e)/a,(n-i)/o)-1)*s)}}}let t=this.sd;for(let e=0;e<J;e++)t[e]<-220&&(t[e]=-220)}rasterLand(){let e=this.land,t=this.nA,n=this.nB,r=this.nC,i=this.farm,a={a:(e,n)=>t.noise(e,n),b:(e,t)=>n.noise(e,t),fbm:(e,t,n)=>r.fbm(e,t,n)},o=(e,t)=>at(e,t,a);for(let t=0;t<257;t++){let n=-k+t*16;for(let r=0;r<257;r++){let i=-O+r*16,a;a=je(o,i,n),e[t*257+r]=a<2.5?2.5:a}}for(let t=0;t<_t.length+vt.length;t++){let n=t>=_t.length,a=n?vt[t-_t.length]:_t[t],o=n?.09:.035,s=n?.17:.09,[c,l,u,d]=a,f=Math.max(1,Math.floor((c-u+O)/16)),p=Math.min(255,Math.ceil((c+u+O)/16)),m=Math.max(1,Math.floor((l-d+k)/16)),h=Math.min(255,Math.ceil((l+d+k)/16));for(let t=m;t<=h;t++){let a=-k+t*16;for(let m=f;m<=p;m++){let f=-O+m*16,p=Math.hypot((f-c)/u,(a-l)/d)+.12*r.noise(f/180,a/180),h=t*257+m,g=Math.hypot(e[h+1]-e[h-1],e[h+257]-e[h-257])/32,_=(1-T(n?.8:.62,n?1.1:1,p))*(1-T(o,s,g));if(_<=0)continue;let v=Math.round(_*255);v>i[h]&&(i[h]=v)}}}}buildZones(){let{urb:e,place:t,farm:n,forest:r,rug:i,land:a,sd:o,nA:s,nC:c}=this,l=(e,t)=>gt(e,t,(e,t)=>s.noise(e,t)),u=(e,t)=>c.noise(e/200,t/200);for(let n=0;n<G.length;n++){let r=G[n];if(r.r<=0)continue;let i=r.r*1.2,a=Math.max(0,Math.floor((r.x-i+O)/16)),o=Math.min(256,Math.ceil((r.x+i+O)/16)),s=Math.max(0,Math.floor((r.z-i+k)/16)),l=Math.min(256,Math.ceil((r.z+i+k)/16));for(let i=s;i<=l;i++){let s=-k+i*16;for(let l=a;l<=o;l++){let a=-O+l*16,o=Math.hypot(a-r.x,s-r.z)/r.r+.1*c.noise(a/140,s/140),u=r.urb*(1-T(.5,1.15,o)),d=Math.round(u*255),f=i*257+l;(r.over?o<.86:d>e[f]&&!(t[f]!==255&&G[t[f]].over))&&(e[f]=r.over?Math.round(r.urb*255):d,t[f]=n)}}}let d=G.map((e,t)=>t).filter(e=>G[e].r>0&&!G[e].over&&Object.keys(G[e].mix).length>0);for(let n of Bt){if(n.ell||n.rot)continue;let r=n.zs.length?[...n.xs,...n.xr]:n.xs,i=n.xs.length?[...n.zs,...n.zr]:n.zs;if(!r.length||!i.length)continue;let a=Math.round((n.id===`市中心大道`?.8:n.style===`street`?.58:.46)*255),o=Math.min(...r)-36,s=Math.max(...r)+36,c=Math.min(...i)-36,l=Math.max(...i)+36,u=Math.max(0,Math.floor((o+O)/16)),f=Math.min(256,Math.ceil((s+O)/16)),p=Math.max(0,Math.floor((c+k)/16)),m=Math.min(256,Math.ceil((l+k)/16));for(let n=p;n<=m;n++)for(let r=u;r<=f;r++){let i=n*257+r;if(e[i]>=a||t[i]!==255&&G[t[i]].over)continue;let o=-O+r*16,s=-k+n*16;if(e[i]<=40||t[i]===255){let e=-1,n=1e9;for(let t of d){let r=Math.hypot(o-G[t].x,s-G[t].z)/G[t].r;r<n&&(n=r,e=t)}if(e<0||n>4)continue;t[i]=e}e[i]=a}}for(let t=0;t<257;t++){let s=-k+t*16;for(let c=0;c<257;c++){let d=-O+c*16,f=t*257+c,p=e[f]/255,m=n[f]/255*(1-T(.25,.5,p));n[f]=Math.round(m*255);let h=a[f],g=t*257+(c>0?c-1:255),_=t*257+(c<256?c+1:1),v=(t>0?t-1:255)*257+c,y=(t<256?t+1:1)*257+c,b=Math.hypot(a[_]-a[g],a[y]-a[v])/32;i[f]=Math.round(w(b*1.5,.05,1)*(1-.85*T(.1,.6,p))*255);let x=Oe(l,d,s)*(1-m)*(1-T(230,340,h+30*Oe(u,d,s)));(o[f]<4||this.wet[f]>70)&&(x=0),r[f]=Math.round(w(x,0,1)*255)}}}detail(e,t){let n=vn(this.rug,e,t)/255;return(.2+n*n*3.2)*Oe(this.detailN,e,t)}detailN=(e,t)=>this.nA.noise(e/85,t/85)+.38*this.nB.noise(e/31,t/31)+.1*this.nC.noise(e/11,t/11);heightBase(e,t){let n=_n(this.sd,e,t),r=vn(this.hard,e,t)/255;if(n<=0){let e=-(.2+.2*-n),t=e+(-(5+.1*-n)-e)*r;return t<-70?-70:t}let i=vn(this.wet,e,t),a=_n(this.land,e,t)+(i>40?-1.1*T(60,170,i):this.detail(e,t)*(1-T(10,40,i))),o=a<2?2:a,s=Math.min(1.7,.15+.11*n),c=T(3,80,n),l=s+(o-s)*c;return r<.01?l:l+((n<1.6?-5+7.3*n/1.6:2.3+((o<2.3?2.3:o)-2.3)*T(26,110,n))-l)*r}sdAt(e,t){return _n(this.sd,e,t)}inside(e,t,n=0){return!0}},bn=new Map,xn=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function Sn(e){let t=bn.get(e);return t||(t=[xn((e>>16&255)/255),xn((e>>8&255)/255),xn((e&255)/255)],bn.set(e,t)),t}var Cn=class{pos=[];col=[];uv;idx=[];c=1;s=0;tx=0;ty=0;tz=0;sc=1;scY=1;constructor(e=!1){this.uv=e?[]:null}get count(){return this.pos.length/3}setT(e,t,n,r=0,i=1,a=i){return this.c=Math.cos(r),this.s=Math.sin(r),this.tx=e,this.ty=t,this.tz=n,this.sc=i,this.scY=a,this}v(e,t,n,r,i=1,a=0,o=0){let s=(e*this.c+n*this.s)*this.sc+this.tx,c=(-e*this.s+n*this.c)*this.sc+this.tz;return this.pos.push(s,t*this.scY+this.ty,c),this.col.push(r[0]*i,r[1]*i,r[2]*i),this.uv&&this.uv.push(a,o),this.pos.length/3-1}nl=[];n(e,t,n,r){this.nl.push(e,t,n,r)}tri(e,t,n){this.idx.push(e,t,n)}quad(e,t,n,r){this.idx.push(e,t,n,e,n,r)}box(e,t,n,r,i,a,o,s=63,c=!0){let l=e-r/2,u=e+r/2,d=n-a/2,f=n+a/2,p=t+i;s&1&&this.quad(this.v(l,p,d,o,1),this.v(l,p,f,o,1),this.v(u,p,f,o,1),this.v(u,p,d,o,1)),s&2&&this.quad(this.v(l,t,d,o,1),this.v(u,t,d,o,1),this.v(u,t,f,o,1),this.v(l,t,f,o,1)),s&4&&this.quad(this.v(l,t,f,o,1),this.v(u,t,f,o,1),this.v(u,p,f,o,1),this.v(l,p,f,o,1)),s&8&&this.quad(this.v(u,t,d,o,1),this.v(l,t,d,o,1),this.v(l,p,d,o,1),this.v(u,p,d,o,1)),s&16&&this.quad(this.v(u,t,f,o,1),this.v(u,t,d,o,1),this.v(u,p,d,o,1),this.v(u,p,f,o,1)),s&32&&this.quad(this.v(l,t,d,o,1),this.v(l,t,f,o,1),this.v(l,p,f,o,1),this.v(l,p,d,o,1))}walls(e,t,n,r,i,a,o,s,c,l=0){let u=e-r/2,d=e+r/2,f=n-a/2,p=n+a/2,m=t+i,h=l,g=l+i/c,_=(e,n,r,i,a,c)=>{let l=a/s;this.quad(this.v(e,t,n,o,c,0,h),this.v(r,t,i,o,c,l,h),this.v(r,m,i,o,c,l,g),this.v(e,m,n,o,c,0,g))};_(u,p,d,p,r,1),_(d,f,u,f,r,1),_(d,p,d,f,a,1),_(u,f,u,p,a,1)}cyl(e,t,n,r,i,a,o,s,c=!0,l){let u=[],d=[];for(let c=0;c<o;c++){let f=c/o*Math.PI*2,p=Math.cos(f),m=Math.sin(f);u.push(this.v(e+p*r,t,n+m*r,s)),d.push(i>0?this.v(e+p*i,t+a,n+m*i,l??s):-1)}if(i<=0){let r=this.v(e,t+a,n,l??s);for(let e=0;e<o;e++)this.tri(u[e],r,u[(e+1)%o])}else{for(let e=0;e<o;e++){let t=(e+1)%o;this.quad(u[e],d[e],d[t],u[t])}if(c){let r=this.v(e,t+a,n,l??s);for(let e=0;e<o;e++)this.tri(d[e],r,d[(e+1)%o])}}}blob(e,t,n,r,i,a,o,s=.18,c=6){let l=[],u=this.v(e,t+i,n,a,1.06),d=this.v(e,t-i*.75,n,a,.8);for(let u=1;u<=3;u++){let d=u/4*Math.PI,f=[];for(let l=0;l<c;l++){let p=l/c*Math.PI*2+u*.5,m=1+(o()-.5)*2*s,h=Math.sin(d)*r*m,g=Math.cos(d)*(Math.cos(d)>0?i:i*.75)*m;f.push(this.v(e+Math.cos(p)*h,t+g,n+Math.sin(p)*h,a,.9+.12*(1-u/3)))}l.push(f)}for(let e=0;e<c;e++)this.tri(u,l[0][(e+1)%c],l[0][e]);for(let e=0;e<2;e++)for(let t=0;t<c;t++){let n=(t+1)%c;this.quad(l[e][t],l[e][n],l[e+1][n],l[e+1][t])}for(let e=0;e<c;e++)this.tri(d,l[2][e],l[2][(e+1)%c])}gable(e,t,n,r,i,a,o,s=.4,c){let l=e-r/2-s,u=e+r/2+s,d=n-i/2-s,f=n+i/2+s,p=t+a;this.quad(this.v(l,t,f,o,.92),this.v(e,p,f,o,1.05),this.v(e,p,d,o,1.05),this.v(l,t,d,o,.92)),this.quad(this.v(e,p,f,o,1.05),this.v(u,t,f,o,.92),this.v(u,t,d,o,.92),this.v(e,p,d,o,1.05));let m=c??o,h=e-r/2,g=e+r/2;this.tri(this.v(h,t,n+i/2,m),this.v(g,t,n+i/2,m),this.v(e,p,n+i/2,m)),this.tri(this.v(g,t,n-i/2,m),this.v(h,t,n-i/2,m),this.v(e,p,n-i/2,m)),this.quad(this.v(l,t,d,o,.6),this.v(u,t,d,o,.6),this.v(u,t,f,o,.6),this.v(l,t,f,o,.6))}beam(e,t,n,r,i,a,o,s,c){let l=r-e,u=a-n,d=Math.hypot(l,u)||.001,f=-u/d*o*.5,p=l/d*o*.5,m=[this.c,this.s,this.tx,this.ty,this.tz,this.sc,this.scY];this.setT(0,0,0);let h=this.v(e-f,t,n-p,c),g=this.v(e+f,t,n+p,c),_=this.v(e+f,t+s,n+p,c),v=this.v(e-f,t+s,n-p,c),y=this.v(r-f,i,a-p,c),b=this.v(r+f,i,a+p,c),x=this.v(r+f,i+s,a+p,c),S=this.v(r-f,i+s,a-p,c);this.quad(v,_,x,S),this.quad(h,y,b,g),this.quad(g,b,x,_),this.quad(h,v,S,y),[this.c,this.s,this.tx,this.ty,this.tz,this.sc,this.scY]=m}append(e,t){let n=this.count,r=e.pos,i=e.col;for(let n=0;n<r.length;n+=3){let a=r[n],o=r[n+1],s=r[n+2];this.pos.push((a*this.c+s*this.s)*this.sc+this.tx,o*this.scY+this.ty,(-a*this.s+s*this.c)*this.sc+this.tz),t?this.col.push(i[n]*t[0],i[n+1]*t[1],i[n+2]*t[2]):this.col.push(i[n],i[n+1],i[n+2]),this.uv&&this.uv.push(e.uv?e.uv[n/3*2]:0,e.uv?e.uv[n/3*2+1]:0)}for(let t of e.idx)this.idx.push(t+n)}pack(){if(!this.idx.length)return null;let e=this.pos.length/3,t=null;if(this.nl.length){t=new Int8Array(e*3);let n=this.nl;for(let e=0;e<n.length;e+=4){let r=n[e]*3;t[r]=Math.round(n[e+1]*127),t[r+1]=Math.round(n[e+2]*127),t[r+2]=Math.round(n[e+3]*127)}}return{pos:new Float32Array(this.pos),col:new Float32Array(this.col),uv:this.uv?new Float32Array(this.uv):null,idx:e>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),nrm:t}}};function wn(e,t,n,r,i,a){let o=e[i*n+r];if(a<=1)return o;let s=o,c=!1,l=Math.max(0,r-a),u=Math.min(n-1,r+a),d=Math.max(0,i-a),f=Math.min(n-1,i+a);for(let r=d;r<=f;r++)for(let i=l;i<=u;i++){if(t[r*n+i]!==1)continue;c=!0;let a=e[r*n+i];a<s&&(s=a)}return c?s-(a===2?.1:.2):o}function Tn(e,t,n,r,i,a){return i>=a?e+(t-e)*i+(r-t)*a:e+(r-n)*i+(n-e)*a}var En=`
  vec3 tdImg( vec3 c ) {
    c.xz += vec2( ${A.toFixed(1)}, ${j.toFixed(1)} ) * floor( ( cameraPosition.xz - c.xz ) / vec2( ${A.toFixed(1)}, ${j.toFixed(1)} ) + 0.5 );
    return c;
  }
`,Dn=`
  uniform float uT, uK;
  attribute vec3 aC;${En}
  attribute vec2 aUv;
  attribute float aSeed;
  varying vec2 vUv;
  varying float vSeed;
  void main() {
    vUv = aUv;
    vSeed = aSeed;
    vec3 p = position;
    // 火舌左右擺、上面擺得多
    float sw = sin( uT * 7.0 + aSeed * 11.0 + aUv.y * 3.0 ) * 0.07 + sin( uT * 13.0 + aSeed * 5.0 ) * 0.04;
    p.x += sw * aUv.y * aUv.y;
    p.z += cos( uT * 6.0 + aSeed * 7.0 ) * 0.05 * aUv.y * aUv.y;
    p *= vec3( 0.45 + 0.55 * uK, uK, 0.45 + 0.55 * uK );
    p.y *= 0.85 + 0.2 * sin( uT * 9.0 + aSeed * 3.0 ) * sin( uT * 4.3 + aSeed );
    gl_Position = projectionMatrix * viewMatrix * vec4( tdImg( aC ) + p, 1.0 );
  }`,On=`
  uniform float uT;
  varying vec2 vUv;
  varying float vSeed;
  float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
  float vn( vec2 p ) {
    vec2 i = floor( p ), f = fract( p ); vec2 u = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), u.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), u.x ), u.y );
  }
  void main() {
    vec2 uv = vUv;
    float x = ( uv.x - 0.5 ) * 2.0;
    // 往上收尖的火舌形狀，邊上被往上捲的雜訊咬掉
    float n = vn( vec2( uv.x * 4.0 + vSeed * 7.0, uv.y * 3.0 - uT * 3.2 ) ) * 0.6 + vn( vec2( uv.x * 9.0, uv.y * 6.0 - uT * 5.0 + vSeed ) ) * 0.4;
    float w = ( 1.0 - uv.y ) * 0.9 + 0.08;
    float shape = 1.0 - smoothstep( w * 0.55, w, abs( x ) + ( n - 0.5 ) * 0.5 * uv.y );
    shape *= smoothstep( 0.0, 0.08, uv.y ) * ( 1.0 - smoothstep( 0.55, 1.0, uv.y + ( n - 0.5 ) * 0.4 ) );
    if ( shape < 0.02 ) discard;
    vec3 core = vec3( 1.0, 0.92, 0.6 ), mid = vec3( 1.0, 0.55, 0.14 ), tip = vec3( 0.85, 0.22, 0.05 );
    float k = clamp( uv.y * 1.3 + abs( x ) * 0.6, 0.0, 1.0 );
    vec3 c = mix( core, mid, smoothstep( 0.1, 0.5, k ) );
    c = mix( c, tip, smoothstep( 0.5, 1.0, k ) );
    gl_FragColor = vec4( c * 2.2 * shape, shape );
  }`,kn=`
  uniform float uT, uK;
  attribute vec3 aC;
  attribute vec3 aSeed;
  varying float vA;${En}
  void main() {
    // 每顆火星有自己的週期：從火裡冒出來、往上飄、左右晃、慢慢熄
    float per = 1.6 + aSeed.x * 1.8;
    float t = fract( uT / per + aSeed.y );
    vec3 p = tdImg( aC ) + vec3( ( aSeed.z - 0.5 ) * 0.4, 0.3, ( aSeed.x - 0.5 ) * 0.4 );
    p.y += t * ( 3.5 + aSeed.z * 4.0 );
    p.x += sin( t * 6.0 + aSeed.y * 20.0 ) * 0.35 * t;
    p.z += cos( t * 5.0 + aSeed.x * 20.0 ) * 0.35 * t;
    vA = ( 1.0 - t ) * smoothstep( 0.0, 0.05, t ) * step( 0.5, fract( aSeed.y * 17.0 + floor( uT / per + aSeed.y ) * 0.37 ) + 0.3 ) * step( aSeed.x, uK );
    vec4 mv = viewMatrix * vec4( p, 1.0 );
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp( 26.0 / max( - mv.z, 1.0 ), 1.0, 4.0 );
  }`,An=`
  varying float vA;
  void main() {
    if ( vA < 0.02 ) discard;
    gl_FragColor = vec4( vec3( 1.0, 0.62, 0.22 ) * 2.0 * vA, vA );
  }`,jn=40,Mn=`
  uniform float uT, uK;
  attribute vec3 aC;
  attribute vec2 aCorner;
  attribute vec3 aSeed;
  varying vec2 vUv;
  varying float vT, vA, vSeed;${En}
  void main() {
    vec3 C = tdImg( aC );
    float t = fract( uT / ${18 .toFixed(1)} + aSeed.x );
    // 剛冒出來快、越高越慢
    float h = ${46 .toFixed(1)} * ( 1.0 - pow( 1.0 - t, 1.45 ) );
    // 風：往一邊吹，越高吹得越多；亂流：跟著高度與時間變的幾個正弦
    vec3 wind = vec3( 0.93, 0.0, 0.37 ) * ( t * t * 16.0 + t * 2.0 );
    float ph = aSeed.y * 6.283;
    vec3 turb = vec3(
      sin( uT * 0.37 + h * 0.13 + ph ) * 1.6 + sin( uT * 0.91 + h * 0.31 + ph * 2.0 ) * 0.7,
      0.0,
      cos( uT * 0.29 + h * 0.11 + ph * 1.7 ) * 1.4 + sin( uT * 0.77 + h * 0.27 ) * 0.6
    ) * ( 0.25 + t );
    // 整根煙柱也慢慢擺（大的彎）
    vec3 bend = vec3( sin( uT * 0.11 + h * 0.05 ), 0.0, cos( uT * 0.09 + h * 0.04 ) ) * t * 3.0;
    vec3 P = C + vec3( 0.0, 0.9 + h, 0.0 ) + wind + turb + bend;
    float dist = length( cameraPosition - P );
    // 大小：底下一團 1 m 多、到頂上 12 m；遠處放大一點（幾百公尺外還看得到）
    float far = clamp( ( dist - 120.0 ) / 350.0, 0.0, 3.0 );
    float size = ( 1.1 + t * 11.0 + aSeed.z * 1.5 ) * ( 1.0 + far * 0.6 );
    // 每團轉一個角度（看起來不會一格一格的）
    float rot = aSeed.y * 6.283 + uT * 0.08 * ( aSeed.z - 0.5 );
    vec2 cr = vec2( cos( rot ) * aCorner.x - sin( rot ) * aCorner.y, sin( rot ) * aCorner.x + cos( rot ) * aCorner.y );
    vec4 mv = viewMatrix * vec4( P, 1.0 );
    mv.xy += cr * size * 0.5;
    gl_Position = projectionMatrix * mv;
    vUv = aCorner * 0.5 + 0.5;
    vT = t;
    vSeed = aSeed.y * 17.0 + aSeed.z * 5.0;
    // 透明度：冒出來淡入、往上慢慢淡掉；很遠的時候也淡一點
    vA = smoothstep( 0.0, 0.05, t ) * ( 1.0 - smoothstep( 0.3, 1.0, t ) ) * ( 1.0 + far * 0.25 ) * ( 1.0 - smoothstep( 2400.0, 4200.0, dist ) ) * ( 0.3 + 0.7 * min( uK, 1.0 ) );
  }`,Nn=`
  uniform float uT, uNight;
  uniform vec3 uCol;
  varying vec2 vUv;
  varying float vT, vA, vSeed;
  float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
  float vn( vec2 p ) {
    vec2 i = floor( p ), f = fract( p ); vec2 u = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), u.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), u.x ), u.y );
  }
  void main() {
    vec2 q = vUv * 2.0 - 1.0;
    float r = length( q );
    // 邊緣被雜訊咬得不規則（一團一團的煙，不是圓片）
    float n = vn( q * 2.2 + vSeed ) * 0.6 + vn( q * 5.0 + vSeed * 1.7 + uT * 0.05 ) * 0.4;
    float a = 1.0 - smoothstep( 0.15, 1.0, r + ( n - 0.5 ) * 0.7 );
    a *= vA * 0.62 * ( 0.7 + 0.6 * n );
    if ( a < 0.004 ) discard;
    // 灰：底下暗一點、往上淡成天色；晚上更暗
    vec3 c = uCol * mix( 0.5, 0.85, vT ) * ( 0.88 + 0.24 * n );
    c = mix( c, c * 0.32, uNight );
    gl_FragColor = vec4( c, a );
  }`,Pn=class{group=new a;u={uT:{value:0},uK:{value:1}};smokeU={uT:this.u.uT,uK:this.u.uK,uNight:{value:0},uCol:{value:new S(.78,.78,.8)}};constructor(e){if(this.group.name=`campfires`,e.length){{let t=[],n=[],r=[],i=[],a=[];e.forEach((e,o)=>{for(let s=0;s<3;s++){let c=s/3*Math.PI,l=Math.cos(c)*.42,u=Math.sin(c)*.42,d=t.length/3,f=1.15;for(let[a,c,d,p,m]of[[-l,.02,-u,0,0],[l,.02,u,1,0],[l,f,u,1,1],[-l,f,-u,0,1]])t.push(a,c,d),n.push(e.x,e.y,e.z),r.push(p,m),i.push(o*3.1+s*1.7);a.push(d,d+1,d+2,d,d+2,d+3)}});let s=new ee;s.setAttribute(`position`,new m(t,3)),s.setAttribute(`aC`,new m(n,3)),s.setAttribute(`aUv`,new m(r,2)),s.setAttribute(`aSeed`,new m(i,1)),s.setIndex(a);let c=new g(s,new o({uniforms:this.u,vertexShader:Dn,fragmentShader:On,transparent:!0,depthWrite:!1,blending:2,side:2}));c.frustumCulled=!1,c.renderOrder=6,this.group.add(c)}{let n=[],r=[],i=[],a=7,s=()=>(a=a*16807%2147483647)/2147483647;for(let t of e)for(let e=0;e<24;e++)i.push(0,0,0),n.push(t.x,t.y,t.z),r.push(s(),s(),s());let c=new ee;c.setAttribute(`position`,new m(i,3)),c.setAttribute(`aC`,new m(n,3)),c.setAttribute(`aSeed`,new m(r,3));let l=new t(c,new o({uniforms:this.u,vertexShader:kn,fragmentShader:An,transparent:!0,depthWrite:!1,blending:2}));l.frustumCulled=!1,l.renderOrder=7,this.group.add(l)}{let t=[],n=[],r=[],i=[],a=[],s=11,c=()=>(s=s*16807%2147483647)/2147483647;for(let o of e)for(let e=0;e<jn;e++){let s=t.length/3,l=[(e+c()*.6)/jn,c(),c()];for(let[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(0,0,0),n.push(o.x,o.y,o.z),r.push(e,a),i.push(l[0],l[1],l[2]);a.push(s,s+1,s+2,s,s+2,s+3)}let l=new ee;l.setAttribute(`position`,new m(t,3)),l.setAttribute(`aC`,new m(n,3)),l.setAttribute(`aCorner`,new m(r,2)),l.setAttribute(`aSeed`,new m(i,3)),l.setIndex(a);let u=new g(l,new o({uniforms:this.smokeU,vertexShader:Mn,fragmentShader:Nn,transparent:!0,depthWrite:!1,side:2}));u.frustumCulled=!1,u.renderOrder=5,this.group.add(u)}}}setLevel(e){this.u.uK.value=Math.max(0,e)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}update(e,t,n){this.u.uT.value=(this.u.uT.value+e)%3600,this.smokeU.uNight.value=t,n&&this.smokeU.uCol.value.setRGB(.36+n[0]*.32,.36+n[1]*.32,.37+n[2]*.32)}},Fn=new Float32Array(256);for(let e=0;e<256;e++){let t=e/255;Fn[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function In(e,t=!1){let n=new ee;return n.setAttribute(`position`,new b(e.pos,3)),n.setAttribute(`color`,new b(e.col,3)),e.uv&&n.setAttribute(`uv`,new b(e.uv,2)),e.nrm&&n.setAttribute(`aNrm`,new b(e.nrm,3,!0)),n.setIndex(new b(e.idx,1)),t&&n.computeVertexNormals(),n.computeBoundingSphere(),n}function Ln(e,t,n=!1,r=!0){if(!e)return null;let i=new g(In(e),t);return i.castShadow=n,i.receiveShadow=r,i.matrixAutoUpdate=!1,i}var Rn={uDay:{value:1},uSunCol:{value:new S(1,.95,.85)},uSunK:{value:1}};function zn(e){let t=new Uint8Array(66049);for(let n=0;n<257;n++)for(let r=0;r<257;r++){let i=e.h8[n*2*513+r*2];t[n*257+r]=Math.round(Math.sqrt(Math.min(1,Math.max(0,-i/40)))*255)}let n=new _(t,257,257,f,re);n.magFilter=n.minFilter=C,n.wrapS=n.wrapT=te,n.needsUpdate=!0;let r=new o({uniforms:{...ce(),uDepth:{value:n},uTime:le.uTime,uRain:le.uRain,uNight:le.uNight,...Rn,...fe},vertexShader:`
      #include <fog_pars_vertex>
      varying vec3 vW;
      void main() {
        vec4 wp = modelMatrix * vec4( position, 1.0 );
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      uniform sampler2D uDepth;
      uniform float uTime, uRain, uNight, uDay, uSunK;
      uniform vec3 uSunCol;
      uniform sampler2D tRefl;
      uniform mat4 uReflM;
      uniform float uReflK;
      varying vec3 vW;
      vec2 wave( vec2 p, vec2 d, float k, float sp, float a ) {
        float ph = dot( p, d ) * k + uTime * sp;
        return d * cos( ph ) * a * k;
      }
      void main() {
        vec2 uv = ( vW.xz + vec2( ${O.toFixed(1)}, ${k.toFixed(1)} ) ) / vec2( ${E.toFixed(1)}, ${D.toFixed(1)} );
        float depth = 40.0;
        if ( uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0 ) { float dq = texture2D( uDepth, uv ).r; depth = dq * dq * 40.0; }
        vec2 p = vW.xz;
        vec2 gsum = wave( p, normalize( vec2( 1.0, 0.3 ) ), 0.09, 1.3, 0.35 ) + wave( p, normalize( vec2( -0.4, 1.0 ) ), 0.16, 1.9, 0.18 )
          + wave( p, normalize( vec2( 0.7, -0.8 ) ), 0.37, 2.7, 0.07 ) + wave( p, normalize( vec2( -0.9, -0.2 ) ), 0.83, 3.9, 0.025 );
        float rough = 0.42 + uRain * 2.2;
        vec3 nrm = normalize( vec3( - gsum.x * rough, 1.0, - gsum.y * rough ) );
        vec3 V = normalize( cameraPosition - vW );
        float dist = length( cameraPosition - vW );
        // 遠處法線變平（不閃）
        nrm = normalize( mix( nrm, vec3( 0.0, 1.0, 0.0 ), smoothstep( 150.0, 1500.0, dist ) * 0.8 ) );
        float fres = 0.1 + 0.9 * pow( 1.0 - max( dot( nrm, V ), 0.0 ), 3.4 );
        vec3 R = reflect( - V, nrm );
        R.y = abs( R.y );
        vec3 sky = hazeColor( R );
        sky = mix( sky, tdFogTop, smoothstep( 0.05, 0.6, R.y ) * 0.7 );
        if ( uReflK > 0.5 ) {
          // 平面反射：鏡像鏡頭畫的畫面（天空、山、樹、房子、車、燈），照小波浪的法線扭一點
          vec4 rc = uReflM * vec4( vW.x, 0.0, vW.z, 1.0 );
          vec2 ruv = rc.xy / max( rc.w, 1e-4 );
          ruv += nrm.xz * vec2( 0.05, 0.16 ) * ( 1.0 + uRain * 2.0 );
          vec3 rf = texture2D( tRefl, clamp( ruv, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb;
          sky = mix( sky, rf, smoothstep( 0.0, 0.02, rc.w ) );
        }
        vec3 deep = vec3( 0.03, 0.105, 0.155 ), shallow = vec3( 0.12, 0.40, 0.40 );
        vec3 water = mix( shallow, deep, smoothstep( 0.3, 11.0, depth ) ) * ( 0.25 + 0.75 * uDay );
        // 雲的影子：水色暗一點、沒有太陽的反光
        float cs = tdCloudShade( vW );
        water *= 0.7 + 0.3 * cs;
        vec3 c = mix( water, sky, clamp( fres, 0.0, 1.0 ) * 0.94 );
        // 太陽的反光
        float sp = pow( max( dot( R, tdFogSun ), 0.0 ), 260.0 / rough );
        c += uSunCol * sp * 3.5 * uSunK * cs;
        // 岸邊的浪花
        float foam = ( 1.0 - smoothstep( 0.02, 0.55, depth ) ) * ( 0.55 + 0.45 * sin( uTime * 1.3 - depth * 9.0 + p.x * 0.05 ) );
        c = mix( c, vec3( 0.85, 0.88, 0.9 ) * ( 0.3 + 0.7 * uDay ), clamp( foam, 0.0, 1.0 ) * 0.4 );
        // 岸邊一條亮線（水最淺的地方映著天光）
        float rim = 1.0 - smoothstep( 0.0, 0.22, depth );
        c = mix( c, ( hazeColor( vec3( 0.0, 1.0, 0.0 ) ) * 0.6 + tdFogWarm * 0.7 ) * 1.15, rim * 0.75 );
        gl_FragColor = vec4( c, 1.0 );
        #include <fog_fragment>
      }`,fog:!0}),i=new h(6e4,6e4,8,8).rotateX(-Math.PI/2),a=new g(i,r);return a.frustumCulled=!1,a.name=`sea`,a.receiveShadow=!1,a}var Bn=[Ne,Pe,Fe],Y=20,Vn={tLake:{value:null},uLakeM:{value:new ae},uLakeK:{value:0},uLakeTexel:{value:new ie(1/640,1/360)}};function Hn(e){let t=[],n=new ne;for(let[t,r,i,a]of e)n.expandByPoint(new oe(t-i-12,0,r-a-12)),n.expandByPoint(new oe(t+i+12,0,r+a+12));for(let r=n.min.x;r<n.max.x;r+=64)for(let i=n.min.z;i<n.max.z;i+=64)e.some(([e,t,n,a])=>{let o=Math.min(Math.max(e,r),r+64),s=Math.min(Math.max(t,i),i+64);return Math.hypot((o-e)/(n+12),(s-t)/(a+12))<1})&&t.push(new ne(new oe(r,Y-.5,i),new oe(r+64,Y+.5,i+64)));return t}var Un=class e{hide;swap;rt=null;vcam=new l;groups=Bn.map(e=>({boxes:Hn(e),cx:e.reduce((e,t)=>e+t[0],0)/e.length,cz:e.reduce((e,t)=>e+t[1],0)/e.length}));frustum=new s;m4=new ae;shift=new ae;hid=[];on;active=!1;calls=0;tris=0;constructor(e,t,n){this.hide=t,this.swap=n,this.on=e===`high`&&!(typeof location<`u`&&/[?&]lake=0\b/.test(location.search))}inView(e){if(!this.on||e.position.y<Y+.3)return!1;e.updateMatrixWorld();for(let t of this.groups){this.m4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let n=e.position.x-t.cx,r=e.position.z-t.cz,i=n-Te(n),a=r-Ee(r);(i!==0||a!==0)&&this.m4.multiply(this.shift.makeTranslation(i,0,a)),this.frustum.setFromProjectionMatrix(this.m4);for(let e of t.boxes)if(this.frustum.intersectsBox(e))return!0}return!1}render(t,r,i){let a=i;if(Vn.uLakeK.value=0,this.active=this.inView(a),!this.active){this.calls=this.tris=0;return}let o=t.getDrawingBufferSize(new ie),s=Math.max(2,o.x>>1),c=Math.max(2,o.y>>1);this.rt?(this.rt.width!==s||this.rt.height!==c)&&this.rt.setSize(s,c):(this.rt=new n(s,c,{type:u,depthBuffer:!0}),this.rt.texture.name=`td-lake-reflection`,Vn.tLake.value=this.rt.texture),Vn.uLakeTexel.value.set(1/s,1/c);let l=a.matrixWorld.elements,d=this.vcam,f=2*Y;d.position.set(l[12],f-l[13],l[14]),d.up.set(l[4],-l[5],l[6]),d.lookAt(l[12]-l[8],f-(l[13]-l[9]),l[14]-l[10]),d.near=a.near,d.far=a.far,d.projectionMatrix.copy(a.projectionMatrix),d.updateMatrixWorld(),Vn.uLakeM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse);let p=e.plane.set(e.up,-(Y+.1)).applyMatrix4(d.matrixWorldInverse),m=e.v4.set(p.normal.x,p.normal.y,p.normal.z,p.constant),h=d.projectionMatrix.elements,g=e.q4;g.x=(Math.sign(m.x)+h[8])/h[0],g.y=(Math.sign(m.y)+h[9])/h[5],g.z=-1,g.w=(1+h[10])/h[14],m.multiplyScalar(2/m.dot(g)),h[2]=m.x,h[6]=m.y,h[10]=m.z+1,h[14]=m.w,d.projectionMatrixInverse.copy(d.projectionMatrix).invert();for(let e of this.hide)this.stash(e);for(let e of r.children)(e.name.startsWith(`fx-`)||e.isPoints)&&this.stash(e);this.swap(!0);let _=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1;let v=t.getRenderTarget();t.setRenderTarget(this.rt);let y=t.info.render,b=t.info.autoReset?0:y.calls,x=t.info.autoReset?0:y.triangles;t.render(r,d),this.calls=y.calls-b,this.tris=y.triangles-x,t.setRenderTarget(v),t.shadowMap.autoUpdate=_,this.swap(!1);for(let e of this.hid)e.visible=!0;this.hid.length=0,Vn.uLakeK.value=1}stash(e){e.visible&&(e.visible=!1,this.hid.push(e))}dispose(){this.rt?.dispose()}static plane=new d;static up=new oe(0,1,0);static v4=new y;static q4=new y},Wn=(()=>{let e=1;for(let t=1;t<N.length;t++)N[t-1][3]-N[t][3]>N[e-1][3]-N[e][3]&&(e=t);let[t,n]=N[e-1],[r,i]=N[e],a=Math.hypot(r-t,i-n);return{x:r+(r-t)/a*4,z:i+(i-n)/a*4}})(),X=e=>e.toFixed(2),Gn=(()=>{let e=1e9,t=-1e9,n=1e9,r=-1e9;for(let[i,a]of N)e=Math.min(e,i),t=Math.max(t,i),n=Math.min(n,a),r=Math.max(r,a);return[e-40,n-40,t+40,r+40]})(),Kn=N[N.length-1],qn=`
  const vec4 TD_RIV[ ${N.length} ] = vec4[ ${N.length} ]( ${N.map(([e,t,n,r])=>`vec4( ${X(e)}, ${X(t)}, ${X(n)}, ${X(r)} )`).join(`, `)} );
  float tdRvH( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
  float tdRvN( vec2 p ) {
    vec2 i = floor( p ), u = fract( p );
    u = u * u * ( 3.0 - 2.0 * u );
    return mix( mix( tdRvH( i ), tdRvH( i + vec2( 1.0, 0.0 ) ), u.x ), mix( tdRvH( i + vec2( 0.0, 1.0 ) ), tdRvH( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
  }
  // 泡沫條紋：順著流向拉長（約 3.5 倍）、座標先扭一扭（不會變成一條條直線的虛線）
  float tdRvFoam( vec2 p, vec2 fd, vec2 fn ) {
    vec2 w = vec2( dot( p, fn ), dot( p, fd ) );
    w += vec2( tdRvN( w * vec2( 0.21, 0.07 ) ) * 2.6, tdRvN( w * vec2( 0.13, 0.05 ) + 9.1 ) * 5.0 );
    return tdRvN( vec2( w.x * 0.75, w.y * 0.21 ) ) * 0.62 + tdRvN( vec2( w.x * 1.9, w.y * 0.5 ) + 4.3 ) * 0.38;
  }
  // 最近那一段中心線的半寬、離中心線多遠（帶號：往流向的左手邊是正的）、流向（tdRiverFlow 順便填；水面映出兩岸用）
  float tdRvW = 10.0, tdRvLat = 0.0;
  vec2 tdRvDir = vec2( 0.0, 1.0 );
  vec4 tdRiverFlow( vec2 p, out float sy ) {
    sy = 1e4;
    // 週期的世界：折回基本格
    vec2 q = mod( p + vec2( ${X(O)}, ${X(k)} ), vec2( ${X(E)}, ${X(D)} ) ) - vec2( ${X(O)}, ${X(k)} );
    if ( q.x < ${X(Gn[0])} || q.y < ${X(Gn[1])} || q.x > ${X(Gn[2])} || q.y > ${X(Gn[3])} ) return vec4( 0.0 );
    float dMin = 1e9, wd = 10.0, ws = 0.0, sl = 0.0, lat = 0.0;
    vec2 v = vec2( 0.0 ), dir = vec2( 0.0, 1.0 );
    for ( int i = 1; i < ${N.length}; i ++ ) {
      vec4 a = TD_RIV[ i - 1 ], b = TD_RIV[ i ];
      vec2 ab = b.xy - a.xy;
      float l = length( ab );
      float t = clamp( dot( q - a.xy, ab ) / ( l * l ), 0.0, 1.0 );
      float d = length( q - a.xy - ab * t );
      float s = max( a.w - b.w, 0.0 ) / l;
      // 最近的那一段為主，轉彎處跟下一段軟性混合
      float k = exp( - 0.12 * d );
      v += ab / l * min( 0.7 + 14.0 * s, 4.5 ) * k;
      sl += s * k;
      ws += k;
      if ( d < dMin ) { dMin = d; wd = mix( a.z, b.z, t ); sy = mix( a.w, b.w, t ); dir = ab / l; lat = dot( q - a.xy - ab * t, vec2( - dir.y, dir.x ) ); }
    }
    tdRvW = wd;
    tdRvLat = lat;
    tdRvDir = dir;
    v /= max( ws, 1e-6 );
    sl /= max( ws, 1e-6 );
    if ( dMin > wd + 40.0 ) sy = 1e4;
    // 河道裡（岸邊淡出）；流進湖的那一頭慢慢變成湖（平靜）
    float rk = ( 1.0 - smoothstep( wd + 3.0, wd + 14.0, dMin ) ) * smoothstep( 25.0, 90.0, length( q - vec2( ${X(Kn[0])}, ${X(Kn[1])} ) ) );
    return vec4( v, sl, rk );
  }
`,Jn=e=>`
      float pFoam = 0.0, rRgh = 0.0, pPool = 0.0, wFoot = 0.0;
      {
        // 河道旁的陡壁（峽谷）：濕地格子（16 m）會把水塗到牆上；比河面高 2～4.5 m 以上的就不是水（地形的顏色 core.ts 也一樣）
        pk *= 1.0 - smoothstep( 2.0, 4.5, vTerraWp.y - rSy );
        if ( rf.w > 0.01 ) {
          float rsp = length( rf.xy );
          vec2 fd = rf.xy / max( rsp, 1e-3 ), fn = vec2( - fd.y, fd.x );
          // 兩個相位交替（每 3 秒重來一次、錯開半個週期）：圖案順著流向走，流向在變的地方也不會越拉越長
          float ph0 = fract( uPondT / 3.0 ), wb = abs( 2.0 * ph0 - 1.0 ), ph1 = fract( ph0 + 0.5 );
          vec2 p0 = vTerraWp.xz - rf.xy * ph0 * 3.0, p1 = vTerraWp.xz - rf.xy * ph1 * 3.0 + vec2( 17.3, 5.1 );
          // 越陡越粗糙；急流一段一段的（水底的石頭：固定在原地的大塊雜訊），不是整條都白
          float riff = smoothstep( 0.3, 0.75, tdRvN( vTerraWp.xz * 0.028 + 3.7 ) );
          rRgh = smoothstep( 0.02, 0.13, rf.z ) * ( 0.35 + 0.65 * riff );
          // 障礙：橋墩、石頭後面的白水；過水路面下游的亂流、上游的靜水潭
          float obF = 0.0;
          tdWaterObs( wq, fd, fn, obF, rRgh, pPool );
          rRgh = clamp( rRgh, 0.0, 1.0 );
          // 12-15：平的河段裡一潭一潭靜的、深一點、暗一點的水（西北的溪：瀨與潭交替）
          pPool = max( pPool, ( 1.0 - smoothstep( 0.004, 0.022, rf.z ) ) * smoothstep( 0.48, 0.68, tdRvN( vTerraWp.xz * 0.017 + 6.3 ) ) * 0.85 * ( 1.0 - riff ) );
          // 白水只在瀨（陡、水底有石頭的那一段）與石頭後面；平的河段沒有
          float rifK = smoothstep( 0.14, 0.45, rRgh );
          // 細的白水：順著流向拉長的小條（比原本小 2.4 倍）、門檻切得硬，再被另一層雜訊打斷；平的河段只剩零星幾點
          vec2 f0 = p0 * 2.4, f1 = p1 * 2.4;
          float st = mix( tdRvFoam( f0, fd, fn ), tdRvFoam( f1, fd, fn ), wb );
          float brk = mix( tdRvN( f0 * 0.37 + 2.0 ), tdRvN( f1 * 0.37 + 2.0 ), wb );
          float thr = mix( 0.83, 0.66, rRgh );
          pFoam = smoothstep( thr, thr + 0.035, st ) * smoothstep( mix( 0.55, 0.35, rRgh ), mix( 0.7, 0.55, rRgh ), brk ) * mix( 0.3, 0.75, rRgh ) * rifK;
          obF *= 0.35 + 0.65 * smoothstep( 0.45, 0.62, st );
          // 瀑布腳下：一圈翻騰的白沫，外圈一塊一塊、碎泡泡
          float dF = length( wq - vec2( ${X(Wn.x)}, ${X(Wn.z)} ) );
          wFoot = 1.0 - smoothstep( 4.0, 24.0, dF );
          if ( wFoot > 0.0 ) {
            float churn = tdRvN( vTerraWp.xz * 0.9 + vec2( uPondT * 1.1, - uPondT * 0.8 ) ) * 0.5 + tdRvN( vTerraWp.xz * 2.4 - vec2( uPondT * 1.5, uPondT * 0.5 ) ) * 0.5;
            float bub = smoothstep( 0.42, 0.62, tdRvN( vTerraWp.xz * 4.1 + vec2( uPondT * 0.9, - uPondT * 0.7 ) ) );
            float ring = 1.0 - smoothstep( 3.0, 18.0, dF + ( churn - 0.5 ) * 9.0 );
            pFoam = max( pFoam, ring * mix( 0.5, 1.0, bub ) * ( 0.65 + 0.35 * churn ) );
            rRgh = max( rRgh, ring );
          }
          pFoam = clamp( pFoam + obF, 0.0, 1.0 ) * ( 1.0 - 0.8 * pPool );
          // 遠處：比像素細的白線換成平均的淡白（不閃）
          pFoam = mix( pFoam, ( 0.25 * rRgh * rifK + obF * 0.4 ) * ( 1.0 - 0.8 * pPool ), smoothstep( 0.08, 0.35, wPx ) );
          pFoam *= rf.w;
          #if TD_WLV >= 1
          {
            // 順著水流的波紋（陡的地方粗一點、靜水潭平一點）
            // 浪高（波峰亮）：兩個相位照 wb 加權；河的浪比水面小波紋重（4 倍）
            float wRW = 4.0 * rf.w * ( 1.0 - 0.65 * pPool );
            tdWW = ( 1.0 - wb ) * wRW;
            vec2 g0 = tdPondWave( p0, fd, 1.6, 0.0, 0.014 ) + tdPondWave( p0, normalize( fd + fn * 0.7 ), 2.7, 0.0, 0.011 );
            tdWW = wb * wRW;
            vec2 g1 = tdPondWave( p1, fd, 1.6, 0.0, 0.014 ) + tdPondWave( p1, normalize( fd + fn * 0.7 ), 2.7, 0.0, 0.011 );
            #if TD_WLV >= 2
            // 第二層：細、流得快一點
            vec2 q0 = vTerraWp.xz - rf.xy * ph0 * 4.35 + vec2( 4.1, 9.3 ), q1 = vTerraWp.xz - rf.xy * ph1 * 4.35 + vec2( 13.7, 2.9 );
            tdWW = ( 1.0 - wb ) * wRW;
            g0 += tdPondWave( q0, normalize( fd - fn * 0.6 ), 5.1, 0.0, 0.008 ) + tdPondWave( q0, normalize( fd + fn * 0.3 ), 8.3, 0.0, 0.0055 );
            tdWW = wb * wRW;
            g1 += tdPondWave( q1, normalize( fd - fn * 0.6 ), 5.1, 0.0, 0.008 ) + tdPondWave( q1, normalize( fd + fn * 0.3 ), 8.3, 0.0, 0.0055 );
            #endif
            tdWW = 1.0;
            vec2 g = mix( g0, g1, wb ) * ( 1.0 + 2.5 * rRgh ) * ( 1.0 - 0.65 * pPool ) * ( 1.0 - smoothstep( 25.0, 140.0, pD ) ) * rf.w;
            pN = normalize( pN + vec3( - g.x, 0.0, - g.y ) );
          }
          #endif
        }
      }
`,Yn=`
      if ( pFoam > 0.002 ) {
        vec3 foamC = max( lf * 0.8, mix( hazeColor( vec3( 0.0, 1.0, 0.0 ) ), tdFogTop, 0.4 ) * 0.8 * ( 0.22 + 0.78 * uPondDay ) );
        pC = mix( pC, foamC, clamp( pFoam, 0.0, 1.0 ) );
      }
`,Z=e=>e.toFixed(3),Xn=46,Zn=31,Qn=[.54,.64],$n=[.56,.66],er=[.3,.4];function tr(e,t){let n=e+65536>>>0,r=t+65536>>>0,i=(Math.imul(n,1597334677)^Math.imul(r,3812015801))>>>0;return i=Math.imul(i^i>>>15,2246822519)>>>0,i=(i^i>>>13)>>>0,(i&65535)/65535}function nr(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=tr(n,r),s=tr(n+1,r),c=tr(n,r+1),l=tr(n+1,r+1);return o+(s-o)*i+(c+(l-c)*i-(o+(s-o)*i))*a}var rr=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ir=(e,t,n)=>((e+t)%n+n)%n-t;function ar(e,t){let n=ir(e,O,E),r=ir(t,k,D);return(nr(n*.3,r*.3)-.5)*1.3+(nr(n*1.25+3.1,r*1.25+3.1)-.5)*.45}function or(e,t){let n=ir(e,O,E),r=ir(t,k,D),i=nr(n*Number(Z(1/Xn)),r*Number(Z(1/Xn))),a=nr(n*Number(Z(1/Zn))+17,r*Number(Z(1/Zn))+17),o=rr(Qn[0],Qn[1],i),s=rr($n[0],$n[1],a)*(1-o),c=(1-rr(er[0],er[1],i))*(1-s),l=1-rr(.85,1.1,Math.hypot((n-I.x)/I.rx,(r-I.z)/I.rz));return{peb:o*(1-l),sand:c*(1-l),grass:s+(.65-s)*l}}var sr={uWObA:{value:Array.from({length:12},()=>new Float32Array(4))},uWObB:{value:Array.from({length:12},()=>new Float32Array(4))}},cr=new Float32Array(48),lr=new Float32Array(48);sr.uWObA.value=cr,sr.uWObB.value=lr;function ur(e){cr.fill(0),lr.fill(0),e.slice(0,12).forEach((e,t)=>{cr.set([e.ax,e.az,e.bx,e.bz],t*4),lr.set([e.r,e.k,e.kind,0],t*4)})}var dr=[];function fr(e,t,n,r,i){dr.push({x0:e,z0:t,x1:n,z1:r,y:i})}function pr(e,t){for(let n of dr)if(e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1){let r=n.y(e,t);if(Number.isFinite(r))return r}return NaN}function mr(e,t){let n=0xde0b6b3a7640000,r=0,i=1;for(let a=1;a<N.length;a++){let o=N[a-1],s=N[a],c=s[0]-o[0],l=s[1]-o[1],u=c*c+l*l,d=Math.max(0,Math.min(1,((e-o[0])*c+(t-o[1])*l)/u)),f=(e-o[0]-c*d)**2+(t-o[1]-l*d)**2;if(f<n){n=f;let e=Math.sqrt(u);r=c/e,i=l/e}}return[r,i]}var hr=`
  uniform vec4 uWObA[ 12 ];
  uniform vec4 uWObB[ 12 ];
  // 一顆卵石（每格一顆：中心、大小、扁圓、顏色亂數）：回傳蓋住多少；id = 顏色亂數，sh = 頂上亮、邊緣暗
  float tdPeb( vec2 p, out float id, out float sh ) {
    vec2 c = floor( p ), fr = fract( p );
    id = tdRvH( c );
    float h2 = tdRvH( c + 17.3 ), h3 = tdRvH( c + 5.1 );
    vec2 d = ( fr - 0.5 - ( vec2( id, h2 ) - 0.5 ) * 0.34 ) * vec2( 1.0 + h3 * 0.7, 1.0 + ( 1.0 - h3 ) * 0.5 );
    float l = length( d ) / ( 0.2 + 0.17 * h2 );
    sh = 1.0 - l * l;
    return 1.0 - smoothstep( 0.8, 1.0, l );
  }
  // 岸的種類（12-15）：整數雜湊的值雜訊 —— 跟 shoreKind（這個檔案的 TS 版）一模一樣，岸上的石頭、漂流木照同一張圖擺
  float tdShHashI( vec2 c ) {
    uvec2 u = uvec2( ivec2( c ) + 65536 );
    uint h = ( u.x * 1597334677u ) ^ ( u.y * 3812015801u );
    h = ( h ^ ( h >> 15u ) ) * 2246822519u;
    h ^= h >> 13u;
    return float( h & 65535u ) / 65535.0;
  }
  float tdShVN( vec2 p ) {
    vec2 i = floor( p ), u = fract( p );
    u = u * u * ( 3.0 - 2.0 * u );
    return mix( mix( tdShHashI( i ), tdShHashI( i + vec2( 1.0, 0.0 ) ), u.x ), mix( tdShHashI( i + vec2( 0.0, 1.0 ) ), tdShHashI( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
  }
  // x = 卵石灘、y = 沙、z = 草岸直接落進水裡；剩下的 = 泥岸。q = 折回基本格的座標
  vec3 tdShoreKind( vec2 q ) {
    float a = tdShVN( q * ${Z(1/Xn)} ), b = tdShVN( q * ${Z(1/Zn)} + 17.0 );
    float peb = smoothstep( ${Z(Qn[0])}, ${Z(Qn[1])}, a );
    float grass = smoothstep( ${Z($n[0])}, ${Z($n[1])}, b ) * ( 1.0 - peb );
    float sand = ( 1.0 - smoothstep( ${Z(er[0])}, ${Z(er[1])}, a ) ) * ( 1.0 - grass );
    // 濕地：沒有灘，草（莎草）長到水邊、其他是泥
    float wl = 1.0 - smoothstep( 0.85, 1.1, length( ( q - vec2( ${Z(I.x)}, ${Z(I.z)} ) ) / vec2( ${Z(I.rx)}, ${Z(I.rz)} ) ) );
    return vec3( peb * ( 1.0 - wl ), sand * ( 1.0 - wl ), mix( grass, 0.65, wl ) );
  }
  // 岸（sd = 離水邊幾公尺，正的 = 岸上）：照岸的種類 —— 卵石灘（灰褐的圓石，濕的暗）、沙、泥岸（濕的深色土、再往上潮濕的苔）、
  // 草岸（草一直長到水邊，只有一條細細的泥）。px = 一個像素幾公尺（石頭比像素小就用平均的顏色）。
  // 回傳 rgb + 這個顏色蓋住原本地面的份量（灘比較寬）
  vec4 tdBankAlb( float sd, vec2 wp, float px ) {
    vec2 q = mod( wp + vec2( ${Z(O)}, ${Z(k)} ), vec2( ${Z(E)}, ${Z(D)} ) ) - vec2( ${Z(O)}, ${Z(k)} );
    vec3 kd = tdShoreKind( q );
    float n = tdRvN( wp * 0.7 ) * 0.6 + tdRvN( wp * 2.3 + 7.0 ) * 0.4;
    vec3 mud = mix( vec3( 0.11, 0.09, 0.062 ), vec3( 0.15, 0.125, 0.085 ), n );
    vec3 moss = mix( vec3( 0.14, 0.18, 0.07 ), vec3( 0.18, 0.21, 0.09 ), n );
    vec3 sand = mix( vec3( 0.23, 0.19, 0.125 ), vec3( 0.28, 0.235, 0.155 ), n );
    vec3 peb = mix( vec3( 0.17, 0.16, 0.135 ), vec3( 0.2, 0.185, 0.155 ), n );
    #if TD_WLV >= 1
    float fine = 1.0 - smoothstep( 0.03, 0.1, px );
    if ( fine > 0.01 && kd.x > 0.01 ) {
      // 兩層錯開的圓石（大的蓋在小的上面）；縫的顏色接近平均、石頭有深有淺（不要一顆顆亮點）
      float id1, s1, id2, s2;
      float m1 = tdPeb( wp * 2.6, id1, s1 );
      float m2 = tdPeb( mat2( 0.8, - 0.6, 0.6, 0.8 ) * wp * 4.4 + 7.0, id2, s2 );
      vec3 c1 = mix( vec3( 0.12, 0.112, 0.095 ), vec3( 0.25, 0.23, 0.19 ), id1 ) * ( 0.82 + 0.26 * s1 );
      vec3 c2 = mix( vec3( 0.14, 0.13, 0.11 ), vec3( 0.22, 0.2, 0.165 ), id2 ) * ( 0.82 + 0.26 * s2 );
      vec3 pp = mix( mix( peb * 0.82, c2, m2 ), c1, m1 );
      peb = mix( peb, pp, fine );
    }
    #endif
    float wetK = 1.0 - smoothstep( 0.25, 0.9 + n * 0.9, sd );
    float beach = 1.0 - smoothstep( 2.4 + 2.2 * n, 4.0 + 2.6 * n, sd );
    vec3 c = mix( moss, mud, wetK );
    c = mix( c, mix( moss, peb, beach ), kd.x );
    c = mix( c, mix( moss, mix( sand, mud, 0.25 * wetK ), beach ), kd.y );
    c = mix( c, mix( moss, mud, 1.0 - smoothstep( 0.04, 0.22, sd ) ), kd.z );
    // 剛被水打濕的那一條（水邊 30 cm）更暗
    c *= 1.0 - 0.3 * ( 1.0 - smoothstep( 0.0, 0.35, sd ) );
    float cov = 1.0 - smoothstep( mix( 0.5, 3.0, kd.x + kd.y ), mix( 4.5, 6.5, kd.x + kd.y ), sd );
    return vec4( c, cov );
  }
  // 水底的顏色：溪 = 卵石、湖 = 沙（近岸有幾顆石頭）、深的地方蓋一層藻、濕地 = 泥＋藻；px = 一個像素幾公尺（太細的花紋換成平均）
  vec3 tdBedAlb( vec2 p, float creek, float pool, float px, float x, float dep ) {
    float n = tdRvN( p * 0.45 );
    vec3 sand = mix( vec3( 0.19, 0.17, 0.12 ), vec3( 0.24, 0.215, 0.15 ), n );
    vec3 avgPeb = vec3( 0.12, 0.115, 0.09 );
    // 湖：卵石灘的石頭一路鋪進水裡（6 m）、沙岸是沙、其他的近岸有幾顆石頭
    vec3 kd = tdShoreKind( mod( p + vec2( ${Z(O)}, ${Z(k)} ), vec2( ${Z(E)}, ${Z(D)} ) ) - vec2( ${Z(O)}, ${Z(k)} ) );
    float lakePeb = mix( mix( 0.5, 0.92, kd.x ), 0.08, kd.y ) * ( 1.0 - smoothstep( mix( 0.8, 3.0, kd.x ), mix( 3.5, 7.0, kd.x ), x ) );
    float pebK = clamp( creek * 0.95 + ( 1.0 - creek ) * lakePeb, 0.0, 1.0 );
    vec3 col = mix( sand, avgPeb, pebK );
    #if TD_WLV >= 1
    float fine = 1.0 - smoothstep( 0.025, 0.09, px );
    if ( fine > 0.01 ) {
      float id1, s1;
      float m1 = tdPeb( p * 2.7, id1, s1 );
      vec3 pc1 = mix( vec3( 0.09, 0.09, 0.08 ), vec3( 0.21, 0.175, 0.125 ), id1 ) * ( 0.72 + 0.4 * s1 );
      vec3 peb = mix( sand * 0.7, pc1, m1 );
      #if TD_WLV >= 2
      float id2, s2;
      float m2 = tdPeb( mat2( 0.8, - 0.6, 0.6, 0.8 ) * p * 4.3 + 7.0, id2, s2 );
      vec3 pc2 = mix( vec3( 0.16, 0.155, 0.14 ), vec3( 0.08, 0.08, 0.065 ), id2 ) * ( 0.72 + 0.4 * s2 );
      peb = mix( peb, pc2, m2 * ( 1.0 - m1 ) );
      #endif
      // 湖底的沙紋
      vec3 sr = sand * ( 1.0 + 0.1 * sin( dot( p, vec2( 0.8, 0.6 ) ) * 5.0 + n * 7.0 ) );
      col = mix( col, mix( sr, peb, pebK ), fine );
    }
    #endif
    // 深一點的地方：石頭上長藻（偏綠、暗）
    col = mix( col, vec3( 0.075, 0.09, 0.045 ), smoothstep( 0.5, 2.2, dep ) * 0.55 );
    // 濕地：泥、一塊一塊的藻
    vec3 mud = mix( vec3( 0.06, 0.05, 0.034 ), vec3( 0.07, 0.085, 0.035 ), smoothstep( 0.4, 0.7, tdRvN( p * 0.8 + 3.0 ) ) );
    return mix( col, mud, pool );
  }
  // 光紋：兩層被扭過、往不同方向慢慢走的雜訊，等值線附近亮（一張網，一直在變）
  float tdCaus( vec2 p, float t ) {
    vec2 w = vec2( tdRvN( p * 0.5 + vec2( t * 0.23, 0.0 ) ), tdRvN( p * 0.5 + vec2( 3.7, - t * 0.19 ) ) ) * 2.4;
    float a = tdRvN( p * 1.4 + w + vec2( t * 0.31, - t * 0.13 ) );
    float la = 1.0 - abs( a - 0.5 ) * 2.0;
    float c = pow( la, 14.0 );
    #if TD_WLV >= 2
    float b = tdRvN( p * 2.1 - w.yx + vec2( - t * 0.27, t * 0.33 ) + 11.0 );
    float lb = 1.0 - abs( b - 0.5 ) * 2.0;
    c = c * 0.7 + pow( lb, 16.0 ) * 0.5;
    #endif
    return c;
  }
  // 雨點的漣漪：每格一個雨點（位置、時間亂數），一圈往外擴、越擴越淡；回傳法線的偏移。有多少格在下 = 雨的大小
  // tdRainL：圈的亮邊（漣漪的斜面接到天光；灰天的反射只靠法線看不出來）
  float tdRainL = 0.0;
  vec2 tdRainRing( vec2 p, float t, float rain ) {
    vec2 c = floor( p ), fr = fract( p );
    float h = tdRvH( c + 31.7 );
    vec2 o = vec2( tdRvH( c + 3.1 ), tdRvH( c + 7.7 ) ) * 0.56 + 0.22;
    float ph = fract( t * 0.9 + h * 7.0 );
    vec2 d = fr - o;
    float r = length( d ), R = ph * 0.42, e = ( r - R ) / 0.05;
    float fade = ( 1.0 - ph ) * ( 1.0 - ph ) * step( h, rain );
    float ring = sin( ( r - R ) * 45.0 ) * exp( - e * e ) * fade;
    // 雨點剛打下來那一下：中間一顆小白點（斜看圈會被壓扁看不到，點還看得到）
    tdRainL += exp( - e * e * 2.0 ) * fade + ( 1.0 - smoothstep( 0.03, 0.08, r ) ) * ( 1.0 - smoothstep( 0.0, 0.12, ph ) ) * step( h, rain ) * 1.5;
    return d / max( r, 1e-3 ) * ring;
  }
  // 水裡的障礙（p = 折回基本格的座標，fd／fn = 流向與它的側向）：白水 foam、粗糙 rough、上游的靜水潭 pool
  void tdWaterObs( vec2 p, vec2 fd, vec2 fn, inout float foam, inout float rough, inout float pool ) {
    for ( int i = 0; i < 12; i ++ ) {
      vec4 A = uWObA[ i ], B = uWObB[ i ];
      if ( B.y <= 0.0 ) continue;
      vec2 ab = A.zw - A.xy;
      float l2 = max( dot( ab, ab ), 1e-4 );
      float t = clamp( dot( p - A.xy, ab ) / l2, 0.0, 1.0 );
      vec2 rel = p - A.xy - ab * t;
      float rl = length( rel );
      if ( rl > B.x + 30.0 ) continue;
      float along = dot( rel, fd ), across = abs( dot( rel, fn ) );
      if ( B.z < 0.5 ) {
        // 橋墩、石頭：上游那一面一圈白、下游拖一條越拉越寬的白水
        float bow = exp( - pow( ( rl - B.x - 0.12 ) / 0.22, 2.0 ) ) * ( 1.0 - smoothstep( - 0.3, 0.6, along / max( rl, 1e-3 ) ) );
        float wake = along > 0.0 ? exp( - along / ( 5.0 + 4.0 * B.y ) ) * ( 1.0 - smoothstep( B.x * 0.7 + along * 0.1, B.x * 1.3 + along * 0.22, across ) ) : 0.0;
        foam += B.y * ( bow * 0.9 + wake * 0.55 );
        rough += B.y * wake;
      } else {
        // 過水路面：路的兩頭以外慢慢沒有（沿著路的方向離開那一段）
        float side = 1.0 - smoothstep( 0.0, 5.0, abs( dot( rel, ab ) ) / sqrt( l2 ) );
        float dn = along - B.x;
        // 下游：路邊掉下來的那一條白水（窄）、往下游一段亂流（粗糙 → 白水一塊一塊）
        foam += B.y * side * ( dn > 0.0 ? exp( - dn / 1.2 ) * 0.35 : 0.0 );
        rough += B.y * side * ( dn > 0.0 ? exp( - dn / 4.0 ) * 0.4 : 0.0 );
        // 上游：一潭比較靜、比較深的水
        float up = - along - B.x;
        pool = max( pool, B.y * side * smoothstep( - 0.5, 1.5, up ) * ( 1.0 - smoothstep( 7.0, 18.0, up ) ) );
      }
    }
  }
`,gr=Sn(6263720),_r=Sn(9418414),vr=e=>`vec3( ${Z(e[0])}, ${Z(e[1])}, ${Z(e[2])} )`,yr=`vec2 tdPg = vec2( 0.0 );
        float tdPw = 0.0, tdWsd = 1e3, tdWaa = 0.04;`,br=`
        tdPg = mod( vTerraWp.xz + vec2( ${Z(O)}, ${Z(k)} ), vec2( ${Z(E)}, ${Z(D)} ) ) / TD_C16 + 0.5;
        tdPw = texture2D( uPond, tdPg / TD_G16 ).r;
        // 水邊附近自己做雙線性（12-15）：GPU 的線性過濾只有 8 位元的小數權重，16 m 的格子 → 離岸距離每 6 cm 跳一階，
        // 釣魚的鏡頭近看，水邊的白邊、濕帶、水面的邊都是一階一階的鋸齒。四個格點用 float 內插就是平滑的曲線
        if ( tdPw > 0.08 ) {
          vec2 tq = tdPg - 0.5, ti = floor( tq ), tf = tq - ti;
          vec2 t0 = ( ti + 0.5 ) / TD_G16, t1 = ( ti + 1.5 ) / TD_G16;
          tdPw = mix( mix( texture2D( uPond, t0 ).r, texture2D( uPond, vec2( t1.x, t0.y ) ).r, tf.x ),
            mix( texture2D( uPond, vec2( t0.x, t1.y ) ).r, texture2D( uPond, t1 ).r, tf.x ), tf.y );
        }
        tdWsd = ( 0.3 - tdPw ) * 40.0;
        // 水邊的雜訊（12-15 換成整數雜湊：CPU 的 shoreEdgeNoise 算出來一樣，岸邊的東西才擺得準）
        {
          vec2 tdQ = mod( vTerraWp.xz + vec2( ${Z(O)}, ${Z(k)} ), vec2( ${Z(E)}, ${Z(D)} ) ) - vec2( ${Z(O)}, ${Z(k)} );
          tdWsd += ( tdShVN( tdQ * 0.3 ) - 0.5 ) * 1.3 + ( tdShVN( tdQ * 1.25 + 3.1 ) - 0.5 ) * 0.45;
        }
        tdWaa = max( fwidth( tdWsd ) * 0.75, 0.04 );
        float tdBpx = fwidth( vTerraWp.x ) + fwidth( vTerraWp.z );
        #ifdef TD_SHEET
        diffuseColor.a = 0.0;
        #else
        if ( tdPw > 0.1 ) {
          float bA = smoothstep( 0.12, 0.3, tdPw ) * 0.8, bM = smoothstep( 0.28, 0.5, tdPw );
          float nat = smoothstep( 0.015, 0.05, diffuseColor.g - diffuseColor.r ) * ( 1.0 - smoothstep( ${Z(305)}, ${Z(345)}, vTerraWp.y ) ) * ( 1.0 - smoothstep( 0.5, 0.65, bM ) );
          if ( nat > 0.001 ) {
            vec3 c = ( diffuseColor.rgb - ${vr(gr)} * bM ) / ( 1.0 - bM );
            c = clamp( ( c - ${vr(_r)} * bA ) / ( 1.0 - bA ), 0.0, 1.0 );
            vec4 bk = tdBankAlb( tdWsd, vTerraWp.xz, tdBpx );
            c = mix( c, bk.rgb, bk.a );
            diffuseColor.rgb = mix( diffuseColor.rgb, c, nat );
          }
        }
        #endif
`,xr={x:I.x,z:I.z,rx:I.rx,rz:I.rz},Sr=typeof location<`u`&&/[?&]shore=0\b/.test(location.search),Cr=typeof location<`u`&&/[?&]shoredbg=1\b/.test(location.search),wr={uShoreWind:{value:.35}},Tr={clear:.35,cloudy:.65,rain:1,fog:.05};function Er(e,t){let n=wr.uShoreWind,r=pe.t>0?Math.min(1,pe.strength/1.4):Tr[t]??.35;n.value+=(r-n.value)*Math.min(1,e/6)}var Q=e=>e.toFixed(3),Dr=Math.hypot(ue[0],ue[1]),Or=[ue[0]/Dr,ue[1]/Dr],kr=Sr?``:`
  uniform float uShoreWind;
  const vec2 TD_WIND = vec2( ${Q(Or[0])}, ${Q(Or[1])} );
  vec3 tdShFoamC( vec3 lit, vec3 alb ) {
    return max( clamp( lit / max( alb, vec3( 0.04 ) ), 0.0, 2.5 ) * 0.95, mix( hazeColor( vec3( 0.0, 1.0, 0.0 ) ), tdFogTop, 0.4 ) * 0.95 * ( 0.22 + 0.78 * uPondDay ) );
  }
`,Ar=e=>Sr?``:`
    float shBig = 0.0, shEdge = 0.0, shWav = 0.0, shWPh = 0.0, shWindK = 0.0;
    vec2 shQ = mod( vTerraWp.xz + vec2( ${Q(O)}, ${Q(k)} ), vec2( ${Q(E)}, ${Q(D)} ) ) - vec2( ${Q(O)}, ${Q(k)} );
    vec2 shDir = vec2( 0.0 );
    vec3 shFoamC = vec3( 0.0 );
    float shPx = fwidth( vTerraWp.x ) + fwidth( vTerraWp.z );
    // 離岸距離每個像素差多少公尺（細線的反鋸齒；要在分支外面算）
    float shSpx = max( fwidth( tdWsd ), 1e-4 );
    {
      float sd = tdWsd;
      shBig = smoothstep( 1000.0, 1100.0, shQ.x ) * smoothstep( -760.0, -660.0, shQ.y ) * ( 1.0 - smoothstep( 700.0, 800.0, shQ.y ) );
      float hy = vTerraWp.y - ${Q(20)};
      // 水底比湖面低、岸比湖面高太多的不畫（慢慢淡掉，不要一刀切）
      if ( pw > 0.17 && sd > - 9.0 && sd < 4.0 && hy > - 1.6 && hy < 2.8 ) {
        // 湖（河道裡不算；河口那一頭照 riverFlow 慢慢變成湖）、太遠不畫（rf = pondFragment 算好的河）
        float shL = ( 1.0 - rf.w ) * ( 1.0 - smoothstep( 350.0, 700.0, length( cameraPosition - vTerraWp ) ) )
          * smoothstep( - 1.6, - 0.5, hy ) * ( 1.0 - smoothstep( 2.2, 2.8, hy ) );
        if ( shL > 0.01 ) {
          shFoamC = tdShFoamC( outgoingLight, diffuseColor.rgb );
          // 小湖、池子有遮蔽（風小）；大湖照風
          float wnd = mix( 0.25, uShoreWind, shBig );
          shWindK = smoothstep( 0.35, 0.9, wnd ) * ( 1.0 + 0.3 * uPondRain );
          float n0 = tdRvN( shQ * 0.045 ), n1 = tdRvN( shQ * 0.21 + 5.3 );
          // 拍岸：每一段岸的時間錯開（雜訊），一下爬上來、慢慢退下去；u = 0、1 的時候都在最低點（連續）
          float per = mix( 2.8, 4.4, shWindK );
          float off = ( n0 - 0.5 ) * 2.4 + ( n1 - 0.5 ) * 0.5;
          float u = fract( uPondT / per + off );
          float lap = smoothstep( 0.0, 0.28, u ) * ( 1.0 - smoothstep( 0.28, 1.0, u ) );
          float R = ( 0.04 + 0.06 * n1 + shWindK * mix( 0.12, 0.5, shBig ) ) * ( 1.0 + 0.3 * uPondRain );
          float r = R * lap;
          // 清的水跟著爬上來（水面的邊 = sd - r）
          pk = max( pk, ( 1.0 - smoothstep( - tdWaa, tdWaa, sd - r ) ) * tdPondGate * shL );
          // 前緣的細亮線：寬 2～5 cm，邊緣照像素反鋸齒；比像素細就照覆蓋的比例變淡
          float lw = 0.016 + 0.03 * shWindK + 0.012 * lap;
          float ln = 1.0 - smoothstep( lw - shSpx * 0.6, lw + shSpx * 0.6, abs( sd - r ) );
          ln *= min( 1.0, 2.0 * lw / shSpx );
          // 沿著岸有強有弱（慢慢飄的雜訊；跟週期無關，不會有接縫）
          float brk = 0.3 + 0.7 * smoothstep( 0.3, 0.7, tdRvN( shQ * 1.3 + vec2( uPondT * 0.07, 0.0 ) ) );
          shEdge = clamp( ln * brk * mix( 0.26, 0.55, shWindK ) * ( 0.55 + 0.45 * lap ) * shL, 0.0, 1.0 );
          // 水裡的石頭（outdoor/shoreLife.ts 用 setWaterObstacles 登記鏡頭附近的幾顆）：貼著石頭一圈細亮線跟著拍岸一大一小、
          // 往外跑一圈淡淡的小漣漪；大湖有風的時候石頭邊上碎的白沫（浪打在石頭上才有白）
          float rpx = max( shPx * 0.7, 1e-4 );
          for ( int i = 0; i < 12; i ++ ) {
            vec4 A = uWObA[ i ], B = uWObB[ i ];
            if ( B.y <= 0.0 || B.z > 0.5 ) continue;
            vec2 dq = shQ - A.xy;
            float rl = length( dq ) - B.x;
            if ( rl > 3.0 || rl < - 0.6 ) continue;
            float ou = fract( uPondT / per + A.x * 0.137 + A.y * 0.071 );
            float lapR = 0.02 + ( 0.05 + 0.1 * shWindK ) * smoothstep( 0.0, 0.28, ou ) * ( 1.0 - smoothstep( 0.28, 1.0, ou ) );
            float rw = 0.018 + 0.02 * shWindK;
            float rln = ( 1.0 - smoothstep( rw - rpx * 0.6, rw + rpx * 0.6, abs( rl - lapR ) ) ) * min( 1.0, 2.0 * rw / rpx );
            float rr = ou * 1.5;
            float rg = ( 1.0 - smoothstep( 0.012, 0.012 + rpx + 0.02, abs( rl - rr ) ) ) * ( 1.0 - ou ) * min( 1.0, 0.05 / rpx );
            float rfo = shWindK * shBig * ( 1.0 - smoothstep( 0.0, 0.45 + 0.4 * shWindK, rl ) ) * smoothstep( 0.35, 0.65, tdRvN( dq * 3.0 + vec2( uPondT * 0.6, 0.0 ) ) );
            shEdge = max( shEdge, clamp( ( rln * 0.45 + rg * 0.3 + rfo * 0.8 ) * B.y * shL, 0.0, 1.0 ) );
          }
          // 岸上：剛打濕的深色帶（到最高的水線再往上一點）、再往上淡淡的潮濕
          float wTop = R + 0.16 + 0.26 * tdRvN( shQ * 0.6 + 2.0 );
          float wetB = 1.0 - smoothstep( wTop - 0.05 - shSpx, wTop + 0.05 + shSpx, sd );
          float damp = 1.0 - smoothstep( wTop, wTop + 0.7 + 0.8 * n0, sd );
          outgoingLight *= 1.0 - ( 0.34 * wetB + 0.1 * damp ) * shL;
          // 近岸的小波紋（SHORE_WAVES）：往岸邊推，水邊 1～7 m；方向 = 濕地格網的坡度（往岸上）
          shWav = ( 1.0 - smoothstep( 2.0, 8.0, - sd ) ) * smoothstep( - 0.05, - 0.6, sd ) * shL;
          if ( shWav > 0.01 ) {
            vec2 gsz = vec2( ${Q(257)}, ${Q(257)} );
            vec2 gr = vec2( texture2D( uPond, ( pg + vec2( 0.3, 0.0 ) ) / gsz ).r - texture2D( uPond, ( pg - vec2( 0.3, 0.0 ) ) / gsz ).r,
              texture2D( uPond, ( pg + vec2( 0.0, 0.3 ) ) / gsz ).r - texture2D( uPond, ( pg - vec2( 0.0, 0.3 ) ) / gsz ).r );
            shDir = - gr / max( length( gr ), 1e-4 );
            float lamW = mix( 0.8, 1.7, shWindK );
            shWPh = ( - sd ) / lamW * 6.2832 + ( uPondT / per + off ) * 6.2832;
          }
        }
      }
    }
`,jr=Sr?``:`
      if ( shWav > 0.01 && length( shDir ) > 0.5 ) {
        float a = ( 0.05 + 0.1 * shWindK ) * shWav * ( 1.0 - smoothstep( 15.0, 60.0, pD ) );
        vec2 g = - shDir * cos( shWPh ) * a;
        pN = normalize( pN + vec3( - g.x, 0.0, - g.y ) );
      }
      #if TD_WLV >= 2
      if ( shBig > 0.01 ) {
        vec2 p = vTerraWp.xz;
        float a = ( 0.25 + 0.75 * uShoreWind + 0.35 * uPondRain ) * shBig * ( 1.0 - smoothstep( 120.0, 450.0, pD ) ) * ( 0.4 + 0.6 * smoothstep( 0.35, 0.8, pw ) );
        vec2 wn = vec2( - TD_WIND.y, TD_WIND.x );
        tdWW = a * 2.0;
        vec2 g = tdPondWave( p, - TD_WIND, 0.74, 2.6, 0.05 ) + tdPondWave( p, - normalize( TD_WIND + wn * 0.55 ), 1.13, 3.3, 0.034 )
          + tdPondWave( p, - normalize( TD_WIND - wn * 0.7 ), 1.71, 4.1, 0.024 );
        tdWW = 1.0;
        pN = normalize( pN + vec3( - g.x, 0.0, - g.y ) * a );
      }
      #endif
`,Mr=Sr?``:`
      if ( shBig > 0.01 ) {
        float wk = smoothstep( 0.55, 0.95, uShoreWind + 0.25 * uPondRain ) * shBig * smoothstep( 0.55, 0.9, pw );
        if ( wk > 0.01 ) {
          vec2 cp = shQ - TD_WIND * uPondT * 1.6;
          float ca = tdRvN( cp * 0.085 );
          float cb = tdRvN( cp * 0.62 + vec2( uPondT * 0.35, - uPondT * 0.27 ) ) * 0.6 + tdRvN( cp * 1.3 - vec2( uPondT * 0.5, uPondT * 0.2 ) ) * 0.4;
          float cap = smoothstep( 0.55, 0.85, ca ) * smoothstep( 0.66, 0.8, cb );
          cap = mix( cap, 0.04 * smoothstep( 0.55, 0.85, ca ), smoothstep( 0.4, 1.4, shPx ) );
          float shCap = cap * wk * ( 1.0 - smoothstep( 300.0, 650.0, pD ) );
          // 湖心（岸邊那一段沒算到）：泡沫的顏色在這裡算（這時 outgoingLight 還是水底地面的光）
          if ( shCap > 0.002 ) {
            if ( shFoamC.g == 0.0 ) shFoamC = tdShFoamC( outgoingLight, diffuseColor.rgb );
            pC = mix( pC, shFoamC, clamp( shCap * 0.8, 0.0, 1.0 ) );
          }
        }
      }
`,Nr=Sr?``:`
    if ( shEdge > 0.002 ) outgoingLight = mix( outgoingLight, shFoamC, shEdge );
    ${Cr?`{
      // 檢查用：離岸距離（水裡藍、岸上橘，每公尺一條白線，水邊 = 綠）
      float sdd = ( 0.3 - pw ) * 40.0;
      if ( abs( sdd ) < 11.0 ) {
        vec3 dc = sdd < 0.0 ? vec3( 0.0, 0.15, 0.6 ) : vec3( 0.6, 0.2, 0.0 );
        dc = mix( dc, vec3( 1.0 ), 0.7 * ( 1.0 - smoothstep( 0.0, 0.06, abs( fract( sdd + 0.5 ) - 0.5 ) ) ) );
        dc = mix( dc, vec3( 0.0, 1.0, 0.0 ), 1.0 - step( 0.12, abs( sdd ) ) );
        outgoingLight = mix( outgoingLight, dc, 0.55 );
      }
    }`:``}
`,Pr={uMudOn:{value:0},uMudTex:{value:null},uMudWin:{value:new y(0,0,256,1/256)},uRutTex:{value:null},uRutWin:{value:new y(0,0,64,1/64)},uMudWet:{value:.4}},Fr=`
uniform float uMudOn, uMudWet;
uniform sampler2D uMudTex, uRutTex;
uniform vec4 uMudWin, uRutWin;
float tdMudDepth( vec2 p ) {
  vec2 uv = ( p - uMudWin.xy ) * uMudWin.w;
  if ( uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0 ) return 0.0;
  return texture2D( uMudTex, uv ).r;
}
vec3 tdPaint( vec2 p ) {
  vec2 uv = ( p - uMudWin.xy ) * uMudWin.w;
  if ( uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0 ) return vec3( 0.0 );
  return texture2D( uMudTex, uv ).gba;
}
float tdRut( vec2 p ) {
  vec2 uv = ( p - uRutWin.xy ) * uRutWin.w;
  if ( uv.x <= 0.002 || uv.y <= 0.002 || uv.x >= 0.998 || uv.y >= 0.998 ) return 0.0;
  // 窗子的邊上淡出（窗子跟著鏡頭走）
  vec2 e = min( uv, 1.0 - uv );
  return texture2D( uRutTex, uv ).r * smoothstep( 0.0, 0.08, min( e.x, e.y ) );
}
vec2 tdHash2( vec2 p ) {
  p = vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) );
  return fract( sin( p ) * 43758.5453 );
}
// 碎石一顆一顆（亂數格子點的 Voronoi）：x = 到最近一顆中心的距離、y = 那一顆的亂數（亮暗）
vec2 tdPebble( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  float d = 9.0, id = 0.0;
  for ( int y = -1; y <= 1; y++ ) {
    for ( int x = -1; x <= 1; x++ ) {
      vec2 g = vec2( float( x ), float( y ) );
      vec2 o = tdHash2( i + g );
      vec2 r = g + 0.15 + o * 0.7 - f;
      float dd = dot( r, r );
      if ( dd < d ) { d = dd; id = o.x; }
    }
  }
  return vec2( sqrt( d ), id );
}
// 石頭地裡嵌著的石頭（一格最多一顆、不是每格都有）：大小、長短、方向、輪廓都不一樣（不規則的圓）；
// x = 遮罩（1 = 石頭上）、y = 石頭的「高」（中間高、邊上低：拿來做亮面、暗邊）、z = 亂數（顏色）、w = 石頭外圍一圈（接觸的陰影）
vec4 tdStone( vec2 p, float keep ) {
  vec2 i = floor( p ), f = fract( p );
  float best = 9.0, id = 0.0;
  vec2 br = vec2( 0.0 );
  for ( int y = -1; y <= 1; y++ ) {
    for ( int x = -1; x <= 1; x++ ) {
      vec2 g = vec2( float( x ), float( y ) );
      vec2 o = tdHash2( i + g + 17.0 );
      if ( o.y > keep ) continue;
      vec2 r = g + 0.2 + o * 0.6 - f;
      float a = o.x * 6.2832, ca = cos( a ), sa = sin( a );
      r = vec2( ca * r.x + sa * r.y, - sa * r.x + ca * r.y );
      r.x /= 0.7 + 0.55 * fract( o.y * 5.13 );
      float rad = 0.2 + 0.24 * fract( o.x * 7.31 );
      float ang = atan( r.y, r.x );
      float wob = 1.0 + 0.13 * sin( ang * 3.0 + o.x * 31.0 ) + 0.07 * sin( ang * 5.0 + o.y * 17.0 );
      float dn = length( r ) / ( rad * wob );
      if ( dn < best ) { best = dn; id = fract( o.x * 13.7 + o.y * 3.1 ); br = r; }
    }
  }
  float m = 1.0 - smoothstep( 0.86, 1.0, best );
  float h = sqrt( max( 0.0, 1.0 - best * best ) );
  // 亮面在一邊（跟太陽無關、固定的假光）：石頭看起來是凸起來的
  // 附近九格都沒有石頭時 br = 0（不能除：會變 NaN，畫面上一塊黑的）
  float lb = length( br );
  float side = lb > 1e-4 ? dot( br / lb, vec2( 0.55, 0.83 ) ) : 0.0;
  return vec4( m, h + 0.25 * side * ( 1.0 - h ), id, ( 1.0 - m ) * ( 1.0 - smoothstep( 1.0, 1.35, best ) ) );
}
float tdMudNoise( vec2 p ) {
  return sin( p.x * 0.93 + sin( p.y * 0.61 ) * 2.3 ) * sin( p.y * 1.07 + sin( p.x * 0.47 ) * 1.9 ) * 0.5
       + sin( p.x * 3.1 + p.y * 1.3 ) * sin( p.y * 2.7 - p.x * 0.9 ) * 0.25;
}
`,Ir=`
  float tdMudA = 0.0, tdPuddle = 0.0, tdRutV = 0.0;
  if ( uMudOn > 0.5 ) {
    vec2 mp = vTerraWp.xz;
    // 一個像素蓋多大（m）：遠的地方細節淡掉（不閃）
    float tdFw = length( fwidth( mp ) );
    float md = tdMudDepth( mp );
    float rt = tdRut( mp );
    tdRutV = rt;
    // 畫的路面（world/surfacePaint.ts）：碎石（灰褐、一顆一顆的亮暗）、硬土（壓實的褐色）、石頭地（灰、大塊深淺）；濕的時候變深
    vec3 pt = tdPaint( mp );
    if ( pt.x + pt.y + pt.z > 0.004 ) {
      float wetP = max( uMudWet * 0.6, uWet );
      float s1 = sin( mp.x * 11.3 + sin( mp.y * 9.1 ) * 1.9 ) * sin( mp.y * 12.7 + mp.x * 3.1 + sin( mp.x * 7.7 ) * 1.3 );
      float s2 = sin( mp.x * 23.0 + mp.y * 17.0 + sin( mp.y * 13.0 ) * 2.0 );
      // 碎石：灰褐底、大片的深淺（幾公尺：壓實的土露出來偏褐）、散的小石子（約 9 cm，每顆深淺、冷暖不同，縫很淡：不要像鋪石板）＋細砂；遠了只留大片
      float nearK = 1.0 - smoothstep( 0.012, 0.05, tdFw );
      vec2 pb = tdPebble( mp * 11.0 );
      vec2 pb2 = tdPebble( mp * 26.0 + 3.7 );
      float gpatch = tdMudNoise( mp * 0.45 );
      vec3 gravel = mix( vec3( 0.44, 0.4, 0.35 ), vec3( 0.39, 0.33, 0.26 ), 0.5 + 0.5 * gpatch );
      float stone = ( 0.76 + 0.4 * pb.y ) * ( 1.0 - 0.1 * smoothstep( 0.36, 0.56, pb.x ) ) * ( 0.9 + 0.2 * pb2.y );
      float hueI = fract( pb.y * 7.0 );
      vec3 warm = hueI > 0.66 ? vec3( 1.07, 0.97, 0.84 ) : hueI > 0.4 ? vec3( 0.95, 0.98, 1.04 ) : vec3( 1.0 );
      stone *= fract( pb.y * 13.0 ) > 0.86 ? 0.72 : 1.0;
      gravel *= mix( vec3( 0.97 ), stone * warm, nearK );
      vec3 dirt = vec3( 0.36, 0.27, 0.18 ) * ( 0.92 + 0.08 * sin( mp.x * 2.3 + sin( mp.y * 1.7 ) * 2.0 ) + 0.05 * s2 );
      // 石頭地（崎嶇的石頭路）：深一點的碎石底（石頭之間的鬆散碎石）＋嵌在土裡的石頭，大（約 0.3–0.6 m）中（約 0.1–0.25 m）兩種、
      // 形狀不規則、有的長有的圓、顏色各不同；石頭中間亮、邊上暗、外面一圈陰影 → 看起來凸出地面（真的凸出來的石頭是 3D 的）
      vec3 rock = vec3( 0.0 );
      if ( pt.z > 0.01 ) {
        float farK = 1.0 - smoothstep( 0.04, 0.16, tdFw );
        vec3 rb = mix( vec3( 0.28, 0.25, 0.21 ), vec3( 0.25, 0.21, 0.17 ), 0.5 + 0.5 * gpatch );
        rb *= mix( vec3( 0.97 ), vec3( 0.8 + 0.34 * pb.y ) * ( 0.9 + 0.2 * pb2.y ) * warm, nearK );
        vec2 wq = mp + 0.12 * vec2( sin( mp.y * 2.3 + mp.x * 0.7 ), sin( mp.x * 2.1 - mp.y * 0.9 ) );
        vec4 sb = tdStone( wq * 1.6 + 3.3, 0.55 );
        vec4 sm = tdStone( wq * 3.9 + 9.1, 0.5 );
        // 石頭的顏色：灰（偏藍／偏暖）、偶爾褐色
        vec3 cb = mix( vec3( 0.31, 0.29, 0.26 ), vec3( 0.36, 0.3, 0.23 ), step( 0.55, sb.z ) ) * ( 0.72 + 0.42 * fract( sb.z * 9.7 ) );
        vec3 cm = mix( vec3( 0.3, 0.28, 0.26 ), vec3( 0.34, 0.28, 0.22 ), step( 0.6, sm.z ) ) * ( 0.75 + 0.38 * fract( sm.z * 7.3 ) );
        // 石頭表面的細紋（近的時候）
        float grain = mix( 1.0, 0.93 + 0.14 * pb2.y, nearK );
        float shB = mix( 0.55, 1.15, sb.y ), shM = mix( 0.6, 1.12, sm.y );
        rock = rb * ( 1.0 - 0.5 * sb.w * farK ) * ( 1.0 - 0.3 * sm.w * nearK * ( 1.0 - sb.x ) );
        rock = mix( rock, cm * shM * grain, sm.x * nearK * ( 1.0 - sb.x ) );
        rock = mix( rock, cb * shB * grain, sb.x * mix( 0.55, 1.0, farK ) );
      }
      float ga = smoothstep( 0.05, 0.6, pt.x + s2 * 0.08 ), da = smoothstep( 0.05, 0.6, pt.y + s1 * 0.08 ), ra = pt.z > 0.01 ? smoothstep( 0.05, 0.6, pt.z + s1 * 0.1 ) : 0.0;
      vec3 pc = diffuseColor.rgb;
      pc = mix( pc, gravel, ga );
      pc = mix( pc, dirt, da );
      pc = mix( pc, rock, ra );
      pc *= 1.0 - 0.3 * wetP * max( ga, max( da, ra ) );
      diffuseColor.rgb = pc;
    }
    if ( md > 0.002 || rt > 0.002 ) {
      float nz = tdMudNoise( mp );
      // 邊緣：深度＋雜訊打散（不是一條直線）；越濕泥巴越往外長
      float grow = 0.05 * uMudWet;
      tdMudA = smoothstep( 0.1 - grow, 0.19 - grow, md + nz * 0.11 );
      tdMudA = max( tdMudA, smoothstep( 0.02, 0.15, rt ) );
      float wet = uMudWet;
      vec3 dry = vec3( 0.23, 0.17, 0.11 ), soaked = vec3( 0.115, 0.08, 0.05 );
      vec3 mc = mix( dry, soaked, clamp( wet * ( 0.55 + 0.6 * md ) + nz * 0.08, 0.0, 1.0 ) );
      // 小斑（土塊、碎石、草根）
      // 深淺不一（土塊、水漬）：平滑的小雜訊（不要格子）
      mc *= 0.9 + 0.2 * ( 0.5 + 0.5 * sin( mp.x * 4.1 + sin( mp.y * 3.3 ) * 1.7 ) * sin( mp.y * 3.7 + mp.x * 1.3 + sin( mp.x * 2.3 ) ) );
      // 車轍：溝更深色、溝邊被擠上來的土亮一點
      mc *= 1.0 - 0.45 * smoothstep( 0.03, 0.45, rt );
      diffuseColor.rgb = mix( diffuseColor.rgb, mc, tdMudA );
      // 積水：濕、溝夠深（或深泥的低處）
      // ＋雨水積在泥巴的低窪處：一片一片（大尺度雜訊），泥越深越多
      float nzP = 0.5 + 0.5 * tdMudNoise( mp * 0.37 + 11.0 );
      float pool = smoothstep( 0.56, 0.68, nzP + ( md - 0.5 ) * 0.3 ) * smoothstep( 0.3, 0.6, md ) * 0.8;
      tdPuddle = smoothstep( 0.3, 0.65, wet ) * max( smoothstep( 0.18, 0.45, rt ), max( smoothstep( 0.82, 0.98, md + nz * 0.12 ) * 0.7, pool ) );
      diffuseColor.rgb *= 1.0 - 0.35 * tdPuddle;
    }
  }
`,Lr=`
  if ( uMudOn > 0.5 ) {
    vec2 mp = vTerraWp.xz;
    float h = 0.125;
    float rx = tdRut( mp + vec2( h, 0.0 ) ) - tdRut( mp - vec2( h, 0.0 ) );
    float rz = tdRut( mp + vec2( 0.0, h ) ) - tdRut( mp - vec2( 0.0, h ) );
    if ( abs( rx ) + abs( rz ) > 0.001 ) {
      // 深度 1 ≈ 30 cm：坡度 = Δ深度 × 0.3 / 0.25 m（往深的地方是往下）
      vec3 tw = normalize( vec3( rx * 3.0, 1.0, rz * 3.0 ) );
      vec3 tv = ( viewMatrix * vec4( tw - vec3( 0.0, 1.0, 0.0 ), 0.0 ) ).xyz;
      normal = normalize( normal + tv * 0.9 );
    }
  }
`,Rr=`
  if ( uMudOn > 0.5 && tdMudA > 0.01 ) {
    vec3 V = normalize( cameraPosition - vTerraWp );
    vec3 N = vec3( 0.0, 1.0, 0.0 );
    float fres = 0.04 + 0.96 * pow( 1.0 - max( V.y, 0.0 ), 4.0 );
    vec3 R = reflect( - V, N );
    vec3 sky = hazeColor( R ) * ( 0.35 + 0.65 * uPondDay );
    float g = tdPuddle * 0.85 + tdMudA * uMudWet * 0.12;
    outgoingLight = mix( outgoingLight, sky * 0.8, clamp( ( 0.12 + fres ) * g, 0.0, 0.85 ) );
    float sp = pow( max( dot( R, tdFogSun ), 0.0 ), mix( 40.0, 600.0, tdPuddle ) );
    outgoingLight += uPondSun * sp * uPondSunK * ( tdPuddle * 2.2 + tdMudA * uMudWet * 0.25 );
  }
`;function zr(e,t){let n=e.vertexShader;!n.includes(t)||!n.includes(`#include <common>`)?console.warn(`[mud] 草的著色器改了：泥巴上的草沒有拿掉`):(Object.assign(e.uniforms,Pr),e.vertexShader=n.replace(`#include <common>`,`#include <common>\n${Fr}`).replace(t,`${t}
          if ( uMudOn > 0.5 ) {
            vec3 gpt = tdPaint( gp );
            gh *= ( 1.0 - smoothstep( 0.03, 0.2, tdMudDepth( gp ) + tdMudNoise( gp ) * 0.06 ) ) * ( 1.0 - smoothstep( 0.02, 0.1, tdRut( gp ) ) ) * ( 1.0 - smoothstep( 0.15, 0.5, max( gpt.x, max( gpt.y, gpt.z ) ) ) );
          }`))}function Br(e){Object.assign(e.uniforms,Pr);let t=e.fragmentShader,n=`diffuseColor.rgb *= 1.0 - 0.22 * uWet;`;!t.includes(n)||!t.includes(`#include <normal_fragment_maps>`)||!t.includes(`#include <opaque_fragment>`)||!t.includes(`uPondSunK`)?console.warn(`[mud] 地形著色器改了：泥巴沒有畫上去`):e.fragmentShader=t.replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>\n${Fr}`).replace(n,`${n}\n${Ir}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${Lr}`).replace(`#include <opaque_fragment>`,`${Rr}\n#include <opaque_fragment>`)}var $=65,Vr=(e,t)=>(t&4095)<<12|e&4095,Hr=(e,t)=>(e%t+t)%t,Ur=7e3,Wr=4600,Gr=24e3,Kr=[{c:9e3,w:2600,h:1e3,f:3.2,s:650},{c:13200,w:3400,h:1550,f:2.8,s:950},{c:18500,w:5300,h:2600,f:2.4,s:1450}],qr=`
  float tdFarD( float d ) { return d < 700.0 ? d : 700.0 + ( d - 700.0 ) * 0.11; }
`;function Jr(){let e=new r({flatShading:!0});return e.name=`backdrop`,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aBN;
varying vec3 vBWp;
varying vec3 vBN;
varying vec3 vBL;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
vBN = aBN;
vBL = transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBWp;
varying vec3 vBN;
varying vec3 vBL;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( normalize( vBN + vec3( 0.0, 1e-4, 0.0 ) ), 0.0 ) ).xyz ), 0.5 ) );`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec3 wn = normalize( cross( dFdx( vBWp ), dFdy( vBWp ) ) );
          if ( wn.y < 0.0 ) wn = - wn;
          vec3 sN = normalize( vBN + vec3( 0.0, 1e-4, 0.0 ) );
          float hh = vBWp.y;
          vec2 lp = vBL.xz;
          float dist = length( lp );
          float nz = sin( lp.x * 0.0011 + sin( lp.y * 0.0009 ) * 1.7 ) * sin( lp.y * 0.0012 + sin( lp.x * 0.0007 ) * 1.3 );
          float nq = sin( lp.x * 0.0041 + lp.y * 0.0023 ) * sin( lp.y * 0.0037 - lp.x * 0.0019 );
          // 細的紋理（林子一叢一叢）只在近的那一列（再遠比像素小，只剩閃爍）
          float fineK = 1.0 - smoothstep( 9000.0, 15000.0, dist );
          float f1 = sin( lp.x * 0.021 + sin( lp.y * 0.017 ) * 1.7 ) * sin( lp.y * 0.019 + sin( lp.x * 0.013 ) * 1.9 );
          float f2 = sin( lp.x * 0.067 + lp.y * 0.023 ) * sin( lp.y * 0.059 - lp.x * 0.031 );
          vec3 forest = mix( vec3( 0.045, 0.078, 0.05 ), vec3( 0.06, 0.092, 0.058 ), nq * 0.5 + 0.5 ) * ( 1.0 + ( 0.3 * f1 + 0.2 * f2 ) * fineK );
          vec3 meadow = mix( vec3( 0.16, 0.2, 0.095 ), vec3( 0.22, 0.26, 0.12 ), nz * 0.5 + 0.5 );
          vec3 rock = mix( vec3( 0.12, 0.115, 0.115 ), vec3( 0.22, 0.205, 0.19 ), smoothstep( 0.45, 0.85, wn.y ) );
          vec3 scree = vec3( 0.25, 0.235, 0.22 );
          vec3 snow = mix( vec3( 0.5, 0.56, 0.68 ), vec3( 0.68, 0.7, 0.74 ), smoothstep( 0.5, 0.9, wn.y ) );
          float slope = sN.y + nq * 0.03;
          // 林線以下：緩的地方是林子（到林線慢慢變稀），陡的露岩石（近的那一列整列在林線以下）
          float tl = 1150.0 + 150.0 * nz + 50.0 * nq;
          float fo = ( 1.0 - smoothstep( tl - 180.0, tl, hh ) ) * smoothstep( 0.6, 0.72, slope );
          vec3 c = mix( rock, forest, fo );
          // 林線以上：緩的是草甸，再高是碎石，陡的是岩石
          float hi = smoothstep( tl, tl + 380.0, hh );
          vec3 alp = slope < 0.78 - 0.08 * hi ? rock : mix( meadow, scree, smoothstep( tl + 150.0, tl + 450.0, hh ) );
          c = mix( c, alp, smoothstep( tl - 60.0, tl + 60.0, hh ) );
          // 雪：朝北的面雪線低、朝南的高；越高越不挑坡度
          float line = 1600.0 + sN.z * 240.0 + nz * 160.0 + nq * 40.0;
          float up = clamp( ( hh - line ) / 700.0, 0.0, 1.0 );
          c = mix( c, snow, step( line, hh ) * step( 0.6 - up * 0.32, slope ) );
          // 空氣透視畫在顏色裡：越遠越淡、越藍（深的林子在遠處是藍灰色）
          float far = smoothstep( 6000.0, 20000.0, dist );
          float lum = dot( c, vec3( 0.3, 0.55, 0.15 ) );
          c = mix( c, vec3( lum ) * vec3( 0.8, 0.92, 1.22 ) + vec3( 0.02, 0.03, 0.055 ), far * 0.7 );
          diffuseColor.rgb = c;
        }`).replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>
        #ifdef USE_FOG
          ${qr}
          // 跟地形的 tdMountainHaze 完全一樣（同樣的高度門檻、同一條 tdFarD）：同一個距離、同一個高度的霧一樣多 →
          // 越遠的永遠越霧（從高處看，背景的山不會比前面真的山丘清楚）；山腳（林線以下）照世界的霧，跟真地形接得起來
          float tdBackHaze( vec3 v, float d ) {
            float bk = smoothstep( ${305 .toFixed(1)}, ${460 .toFixed(1)}, vFogWorld.y );
            float dE = mix( d, tdFarD( d ), bk );
            return hazeAmount( v * ( dE / max( d, 1.0 ) ), dE );
          }
        #endif`).replace(`#include <fog_fragment>`,pi(`tdBackHaze`))},e.customProgramCacheKey=()=>`td-backdrop`,e}var Yr=[1,2,4],Xr=[1.2,2.5,5],Zr=[2,4,8];function Qr(e){let t=[];for(let n=0;n<e-1;n++)for(let r=0;r<e-1;r++){let i=n*e+r;t.push(i,i+e,i+e+1,i,i+e+1,i+1)}let n=e*e;for(let r=0;r<e-1;r++){let i=r,a=r+1,o=n+r,s=n+r+1;t.push(i,a,o,a,s,o);let c=(e-1)*e+r,l=c+1,u=n+e+r,d=u+1;t.push(c,u,l,l,u,d);let f=r*e,p=(r+1)*e,m=n+2*e+r,h=m+1;t.push(f,m,p,p,m,h);let g=r*e+e-1,_=(r+1)*e+e-1,v=n+3*e+r,y=v+1;t.push(g,_,v,_,y,v)}return n+4*e>65535?new Uint32Array(t):new Uint16Array(t)}var $r=(e,t)=>{let n=Math.floor(t/e),r=t%e;return n===0?r:n===1?(e-1)*e+r:n===2?r*e:r*e+e-1},ei={value:1},ti=e=>`
  #define TD_WLV ${e}
  #define TD_C16 ${16 .toFixed(1)}
  #define TD_G16 vec2( ${257 .toFixed(1)}, ${257 .toFixed(1)} )
  #ifdef TD_SHEET
  varying vec4 vFord;
  #endif
  uniform sampler2D uPond;
  uniform float uPondT, uPondRain, uPondDay, uPondSunK;
  uniform vec3 uPondSun;
  // 一道小波的坡度；波峰的線被橫向慢慢扭（不然一條一條筆直的，像燈芯絨）
  // tdWH／tdWA：浪的高度（加權平均，−1 波谷 … 1 波峰）—— 波峰透光亮一點、波谷暗一點；tdWW = 這一組浪的權重
  float tdWH = 0.0, tdWA = 0.0, tdWW = 1.0;
  vec2 tdPondWave( vec2 p, vec2 d, float k, float sp, float a ) {
    float ph = dot( p, d ) * k + uPondT * sp + 1.7 * sin( dot( p, vec2( - d.y, d.x ) ) * k * 0.43 + uPondT * 0.21 + k * 3.1 );
    tdWH += sin( ph ) * a * tdWW;
    tdWA += a * tdWW;
    return d * ( cos( ph ) * a );
  }
  ${qn}
  ${kr}
  ${hr}
`,ni=typeof location<`u`&&/[?&]lakedbg=1\b/.test(location.search),ri=`
  uniform sampler2D tLake;
  uniform mat4 uLakeM;
  uniform float uLakeK;
  uniform vec2 uLakeTexel;
`,ii=`
      {
        float lk = uLakeK * ( 1.0 - smoothstep( 0.25, 0.7, abs( vTerraWp.y - ${Y.toFixed(2)} ) ) );
        if ( lk > 0.001 ) {
          vec4 lp = uLakeM * vec4( vTerraWp.x, ${Y.toFixed(2)}, vTerraWp.z, 1.0 );
          vec2 lu = lp.xy / lp.w;
          // 波紋推歪（近處；pN 已經在遠處變平）＋遠處一點點很慢的晃動
          lu += pN.xz * vec2( 0.55, 0.35 );
          vec2 lb = uLakeTexel * ( 1.6 + 1.2 * uPondRain );
          vec3 lc = texture2D( tLake, clamp( lu, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.36;
          lc += texture2D( tLake, clamp( lu + vec2( lb.x, 0.0 ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.16;
          lc += texture2D( tLake, clamp( lu - vec2( lb.x, 0.0 ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.16;
          lc += texture2D( tLake, clamp( lu + vec2( 0.0, lb.y * 1.6 ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.16;
          lc += texture2D( tLake, clamp( lu - vec2( 0.0, lb.y * 1.6 ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.16;
          // 鏡像那一趟畫到的東西（超出畫面的地方用原來算的天色）
          float le = smoothstep( 0.0, 0.03, min( min( lu.x, 1.0 - lu.x ), min( lu.y, 1.0 - lu.y ) ) );
          lc = mix( lc, tdFogTop, 0.08 ) * 0.86;
          pSky = mix( pSky, lc, lk * le );
          ${ni?`outgoingLight = lc; pk = 0.0;`:``}
        }
        ${ni?`else if ( pk > 0.1 ) { outgoingLight = vec3( 3.0, 0.0, 3.0 ) * fract( vTerraWp.y ); pk = 0.0; }`:``}
      }
`,ai=typeof location<`u`&&/[?&]pond=0\b/.test(location.search),oi=typeof location<`u`?Number(/[?&]terdbg=(\d)\b/.exec(location.search)?.[1]??0):0,si=typeof location<`u`?Number(/[?&]lod=(\d)\b/.exec(location.search)?.[1]??-1):-1,ci=oi?oi===2?`outgoingLight = lf * 0.35;`:oi===3?`outgoingLight = vec3( 1.0 - tdDbgSl, tdDbgCol, pk );`:`
    {
      vec2 cq = fract( ( vTerraWp.xz + vec2( ${O.toFixed(1)}, ${k.toFixed(1)} ) ) / ${128 .toFixed(1)} );
      float cb = min( min( cq.x, 1.0 - cq.x ), min( cq.y, 1.0 - cq.y ) ) * ${128 .toFixed(1)};
      float lw = fwidth( vTerraWp.x ) + fwidth( vTerraWp.z );
      float hc = ( vTerraWp.y - ${Y.toFixed(2)} ) * 4.0;
      float hl = abs( fract( hc + 0.5 ) - 0.5 ) / max( fwidth( hc ), 1e-4 );
      if ( hl < 1.0 ) outgoingLight = mix( outgoingLight, abs( hc ) < 0.5 ? vec3( 1.0, 1.0, 0.0 ) : vec3( 0.0, 1.0, 0.0 ), 0.7 );
      if ( cb < lw * 1.5 ) outgoingLight = vec3( 1.0, 0.0, 0.0 );
      #ifdef USE_MAP
      outgoingLight = mix( outgoingLight, vec3( 1.0, 0.0, 1.0 ), 0.35 );
      #endif
    }
`:``,li=`( 1.0 - smoothstep( ${xr.rx.toFixed(1)}, ${(xr.rx+60).toFixed(1)}, abs( wq.x - ${xr.x.toFixed(1)} ) ) ) * ( 1.0 - smoothstep( ${xr.rz.toFixed(1)}, ${(xr.rz+60).toFixed(1)}, abs( wq.y - ${xr.z.toFixed(1)} ) ) )`,ui=e=>ai?``:`
  #ifdef USE_FOG
  {
    // 濕地格網（color_fragment 查過了：tdPg、tdPw；離水邊幾公尺 tdWsd）
    vec2 pg = tdPg;
    float pw = tdPw;
    #ifdef TD_SHEET
    float pk = 1.0;
    #else
    float pk = ( 1.0 - smoothstep( - tdWaa, tdWaa, tdWsd ) ) * tdPondGate;
    #endif
    float wPx = fwidth( vTerraWp.x ) + fwidth( vTerraWp.z );
    vec2 wq = mod( vTerraWp.xz + vec2( ${O.toFixed(1)}, ${k.toFixed(1)} ), vec2( ${E.toFixed(1)}, ${D.toFixed(1)} ) ) - vec2( ${O.toFixed(1)}, ${k.toFixed(1)} );
    // 河（riverFlow.ts）：流向、流速、河面高度、半寬（水邊 6 m 以內才找）
    float rSy = 1e4;
    vec4 rf = vec4( 0.0 );
    if ( tdWsd < 7.0 ) rf = tdRiverFlow( vTerraWp.xz, rSy );
    // 這裡照到多少光（太陽、影子、天光）= 地面打完光的顏色 ÷ 地面的顏色：水底、水裡的顏色、白水都照這個亮
    vec3 lf = clamp( outgoingLight / max( diffuseColor.rgb, vec3( 0.03 ) ), 0.0, 4.0 );
    // 湖岸的浪（shore.ts）：浪花的份量、岸上的濕帶
    ${Ar(e>=2)}
    if ( pk > 0.003 ) {
      vec3 pV = cameraPosition - vTerraWp;
      float pD = length( pV );
      pV /= max( pD, 1e-3 );
      float pRough = 1.0 + uPondRain * 1.6;
      vec3 pN = vec3( 0.0, 1.0, 0.0 );
      // 哪一種水：溪（河道）、東邊的大湖、濕地的池子、其他 = 湖
      float wRiv = rf.w;
      float wBig = smoothstep( 1000.0, 1100.0, wq.x ) * smoothstep( -760.0, -660.0, wq.y ) * ( 1.0 - smoothstep( 700.0, 800.0, wq.y ) );
      float wPool = ${li};
      float wX = max( - tdWsd, 0.0 );
      #if TD_WLV >= 1
      {
        vec2 p = vTerraWp.xz;
        vec2 g = tdPondWave( p, vec2( 0.8, 0.6 ), 0.9, 0.8, 0.010 ) + tdPondWave( p, vec2( -0.5, 0.866 ), 1.7, 1.2, 0.013 );
        #if TD_WLV >= 2
        g += tdPondWave( p, vec2( 0.259, -0.966 ), 3.1, 1.8, 0.011 ) + tdPondWave( p, vec2( -0.94, -0.342 ), 5.3, 2.7, 0.008 );
        #endif
        // 遠處變平（波紋比像素小就只剩閃爍）；下雨整個粗一點；濕地的池子靜一點
        g *= pRough * ( 1.0 - smoothstep( 25.0, 120.0, pD ) ) * ( 1.0 - 0.5 * wPool );
        // 下雨：一圈一圈的小漣漪（近處；雨越大越多）
        float rk = uPondRain * ( 1.0 - smoothstep( 12.0, 45.0, pD ) );
        if ( rk > 0.01 ) {
          g += tdRainRing( vTerraWp.xz * 1.7, uPondT, uPondRain ) * 0.5 * rk;
          #if TD_WLV >= 2
          g += tdRainRing( vTerraWp.xz * 2.5 + 5.7, uPondT * 1.13 + 0.37, uPondRain ) * 0.4 * rk;
          #endif
          tdRainL *= rk;
        }
        pN = normalize( vec3( - g.x, 1.0, - g.y ) );
      }
      #endif
      ${e>=1?jr:``}
      // 河水在流（riverFlow.ts）：順著流向的波紋、白水（pFoam）、障礙
      ${Jn(e)}
      // 水深（公尺）：離岸距離照岸坡換算；靜水潭深一點、瀑布腳下深
      float wDm = mix( mix( mix( 4.0, 7.0, wBig ), 0.75, wPool ), 0.5 + 0.075 * tdRvW, wRiv );
      float wL = mix( mix( mix( 10.0, 14.0, wBig ), 4.0, wPool ), 1.5 + 0.35 * tdRvW, wRiv );
      float dep = wDm * ( 1.0 - exp( - wX / wL ) ) * ( 1.0 + 1.5 * pPool ) + 2.5 * wFoot;
      #ifdef TD_SHEET
      dep = max( vFord.x, 0.0 );
      #endif
      float ndv = max( dot( pN, pV ), 0.0 );
      float pF = 0.02 + 0.98 * pow( 1.0 - ndv, 5.0 );
      vec3 pR = reflect( - pV, pN );
      pR.y = abs( pR.y );
      vec3 pSky = hazeColor( pR );
      // 山谷：水面要一眼看得出是水 —— 天頂的藍多一點（斜看也有），對岸的倒影淡一點
      pSky = mix( pSky, tdFogTop, 0.38 + 0.4 * smoothstep( 0.02, 0.4, pR.y ) );
      // 很斜的視線反射到的是對岸（樹、岸坡），不是地平線的亮天：那個方向的天色乘上樹的顏色（跟著時間、天氣變）
      pSky = mix( hazeColor( normalize( vec3( pR.x, 0.03, pR.z ) ) ) * vec3( 0.3, 0.4, 0.32 ), pSky, 0.62 + 0.38 * smoothstep( 0.03, 0.15, pR.y ) );
      // 河：映出兩岸（樹；峽谷是岩壁）—— 反射的方向往哪一岸、走多遠到岸、岸上的東西多高 → 看到的是岸還是天
      if ( wRiv > 0.01 ) {
        float rl = max( length( pR.xz ), 1e-4 );
        vec2 rh = pR.xz / rl;
        float s2 = dot( rh, vec2( - tdRvDir.y, tdRvDir.x ) );
        float bd = clamp( s2 > 0.0 ? ( tdRvW + 1.5 - tdRvLat ) / max( s2, 0.05 ) : ( tdRvW + 1.5 + tdRvLat ) / max( - s2, 0.05 ), 0.5, 400.0 );
        float cany = smoothstep( 45.0, 70.0, rSy );
        float bh = mix( 11.0, 40.0, cany ) * ( 0.55 + 0.8 * tdRvN( ( vTerraWp.xz + rh * bd ) * 0.12 ) );
        float bk = ( 1.0 - smoothstep( bh / bd * 0.75, bh / bd * 1.05, pR.y / rl ) ) * wRiv;
        vec3 bc = hazeColor( normalize( vec3( rh.x, 0.12, rh.y ) ) ) * mix( vec3( 0.13, 0.2, 0.1 ), vec3( 0.4, 0.38, 0.36 ), cany );
        pSky = mix( pSky, bc, bk );
      }
      ${e>=2?ii:``}
      // 濕地的池子：水濁、水面有一層薄薄的浮萍與花粉 → 倒影偏黃綠、淡一點（看得出是池塘，不是湖）
      pSky *= mix( vec3( 1.0 ), vec3( 0.72, 0.8, 0.52 ), wPool );
      pF *= 1.0 - 0.3 * wPool;
      float pCs = tdCloudShade( vTerraWp );
      // 水裡：每個顏色被吸收得不一樣快（溪清、偏綠藍；湖深藍；濕地濁、偏褐綠）。路徑 = 下去再上來（斜看長）
      vec3 kA = mix( mix( mix( vec3( 0.85, 0.3, 0.2 ), vec3( 0.95, 0.34, 0.2 ), wBig ), vec3( 2.4, 1.9, 2.8 ), wPool ), vec3( 0.95, 0.4, 0.34 ), wRiv );
      // 水裡散出來的顏色（飽和一點：溪是清的綠藍、湖是中深的藍，不要灰、不要乳白）
      vec3 deepC = mix( mix( mix( vec3( 0.007, 0.052, 0.1 ), vec3( 0.005, 0.042, 0.11 ), wBig ), vec3( 0.04, 0.045, 0.018 ), wPool ), vec3( 0.01, 0.085, 0.08 ), wRiv );
      // 湖的淺水（12-15）：清的、偏綠藍，越深越藍（西北的湖：岸邊看得到石頭，再出去是綠藍，再出去深藍）
      deepC = mix( mix( vec3( 0.012, 0.075, 0.072 ), deepC, smoothstep( 0.6, 2.8, dep ) ), deepC, max( wRiv, wPool ) );
      vec3 wT = exp( - kA * dep * ( 1.0 + 1.0 / max( pV.y, 0.2 ) ) );
      vec3 under = deepC * lf * ( 1.0 - wT );
      #if TD_WLV >= 1
      {
        // 波峰透光：浪高 × 逆光（看向太陽那邊最亮）→ 波峰亮綠藍、波谷暗一點；水有起伏，不是一片平的顏色
        float crest = clamp( tdWH / max( tdWA, 1e-4 ), - 1.0, 1.0 ) * ( 1.0 - smoothstep( 30.0, 150.0, pD ) );
        float back = 0.3 + 0.7 * pow( clamp( dot( - pV, tdFogSun ) * 0.5 + 0.5, 0.0, 1.0 ), 3.0 );
        vec3 sssC = mix( mix( mix( vec3( 0.012, 0.13, 0.17 ), vec3( 0.01, 0.12, 0.18 ), wBig ), vec3( 0.03, 0.04, 0.012 ), wPool ), vec3( 0.02, 0.17, 0.13 ), wRiv );
        under += sssC * lf * max( crest, 0.0 ) * back * ( 0.35 + 0.65 * uPondSunK );
        under *= 1.0 + 0.3 * min( crest, 0.0 );
      }
      #endif
      #ifndef TD_SHEET
      if ( wT.g > 0.01 ) {
        vec2 bp = vTerraWp.xz;
        #if TD_WLV >= 1
        // 折射：水底被波紋推歪（越深推越多）
        bp += pN.xz * dep * 1.1;
        #endif
        vec3 bed = mix( tdBankAlb( 0.0, bp, wPx ).rgb, tdBedAlb( bp, wRiv, wPool, wPx, wX, dep ), smoothstep( 0.0, 1.0, wX ) );
        vec3 bedL = bed * lf;
        #if TD_WLV >= 1
        // 光紋（太陽照得到的淺水；遠處不畫）
        float ck = uPondSunK * smoothstep( 0.02, 0.15, dep ) * ( 1.0 - smoothstep( 0.6, 2.0, dep ) ) * ( 1.0 - smoothstep( 6.0, 30.0, pD ) ) * ( 1.0 - wPool );
        // 光紋的位置往太陽那邊偏（光是從水面那一點斜著下來的；越深偏越多）
        if ( ck > 0.01 ) bedL += bed * lf * tdCaus( ( bp + tdFogSun.xz / max( tdFogSun.y, 0.3 ) * dep ) * 1.7, uPondT ) * 1.1 * ck;
        #endif
        under += bedL * wT;
      }
      #endif
      vec3 pGl = uPondSun * pow( max( dot( pR, tdFogSun ), 0.0 ), 700.0 / pRough ) * 2.6 * uPondSunK * pCs;
      #if TD_WLV >= 2
      // 近處小小的、硬的閃光
      pGl += uPondSun * pow( max( dot( pR, tdFogSun ), 0.0 ), 5000.0 ) * 18.0 * uPondSunK * pCs * ( 1.0 - smoothstep( 20.0, 90.0, pD ) );
      // 閃粼粼：太陽那一帶，零星的小亮點（一格 33 cm、一下亮一下暗；只畫近處，遠處不閃）
      {
        vec2 sc = floor( vTerraWp.xz * 3.0 );
        float sh = tdRvH( sc + floor( uPondT * 5.0 + tdRvH( sc + 9.1 ) * 5.0 ) * 1.37 );
        float sk = step( 0.965, sh ) * ( 1.0 - smoothstep( 0.1, 0.2, length( fract( vTerraWp.xz * 3.0 ) - 0.5 ) ) );
        pGl += uPondSun * sk * pow( max( dot( pR, tdFogSun ), 0.0 ), 90.0 ) * 7.0 * uPondSunK * pCs * ( 1.0 - smoothstep( 12.0, 40.0, pD ) ) * ( 1.0 - wPool );
      }
      #endif
      vec3 pC = mix( under, pSky, pF ) + pGl;
      // 雨點的圈：亮的細邊
      pC += ( pSky * 0.6 + lf * 0.12 ) * 0.5 * min( tdRainL, 1.5 );
      ${Yn}
      ${Mr}
      ${di}
    }
    ${Nr}
    #ifndef TD_SHEET
    // 河的水邊：一條細細的白邊（斷斷續續、跟著小浪前後晃）
    // （陡的岸 = 峽谷的岩壁不畫）
    if ( rf.w > 0.01 && abs( tdWsd ) < 1.2 && tdPondGate > 0.2 ) {
      float lap = 0.06 * sin( uPondT * 1.7 + tdRvN( vTerraWp.xz * 0.4 ) * 6.28 );
      float e = tdWsd + 0.04 + lap, w = 0.055 + wPx * 0.35;
      // 斷開：長段（4 m 左右）有有沒沒，段裡再一點點粗細變化（不要一小段一小段像虛線）
      float brk = smoothstep( 0.35, 0.62, tdRvN( vTerraWp.xz * 0.3 + vec2( uPondT * 0.03, 0.0 ) ) ) * ( 0.55 + 0.45 * tdRvN( vTerraWp.xz * 2.2 + vec2( uPondT * 0.12, 0.0 ) ) );
      float we = exp( - e * e / ( w * w ) ) * 0.3 * brk * min( 1.0, 0.1 / w ) * rf.w * smoothstep( 0.2, 0.7, tdPondGate );
      vec3 fc = max( lf * 0.8, mix( hazeColor( vec3( 0.0, 1.0, 0.0 ) ), tdFogTop, 0.4 ) * 0.8 * ( 0.22 + 0.78 * uPondDay ) );
      outgoingLight = mix( outgoingLight, fc, clamp( we, 0.0, 1.0 ) );
    }
    #endif
    ${ci}
  }
  #endif
`,di=`outgoingLight = mix( outgoingLight, pC, pk );`,fi=`
#ifdef USE_FOG
  ${qr}
  float tdMountainHaze( vec3 v, float d ) {
    float mk = smoothstep( ${305 .toFixed(1)}, ${460 .toFixed(1)}, vFogWorld.y );
    float dE = mix( d, tdFarD( d ), mk );
    return hazeAmount( v * ( dE / max( d, 1.0 ) ), dE );
  }
#endif
`;function pi(e){let t=se.fog_fragment,n=`hazeAmount( fogV, fogD )`;return t.includes(n)?t.replace(n,`${e}( fogV, fogD )`):(console.warn(`[world] 霧的著色器片段改了：山的空氣透視沒有裝上`),t)}function mi(e,t,n,i){let a=new r({vertexColors:!e,flatShading:!0,map:e}),o=i>=2;return a.onBeforeCompile=e=>{e.uniforms.uWet=le.uWet,e.uniforms.uPond={value:n},e.uniforms.uPondT=le.uTime,e.uniforms.uPondRain=le.uRain,e.uniforms.uPondDay=Rn.uDay,e.uniforms.uPondSunK=Rn.uSunK,e.uniforms.uPondSun=Rn.uSunCol,e.uniforms.uShoreWind=wr.uShoreWind,Object.assign(e.uniforms,sr),o&&Object.assign(e.uniforms,Vn),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aTN;
attribute vec3 aLN;
varying vec3 vTerraWp;
varying vec3 vTerraN;
varying vec3 vTerraL;
#ifdef TD_SHEET
attribute vec4 aFord;
varying vec4 vFord;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
 vTerraWp = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz;
#else
 vTerraWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#endif
 vTerraN = aTN;
 vTerraL = aLN;
#ifdef TD_SHEET
 vFord = aFord;
#endif`),t&&(e.uniforms.uHole={value:t},e.uniforms.uHoleK=ei,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uHole;
uniform float uHoleK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          {
            vec2 hp = ( position.xz + vec2( ${O.toFixed(1)}, ${k.toFixed(1)} ) ) / vec2( ${E.toFixed(1)}, ${D.toFixed(1)} );
            vec2 he = vec2( 1.0 / ${E.toFixed(1)}, 1.0 / ${D.toFixed(1)} );
            float hm = min( min( texture2D( uHole, hp + he ).r, texture2D( uHole, hp - he ).r ), min( texture2D( uHole, hp + vec2( he.x, - he.y ) ).r, texture2D( uHole, hp + vec2( - he.x, he.y ) ).r ) );
            // 週期的世界：洞的貼圖是基本格的分塊；只有鏡頭附近那個影像真的有細分塊（別的影像在 3 km 以外，不能跟著沉）
            #ifdef USE_INSTANCING
            vec2 hw = ( modelMatrix * instanceMatrix * vec4( position, 1.0 ) ).xz - cameraPosition.xz;
            #else
            vec2 hw = ( modelMatrix * vec4( position, 1.0 ) ).xz - cameraPosition.xz;
            #endif
            hm *= step( max( abs( hw.x ), abs( hw.y ) ), 1600.0 );
            transformed.y -= hm * 60.0 * uHoleK;
          }`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWet;
varying vec3 vTerraWp;
varying vec3 vTerraN;
varying vec3 vTerraL;`).replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>\n${ti(i)}${o?ri:``}${fi}`).replace(`#include <opaque_fragment>`,`${ui(i)}\n#include <opaque_fragment>`).replace(`#include <fog_fragment>`,pi(`tdMountainHaze`)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        {
          // 近處的分塊：打光用 2 m 格子算的平滑法線佔七成（每個三角面各自一個明暗，草地看起來一格一格的），留三成面的折線
          if ( dot( vTerraL, vTerraL ) > 0.2 ) normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( vTerraL, 0.0 ) ).xyz ), 0.7 ) );
          // 山區：打光用平滑的地形法線（八成），岩壁才不會一格一格的
          float mt = 0.8 * smoothstep( 60.0, 110.0, vTerraWp.y ) * step( 0.2, dot( vTerraN, vTerraN ) );
          normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( normalize( vTerraN + vec3( 0.0, 0.0001, 0.0 ) ), 0.0 ) ).xyz ), mt ) );
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float tdPondGate = 0.0;
        ${oi===3?`float tdDbgSl = 0.0, tdDbgCol = 0.0;`:``}
        ${yr}
        {
          vec3 wn = normalize( cross( dFdx( vTerraWp ), dFdy( vTerraWp ) ) );
          if ( wn.y < 0.0 ) wn = - wn;
          float hh = vTerraWp.y;
          // 這裡的地面顏色還是「水」（藍比紅多）才畫成水面：路、路肩、人行道、沙灘、橋下蓋過去的地方不算；
          // 陡的面（路堤的邊坡；用平滑的法線，邊界才不會一個三角形一個三角形的）、林線以上也不算
          float pSl = dot( vTerraL, vTerraL ) > 0.2 ? normalize( vTerraL ).y : wn.y;
          tdPondGate = smoothstep( 0.0, 0.14, diffuseColor.b - diffuseColor.r ) * smoothstep( 0.9, 0.97, pSl ) * ( 1.0 - smoothstep( ${305 .toFixed(1)}, ${345 .toFixed(1)}, hh ) );
          ${oi===3?`tdDbgSl = smoothstep( 0.9, 0.97, pSl ); tdDbgCol = smoothstep( 0.0, 0.14, diffuseColor.b - diffuseColor.r );`:``}
          // 濕地格網、離水邊幾公尺；岸上的淡色帶換成濕土（waterLook.ts）
          ${br}
          {
            // 地面不要一整片同一個顏色：大片的深淺、幾公尺的斑、近處的草叢與小花；鋪面是一大塊一大塊的（接縫、每塊深淺差一點）
            vec3 c0 = diffuseColor.rgb;
            vec2 wp = vTerraWp.xz;
            float camD = length( vTerraWp - cameraPosition );
            float n1 = sin( wp.x * 0.11 + sin( wp.y * 0.07 ) * 2.1 ) * sin( wp.y * 0.13 + sin( wp.x * 0.05 ) * 1.7 );
            float n2 = sin( wp.x * 0.83 + wp.y * 0.31 + sin( wp.y * 0.47 ) * 1.9 ) * sin( wp.y * 0.71 - wp.x * 0.23 + sin( wp.x * 0.39 ) * 2.3 );
            float mxc = max( c0.r, max( c0.g, c0.b ) ), mnc = min( c0.r, min( c0.g, c0.b ) );
            float grass = step( c0.r, c0.g ) * step( c0.b, c0.g ) * smoothstep( 0.02, 0.07, mxc - mnc ) * step( hh, ${360 .toFixed(1)} );
            float paved = ( 1.0 - smoothstep( 0.012, 0.03, mxc - mnc ) ) * smoothstep( 0.08, 0.16, mxc ) * ( 1.0 - smoothstep( 0.62, 0.75, mxc ) ) * step( 0.97, wn.y ) * step( hh, 60.0 );
            // 山谷（12-08 擁有者）：草地是安靜的一片顏色 —— 不要幾公尺一個的斑、近處的波紋（看起來像沙紋）；
            // 只留很大很淡的深淺（大片的變化是烘焙的顏色自己有的）
            c0 *= 1.0 + ( 0.025 * n1 + 0.035 * n2 * ( 1.0 - grass ) ) * ( 1.0 - paved );
            if ( paved > 0.01 ) {
              vec2 sl = wp / 5.0;
              vec2 f = abs( fract( sl ) - 0.5 );
              float jw = 0.006 + camD * 0.00012;
              float joint = smoothstep( 0.5 - jw, 0.5 - jw * 0.4, max( f.x, f.y ) ) * ( 1.0 - smoothstep( 70.0, 170.0, camD ) );
              float sh = fract( sin( dot( floor( sl ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
              c0 *= 1.0 + paved * ( ( sh - 0.5 ) * 0.07 - 0.2 * joint + 0.025 * n1 );
            }
            diffuseColor.rgb = c0;
          }
          // 地形的大方向（平滑的法線，頂點算好傳進來）：分類用它，邊界是順的曲線；沒有的（外圈）用三角面的
          vec3 sN = dot( vTerraN, vTerraN ) > 0.2 ? normalize( vTerraN ) : wn;
          if ( hh > 70.0 ) {
            float nz = sin( vTerraWp.x * 0.019 + sin( vTerraWp.z * 0.015 ) * 1.7 ) * sin( vTerraWp.z * 0.017 + sin( vTerraWp.x * 0.011 ) * 1.3 );
            float nq = sin( vTerraWp.x * 0.071 + vTerraWp.z * 0.043 ) * sin( vTerraWp.z * 0.067 - vTerraWp.x * 0.031 );
            float line = ${470 .toFixed(1)} + sN.z * 70.0 + nz * 24.0 + nq * 7.0;
            float hn = hh + nz * 14.0;
            vec3 rock = mix( vec3( 0.215, 0.19, 0.18 ), vec3( 0.33, 0.30, 0.275 ), smoothstep( 0.5, 0.85, wn.y ) );
            // 林線以上：平緩的面是草甸、陡的面是岩石，越高岩石越多（到雪線下面全是岩石）
            float alp = smoothstep( ${305 .toFixed(1)}, ${345 .toFixed(1)}, hn );
            float thr = mix( 0.84, 1.02, smoothstep( ${330 .toFixed(1)}, ${445 .toFixed(1)}, hn ) );
            vec3 meadow = mix( vec3( 0.30, 0.41, 0.17 ), vec3( 0.39, 0.49, 0.21 ), nz * 0.5 + 0.5 );
            diffuseColor.rgb = mix( diffuseColor.rgb, sN.y + nq * 0.035 < thr ? rock : meadow, alp );
            // 林線以下很陡的面：露出岩石（山區的岩壁、路塹）
            float cl = step( sN.y + nq * 0.03, 0.62 ) * smoothstep( 70.0, 100.0, hh ) * ( 1.0 - alp );
            diffuseColor.rgb = mix( diffuseColor.rgb, rock, cl * 0.9 );
            float up = clamp( ( hh - line ) / 420.0, 0.0, 1.0 );
            float sn = step( line, hh ) * step( 0.7 - up * 0.42, sN.y + nq * 0.04 );
            vec3 snow = mix( vec3( 0.74, 0.83, 0.94 ), vec3( 0.94, 0.955, 0.97 ), smoothstep( 0.55, 0.9, wn.y ) );
            diffuseColor.rgb = mix( diffuseColor.rgb, snow, sn );
          }
        }
        diffuseColor.rgb *= 1.0 - 0.22 * uWet;`),Br(e)},a}var hi=25,gi=null;function _i(e,t){let n=gi;if(!n)return null;let i=new r({vertexColors:!0,flatShading:!0,transparent:!0,depthWrite:!1});return i.defines={TD_SHEET:``},i.onBeforeCompile=(e,r)=>{n.onBeforeCompile(e,r),t(e)},i.customProgramCacheKey=()=>`td-water-sheet-`+e,i}var vi=class{core;group=new a;near=new a;chunks=new Map;tiles=[];holeData=new Uint8Array(1024);hole;mat;farMat;index=Yr.map(e=>new b(Qr(64/e+1),1));tIndex=Zr.map(e=>new b(Qr(M/8/e+1),1));lodDist;fineDist;tris=0;constructor(t,n){this.core=t,this.group.name=`terrain`,this.lodDist=n===`low`?[110,280]:n===`medium`?[160,380]:[220,460],this.fineDist=640,this.hole=new _(this.holeData,32,32,f,re),this.hole.magFilter=this.hole.minFilter=e,this.hole.wrapS=this.hole.wrapT=i,this.hole.needsUpdate=!0;let r=new Uint8Array(1052676),a=t.col8;for(let e=0;e<263169;e++)r[e*4]=a[e*3],r[e*4+1]=a[e*3+1],r[e*4+2]=a[e*3+2],r[e*4+3]=255;let o=new _(r,513,513,v,re);o.colorSpace=c,o.magFilter=C,o.minFilter=x,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0;let s=new _(t.t.wet,257,257,f,re);s.magFilter=s.minFilter=C,s.wrapS=s.wrapT=te,s.needsUpdate=!0;let l=n===`high`?2:+(n===`medium`);this.mat=mi(null,null,s,l),this.farMat=mi(o,this.hole,s,l),gi=this.mat;for(let e=0;e<4;e++)for(let t=0;t<4;t++)this.tiles.push({tx:t,tz:e,meshes:[null,null,null],want:[[],[],[]],sig:[``,``,``]});this.backdrop=this.makeBackdrop(),this.group.add(this.backdrop),this.near.name=`terrain-near`,this.near.matrixAutoUpdate=!1,this.group.add(this.near)}mirror(e){this.near.visible=!e,ei.value=+!e}get loadedChunks(){return this.chunks.size}has(e){return this.chunks.has(e)}version=0;chunkData(e){return this.chunks.get(e)}heightsOf(e){return this.chunks.get(e)?.heights}add(e){let t=Vr(e.ci,e.cj);this.chunks.has(t)||(this.version++,this.chunks.set(t,{key:t,ci:e.ci,cj:e.cj,heights:e.heights,colors:e.colors,sink:e.sink,grass:e.grass,meshes:[null,null,null],lod:-1,shown:!1}))}holeIdx(e){return Hr(e.cj,32)*32+Hr(e.ci,32)}remove(e){let t=this.chunks.get(e);if(t){for(let e of t.meshes)e&&(this.near.remove(e),e.geometry.dispose());t.shown&&(this.holeData[this.holeIdx(t)]=0,this.hole.needsUpdate=!0),this.chunks.delete(e),this.version++}}heightAt(e,t){let n=(e+O)/128,r=(t+k)/128,i=Math.floor(n),a=Math.floor(r),o=this.chunks.get(Vr(i,a));if(!o)return NaN;let s=(n-i)*64,c=(r-a)*64,l=Math.min(63,Math.floor(s)),u=Math.min(63,Math.floor(c)),d=s-l,f=c-u,p=o.heights,m=u*$+l;return Tn(p[m],p[m+1],p[m+$],p[m+$+1],d,f)}smoothN(e,t,n=0,r=0){let i=e.length/3,a=new Int8Array(i*3),o=this.core;for(let s=0;s<i;s++){let i=e[s*3]+n,c=e[s*3+2]+r;if(o.h8At(i,c)<55){a[s*3+1]=127;continue}let l=o.h8At(i-t,c)-o.h8At(i+t,c),u=o.h8At(i,c-t)-o.h8At(i,c+t),d=127/Math.hypot(l,2*t,u);a[s*3]=Math.round(l*d),a[s*3+1]=Math.round(2*t*d),a[s*3+2]=Math.round(u*d)}return a}lightN(e,t,n){let r=new Int8Array((n*n+4*n)*3),i=e.heights;for(let e=0;e<n;e++){let a=e*t,o=Math.max(0,a-t),s=Math.min(64,a+t);for(let c=0;c<n;c++){let l=c*t,u=Math.max(0,l-t),d=Math.min(64,l+t),f=(i[a*$+u]-i[a*$+d])/((d-u)*2),p=(i[o*$+l]-i[s*$+l])/((s-o)*2),m=127/Math.hypot(f,1,p),h=(e*n+c)*3;r[h]=Math.round(f*m),r[h+1]=Math.round(m),r[h+2]=Math.round(p*m)}}for(let e=0;e<4*n;e++){let t=$r(n,e)*3,i=(n*n+e)*3;r[i]=r[t],r[i+1]=r[t+1],r[i+2]=r[t+2]}return r}chunkMesh(e,t){let n=Yr[t],r=64/n+1,i=new Float32Array((r*r+4*r)*3),a=new Float32Array((r*r+4*r)*3),o=-O+e.ci*128,s=-k+e.cj*128;for(let t=0;t<r;t++)for(let o=0;o<r;o++){let s=(t*r+o)*3,c=t*n*$+o*n;i[s]=o*n*2,i[s+1]=wn(e.heights,e.sink,$,o*n,t*n,n),i[s+2]=t*n*2,a[s]=Fn[e.colors[c*3]],a[s+1]=Fn[e.colors[c*3+1]],a[s+2]=Fn[e.colors[c*3+2]]}for(let e=0;e<4*r;e++){let n=$r(r,e)*3,o=(r*r+e)*3;i[o]=i[n],i[o+1]=i[n+1]-Xr[t],i[o+2]=i[n+2],a[o]=a[n],a[o+1]=a[n+1],a[o+2]=a[n+2]}let c=new ee;c.setAttribute(`position`,new b(i,3)),c.setAttribute(`color`,new b(a,3)),c.setAttribute(`aTN`,new b(this.smoothN(i,16,o,s),3,!0)),c.setAttribute(`aLN`,new b(this.lightN(e,n,r),3,!0)),c.setIndex(this.index[t]),c.computeBoundingSphere();let l=new g(c,this.mat);return l.receiveShadow=!0,l.position.set(o,0,s),l.updateMatrix(),l.matrixAutoUpdate=!1,l.visible=!1,this.near.add(l),l}tileMesh(e,t){let n=Zr[t],r=M/8/n+1,i=this.core.h8,a=new Float32Array((r*r+4*r)*3),o=new Float32Array((r*r+4*r)*2),s=e.tx*(M/8),c=e.tz*(M/8);for(let e=0;e<r;e++)for(let t=0;t<r;t++){let l=e*r+t,u=s+t*n,d=c+e*n;a[l*3]=-O+u*8,a[l*3+1]=i[d*513+u],a[l*3+2]=-k+d*8,o[l*2]=(u+.5)/513,o[l*2+1]=(d+.5)/513}for(let e=0;e<4*r;e++){let t=$r(r,e),i=r*r+e;a[i*3]=a[t*3],a[i*3+1]=a[t*3+1]-6*n,a[i*3+2]=a[t*3+2],o[i*2]=o[t*2],o[i*2+1]=o[t*2+1]}let l=new ee;l.setAttribute(`position`,new b(a,3)),l.setAttribute(`uv`,new b(o,2)),l.setAttribute(`aTN`,new b(this.smoothN(a,Math.max(16,n*8)),3,!0)),l.setIndex(this.tIndex[t]),l.computeBoundingSphere(),l.boundingSphere.radius+=20;let u=new p(l,this.farMat,hi);return u.count=0,u.receiveShadow=!1,u.matrixAutoUpdate=!1,u.visible=!1,u.raycast=(e,t)=>{let n=[];p.prototype.raycast.call(u,e,n);for(let e of n){let n=Math.floor((e.point.x+O)/128),r=Math.floor((e.point.z+k)/128);this.chunks.get(Vr(n,r))?.shown||t.push(e)}},this.group.add(u),u}makeBackdrop(){let e=[];for(let t=Wr;t<Gr;t*=1.04)e.push(t);e.push(Gr);let t=e.length,n=new Float32Array(768*t*3),r=new de(77),i=(e,t)=>r.noise(e,t),a=ut,o=Math.hypot(a.x,a.z),s=12e3/o,c=8e3/o;for(let r=0;r<t;r++){let t=e[r];for(let e=0;e<768;e++){let a=e/768*Math.PI*2,o=Math.cos(a),l=Math.sin(a),u=o*t,d=l*t,f=(r*768+e)*3,p=-60+T(Wr,7e3,t)*(190+70*i(u/1700+4,d/1700-3));for(let e=0;e<Kr.length;e++){let n=Kr[e],r=n.c*(1+.04*i(o*1.6+e*7,l*1.6-e*5)),a=Math.abs(t-r)/n.w;if(a>=1)continue;let s=.5+.5*i(o*n.f*.45+e*5,l*n.f*.45-2),c=1-Math.abs(i(o*n.f+e*3.1,l*n.f+9)),f=n.h*(.3+.32*s+.38*c*c*(.35+.65*s)),m=1-Math.abs(i(u/n.s+e*13,d/n.s-e*7)),h=(1-a)**1.25*(.8+.3*m*T(.08,.35,a));p=Math.max(p,60+f*h)}p=Math.max(p,dt(u/s,d/s)*c*T(Wr,6100,t)),n[f]=u,n[f+1]=p,n[f+2]=d}}let l=[];for(let e=0;e<t-1;e++)for(let t=0;t<768;t++){let n=e*768+t,r=e*768+(t+1)%768,i=n+768,a=r+768;l.push(n,i,r,r,i,a)}let u=new ee;u.setAttribute(`position`,new b(n,3)),u.setIndex(l),u.computeVertexNormals();let d=u.getAttribute(`normal`).array;for(let e=0;e<d.length;e++)d[e]=-d[e];u.setAttribute(`aBN`,u.getAttribute(`normal`)),u.deleteAttribute(`normal`);let f=new g(u,Jr());return f.matrixAutoUpdate=!1,f.frustumCulled=!1,f.name=`backdrop`,f}backdrop;update(e){let t=!1,n=0,[r,i]=this.lodDist;for(let a of this.chunks.values()){let o=-O+(a.ci+.5)*128,s=-k+(a.cj+.5)*128,c=Math.hypot(Math.max(Math.abs(e.x-o)-64,0),Math.max(Math.abs(e.z-s)-64,0)),l=Math.max(c,(e.y-a.heights[0])*.6),u=c>this.fineDist+(a.shown?40:0)?-1:l<r?0:l<i?1:2;si>=0&&u>=0&&(u=Math.min(si,2)),u!==a.lod&&(a.lod>=0&&a.meshes[a.lod]&&(a.meshes[a.lod].visible=!1),u>=0&&(a.meshes[u]||(a.meshes[u]=this.chunkMesh(a,u)),a.meshes[u].visible=!0),a.lod=u);let d=u>=0;d!==a.shown&&(a.shown=d,this.holeData[this.holeIdx(a)]=d?255:0,t=!0),d&&(n+=(64/Yr[u])**2*2)}t&&(this.hole.needsUpdate=!0);for(let e of this.tiles)for(let t of e.want)t.length=0;let a=Math.floor((e.x-Ur+O)/M),o=Math.floor((e.x+Ur+O)/M),s=Math.floor((e.z-Ur+k)/M),c=Math.floor((e.z+Ur+k)/M);for(let t=s;t<=c;t++)for(let r=a;r<=o;r++){let i=-O+(r+.5)*M,a=-k+(t+.5)*M,o=Math.hypot(Math.max(Math.abs(e.x-i)-M/2,0),Math.max(Math.abs(e.z-a)-M/2,0));if(o>Ur)continue;let s=Hr(r,4),c=Hr(t,4),l=this.tiles[c*4+s],u=o<1600?0:o<4300?1:2;l.want[u].push((r-s)/4*A,(t-c)/4*j),n+=(M/8/Zr[u])**2*2}for(let e of this.tiles)for(let t=0;t<3;t++){let n=e.want[t],r=n.join(`,`);if(r===e.sig[t])continue;if(e.sig[t]=r,!n.length){e.meshes[t]&&(e.meshes[t].visible=!1,e.meshes[t].count=0);continue}let i=e.meshes[t]??=this.tileMesh(e,t),a=Math.min(hi,n.length/2);for(let e=0;e<a;e++)this.tmpM.makeTranslation(n[e*2],0,n[e*2+1]),i.setMatrixAt(e,this.tmpM);i.count=a,i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),i.boundingSphere.radius+=20,i.visible=!0}this.backdrop.position.set(e.x,0,e.z),this.backdrop.updateMatrix(),this.tris=n}tmpM=new ae};export{Se as $,Qt as A,Ne as B,vn as C,we as Ct,Pe as D,V as E,Gt as F,G,A as H,Bt as I,N as J,Fe as K,nn as L,sn as M,Yt as N,Xt as O,et as P,Zt as Q,O as R,yn as S,Ce as St,pn as T,j as U,vt as V,en as W,on as X,an as Y,Mt as Z,Ln as _,We as _t,zr as a,wt as at,Cn as b,Rt as bt,fr as c,Nt as ct,ar as d,xt as dt,bt as et,or as f,cn as ft,Rn as g,Lt as gt,zn as h,rn as ht,_i as i,I as it,D as j,Ut as k,mr as l,Ue as lt,Un as m,Oe as mt,di as n,Ht as nt,Pr as o,Pt as ot,pr as p,ze as pt,H as q,Vr as r,E as rt,Er as s,Ft as st,vi as t,M as tt,ur as u,ht as ut,Pn as v,Te as vt,_n as w,Sn as x,zt as xt,Tn as y,Ee as yt,k as z};