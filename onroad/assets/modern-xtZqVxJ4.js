import{R as mt,m as tt,l as gt,w as vt,r as bt}from"./BufferGeometryUtils-BA6IRlpW.js";import{g as H,d as $,D as re,V as oe,J as xt,n as Ie,K as wt,S as J,N as yt,m as ot,a as Ae,Q as Mt,G as V,U as kt,W as St,X as _t,T as at,M as K,C as O,P as ae,p as Xe,F as j,Y as zt,Z as st,c as nt,B as se,b as it,e as ne,f as L,_ as Ct,$ as Tt,a0 as Pt,a1 as It,h as Rt,i as ve,j as Dt,k as rt,H as At,A as Xt,l as P,a2 as jt,R as Et,L as Ft,E as Nt,z as lt,a3 as Zt,a4 as Ut,a5 as Gt,s as de,a6 as ke,a7 as Bt,a8 as Vt,o as ct,I as Ot,O as Lt,q as Ve,r as Y,a9 as ft,y as Z,t as Oe,u as Le,w as We,aa as Wt}from"./index-DOvDlz5H.js";/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */const Yt="/onroad/assets/day-C9Oyk-u8.webp",qt="/onroad/assets/evening-C_5VqRbF.webp",Ht="/onroad/assets/field-Bl6Q_aF-.webp",Kt="/onroad/assets/gravel-surface-DC_427Tt.webp",Qt="/onroad/assets/gravel-NNrFvSqI.webp",$t="/onroad/assets/ground-surface-frQ0Evfx.webp",Jt="/onroad/assets/ground-L7kQiwxS.webp",eo="/onroad/assets/planks-Ns9e408-.webp",to="/onroad/assets/road-surface-C_59eR8l.webp",oo="/onroad/assets/road-CRE9nKNR.webp",ao="/onroad/assets/stones-gXYDPuua.webp",so=Object.assign({"./art/day.webp":Yt,"./art/evening.webp":qt,"./art/field.webp":Ht,"./art/gravel-surface.webp":Kt,"./art/gravel.webp":Qt,"./art/ground-surface.webp":$t,"./art/ground.webp":Jt,"./art/planks.webp":eo,"./art/road-surface.webp":to,"./art/road.webp":oo,"./art/stones.webp":ao}),no=["road","gravel","ground"],Re=["day","evening","road","gravel","ground","field","planks","stones","road-surface","gravel-surface","ground-surface"];function io(a){const e=a.endsWith("-surface")?[128,128,212]:a==="road"?[102,102,105]:a==="field"?[78,87,42]:[161,141,109],t=new ot(new Uint8Array([...e,255]),1,1);return a.endsWith("-surface")||(t.colorSpace=J),t.needsUpdate=!0,t}const G=Object.fromEntries(Re.map(a=>[a,{value:io(a)}]));let Se=0,Ye=-1;const ro={road:4096,field:2048,gravel:2048};async function dt(a){if(a===Ye)return;Ye=a;const e=++Se,t=yt[a],n=async r=>{const o=r==="day"||r==="evening",i=G[r],c=o?Math.min(t*2,4096):Math.min(t,ro[r]??1024);if(i.value.image?.width!==c)try{const s=await fetch(so["./art/"+r+".webp"]);if(!s.ok)throw Error(String(s.status));const l=await s.blob(),f=await createImageBitmap(l,{resizeWidth:c,resizeHeight:o?c/4:c,resizeQuality:"high",imageOrientation:"flipY",colorSpaceConversion:"none"});if(e!==Se){f.close();return}const d=new xt(f);d.wrapS=Ie,d.wrapT=o?wt:Ie,r.endsWith("-surface")||(d.colorSpace=J),d.anisotropy=[2,4,8,8][a],d.needsUpdate=!0;const u=i.value;i.value=d,u.dispose(),u.image instanceof ImageBitmap&&u.image.close()}catch(s){console.warn("Material missing",r,s)}};for(let r=0;r<Re.length&&e===Se;r+=3)await Promise.all(Re.slice(r,r+3).map(n))}const ee={dayTex:G.day,eveningTex:G.evening,sunDir:{value:new oe},evening:{value:1},rainy:{value:0},elapsed:{value:0}},je=`
uniform sampler2D dayTex,eveningTex;
uniform vec3 sunDir;
uniform float evening,rainy,elapsed;
vec3 cloudsAt(vec3 d){
  float lon=atan(d.z,d.x)-atan(sunDir.z,sunDir.x);
  float lat=asin(clamp(d.y,0.,1.))*.6366198;
  // Slow parallax above the horizon, keeping the sun fixed in each preset.
  // atan wraps by one full turn at the west meridian. Both the motion
  // and the footprint used for mip selection must agree across that wrap.
  float drift=.022*sin(.017*elapsed+.34*sin(lon))*smoothstep(.07,.6,lat);
  vec2 uv=vec2(.598+lon*.15915494+drift,lat);
  if(evening>.5)uv.y=pow(lat,1.34);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 c=evening>.5?textureGrad(eveningTex,uv,dx,dy).rgb:textureGrad(dayTex,uv,dx,dy).rgb;
  return c*mix(vec3(.94,1.,1.06),vec3(1.13,.97,.86),evening);
}
`,B={originXZ:{value:new H},wet:{value:0},windTime:{value:0},fine:{value:1},asphaltTex:G.road,stoneTex:G.stones,grassTex:G.field,soilTex:G.ground,soilNR:G["ground-surface"],woodTex:G.planks,vehicleXZ:{value:new H},vehicleDir:{value:new H},braking:{value:0}};function lo(a){B.wet.value=+(a.light===2),B.fine.value=+(a.textures!==0)}const co=`
float randomCell(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float variation(vec2 a){
  vec2 i=floor(a),t=fract(a);
  t=t*t*(3.-2.*t);
  return mix(mix(randomCell(i),randomCell(i+vec2(1,0)),t.x),
    mix(randomCell(i+vec2(0,1)),randomCell(i+1.),t.x),t.y);
}
`;function Ee(a){Object.assign(a.uniforms,B),a.vertexShader=`varying vec3 absolute; varying vec2 coord; uniform vec2 originXZ;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 pos=vec4(position,1.);
    #ifdef USE_INSTANCING
      pos=instanceMatrix*pos;
    #endif
    absolute=(modelMatrix*pos).xyz+vec3(originXZ.x,0.,originXZ.y);
    coord=uv;
  `),a.fragmentShader=`varying vec3 absolute; varying vec2 coord; uniform float wet,fine;
  uniform sampler2D stoneTex;
  `+co+a.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
      float distanceHaze=length(absolute-(cameraPosition+vec3(originXZ.x,0.,originXZ.y)))*fogDensity;
      float lowMist=exp(-max(0.,absolute.y)*.092);
      float depthFog=1.-exp(-distanceHaze*distanceHaze*(.85+.68*lowMist));
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,depthFog);
    #endif
  `),a.fragmentShader=`uniform vec2 originXZ;
`+a.fragmentShader}function qe(a){const e=new Ae({roughness:.82,metalness:0}),t=no[a?1:0];return e.customProgramCacheKey=()=>t,e.onBeforeCompile=n=>{Ee(n),Object.assign(n.uniforms,{aggregate:G[t],packedNR:G[a?"gravel-surface":"road-surface"]}),n.vertexShader=`attribute float painted;varying float markings;
`+n.vertexShader.replace("coord=uv;","coord=uv; markings=painted;"),n.fragmentShader=`
      varying float markings;
      uniform sampler2D aggregate,packedNR;
      uniform vec2 vehicleXZ,vehicleDir;
      uniform float braking;
    `+n.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=absolute.xz;
      vec2 st=p/${a?"5.8":"15.3"};
      vec3 albedo=texture2D(aggregate,st).rgb;
      vec3 detail=texture2D(packedNR,st).rgb;
      float island=variation(p*.106);
      float coarse=variation(p*.64);
      float patchTone=variation(p*.031);
      float x=abs(coord.x-.5);
      float side=smoothstep(.454,.501,x+.017*(coarse-.5));
      float path=1.-smoothstep(.028,.075,abs(abs(x-.25)-.097)+.025*(coarse-.5));
      float dirt=texture2D(stoneTex,p*.38).r;
      float blend=.25+.43*island;
      vec3 overlay=texture2D(aggregate,st.yx*2.35).rgb;
      albedo=mix(albedo,overlay,blend)*mix(.82,1.14,patchTone);
      float track=path*(.06+.13*island);
      float paint=0.;
      ${a?`
        albedo=albedo*vec3(.92,.97,1.14)*(.82+.6*dirt+track)+dirt*.043;
      `:`
        albedo=vec3(dot(albedo,vec3(.36,.44,.2)))*vec3(.95,.97,1.)*(1.-track);
        vec2 du=min(fwidth(coord)*.65,vec2(.09,.2))+.0004;
        float center=1.-smoothstep(.008-du.x,.008+du.x,x);
        float borders=1.-smoothstep(.007-du.x,.007+du.x,abs(x-.439));
        float marks=center*(1.-smoothstep(.145-du.y,.145+du.y,abs(fract(coord.y)-.5)));
        marks+=borders*(1.-smoothstep(.39-2.*du.y,.39+2.*du.y,abs(fract(coord.y*4.)-.5)));
        paint=clamp(marks,0.,1.)*markings*clamp(.65+dirt*.78,.54,1.);
        albedo=mix(albedo,vec3(.79,.76,.64),paint);
      `}
      float broken=variation(vec2(p.x*3.3,p.y*1.7));
      float puddles=smoothstep(.41,.70,coarse*.25+island*.52+.092*path+.11*detail.b+.13*broken);
      float damp=wet*(.31+.64*puddles)*(1.-paint*.7);
      albedo=mix(albedo,vec3(.57,.48,.33)*dirt,side);
      diffuseColor.rgb=albedo*(1.-.56*damp);
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=mix(clamp(.41+detail.b*.52-.065*path,.55,.95),.137,damp);
    `).replace("#include <normal_fragment_maps>",`
      vec2 bump=(detail.rg-.5)*${a?"1.25":"1.0"}*(1.-.9*damp)*fine;
      normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
    `).replace("#include <opaque_fragment>",`
      // The short red glints are local to the two lamps, in world coordinates.
      vec2 rel=p-vehicleXZ;
      float rear=dot(rel,-vehicleDir);
      float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
      float gleam=exp(-pow(abs(lateral-.72)*4.,2.)-max(0.,rear-2.)*.88)*smoothstep(1.9,2.55,rear);
      outgoingLight+=vec3(.6,.026,.008)*gleam*wet*(.17+.83*braking)*(.3+puddles);
      #include <opaque_fragment>
    `)},e}function fo(){const a=new $({vertexColors:!0});return a.onBeforeCompile=e=>{Ee(e),e.fragmentShader=`uniform sampler2D grassTex,soilTex,soilNR;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p=absolute.xz;
        float field=variation(p/81.);
        float slope=1.-smoothstep(.68,.95,abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
        vec3 meadow=texture2D(grassTex,p/19.).rgb;
        vec3 dry=texture2D(soilTex,p.yx/28.).rgb;
        vec3 stone=texture2D(stoneTex,p/3.3).rgb;
        vec3 soil=mix(meadow*vec3(3.2,3.8,5.6),dry*vec3(2.05,2.5,2.5),smoothstep(.18,.84,field));
        float grain=texture2D(grassTex,p.yx/4.7).g;
        float clumps=variation(p/2.5);
        float erosion=max(slope,1.-smoothstep(.38,2.2,absolute.y+clumps*.9));
        float verge=1.-smoothstep(.05,3.45,coord.x+clumps*.74);
        float row=sin(p.x*.9+p.y*.41+sin(p.x*.06));
        float crop=.5+.5*row;
        vec3 color=diffuseColor.rgb*(.42+.92*soil)*(.81+grain*1.6+.15*clumps);
        color*=mix(.91,1.15,field)*(1.-.14*wet);
        color+=smoothstep(.3,.48,diffuseColor.r)*crop*vec3(.068,.045,.009);
        color=mix(color,stone*vec3(.93,.85,.66),max(.77*verge,erosion));
        float bands=variation(p*.029)+.27*variation(p*.088);
        vec3 meadows=mix(vec3(.72,.85,.85),vec3(1.1,1.018,.91),smoothstep(.35,.91,bands));
        diffuseColor.rgb=color*vec3(.84,.96,1.17)*meadows;
        diffuseColor.rgb*=mix(.85,1.04,smoothstep(.25,.5,variation(p*.009)));
      `).replace("#include <normal_fragment_maps>",`
        vec2 bumps=texture2D(soilNR,absolute.xz/7.).rg-.5;
        normal=normalize(normal+mat3(viewMatrix)*vec3(bumps.x,0.,bumps.y)*fine*.84);
      `)},a}function ho(){const a=new $({vertexColors:!0,side:re});return a.onBeforeCompile=e=>{Ee(e),e.fragmentShader=`uniform sampler2D woodTex;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 c=diffuseColor.rgb;
      if(c.r>.08&&c.r>c.g*1.85){
        bool roof=c.r<.19;
        vec2 local=coord;
        vec3 boards=texture2D(woodTex,local.yx*.38).rgb;
        if(!roof)diffuseColor.rgb*=mix(vec3(.54),vec3(1.58),boards.rrr*2.2);
        else{
          vec2 row=local*vec2(4.,3.);
          float tile=sin(row.x*6.283)*.13+.92;
          float width=min(.48,fwidth(row.y));
          tile*=.76+.24*smoothstep(.01,.17+width,fract(row.y));
          diffuseColor.rgb*=mix(1.35,tile*(1.+boards.r*4.),1.-smoothstep(.3,.95,width*2.));
        }
      }
      if(c.b>c.r*1.65)diffuseColor.rgb+=vec3(.03,.055,.085)*smoothstep(0.,2.2,coord.y);
    `)},a}const le=(a,e=.1,t=.53)=>new Ae({color:a,metalness:e,roughness:t}),U=new Ct({color:1992074,metalness:.42,roughness:.29,clearcoat:.76,clearcoatRoughness:.18,envMapIntensity:1.75}),F=le(11647674,.79,.24),ie=le(1448735),_=le(1053721),fe=le(2633267),te=le(2507346,.35,.17);te.envMapIntensity=2.28;te.onBeforeCompile=a=>{Object.assign(a.uniforms,ee),a.fragmentShader=je+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float shape=smoothstep(.04,.7,R.y);
    R.y=abs(R.y)*.48;
    vec3 pane=cloudsAt(normalize(R));
    outgoingLight+=mix(vec3(.006,.011,.013),pane*vec3(.095,.145,.19),shape);
    #include <opaque_fragment>
  `)};const He=new K({color:16723475}),W=le(6121581,.7,.38);function De(a){const e=new Map;for(const t of a.children)if(t instanceof L&&!t.material.transparent){const n=e.get(t.material)??[];n.push(t),e.set(t.material,n)}for(const[t,n]of e){if(n.length<2)continue;const r=n.map(o=>{o.updateMatrix();const i=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return(!t.hasOwnProperty("map")||!t.map)&&i.deleteAttribute("uv"),i.applyMatrix4(o.matrix),o.removeFromParent(),o.geometry.dispose(),i});N(a,tt(r),t,0,0,0),r.forEach(o=>o.dispose())}}function po(a){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(128,128,30,128,128,125);n.addColorStop(0,"#1d282c"),n.addColorStop(1,"#0b1115"),t.fillStyle=n,t.fillRect(0,0,256,256),t.textAlign="center",t.textBaseline="middle",t.font="bold 17px sans-serif";for(let o=0;o<7;o++){const i=4.62*(o/6-.5);t.fillStyle=o>4&&!a?"#ee713a":"#dfeff6",t.fillText(String(a?o*30:o),128+82*Math.sin(i),128-82*Math.cos(i))}t.font="15px sans-serif",t.fillStyle="#cadfd8",t.fillText(a?"km/h":"× 1000",128,180);const r=new O(e);return r.colorSpace=J,new K({map:r,toneMapped:!1})}function uo(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"#ffffff"),t.addColorStop(.3,"rgba(255,244,227,.31)"),t.addColorStop(1,"rgba(255,246,236,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new O(a)}const mo=uo();U.onBeforeCompile=a=>{Object.assign(a.uniforms,ee),a.fragmentShader=je+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float falloff=smoothstep(.045,.18,R.y);
    vec3 coat=cloudsAt(R);
    outgoingLight+=coat*vec3(.105,.155,.20)*falloff;
    #include <opaque_fragment>
  `)};const ce=new Ae({color:11210769,emissive:16718345,emissiveIntensity:.32}),_e=new K({color:16776421}),go=new K({color:16734255}),ue=new oe;function N(a,e,t,n,r,o){const i=new L(e,t);return i.position.set(n,r,o),a.add(i),i.castShadow=!0,i.receiveShadow=!0,i}function p(a,e,t,n,r,o,i,c,s=0){return N(a,s?new mt(o,i,c,2,s):new it(o,i,c),e,t,n,r)}function q(a,e,t,n,r,o,i){return N(a,new at(o,i,10,40),e,t,n,r)}function vo(a,e,t,n,r,o,i){const c=document.createElement("canvas");c.width=512,c.height=128;const s=c.getContext("2d");s.fillStyle="#eff2eb",s.fillRect(0,0,512,128),s.fillStyle="#275088",s.fillRect(0,0,47,128),s.fillStyle="white",s.font="36px sans-serif",s.fillText("S",12,104),s.fillStyle="#172027",s.font="bold 110px monospace",s.textAlign="center",s.fillText(e,275,103);const l=new O(c);l.colorSpace=J,N(a,new ae(t,n),new $({map:l}),r,o,i)}function ze(a,e,t){const n=[],r=[];t.forEach(([i,c,s,l,f],d)=>{for(const[u,h]of[[-s,c],[-s,c+.11],[-f-.035,l-.04],[-f+.05,l],[0,l+.016],[f-.05,l],[f+.035,l-.04],[s,c+.11],[s,c]])n.push(u,h,i);if(d>0)for(let u=0;u<8;u++){const h=(d-1)*9+u;r.push(h,h+9,h+1,h+1,h+9,h+10)}});for(let i=1;i<8;i++){const c=9*(t.length-1);r.push(0,i,i+1,c,c+i+1,c+i)}const o=new se;o.setAttribute("position",new j(n,3)),o.setIndex(r),o.computeVertexNormals(),e.side=re,N(a,o,e,0,0,0)}function bo(){const a=new V;N(a,new ne(.351,.351,.238,40),ie,0,0,0).rotation.z=Math.PI/2;for(const e of[-1,1]){for(const t of[-.062,0,.062])e>0&&(q(a,_,t,0,0,.351,.004).rotation.y=Math.PI/2);q(a,ie,e*.101,0,0,.298,.05).rotation.y=Math.PI/2,q(a,F,e*.127,0,0,.219,.013).rotation.y=Math.PI/2,N(a,new ne(.18,.18,.022,24),fe,e*.119,0,0).rotation.z=Math.PI/2;for(let t=0;t<8;t++){const n=t*Math.PI/4;p(a,F,e*.138,.117*Math.sin(n),.117*Math.cos(n),.019,.037,.19).rotation.x=-n}q(a,W,e*.13,0,0,.187,.009).rotation.y=Math.PI/2;for(let t=0;t<5;t++){const n=t*Math.PI*.4;N(a,new ne(.009,.009,.012,6),_,e*.162,.035*Math.cos(n),.035*Math.sin(n)).rotation.z=Math.PI/2}N(a,new ne(.055,.055,.022,20),F,e*.15,0,0).rotation.z=Math.PI/2}return De(a),a}class xo{mirrors=[];targets=[];mirrorView=new Mt(42,1.98,.12,430);mirrorIndex=0;nextMirror=-1;halos=[];glow=1;root=new V;body=new V;inside=new V;wheels=[];wheel=new V;needles=[];constructor(e){const t=this.body;e.add(this.root),this.root.add(t,this.inside),ze(t,U,[[-2.31,.37,.79,.77,.71],[-2.09,.34,.92,.914,.83],[-1.39,.33,.946,.985,.862],[-.71,.295,.953,1.023,.88],[.69,.295,.95,1.057,.88],[1.68,.321,.95,1.076,.86],[2.21,.39,.893,1.05,.81]]);for(const s of[-1,1])p(t,U,0,.456,s*2.15,1.813,.38,.38,.105);p(t,_,0,.306,0,1.846,.17,4.52,.066),p(t,U,0,.701,2.185,1.769,.521,.183,.076),p(t,_,0,.332,2.269,1.722,.174,.196,.064),p(t,F,0,.404,2.365,1.51,.026,.014),ze(t,te,[[-1.018,.92,.835,1.029,.79],[-.26,.92,.86,1.502,.69],[.36,.94,.864,1.543,.693],[1.811,.975,.836,1.503,.689],[2.182,.964,.841,1.083,.758]]),ze(t,U,[[-.36,1.402,.729,1.524,.632],[-.12,1.421,.753,1.563,.67],[.52,1.431,.754,1.587,.68],[1.41,1.425,.75,1.571,.69],[1.923,1.39,.729,1.544,.655]]);for(const s of[-1,1])p(t,W,s*.603,1.578,.781,.013,.012,1.67,.005),p(t,_,s*.57,.563,2.32,.33,.041,.045,.02),p(t,W,s*.57,.568,2.342,.28,.012,.008);p(t,U,0,.989,2.202,1.68,.13,.143,.044),p(t,_,0,.934,2.285,1.613,.06,.02,.008),p(t,W,0,.797,2.288,.53,.024,.016),p(t,_,0,.482,2.349,1.25,.04,.027,.01),p(t,_,0,1.47,2.047,1.39,.064,.061,.023),p(t,U,0,1.51,1.923,1.53,.115,.305,.037),p(t,ce,0,1.497,2.081,.72,.034,.021);const n=p(t,te,0,1.279,2.025,1.475,.546,.034,.016);n.rotation.x=-.722;for(let s=-3;s<=3;s++)p(t,_,0,1.277+s*.043,2.049-s*.038,1.395,.001,.001);p(t,_,0,1.067,2.194,1.6,.059,.038),p(t,_,.19,1.115,2.17,.617,.022,.03).rotation.z=.046,p(t,F,0,.933,2.298,1.612,.011,.009),p(t,_,0,.688,2.279,.565,.163,.028,.021),vo(t,"ERIK 01",.51,.125,0,.692,2.297),q(t,F,0,.849,2.286,.044,.008),p(t,F,0,.849,2.286,.115,.012,.008),p(t,_,0,.602,-2.337,.92,.305,.081,.035);for(let s=-6;s<=6;s++)p(t,F,s*.065,.607,-2.387,.016,.23,.015);for(const s of[-1,1]){p(t,_e,.658*s,.714,-2.307,.415,.114,.046,.017),p(t,_,.911*s,.426,0,.074,.211,2.02,.022),p(t,F,.936*s,.347,0,.043,.035,1.985),p(t,ce,s*.702,.882,2.272,.355,.143,.047,.024),p(t,ce,s*.817,1.042,2.212,.112,.38,.065,.028).rotation.x=-.31,p(t,He,s*.695,.919,2.298,.313,.018,.009),p(t,He,s*.84,.883,2.297,.021,.082,.009),p(t,_e,s*.702,.859,2.299,.175,.017,.01),p(t,_,s*.7,.799,2.276,.34,.018,.027);const l=new kt(new St({map:mo,color:16723988,depthWrite:!1,transparent:!0,blending:_t}));l.position.set(s*.704,.9,2.344),this.halos.push(l),t.add(l);const f=l.clone();f.material=l.material.clone(),f.material.color.setHex(16773072),f.position.set(s*.67,.716,-2.36),this.halos.push(f),t.add(f),p(t,ce,s*.704,.461,2.34,.235,.034,.018),p(t,_,s*.63,.292,2.356,.186,.067,.039,.018),p(t,F,s*.683,1.608,.794,.046,.049,1.992,.018);for(const u of[-.08,1.64])p(t,_,s*.682,1.57,u,.071,.074,.179);const d=p(t,U,s*.76,1.267,-.634,.096,.083,.948,.018);d.rotation.x=-.553,p(t,U,s*.762,1.269,2.005,.148,.11,.646,.028).rotation.x=.855;for(const u of[.34,1.41])p(t,_,s*.8,1.263,u,.05,.534,.104).rotation.z=s*.278;p(t,F,s*.865,1.057,.61,.039,.026,2.865);for(const u of[.16,1.198])p(t,F,.923*s,.943,u,.032,.042,.192,.013);p(t,_,s*.932,1.069,-.63,.196,.052,.095,.023),p(t,U,s*1.028,1.119,-.63,.209,.128,.139,.043),p(t,te,s*1.038,1.12,-.555,.162,.09,.013,.01)}for(let s=0;s<4;s++){const l=s%2?1:-1,f=s<2?-1.36:1.36,d=bo();d.position.set(l*.869,.352,f),this.wheels.push(d),this.root.add(d),N(t,new at(.381,.033,6,36,Math.PI),_,l*.934,.352,f).rotation.y=Math.PI/2}const r=document.createElement("canvas");r.width=r.height=128;const o=r.getContext("2d"),i=o.createRadialGradient(64,64,8,64,64,64);i.addColorStop(0,"rgba(9,12,16,.91)"),i.addColorStop(.63,"rgba(9,12,16,.63)"),i.addColorStop(1,"rgba(9,12,16,0)"),o.fillStyle=i,o.fillRect(0,0,128,128);const c=N(t,new ae(3.55,6.6),new K({map:new O(r),transparent:!0,depthWrite:!1}),0,.011,0);c.rotation.x=-Math.PI/2,c.castShadow=!1,this.dashboard(),De(t),De(this.inside)}dashboard(){const e=this.inside;p(e,U,0,.849,-1.62,1.79,.088,1.447,.042).rotation.x=-.11,p(e,ie,0,.91,-1.031,1.77,.066,.19,.018),p(e,W,0,.825,-.303,1.69,.019,.036,.008);for(const o of[-1,1]){p(e,_,o*.905,.78,-.127,.106,.284,1.51,.036),p(e,W,o*.864,.879,-.147,.01,.025,1.23);const i=new V;i.position.set(o*1.041,1.056,-.65),i.rotation.set(-.19,o<0?.42:-.71,0,"YXZ"),e.add(i),p(i,_,0,0,0,.255,.147,.084,.024);const c=new K({vertexColors:!0});this.mirrors.push(c),p(i,te,0,0,.042,.229,.122,.008,.004);const s=new ae(.219,.111,1,5),l=new Xe,f=[];for(const d of[5470611,8560298,11977148,8360328,5662308,4280149]){l.setHex(d);for(let u=0;u<2;u++)f.push(l.r,l.g,l.b)}s.setAttribute("color",new j(f,3)),N(i,s,c,0,0,.047),p(e,_,o*.93,1.002,-.646,.231,.059,.084,.013),p(e,fe,o*.857,.917,-.654,.084,.235,.164,.022).rotation.z=-o*.13,p(e,fe,o*.831,.938,-.674,.071,.188,.384,.016),p(e,_,o*.853,.904,-.547,.102,.136,.62,.045),p(e,ie,o*.89,.902,-.37,.078,.05,.97,.018)}for(const o of[-.796,.465,.619]){p(e,ie,o,.817,-.29,.127,.098,.037,.014);for(let i=0;i<6;i++)p(e,W,o,.778+i*.014,-.265,.107,.005,.006)}for(let o=0;o<2;o++){const i=p(e,_,-.404+o*.81,.944,-.941,.74,.015,.029,.007);i.rotation.y=.041}p(e,fe,0,.744,-.675,1.91,.384,.74,.089),p(e,_,-.38,1.027,-.659,.578,.236,.386,.069);for(const o of[-1,1]){p(e,fe,o*.862,1.32,-.57,.087,.074,1.32,.024).rotation.x=-.63;const i=-.38+.112*o,c=new V;c.position.set(i,1.038,-.454),e.add(c),N(c,new zt(.088,48),po(o>0),0,0,-.002),q(c,F,0,0,0,.089,.004);for(let l=0;l<=30;l++){const f=(l-15)*.154;p(c,_e,.078*Math.sin(f),.078*Math.cos(f),.005,.002,l%5===0?.014:.006,.002).rotation.z=-f}const s=new V;c.add(s),this.needles.push(s),p(s,go,0,.034,.011,.003,.069,.003)}e.add(this.wheel),this.wheel.position.set(-.38,.794,-.295),q(this.wheel,ie,0,0,0,.188,.018),p(this.wheel,_,0,0,0,.356,.049,.036,.014),p(this.wheel,_,0,-.02,0,.159,.128,.071,.031),q(this.wheel,F,0,0,.037,.023,.003),p(e,W,.193,.837,-.318,.291,.199,.04,.019),p(e,_,.193,.837,-.31,.273,.189,.044,.015),p(e,te,.193,.837,-.286,.253,.164,.015);const t=document.createElement("canvas");t.width=384,t.height=248;const n=t.getContext("2d");n.fillStyle="#152a30",n.fillRect(0,0,384,248),n.fillStyle="#a5d6be",n.font="bold 28px sans-serif",n.fillText("ERIK",28,55),n.fillStyle="#c1dada",n.font="18px sans-serif",n.fillText("ON THE ROAD",28,85),n.beginPath(),n.moveTo(0,214),n.lineTo(133,124),n.lineTo(192,174),n.lineTo(252,103),n.lineTo(384,194),n.lineTo(384,248),n.lineTo(0,248),n.fillStyle="#376359",n.fill(),n.fillStyle="#ffcb7a",n.beginPath(),n.arc(309,69,32,0,Math.PI*2),n.fill();const r=new O(t);r.colorSpace=J,N(e,new ae(.244,.15),new K({map:r,toneMapped:!1}),.193,.837,-.273)}reflect(e,t,n,r){const o=[0,0,192,288,448][r];if(this.targets.length&&(!this.inside.visible||o!==this.targets[0].width)&&(this.targets.forEach(s=>s.dispose()),this.targets=[],this.nextMirror=-1,this.mirrors.forEach(s=>{s.map=null,s.vertexColors=!0,s.needsUpdate=!0})),!o||!this.inside.visible||n<this.nextMirror)return;const i=!this.targets.length;if(i)for(const s of this.mirrors){const l=new st(o,o/2);l.texture.repeat.x=-1,l.texture.offset.x=1,s.map=l.texture,s.vertexColors=!1,s.needsUpdate=!0,this.targets.push(l)}this.nextMirror=n+1/[1,1,16,24,40][r];const c=e.shadowMap.autoUpdate;try{this.root.visible=!1,e.shadowMap.autoUpdate=!1;for(let s=0;s<(i?2:1);s++){const l=this.mirrorIndex++%2,f=l*2-1,d=this.mirrorView;d.position.set(f,1.04,-.6).applyQuaternion(this.root.quaternion).add(this.root.position),d.rotation.set(-.101,this.root.rotation.y+Math.PI+f*.22,0,"YXZ"),e.setRenderTarget(this.targets[l]),e.render(t,d)}}finally{e.setRenderTarget(null),this.root.visible=!0,e.shadowMap.autoUpdate=c}}update(e,t,n,r){this.root.position.set(e.x-t,e.y+(e.kind==="grass"?.025:.135),e.z-n),this.root.rotation.set(e.pitch,-e.heading,e.roll,"YXZ"),this.inside.visible=r,this.body.visible=!r,this.wheel.rotation.z=-e.steer*11,this.needles[0].rotation.z=2.31-e.rpm/6e3*4.62,this.needles[1].rotation.z=2.31-Math.abs(e.speed)*3.6/180*4.62,ce.emissiveIntensity=e.braking?1.95:.225,this.halos.forEach((o,i)=>{const c=e.braking&&i%2===0?1:.42;o.visible=this.glow>0,o.scale.set(.74+c*.38,.41+c*.35,1),o.material.opacity=c*(this.glow===2?.62:.35)}),this.wheels.forEach((o,i)=>{o.visible=!r,ue.copy(o.position),ue.y=0,ue.applyQuaternion(this.root.quaternion),o.position.y=.35+nt(e.springs[i]-e.y-ue.y,-.086,.084),o.rotation.set(-e.travel/.35,i<2?-e.steer:0,0,"YXZ")})}}const wo=[{sun:[-.653,.201,-.763],key:16765589,strength:4.15,zenith:16774109,bounce:10525336,fill:1.26,haze:15128509,exposure:1.01},{sun:[-.59,.94,-.35],key:16773074,strength:2.86,zenith:14282239,bounce:12101520,fill:1.39,haze:12770545,exposure:.91},{sun:[-.62,.76,-.77],key:16770750,strength:2.73,zenith:14215935,bounce:10266027,fill:1.51,haze:12833243,exposure:.98}];function yo(){const a=new Uint8Array(65536);for(let t=0;t<a.length;t++)a[t]=P(t,7)*255;const e=new ot(a,256,256,Et);return e.wrapS=e.wrapT=Ie,e.magFilter=e.minFilter=Ft,e.needsUpdate=!0,e}const Ke=je+`
uniform float clock,warm,rain;
uniform sampler2D grain;
uniform vec3 sun;
varying vec3 wp;
float n(vec2 p){return texture2D(grain,p/256.).r;}
float fbm(vec2 p){
  mat2 m=mat2(1.59,1.21,-1.21,1.59);
  return .49*n(p)+.255*n(m*p)+.14*n(m*m*p)+.078*n(m*m*m*p)+.037*n(m*m*m*m*p);
}
vec3 sky(vec3 d){
  float y=max(.001,d.y);
  float nearSun=max(dot(sun,d),0.);
  vec3 horizon=mix(vec3(.755,.90,1.04),vec3(1.19,.84,.51),warm);
  vec3 air=cloudsAt(d);
  vec2 p=d.xz/(y+.04)*1.62+vec2(clock*.013,6.1);
  float cover=fbm(p);
  float mask=rain*smoothstep(.31,.67,cover);
  vec3 sunlight=mix(vec3(1.,.929,.76),vec3(1.,.601,.242),warm);
  air=mix(air*.85,vec3(.36,.456,.58),mask*.65);
  air=mix(horizon*.78,air,smoothstep(.0,.075,y));
  air+=sunlight*(.083*pow(nearSun,6.)+.61*pow(nearSun,86.));
  air+=vec3(.23,.22,.21)*smoothstep(.48,.89,cover)*smoothstep(.05,.4,y);
  vec3 cloud=air*.68;
  float disk=(2.8*pow(nearSun,1170.)+14.*smoothstep(.999883,.999967,nearSun))*(1.-mask*.87);
  return mix(air,cloud,mask)+disk*sunlight;
}
`,Qe=`
varying vec3 wp;
void main(){
  vec4 p=modelMatrix*vec4(position,1.0);wp=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,$e=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Mo(a){const e=new oe,t={...ee,sun:{value:e},clock:{value:0},grain:{value:yo()},offset:{value:new H},warm:{value:1},rain:{value:0},hasLakeMap:{value:0},lakeMap:{value:null}},n=new L(new Rt(2900,40,20),new ve({uniforms:t,vertexShader:Qe,side:Dt,depthWrite:!1,fragmentShader:Ke+`
    void main(){
      vec3 d=normalize(wp-cameraPosition);
      vec3 col=sky(d);
      vec2 p=normalize(d.xz+.0001);
      float a=fbm(p*9.+42.)*.078+fbm(p*53.)*.016-.029;
      float b=fbm(p*14.+24.)*.056+fbm(p*98.)*.013-.023;
      float edge=fbm(p*480.)*.009;
      vec3 ridge=mix(vec3(.38,.516,.64),vec3(.54,.51,.464),warm);
      col=mix(col,ridge,1.-smoothstep(a-.002,a,d.y));
      col=mix(col,ridge*vec3(.64,.74,.72),1.-smoothstep(b+edge-.002,b+edge,d.y));
      gl_FragColor=vec4(col,1.);
    `+$e})),r=new L(new ae(4300,4300),new ve({uniforms:t,vertexShader:Qe,fragmentShader:Ke+`
    uniform vec2 offset;
    uniform samplerCube lakeMap;
    uniform float hasLakeMap;
    void main(){
      vec2 p=(wp.xz+offset)*vec2(.44,2.1);
      vec3 d=normalize(wp-cameraPosition);
      float f=fbm(p+clock*.45);
      vec3 N=normalize(vec3((f-.5)*.15,1.,(n(p*1.2-clock*.75)-.5)*.084+(f-.5)*.09));
      vec3 r=reflect(d,N);
      vec3 reflection=sky(r);
      if(hasLakeMap>.5)reflection=mix(reflection,textureCube(lakeMap,r).rgb,.57*(1.-smoothstep(.02,.27,r.y)));
      vec3 col=mix(vec3(.016,.099,.108),reflection,.11+.48*pow(1.-abs(d.y),4.));
      col+=mix(vec3(2.,1.76,1.36),vec3(2.6,1.69,.67),warm)*pow(max(0.,dot(r,sun)),780.);
      gl_FragColor=vec4(mix(col,vec3(.61,.71,.76),smoothstep(230.,1450.,length(wp-cameraPosition))),1.);
    `+$e}));r.rotation.x=-Math.PI/2,a.add(n,r);const o=new rt,i=new At;o.castShadow=!0,o.shadow.bias=-19e-5,o.shadow.normalBias=.036,a.add(o,o.target,i);const c=a.fog=new Xt(12836071);function s(d,u){const h=wo[u.light],m=Nt[u.shadows];e.fromArray(h.sun).normalize(),ee.sunDir.value.copy(e),ee.evening.value=+(u.light===0),ee.rainy.value=+(u.light===2),t.warm.value=+(u.light===0),t.rain.value=+(u.light===2),o.color.setHex(h.key),o.intensity=h.strength,i.color.setHex(h.zenith),i.groundColor.setHex(h.bounce),i.intensity=h.fill,d.toneMappingExposure=h.exposure,c.color.setHex(h.haze),c.density=[.0039,.00258,.00194,.00152,.00124][u.distance]*(u.light===2?1.12:1),d.shadowMap.enabled=m>0,(o.shadow.mapSize.x!==m||!m)&&(o.shadow.map?.dispose(),o.shadow.map=null,o.shadow.mapSize.set(m||1024,m||1024));const w=[40,44,61,89][u.shadows];Object.assign(o.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:1,far:348}),o.shadow.camera.updateProjectionMatrix()}function l(d,u,h,m){ee.elapsed.value=u,t.clock.value=u,t.offset.value.set(h,m),n.position.copy(d.position),r.position.set(d.position.x,0,d.position.z);const w=2*o.shadow.camera.right/o.shadow.mapSize.x,g=new oe(e.z,0,-e.x).normalize(),k=new oe().crossVectors(e,g),x=o.target.position.copy(d.position);x.x+=h,x.z+=m;for(const y of[g,k]){const S=x.dot(y);x.addScaledVector(y,Math.round(S/w)*w-S)}x.x-=h,x.z-=m,o.position.copy(x).addScaledVector(e,173)}function f(d){t.lakeMap.value=d,t.hasLakeMap.value=d?1:0}return{apply:s,tick:l,sun:e,lake:r,reflect:f}}function ko(a,e,t){const n=document.createElement("canvas");n.width=1024,n.height=512;const r=n.getContext("2d"),o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,"#427ab4"),o.addColorStop(.33,"#89b7df"),o.addColorStop(.486,t?"#ffebc4":"#eaf6ff"),o.addColorStop(.503,"#a6b0a1"),o.addColorStop(.62,"#585a43"),o.addColorStop(1,"#34393b"),r.fillStyle=o,r.fillRect(0,0,1024,512);const i=512+Math.atan2(a.z,a.x)*512/Math.PI,c=256-Math.asin(a.y)*512/Math.PI,s=r.createRadialGradient(i,c,1,i,c,114);if(s.addColorStop(0,"#fffde0"),s.addColorStop(1,"#fff6d100"),r.fillStyle=s,r.fillRect(0,0,1024,255),e)for(let f=0;f<1024;f++){const d=12+29*(.5+.5*Math.sin(f*.074))*P(f>>2,16)+P(f,8)*8;r.fillStyle="#283e32",r.fillRect(f,256-d,1,d+19)}const l=new O(n);return l.colorSpace=J,l.mapping=jt,l}class So{constructor(e,t){this.scene=e,this.sky=t}baked;capture;probe;last=new oe(1/0,0,0);next=0;key="";release(){this.key="",this.sky.reflect(null),this.scene.environment=null,this.baked?.dispose(),this.capture?.dispose(),this.probe=void 0,this.capture=void 0,this.baked=void 0,this.last.x=1/0,this.next=0}apply(e){const t=e.light+":"+e.reflection;t!==this.key&&(this.release(),this.key=t,this.baked=ko(this.sky.sun,e.reflection>=2,e.light===0),this.scene.environment=this.baked,this.scene.environmentIntensity=e.reflection===0?.34:.69,e.reflection>=3&&(this.capture=new Tt(e.reflection===4?256:128,{type:Pt}),this.probe=new It(.35,3650,this.capture)))}tick(e,t,n,r,o){if(!this.probe||!this.capture||o<this.next)return;const i=new oe(n,0,r);if(this.last.distanceTo(i)<14)return;this.last.copy(i),this.next=o+1.2;const c=e.shadowMap.autoUpdate,s=this.scene.environment;try{e.shadowMap.autoUpdate=!1,this.scene.environment=this.baked,t.visible=!1,this.sky.lake.visible=!1,this.probe.position.copy(t.position).y+=1.38,this.probe.update(e,this.scene),this.sky.reflect(this.capture.texture),this.scene.environment=this.capture.texture}catch(l){this.scene.environment=s,this.probe=void 0,console.warn(l)}finally{t.visible=!0,this.sky.lake.visible=!0,e.shadowMap.autoUpdate=c}}}class _o{target;scene=new lt;view=new Zt(-1,1,1,-1,0,1);u={rgb:{value:null},depths:{value:null},sunUV:{value:new H},size:{value:new H},clips:{value:new H},strength:{value:0},level:{value:0}};constructor(){const e=new ve({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 at;
        uniform sampler2D rgb,depths;
        uniform vec2 sunUV,size,clips;
        uniform float strength,level;
        float z(vec2 p){
          float v=texture2D(depths,p).x;
          return clips.x*clips.y/(clips.y-v*(clips.y-clips.x));
        }
        float neighbour(float center,vec2 offset,float r){
          float l=(center-z(at+offset))/r;
          float h=(center-z(at-offset))/r;
          // Falloff rejects depth jumps at the silhouette of the car.
          return smoothstep(.02,.38,(h+l)*.5)*(1.-smoothstep(.59,1.5,max(abs(h),abs(l))));
        }
        void main(){
          vec3 col=texture2D(rgb,at).rgb;
          float d=z(at);
          if(d>.32&&d<95.){
            float radius=clamp(.042*d,.105,.76);
            vec2 delta=clamp(size.y*.68*radius/d,2.,35.)/size;
            float ao=0.;
            vec2 dir=vec2(1.,0.);
            float taps=level<1.5?3.:level<2.5?5.:8.;
            for(int i=0;i<8;i++){
              if(float(i)>=taps)break;
              ao+=neighbour(d,dir*delta*(.37+.63*float(i)/taps),radius);
              dir=mat2(-.737,.676,-.676,-.737)*dir;
            }
            col*=1.-.52*ao/taps;
          }
          if(level>=2.&&strength>.01){
            vec2 beam=sunUV-at;
            float f=length(beam*vec2(size.x/size.y,1.));
            if(f<.53){
              float rays=0.;
              float taps=level>2.?16.:9.;
              for(int i=1;i<=16;i++){
                if(float(i)>taps)break;
                vec2 p=at+beam*(float(i)/taps)*.86;
                rays+=smoothstep(185.,730.,z(p));
              }
              col+=vec3(.195,.137,.067)*strength*(rays/taps)*pow(1.-f/.53,2.)*smoothstep(1.8,12.,d);
            }
          }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.scene.add(new L(new ae(2,2),e))}release(){this.target?.dispose(),this.target=void 0,this.u.rgb.value=null,this.u.depths.value=null}draw(e,t,n,r,o){if(!o||!e.extensions.has("EXT_color_buffer_float")){this.target&&this.release(),e.render(t,n);return}const{width:i,height:c}=e.domElement,s=o===3&&i*c<=84e5?Math.min(2,e.capabilities.maxSamples):0;(!this.target||this.target.samples!==s)&&(this.target?.dispose(),this.target=new st(i,c,{type:Gt,depthTexture:new Ut(i,c),samples:s}));const l=this.target;l.setSize(i,c),e.setRenderTarget(l),e.render(t,n),e.setRenderTarget(null);const f=r.clone().multiplyScalar(1100).add(n.position).project(n);this.u.rgb.value=l.texture,this.u.depths.value=l.depthTexture,this.u.level.value=o,this.u.size.value.set(i,c),this.u.clips.value.set(n.near,n.far),this.u.sunUV.value.set(f.x*.5+.5,f.y*.5+.5),this.u.strength.value=f.z>1?0:Math.min(1,Math.max(0,1-Math.max(0,Math.abs(f.x)-.87,Math.abs(f.y)-.87)*6)),e.render(this.scene,this.view)}}const Ce=256;class zo{cursor=0;serial=0;remainder=0;lastX=NaN;lastZ=NaN;pos=new de(new Float32Array(Ce*3),3).setUsage(ke);velocity=new de(new Float32Array(Ce*3),3).setUsage(ke);info=new de(new Float32Array(Ce*4),4).setUsage(ke);uniforms={time:{value:0},pixels:{value:500},cameraXZ:{value:new H},tail:{value:0}};points;constructor(e){const t=new se;t.setAttribute("position",this.pos),t.setAttribute("velocity",this.velocity),t.setAttribute("info",this.info),this.info.array.fill(-100);const n=new ve({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 velocity;
        attribute vec4 info;
        uniform float time,pixels,tail;
        uniform vec2 cameraXZ;
        varying vec4 tint;
        void main(){
          float t=time-info.x, a=t/max(.01,info.y);
          if(a<0.||a>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;tint=vec4(0.);return;}
          vec3 point=position-vec3(cameraXZ.x,0.,cameraXZ.y)+velocity*t;
          float water=1.-step(.5,abs(info.z-1.));
          float leaf=step(1.5,info.z);
          point.y-=(.15+water*1.52+leaf*2.7)*t*t;
          vec4 eye=modelViewMatrix*vec4(point,1.);
          gl_Position=projectionMatrix*eye;
          float size=mix(.22+a*.88,.028+.056*a,leaf)*info.w;
          gl_PointSize=clamp(pixels*size/max(.1,-eye.z),1.,186.);
          vec3 color=mix(vec3(.64,.39,.18),vec3(.76,.843,.91),water);
          color=mix(color,vec3(.53,.44,.056),leaf)+vec3(.39,.01,0.)*tail*(1.-a);
          tint=vec4(color,(.17+leaf*.68)*(1.-a)*smoothstep(0.,.11,a));
        }`,fragmentShader:`
        varying vec4 tint;
        void main(){
          vec2 uv=gl_PointCoord*2.-1.;
          float v=max(0.,1.-dot(uv,uv));
          gl_FragColor=vec4(tint.rgb,tint.a*v*v);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.points=new Bt(t,n),this.points.frustumCulled=!1,e.add(this.points)}clear(){this.info.array.fill(-100),this.info.needsUpdate=!0,this.remainder=0,this.lastX=NaN,this.lastZ=NaN}update(e,t,n,r,o,i,c,s){const l=[0,56,128,256][t],f=l===0||Math.hypot(e.x-this.lastX,e.z-this.lastZ)>10;if(this.lastX=e.x,this.lastZ=e.z,f&&this.points.visible&&(this.info.array.fill(-100),this.info.needsUpdate=!0),this.points.visible=!f,f)return;this.points.geometry.setDrawRange(0,l),this.uniforms.time.value=o,this.uniforms.pixels.value=s,this.uniforms.cameraXZ.value.set(i,c),this.uniforms.tail.value=e.braking?1:0;const d=Math.abs(e.speed);if(!n&&e.kind==="road"||d<1.6||r<=0)return;const u=nt((d-1.6)/13)*[0,34,65,125][t];if(this.remainder+=r*u,this.remainder<1)return;const h=Math.sin(e.heading),m=Math.cos(e.heading),w=e.speed<0?-1:1;for(;this.remainder>=1;){this.remainder--;const g=this.serial++,k=this.cursor++%l,x=g%2?1:-1,y=P(g,87),S=P(g,13),A=e.kind==="grass"&&S<.52,D=x*(.81+.16*y),X=w*(1.67+S*.36),M=x*(y+.18),I=w*(S+.3);this.pos.setXYZ(k,e.x+m*D-h*X,e.y+.22,e.z+h*D+m*X),this.velocity.setXYZ(k,m*M-h*I,A?1.69+y:n?.61+y:.45+.28*y,h*M+m*I),this.info.setXYZW(k,o,A?.54:n?.55:.82+y*.49,A?2:n?1:0,.51+S*.72)}this.pos.needsUpdate=this.velocity.needsUpdate=this.info.needsUpdate=!0}}function me(a,e=0){const t=document.createElement("canvas");t.width=512,t.height=768;const n=t.getContext("2d");let r=0;const o=()=>P(r++,e*79+(a?61:97));function i(g,k,x,y,S,A){n.beginPath(),n.moveTo(g,k),n.lineTo(x,y),n.strokeStyle=A,n.lineWidth=S,n.stroke()}for(let g=0;g<18;g++)i(256,768,256,59+g*37,2+g*.74,a?"#4b3826":e?"#665242":"#a9997c");if(a)for(let g=0;g<154;g++){const k=627-g*3.93,x=g%2?1:-1,y=(.39+o()*.61)*(9+Math.pow(k/625,.9)*(e?164:218)),S=y*(o()-.2)*.49,A=y*(.15+.18*o()),D=o()*12;i(256,k,256+x*y,k+S,1.3,"#493928");for(let X=0;X<68;X++){const M=X/68,I=256+x*y*M,E=k+M*S+A*Math.sin(M*2.85)*.5,C=(o()-.13)*x*16,v=(o()-.34)*Math.min(83,(1.28-M)*y*.72),T=9+D+6*o()+7*M-v*.105;i(I,E,I+C,E+v,3.8,"hsl(129,29%,"+T+"%)");for(let b=0;b<7;b++){const z=o();i(I+C*z,E+v*z,I+C*z+(o()-.5)*17,E+v*z+(o()-.65)*17,1.63,"hsl(102,29%,"+(T+10*o())+"%)")}}}else for(let g=0;g<24;g++){const k=g%2?-1:1,x=613-g*17,y=(e?196:153)*(.37+.62*o())*Math.sin(.54+g*.106),S=Math.min(x-133,94+165*o()),A=256+y*k,D=x-S;i(256,x,A,D,3+3*o(),"#62563d");for(let X=0;X<6;X++){const M=.37+.63*o(),I=256+M*y*k,E=x-M*S,C=I+(o()-.42)*62,v=E-o()*48;i(I,E,C,v,1.9,"#51412d");const T=17+33*o(),b=32-E*.024+9*o();for(let z=0;z<8;z++){const R=T*o(),pe=o()*6.28,Ne=C+R*Math.cos(pe),ye=v+R*Math.sin(pe),Ze=b+o()*8+(v-ye)*.21;n.fillStyle="hsl("+(e?83:96)+",39%,"+(Ze-8)+"%)",n.beginPath(),n.ellipse(Ne,ye,11,13,0,0,6.29),n.fill();for(let Ue=0;Ue<41;Ue++){const Me=o()*6.28,Ge=27*Math.sqrt(o()),Be=Ge*Math.sin(Me);n.fillStyle="hsl("+(80+24*o())+",42%,"+(Ze-Be*.34+7*o())+"%)",n.beginPath(),n.ellipse(Ne+Ge*Math.cos(Me),ye+Be,1.4+o()*4.5,1.8+o()*4.5,Me,0,Math.PI*2),n.fill()}}}}for(let g=0;g<90;g++){const k=g/90,x=2*Math.PI*k,y=256+Math.cos(x)*(a?35:82)*o(),S=68+Math.sin(x)*32*o();if(!a){i(256,210,y,S,.9,"#574428");for(let A=0;A<38;A++){const D=18*o(),X=o()*Math.PI*2;n.fillStyle="hsl("+(82+o()*23)+",39%,"+(31+o()*14)+"%)",n.fillRect(y+Math.cos(X)*D,S+Math.sin(X)*D,3.8,5.4)}}}const c=new O(t);c.colorSpace=J,c.anisotropy=4;const s=new $({map:c,alphaTest:.31,side:re,emissive:593158}),l=a?9.8:e?13.5:11.2,f=a?15.7:e?11.2:14.1,d=[],u=[],h=[],m=[];for(let g=0;g<4;g++){const k=g*Math.PI/4;for(let y=0;y<4;y++){const S=y%2-.5;d.push(l*S*Math.cos(k),y<2?-.68:f,l*S*Math.sin(k)),h.push(y%2,y<2?0:1),m.push(S*1.03*Math.cos(k),.84,S*1.03*Math.sin(k))}const x=g*4;u.push(x,x+1,x+2,x+2,x+1,x+3)}const w=new se;return w.setAttribute("position",new j(d,3)),w.setAttribute("normal",new j(m,3)),w.setAttribute("uv",new j(h,2)),w.setIndex(u),s.onBeforeCompile=g=>{g.uniforms.windTime=B.windTime,g.vertexShader=`uniform float windTime;
`+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.x+=.093*uv.y*uv.y*sin(instanceMatrix[3].x*.16+windTime*.79+instanceMatrix[3].z*.094);
    `),g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)},{mat:s,geometry:w}}const be={pine:me(!0),birch:me(!1),spruce:me(!0,1),oak:me(!1,1)};for(const a of["pine","birch"]){const e=be[a],t=e.geometry.clone();t.setIndex([0,1,2,2,1,3,8,9,10,10,9,11]),be[a+"Far"]={geometry:t,mat:e.mat}}function Te(a,e){const t=document.createElement("canvas");t.width=384,t.height=192;const n=t.getContext("2d");let r=0;const o=()=>P(a?19:e?31:77,r++);for(let h=0;h<174;h++){const m=o()*384,w=(.4+o()*.6)*Math.sin(Math.PI*m/384),g=w*(a?158:134),k=(o()-.5)*(a?42:77),x=188-g;n.fillStyle="hsl("+(a?56+o()*22:64+o()*21)+",43%,"+(23+o()*30)+"%)",n.beginPath(),n.moveTo(m,192),n.quadraticCurveTo(m+k*.2,184-g*.73,m+k,x),n.lineTo(m+1+o()*1.7,192),n.fill(),w>.39&&o()<.11&&(n.strokeStyle=a?"#854c21":e?o()>.42?"#f6e5ad":"#efbb39":"#c6b96c",n.lineWidth=e?6:a?4:2.4,n.beginPath(),n.moveTo(m+k,x+4),n.lineTo(m+k*1.11,x-(e?2:11)),n.stroke())}const i=new O(t);i.colorSpace=J;const c=new $({map:i,alphaTest:.29,side:re,emissive:1119491});c.alphaToCoverage=!0,c.onBeforeCompile=h=>{h.uniforms.windTime=B.windTime,h.vertexShader=`uniform float windTime;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 plant=instanceMatrix[3].xyz;
      float breeze=sin(plant.z*.47+windTime*1.4+plant.x*.73);
      transformed.x+=.056*uv.y*breeze;
      vNormal=normalize(normalMatrix*vec3(.09*breeze,.87,.17));
    `),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)};const s=[],l=[],f=[],d=[];for(let h=0;h<2;h++){const m=h*1.57;for(let g=0;g<4;g++){const k=(g%2-.5)*(a?1.46:1.25);s.push(k*Math.cos(m),g<2?-.08:a?1.25:e?.6:.48,k*Math.sin(m)),l.push(g%2,g<2?0:1),d.push(0,1,0)}const w=4*h;f.push(w,w+1,w+2,w+2,w+1,w+3)}const u=new se;return u.setAttribute("position",new j(s,3)),u.setAttribute("normal",new j(d,3)),u.setAttribute("uv",new j(l,2)),u.setIndex(f),{mat:c,geometry:u}}function Co(){const a=new Vt(1,0),e=a.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),r=e.getY(t),o=e.getZ(t);e.setXYZ(t,n*.56+.15*r,r*.48-.1,o*.91)}return a.computeVertexNormals(),{geometry:a,mat:new $({color:9537654})}}function To(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"rgba(24,18,8,.59)"),t.addColorStop(.4,"rgba(24,18,8,.29)"),t.addColorStop(1,"rgba(24,18,8,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new ae(10,10);n.rotateX(-Math.PI/2);const r=new K({map:new O(a),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return{geometry:n,mat:r}}const ge={grass:Te(!1,!1),flower:Te(!1,!0),reed:Te(!0,!1),rock:Co(),shade:To()};class he{parts=[];add(e,t,n,r,o,i=0,c=0){e.index&&(e=e.toNonIndexed()),e.rotateZ(i),e.rotateY(c),e.translate(n,r,o);const s=e.attributes.position,l=e.attributes.normal,f=[];for(let h=0;h<s.count;h++){const m=Math.abs(l.getX(h))>Math.abs(l.getZ(h));f.push(m?s.getZ(h):s.getX(h),Math.abs(l.getY(h))>.65?s.getX(h)*1.23:s.getY(h))}e.setAttribute("uv",new j(f,2));const d=new Xe(t),u=[];for(let h=0;h<e.attributes.position.count;h++)u.push(d.r,d.g,d.b);e.setAttribute("color",new j(u,3)),this.parts.push(e)}block(e,t,n,r,o,i,c,s=0,l=0){this.add(new it(o,i,c),e,t,n,r,s,l)}trunk(e,t,n,r,o,i,c,s=6){this.add(new ne(o,i,c,s,1,!0),e,t,n,r)}build(){return tt(this.parts)}}function Je(a,e){const t=new he;t.trunk(5784374,0,3.8,0,.135,.26,8,4);const n=2;for(let r=0;r<n;r++){const o=r/n;if(a){const c=2.45-o*1.7,s=new ct(c,8,5,1,!0),l=s.attributes.position;for(let f=0;f<l.count;f++)l.getY(f)<0&&l.setY(f,l.getY(f)-P(r,f%10)*.9);s.computeVertexNormals(),t.add(s,[2113063,2639921,3429426,3956792][Math.floor(o*4)],0,2.4+o*10+8/2,0,0,r*1.23)}else{const i=new Ot(3.5,0),c=0;t.add(i,[5075243,6060330,6851636,7706170][Math.floor(o*4)],c*Math.cos(r*2.4),6.1+4.4*o,c*Math.sin(r*2.4),r,r*.8)}}return t.build()}function Pe(a){const e=new he,t=a==="church",n=a==="barn",r=t?10:n?11:8,o=t?17:n?16:12,i=t?7:n?5:4.3,c=t?16051407:n?9583664:10896434,s=16774876,l=t?3687235:n?4473666:6827808;e.block(c,0,(i-1.6)/2,0,r,i+1.6,o),e.block(7828328,0,-.32,0,r+.14,1.3,o+.14);const f=new ne(1,1,o,3);f.rotateX(-Math.PI/2),f.scale(r/1.732,r*.21,1),e.add(f,c,0,i+r*.103,0);for(const d of[-1,1]){e.block(l,d*r*.254,i+r*.15,0,r*.66,.23,o+.85,-d*.565),e.block(s,d*r/2,i-.07,0,.23,.22,o+.41);for(const u of[-1,1])e.block(s,d*r/2,i*.5,u*o/2,.27,i,.26);for(let u=-1;u<=1;u++){const h=t?2.9:1.55,m=i*.5,w=u*o*.31;if(n&&u===0){e.block(5254692,d*(r*.5+.1),2,0,.21,4,4.6);continue}e.block(s,d*(r*.5+.05),m,w,.17,h+.27,1.51),e.block(3493978,d*(r*.5+.12),m,w,.08,h,1.18),e.block(s,d*(r*.5+.17),m,w,.044,.061,1.2),e.block(s,d*(r*.5+.17),m,w,.044,h,.057)}e.block(s,0,i*.53,d*o*.5,1.7,1.8,.22),e.block(3953505,0,i*.53,d*(o*.5+.12),1.42,1.5,.08)}if(t){e.block(c,0,7.5,-8,5,16,5),e.trunk(l,0,20,-8,.1,4.17,9,4),e.block(l,0,24.8,-8,.14,2,.14),e.block(l,0,25,-8,1.08,.14,.14);for(const d of[-1,1])e.block(2698282,d*2.51,13.2,-8,.1,2.5,1.25)}else n||e.block(6965309,.8,i+2.6,-2,.78,2.6,.84);return e.build()}function Po(){const a=new he;a.trunk(15068652,0,23,0,1.15,2.2,47,10),a.block(16447982,0,47,0,3,3,5);for(let e=0;e<3;e++){const t=2*Math.PI*e/3+.33;a.block(14804968,-Math.sin(t)*13,47+Math.cos(t)*13,3,1.43,26,.42,t)}return a.build()}function Io(){const a=new he;return a.block(16316646,0,.36,0,.115,1.3,.09),a.block(2435368,0,.84,0,.122,.22,.1),a.block(16762442,0,.845,0,.075,.09,.11),a.build()}function Ro(){const a=new he;for(let e=0;e<7;e++){const t=new ct(.032,.19+P(0,e)*.32,3,1,!0);a.add(t,e%2?10724433:9345342,P(3,e)-.5,.13,P(2,e)-.5,P(4,e)-.5,e)}return a.build()}const Do={pineFar:Je(!0),birchFar:Je(!1),home:Pe("home"),barn:Pe("barn"),church:Pe("church"),mill:Po(),post:Io(),grass:Ro()},Ao=fo(),Xo=[qe(!1),qe(!0)],jo=new $({vertexColors:!0,side:re}),Eo=ho(),et=new $({color:11974833}),ht=[];for(let a=0;a<Z;a++)for(let e=0;e<Z;e++){const t=a*(Z+1)+e;ht.push(t,t+Z+1,t+1,t+1,t+Z+1,t+Z+2)}function Fo(a){const e=new se,t=[];for(let r=0;r<a.vertices.length;r+=3){const o=ft(a.i*Y+(r/3%(Z+1)-Z/2)*Y/Z,a.j*Y+(Math.floor(r/3/(Z+1))-Z/2)*Y/Z);t.push(o.d-o.width,0)}e.setAttribute("position",new de(a.vertices,3)),e.setAttribute("color",new de(a.colors,3)),e.setAttribute("uv",new j(t,2)),e.setIndex(ht),e.computeVertexNormals();const n=new L(e,Ao);return n.receiveShadow=!0,n}function No(a,e,t,n){const r=e.i*Y,o=e.j*Y,i=[];if(t)for(let s=0;s<e.vertices.length;s+=3){const l=e.vertices[s]+r,f=e.vertices[s+1],d=e.vertices[s+2]+o,u=P(s,e.i,e.j+34);if(f>-.13&&f<.85&&u<.37+.08*n)for(let h=0;h<3+n;h++){const m=P(s,h)*2-1;e.props.push({x:l+2*m,y:f-.09,z:d+P(s,h,47)-.5,angle:u*21+h,s:.65+u*1.3,k:u<.18?"rock":"reed"})}else if(f>1&&u<.033*(n+1)){const{u:h,v:m}=Wt(l,d),w=ft(h,m);w.d>w.width+2&&e.props.push({x:l,y:f,z:d,angle:u*47,s:.76+u*3,k:u<.029?"flower":"grass"})}}function c(s,l,f,d,u,h=!1){const m=h?2.55:u?2.75:4.45,w=[],g=[],k=[],x=[],y=(M,I,E)=>{const C=s?l+I:M,v=s?M:l+I,{x:T,z:b}=We(C,v);return[T-r,Le(C,v)+E,b-o]},S=s?.109:h?.074:.082,A=s?960:640;for(let M=f;M<d;M+=2){const I=Math.abs(M+1-Math.round((M+1)/A)*A)<(s?5:6),E=Oe(s?l:M,s?M:l)<1.07;for(const C of[-1,1]){const v=y(M,C*m,S),T=y(M+2,C*m,S);if(E&&!I){for(const b of[.48,.87]){const z=[v[0],v[1]+b,v[2]],R=[T[0],T[1]+b,T[2]];i.push(...z,...R,v[0],z[1]+.1,v[2],v[0],z[1]+.1,v[2],...R,T[0],R[1]+.1,T[2])}if(M%16===0){const b=y(M+2,C*m,S-.4),z=y(M,C*m,S-.4),R=Math.max(2,z[1]+1);i.push(...z,...b,z[0],z[1]-R,z[2],z[0],z[1]-R,z[2],...b,b[0],b[1]-R,b[2])}if(i.push(...v,...T,v[0],v[1]-.45,v[2],v[0],v[1]-.45,v[2],...T,T[0],T[1]-.45,T[2]),M%6===0){const b=y(M+.14,C*m,S);i.push(...v,...b,v[0],v[1]+1,v[2],...b,b[0],b[1]+1,b[2],v[0],v[1]+1,v[2])}}if(!u&&!I&&M%32===0){const[b,z,R]=y(M,C*(m+.6),0);e.props.push({x:b+r,y:z,z:R+o,k:"post",angle:s?0:1.57,s:1})}if(t&&!E&&!I)for(let b=0;b<2+n*2;b++){const[z,R,pe]=y(M+P(b,M)*2,C*(m+.44+P(l+b,M)*2.47),.004);e.props.push({x:z+r,y:R,z:pe+o,k:P(b,M,7)<.095?"flower":"grass",angle:b*1.8,s:.53+P(M,b)*.8})}}if(!E&&!I)for(const C of[-1,1]){const v=w.length/3;for(const T of[M,M+2])for(const b of[0,.48])w.push(...y(T,C*(m+b),b?-.016:S)),g.push(.5+C*(.5+b*.08),(T-Math.floor(f/120)*120)/12),k.push(0);s===(C===1)?x.push(v,v+2,v+1,v+2,v+3,v+1):x.push(v,v+1,v+2,v+2,v+1,v+3)}for(const C of[0,1]){const v=C?m:0,T=C?0:-m,b=w.length/3;for(const z of[M,M+2])for(const R of[T,v])w.push(...y(z,R,S+(R===0?.025:0))),g.push(R/(2*m)+.5,(z-Math.floor(f/120)*120)/12),k.push(I?0:1);s?x.push(b,b+2,b+1,b+2,b+3,b+1):x.push(b,b+1,b+2,b+2,b+1,b+3)}}const D=new se;D.setAttribute("position",new j(w,3)),D.setAttribute("uv",new j(g,2)),D.setAttribute("painted",new j(k,1)),D.setIndex(x),D.computeVertexNormals();const X=new L(D,Xo[+u]);X.receiveShadow=!0,a.add(X)}if(e.i%2===0&&c(!0,r,o-160,o+160,e.i%4!==0),e.j%3===0&&c(!1,o,r-160,r+160,e.j%6!==0),(e.j-1)%3===0)for(let s=Math.floor((r-188)/640)*640;s<=r+188;s+=640){const l=vt(s,o),f=s+l*188,d=Math.max(r-160,Math.min(s,f)),u=Math.min(r+160,Math.max(s,f));if(d<u&&c(!1,o,d,u,!0,!0),f>=r-160&&f<r+160){bt(a,e,f,o,l);const h=f+l*14,m=o+10;Oe(h,m)>1&&e.props.push({...We(h,m),y:Le(h,m),angle:0,k:"home",s:.62})}}if(i.length){const s=new se;s.setAttribute("position",new j(i,3)),s.computeVertexNormals(),et.side=re,a.add(new L(s,et))}}class Go{constructor(e,t,n){this.d=e,this.close=t,this.plants=n,this.group.add(Fo(e)),No(this.group,e,t,n),t&&gt(this.group,e);const r={};for(const i of e.props){const c=i.k==="pine"||i.k==="birch",s=P(Math.floor(i.x),Math.floor(i.z),652);if(c&&s>[.5,.75,.9,.98,1][n])continue;let l=i.k;c&&(t?P(Math.floor(i.x),Math.ceil(i.z))>.52&&(l=l==="pine"?"spruce":"oak"):l+="Far"),(r[l]??=[]).push(i),!c&&!ge[i.k]&&i.k!=="post"&&this.blocks.push(i),t&&(c||i.k==="home"||i.k==="church"||i.k==="barn")&&(r.shade??=[]).push({...i,y:i.y+.12,s:i.s*(c?1.06:2.33)})}const o=new Lt;for(const[i,c]of Object.entries(r)){const s=new Ve(ge[i]?.geometry??be[i]?.geometry??Do[i],ge[i]?.mat??be[i]?.mat??(["home","barn","church"].includes(i)?Eo:jo),c.length);s.castShadow=t&&!ge[i],s.receiveShadow=t&&i!=="shade",c.forEach((l,f)=>{o.position.set(l.x-e.i*Y,l.y,l.z-e.j*Y),o.rotation.y=l.angle,o.scale.setScalar(l.s),o.updateMatrix(),s.setMatrixAt(f,o.matrix);const d=.76+.31*P(f,e.i,e.j);s.setColorAt(f,new Xe(d,d,d*.965))}),this.group.add(s)}}group=new V;blocks=[];dispose(){this.group.removeFromParent();for(const e of this.group.children)e instanceof Ve?e.dispose():e instanceof L&&e.geometry.dispose()}}const Q=new lt,xe=new xo(Q),we=Mo(Q),Fe=new So(Q,we),pt=new _o,ut=new zo(Q);async function Bo(a){await dt(a.textures)}function Vo(a,e){xe.glow=e.glow,lo(e),we.apply(a,e),Fe.apply(e),dt(e.textures)}function Oo(a){xe.reflect(a,Q,0,0),pt.release(),Fe.release(),Q.traverse(e=>{e instanceof rt&&(e.shadow.map?.dispose(),e.shadow.map=null)}),ut.clear()}function Lo(a,e,t,n,r,o,i,c){B.originXZ.value.set(r,o),B.windTime.value=i,B.vehicleXZ.value.set(t.x,t.z),B.vehicleDir.value.set(Math.sin(t.heading),-Math.cos(t.heading)),B.braking.value=+t.braking,we.tick(e,i,r,o),Fe.tick(a,xe.root,t.x,t.z,i),ut.update(t,n.particles,n.light===2,c,i,r,o,a.domElement.height),xe.reflect(a,Q,i,n.reflection),pt.draw(a,Q,e,we.sun,n.post)}export{Go as Chunk,Vo as apply,Lo as draw,Oo as park,Bo as prepare,Q as scene,xe as vehicle};
