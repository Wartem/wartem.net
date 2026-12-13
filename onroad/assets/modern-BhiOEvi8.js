import{a as Dt,b as It,c as Rt,R as At,l as Nt,w as Ft,r as jt,S as Et}from"./screen-KbS7wNkk.js";import{Q as se,M as me,D as ve,V as de,a2 as Lt,R as Ge,a3 as Ut,S as ie,a4 as Xt,t as gt,N as Re,a5 as Wt,G as J,a6 as Zt,a7 as qt,a8 as Bt,A as Ot,E as st,H as nt,J as vt,K as ne,P as he,c as $e,F as Z,a9 as Gt,C as re,aa as xt,B as pe,e as Vt,b as _e,n as ee,m as Ht,ab as Yt,ac as Kt,u as $t,ad as Qt,ae as Jt,U as eo,W as Pe,X as to,Y as bt,Z as oo,a0 as ao,h as N,af as so,_ as no,v as io,i as De,ag as it,a1 as ro,$ as wt,ah as lo,ai as co,aj as fo,O as yt,ak as ho,l as Ve,al as po,o as Me,am as Ee,an as uo,ao as mo,ap as go,aq as Mt,ar as ue,as as vo,y as fe,I as xo,at as bo,T as $,f as wo,g as yo,j as rt,k as Mo,au as ko,av as So,L as zo,aw as He,z as O,p as _o,q as Le,w as Ue,r as Co,s as To,x as Po}from"./index-Bxn-Xlt2.js";/*! The MIT License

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
 */const Do="/onroad/assets/day-C9Oyk-u8.webp",Io="/onroad/assets/evening-C_5VqRbF.webp",Ro="/onroad/assets/field-Bl6Q_aF-.webp",Ao="/onroad/assets/gravel-surface-DC_427Tt.webp",No="/onroad/assets/gravel-NNrFvSqI.webp",Fo="/onroad/assets/ground-surface-frQ0Evfx.webp",jo="/onroad/assets/ground-L7kQiwxS.webp",Eo="/onroad/assets/planks-Ns9e408-.webp",Lo="/onroad/assets/road-surface-C_59eR8l.webp",Uo="/onroad/assets/road-CRE9nKNR.webp",Xo="/onroad/assets/stones-gXYDPuua.webp",Wo=Object.assign({"./art/day.webp":Do,"./art/evening.webp":Io,"./art/field.webp":Ro,"./art/gravel-surface.webp":Ao,"./art/gravel.webp":No,"./art/ground-surface.webp":Fo,"./art/ground.webp":jo,"./art/planks.webp":Eo,"./art/road-surface.webp":Lo,"./art/road.webp":Uo,"./art/stones.webp":Xo}),Zo=["road","gravel","ground"],Ye=["day","evening","road","gravel","ground","field","planks","stones","road-surface","gravel-surface","ground-surface"];function qo(a){const e=a.endsWith("-surface")?[128,128,212]:a==="road"?[102,102,105]:a==="field"?[78,87,42]:[161,141,109],t=new gt(new Uint8Array([...e,255]),1,1);return a.endsWith("-surface")||(t.colorSpace=ie),t.needsUpdate=!0,t}const K=Object.fromEntries(Ye.map(a=>[a,{value:qo(a)}]));let Xe=0,lt=-1;const Bo={road:4096,field:2048,gravel:2048};async function kt(a){if(a===lt)return;lt=a;const e=++Xe,t=Xt[a],s=async i=>{const o=i==="day"||i==="evening",n=K[i],l=o?Math.min(t*2,4096):Math.min(t,Bo[i]??1024);if(n.value.image?.width!==l)try{const c=await fetch(Wo["./art/"+i+".webp"]);if(!c.ok)throw Error(String(c.status));const h=await c.blob(),r=await createImageBitmap(h,{resizeWidth:l,resizeHeight:o?l/4:l,resizeQuality:"high",imageOrientation:"flipY",colorSpaceConversion:"none"});if(e!==Xe){r.close();return}const p=new Lt(r);p.wrapS=Ge,p.wrapT=o?Ut:Ge,i.endsWith("-surface")||(p.colorSpace=ie),p.anisotropy=[2,4,8,8][a],p.needsUpdate=!0;const g=n.value;n.value=p,g.dispose(),g.image instanceof ImageBitmap&&g.image.close()}catch(c){console.warn("Material missing",i,c)}};for(let i=0;i<Ye.length&&e===Xe;i+=3)await Promise.all(Ye.slice(i,i+3).map(s))}const oe={dayTex:K.day,eveningTex:K.evening,sunDir:{value:new de},evening:{value:1},rainy:{value:0},elapsed:{value:0}},Qe=`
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
  #ifdef LAKE
  // Filter the sky over a rough reflection lobe. Adjacent wave normals
  // can point in very different directions, even with a stationary eye.
  float lod=log2(float(textureSize(dayTex,0).x)) - 8.3;
  vec3 c=evening>.5?textureLod(eveningTex,uv,lod).rgb:textureLod(dayTex,uv,lod).rgb;
  #else
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 c=evening>.5?textureGrad(eveningTex,uv,dx,dy).rgb:textureGrad(dayTex,uv,dx,dy).rgb;
  #endif
  c=mix(c,vec3(.27,.32,.38)*(.43+dot(c,vec3(.19,.62,.19))),rainy*.86);
  return c*mix(vec3(.94,1.,1.06),vec3(1.13,.97,.86),evening);
}
`,j={originXZ:{value:new se},wet:{value:0},gust:{value:0},rainHits:{value:0},beads:{value:0},windTime:{value:0},fine:{value:1},asphaltTex:K.road,stoneTex:K.stones,grassTex:K.field,soilTex:K.ground,soilNR:K["ground-surface"],woodTex:K.planks,vehicleXZ:{value:new se},vehicleDir:{value:new se},braking:{value:0},contact:{value:0}};function Oo(a){j.fine.value=+(a.textures!==0)}const St=`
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
`,Go=`
uniform sampler2D stoneTex;
uniform vec2 vehicleXZ,vehicleDir;
uniform float contact;
// Distance from the underbody in the horizontal car frame. Evaluate on
// the receiving triangles so the crown, shoulder and slopes cannot clip it.
float contactLight(float lateral,float longitudinal){
  vec2 edge=max(vec2(lateral,abs(longitudinal))-vec2(.60,1.66),vec2(0.));
  float fade=smoothstep(0.,1.,length(edge/vec2(.84,1.18)));
  return 1.-contact*.72*(1.-fade);
}

vec3 aggregateBed(vec3 rock,float mottling,float wetness){
  vec3 tone=mix(vec3(.40,.30,.21),vec3(.65,.54,.42),mottling);
  return (rock*.25+tone*rock.r+vec3(.012,.009,.006))*(1.-.32*wetness);
}
`;function Ae(a,e=!1){Object.assign(a.uniforms,j),a.vertexShader=`varying vec3 absolute; varying vec2 coord; uniform vec2 originXZ;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 pos=vec4(position,1.);
    #ifdef USE_INSTANCING
      pos=instanceMatrix*pos;
    #endif
    absolute=(modelMatrix*pos).xyz+vec3(originXZ.x,0.,originXZ.y);
    coord=uv;
  `),a.fragmentShader=`varying vec3 absolute; varying vec2 coord; uniform float wet,fine;
  `+St+(e?Go:"")+a.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
      float distanceHaze=length(absolute-(cameraPosition+vec3(originXZ.x,0.,originXZ.y)))*fogDensity;
      float lowMist=exp(-max(0.,absolute.y)*.092);
      float depthFog=1.-exp(-distanceHaze*distanceHaze*(.85+.68*lowMist));
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,depthFog);
    #endif
  `),a.fragmentShader=`uniform vec2 originXZ;
`+a.fragmentShader}function ct(a){const e=new Re({roughness:.82,metalness:0}),t=Zo[a?1:0];return e.customProgramCacheKey=()=>t,e.onBeforeCompile=s=>{Ae(s,!0),Object.assign(s.uniforms,{aggregate:K[t],packedNR:K[a?"gravel-surface":"road-surface"]}),s.vertexShader=`attribute float painted;varying float markings;
`+s.vertexShader.replace("coord=uv;","coord=uv; markings=painted;"),s.fragmentShader=`
      varying float markings;
      uniform sampler2D aggregate,packedNR;
      uniform float braking,rainHits,windTime;
    `+s.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=absolute.xz;
      vec2 st=p/${a?"5.8":"15.3"};
      vec3 albedo=texture2D(aggregate,st).rgb;
      vec3 detail=texture2D(packedNR,st).rgb;
      float island=variation(p*.106);
      float coarse=variation(p*.64);
      float patchTone=variation(p*.031);
      float x=abs(coord.x-.5);
      float edge=(x-.5)*${a?"5.5":"8.9"};
      float apron=smoothstep(${a?"-.47,.21":"-.26,.12"},edge+.22*(coarse-.5));
      float path=1.-smoothstep(.028,.075,abs(abs(x-.25)-.097)+.025*(coarse-.5));
      vec3 chips=texture2D(stoneTex,p*.38).rgb;
      float dirt=chips.r;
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
        float fissure=abs(variation(p*.69+island*.43)-.51);
        float wear=(1.-smoothstep(.002,.016,fissure))*smoothstep(.56,.77,coarse)*(1.-smoothstep(.04,.31,fwidth(p.y)));
        albedo*=1.-.41*wear;
        paint*=1.-.58*wear;
        albedo=mix(albedo,vec3(.79,.76,.64),paint);
      `}
      float broken=variation(vec2(p.x*3.3,p.y*1.7));
      float puddles=smoothstep(.41,.70,coarse*.25+island*.52+.092*path+.11*detail.b+.13*broken);
      float damp=wet*(.31+.64*puddles)*(1.-paint*.7);
      vec3 bed=aggregateBed(chips,coarse,wet);
      vec2 grainUV=p*1.72;
      vec2 dx=dFdx(grainUV),dy=dFdy(grainUV);
      // Even at maximum scatter the smoothstep is zero inside this point.
      if(fine>0.&&edge>-1.32){
        float small=textureGrad(stoneTex,grainUV,dx,dy).g;
        float scatter=.68*(small-dirt)+.18*(broken-.5);
        apron=smoothstep(${a?"-.42,.13":"-.22,.08"},edge+.24*(coarse-.5)+scatter);
        bed*=clamp(.65+2.35*small,.65,1.66);
      }
      ${a?`
        // Carry the road's sand colour through the loose gravel.
        bed=mix(bed,albedo*(1.-.32*wet),.39*(1.-smoothstep(.0,.56,edge)));
      `:""}
      diffuseColor.rgb=mix(albedo*(1.-.56*damp),bed,apron*(1.-paint));
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=mix(clamp(.41+detail.b*.52-.065*path,.55,.95),.137,damp);
    `).replace("#include <normal_fragment_maps>",`
      vec2 bump=(detail.rg-.5)*${a?"1.25":"1.0"}*(1.-.9*damp)*fine;
      normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
    `).replace("#include <opaque_fragment>",`
      vec2 rel=p-vehicleXZ;
      float rear=dot(rel,-vehicleDir);
      float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
      outgoingLight*=contactLight(lateral,rear);
      if(rainHits>.01&&dot(rel,rel)<410.){
        vec2 cell=p*3.1;
        float id=dot(floor(cell),vec2(35.64,72.91));
        vec3 noise=fract(sin(vec3(id,id*1.41,id*3.4))*438.4);
        float age=fract(windTime*2.7+noise.z);
        float r=length(fract(cell)-.24-noise.xy*.52);
        float splash=1.-smoothstep(.0,.06,abs(r-.21*age));
        outgoingLight+=vec3(.23,.26,.29)*rainHits*splash*pow(1.-age,2.)*(.25+puddles)*(1.-smoothstep(25.,225.,dot(rel,rel)));
      }
      // Keep the wet reflections of the tail lights above the shadow.
      float gleam=exp(-pow(abs(lateral-.72)*4.,2.)-max(0.,rear-2.)*.88)*smoothstep(1.9,2.55,rear);
      outgoingLight+=vec3(.6,.026,.008)*gleam*wet*(.17+.83*braking)*(.3+puddles);
      #include <opaque_fragment>
    `)},e}const zt=`
  if(absolute.y<0.){
    vec3 eye=cameraPosition+vec3(originXZ.x,0.,originXZ.y)-absolute;
    float path=-absolute.y/max(.21,normalize(eye).y);
    outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,exp(-vec3(3.2,1.78,1.51)*path));
  }
`;function Vo(){const a=new Re({color:9670278,roughness:.89});return a.onBeforeCompile=e=>{Ae(e),e.fragmentShader=`uniform sampler2D stoneTex,soilNR;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 face=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
        vec3 weight=face*face;
        vec3 p=absolute*1.28;
        // Project the same mineral grain onto the sides and crown.
        float grit=dot(weight,vec3(texture2D(stoneTex,p.yz).g,
          texture2D(stoneTex,p.xz).g,texture2D(stoneTex,p.xy).g));
        float veins=variation(p.xz*4.+p.y*vec2(2.,-7.));
        vec2 relief=texture2D(soilNR,p.xz*.7+p.y*.46).rg-.5;
        float damp=max(.52*wet,1.-smoothstep(.01,.17,absolute.y+.055*(veins-.5)));
        diffuseColor.rgb*=clamp(.46+1.86*grit+.36*veins,.44,1.58)*(1.-.49*damp);
        diffuseColor.rgb*=.72+.28*face.y;
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.88,.5,damp);
      `).replace("#include <normal_fragment_maps>",`
        normal=normalize(normal+mat3(viewMatrix)*vec3(relief.x,0.,relief.y)*.86);
      `).replace("#include <opaque_fragment>",zt+`
#include <opaque_fragment>`)},a}function Ho(){const a=new me({vertexColors:!0});return a.onBeforeCompile=e=>{Ae(e,!0),e.vertexShader=`varying vec3 fieldMasks;
`+St+e.vertexShader.replace("coord=uv;",`
      coord=uv;
      vec2 plot=absolute.xz;
      fieldMasks=vec3(variation(plot/81.),variation(plot*.029),variation(plot*.009));
    `),e.fragmentShader=`uniform float windTime;varying vec3 fieldMasks;uniform sampler2D grassTex,soilTex,soilNR;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p=absolute.xz;
        float field=fieldMasks.x;
        float clumps=variation(p/2.5);
        float bands=fieldMasks.y+.27*variation(p*.088);
        float slope=1.-smoothstep(.80,.993,abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
        // Warp the long repeats, then cross the grain with a rotated layer.
        vec2 drift=vec2(field,bands)*4.2;
        vec3 meadow=texture2D(grassTex,(p+drift)/19.).rgb;
        vec3 dry=texture2D(soilTex,(p.yx-drift)/28.).rgb;
        vec3 stone=texture2D(stoneTex,p*.38).rgb;
        float grain=texture2D(grassTex,mat2(.8,.6,-.6,.8)*p/4.7).g;
        float straw=smoothstep(.35,.85,.39*field+.42*bands+.28*clumps+.37*grain);
        vec3 soil=mix(meadow*vec3(3.2,3.8,5.6),dry*vec3(2.05,2.5,2.5),straw);
        float crop=.5+.5*sin(p.x*.9+p.y*.41+sin(p.x*.06));
        vec3 color=diffuseColor.rgb*(.42+.92*soil)*(.81+grain*1.6+.15*clumps);
        color*=mix(.91,1.15,field)*(1.-.14*wet);
        color+=smoothstep(.3,.48,diffuseColor.r)*crop*vec3(.068,.045,.009);
        color*=mix(vec3(.72,.86,.84),vec3(1.23,1.06,.87),straw);
        color*=vec3(.84,.96,1.17)*mix(.85,1.04,smoothstep(.25,.5,fieldMasks.z));
        float shore=1.-smoothstep(.38,2.2,absolute.y+clumps*.9);
        float exposed=smoothstep(.47,.86,.32*bands+.44*clumps+.43*slope+.4*dry.r);
        vec3 earth=dry*vec3(.9,.70,.47)*(1.-.34*wet);
        color=mix(color,earth,.58*exposed);
        color=mix(color,stone*vec3(.93,.85,.66),max(slope*.83,shore));

        vec3 soilSurface=texture2D(soilNR,p/7.).rgb;
        float d=coord.x;
        float flecks=0.;
        vec3 bed=aggregateBed(stone,clumps,wet);
        if(fine>0.){
          float small=texture2D(stoneTex,p*1.72).g;
          // Use the surface map for both relief and fine colour contrast.
          flecks=clamp((small-stone.g)*1.7+(soilSurface.r-soilSurface.g)*.57,-.52,.62);
          color*=1.+flecks*.67;
          bed*=clamp(.65+2.35*small,.65,1.66);
        }
        // Raised dry lip, weathered earth and a greener, damp ditch bottom.
        float margin=d+.95*(clumps-.5)+.6*flecks+.7*(grain-.15);
        float bank=smoothstep(.86,1.94,margin)*(1.-smoothstep(2.18,4.2,margin));
        color*=mix(vec3(1.),vec3(.57,.74,.66),bank*(.7+.3*clumps));
        color=mix(color,earth,.68*(1.-smoothstep(.54,2.07,margin)));
        float shoulder=1.-smoothstep(.35,1.27,margin);
        vec3 cliff=texture2D(stoneTex,vec2(p.x+p.y*.63,absolute.y)*.083).rgb;
        color=mix(color,cliff*vec3(1.08,1.03,1.),slope*.74);
        float drySand=smoothstep(.57,.84,diffuseColor.r)*smoothstep(.38,.53,diffuseColor.g);
        color=mix(color,vec3(.78,.48,.21)*(.97+.04*sin(p.x*3.+bands*18.)+.11*clumps),drySand);
        float snow=smoothstep(.46,.79,diffuseColor.b);
        float rust=smoothstep(.14,.36,diffuseColor.r-diffuseColor.g);
        color=mix(color,vec3(.52,.159,.059)*(.74+.55*stone.r+.11*sin(absolute.y*1.9)),rust*slope);
        color=mix(color,vec3(.81,.88,.97)*(.8+.24*grain+.1*clumps),snow*(1.-.65*slope));
        float wave=sin(p.x*1.3+p.y*.77+clumps*4.-windTime*1.5);
        float foam=(1.-smoothstep(.01,.13+min(.3,fwidth(absolute.y)),abs(absolute.y-.055-.042*wave)));
        color=mix(color,vec3(.64,.73,.68),foam*.39*(1.-smoothstep(.12,1.2,fwidth(p.x))));
        diffuseColor.rgb=mix(color,bed,shoulder*(1.-shore));
        float damp=1.-smoothstep(.015,.23,absolute.y+.095*(clumps-.5)+.055*flecks);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.46,.51,.55),damp);
      `).replace("#include <normal_fragment_maps>",`
        vec2 bumps=soilSurface.rg-.5;
        normal=normalize(normal+mat3(viewMatrix)*vec3(bumps.x,0.,bumps.y)*fine*.84);
      `).replace("#include <opaque_fragment>",`
        ${zt}
        vec2 rel=absolute.xz-vehicleXZ;
        if(contact>0. && dot(rel,rel)<12.){
          float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
          outgoingLight*=contactLight(lateral,dot(rel,vehicleDir));
        }
        #include <opaque_fragment>
      `)},a}function Yo(){const a=new me({vertexColors:!0,side:ve});return a.onBeforeCompile=e=>{Ae(e),e.fragmentShader=`uniform sampler2D woodTex;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 c=diffuseColor.rgb;
      if(c.r>.08&&c.r>c.g*1.85){
        bool roof=c.r<.19;
        vec2 local=coord;
        vec3 boards=texture2D(woodTex,local.yx*.38).rgb;
        if(!roof){
          float seam=abs(fract(local.x*5.)-.5);
          float panel=(1.-smoothstep(.02,.08,seam))*(1.-smoothstep(.02,.16,fwidth(local.x)));
          float aging=variation(absolute.xz*.19+absolute.y*.15);
          diffuseColor.rgb*=mix(vec3(.54),vec3(1.58),boards.rrr*2.2)*(.82+.34*aging-.34*panel);
        }
        else{
          vec2 row=local*vec2(4.,3.);
          float tile=sin(row.x*6.283)*.13+.92;
          float width=min(.48,max(fwidth(row.x),fwidth(row.y)));
          tile*=.76+.24*smoothstep(.01,.17+width,fract(row.y));
          diffuseColor.rgb*=mix(1.35,tile*(1.+boards.r*4.),1.-smoothstep(.3,.95,width*2.));
        }
      }
      if(c.b>c.r*1.65){
        vec3 view=normalize(vViewPosition);
        vec2 recess=fract(coord*.79+view.xy*.15);
        float curtain=smoothstep(.26,.46,abs(recess.x-.5));
        float glare=pow(1.-abs(dot(normalize(vNormal),view)),3.);
        diffuseColor.rgb=mix(c*.58,vec3(.13,.16,.17),curtain*.62)+vec3(.08,.14,.21)*(.24+glare);
      }
    `)},a}const xe=(a,e=.1,t=.53)=>new Re({color:a,metalness:e,roughness:t}),Y=new Yt({color:1992074,metalness:.42,roughness:.29,clearcoat:.76,clearcoatRoughness:.18,envMapIntensity:1.75}),X=xe(11647674,.79,.24),ge=xe(1448735),P=xe(1053721),ye=xe(2633267),ce=xe(2507346,.35,.17);ce.envMapIntensity=2.28;ce.onBeforeCompile=a=>{Object.assign(a.uniforms,oe),a.fragmentShader=Qe+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float shape=smoothstep(.04,.7,R.y);
    R.y=abs(R.y)*.48;
    vec3 pane=cloudsAt(normalize(R));
    outgoingLight+=mix(vec3(.006,.011,.013),pane*vec3(.095,.145,.19),shape);
    #include <opaque_fragment>
  `)};const ft=new ne({color:16723475}),te=xe(6121581,.7,.38);function Ke(a){const e=new Map;for(const t of a.children)if(t instanceof ee&&!t.material.transparent){const s=e.get(t.material)??[];s.push(t),e.set(t.material,s)}for(const[t,s]of e){if(s.length<2)continue;const i=s.map(o=>{o.updateMatrix();const n=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return(!t.hasOwnProperty("map")||!t.map)&&n.deleteAttribute("uv"),n.applyMatrix4(o.matrix),o.removeFromParent(),o.geometry.dispose(),n});q(a,Ht(i),t,0,0,0),i.forEach(o=>o.dispose())}}function Ko(a){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),s=t.createRadialGradient(128,128,30,128,128,125);s.addColorStop(0,"#1d282c"),s.addColorStop(1,"#0b1115"),t.fillStyle=s,t.fillRect(0,0,256,256),t.textAlign="center",t.textBaseline="middle",t.font="bold 17px sans-serif";for(let o=0;o<7;o++){const n=4.62*(o/6-.5);t.fillStyle=o>4&&!a?"#ee713a":"#dfeff6",t.fillText(String(a?o*30:o),128+82*Math.sin(n),128-82*Math.cos(n))}t.font="15px sans-serif",t.fillStyle="#cadfd8",t.fillText(a?"km/h":"× 1000",128,180);const i=new re(e);return i.colorSpace=ie,new ne({map:i,toneMapped:!1})}function $o(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"#ffffff"),t.addColorStop(.3,"rgba(255,244,227,.31)"),t.addColorStop(1,"rgba(255,246,236,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new re(a)}const Qo=$o();Y.onBeforeCompile=a=>{a.uniforms.beads=j.beads,a.fragmentShader=`varying vec3 coatP; uniform float beads;
`+a.fragmentShader,a.vertexShader=`varying vec3 coatP;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coatP=position;`),Object.assign(a.uniforms,oe),a.fragmentShader=Qe+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float falloff=smoothstep(.045,.18,R.y);
    vec3 coat=cloudsAt(R);
    vec2 grid=(coatP.xz+coatP.y*vec2(.51,.89))*112.;
    float spread=length(fwidth(grid));
    if(beads>.01&&spread<1.){
      float pattern=fract(sin(dot(floor(grid),vec2(17.37,58.52)))*4375.3);
      float bead=length(fract(grid)-.5-.42*(vec2(pattern,fract(pattern*7.))-.5));
      outgoingLight+=beads*(1.-smoothstep(.0,.21,bead))*(1.-spread)*pattern*.52;
    }
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
    outgoingLight+=coat*vec3(.105,.155,.20)*falloff*(.83+.94*edge);
    #include <opaque_fragment>
  `)};const we=new Re({color:11210769,emissive:16718345,emissiveIntensity:.32}),We=new ne({color:16776421}),Jo=new ne({color:16734255});function q(a,e,t,s,i,o){const n=new ee(e,t);return n.position.set(s,i,o),a.add(n),n.castShadow=!0,n.receiveShadow=!0,n}function x(a,e,t,s,i,o,n,l,c=0){return q(a,c?new At(o,n,l,2,c):new Vt(o,n,l),e,t,s,i)}function ae(a,e,t,s,i,o,n){return q(a,new vt(o,n,10,40),e,t,s,i)}function ea(a,e,t,s,i,o,n){const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle="#eff2eb",c.fillRect(0,0,512,128),c.fillStyle="#275088",c.fillRect(0,0,47,128),c.fillStyle="white",c.font="36px sans-serif",c.fillText("S",12,104),c.fillStyle="#172027",c.font="bold 110px monospace",c.textAlign="center",c.fillText(e,275,103);const h=new re(l);h.colorSpace=ie,q(a,new he(t,s),new me({map:h}),i,o,n)}function Ze(a,e,t){const s=[],i=[];t.forEach(([n,l,c,h,r],p)=>{for(const[g,u]of[[-c,l],[-c,l+.11],[-r-.035,h-.04],[-r+.05,h],[0,h+.016],[r-.05,h],[r+.035,h-.04],[c,l+.11],[c,l]])s.push(g,u,n);if(p>0)for(let g=0;g<8;g++){const u=(p-1)*9+g;i.push(u,u+9,u+1,u+1,u+9,u+10)}});for(let n=1;n<8;n++){const l=9*(t.length-1);i.push(0,n,n+1,l,l+n+1,l+n)}const o=new pe;o.setAttribute("position",new Z(s,3)),o.setIndex(i),o.computeVertexNormals(),e.side=ve,q(a,o,e,0,0,0)}function ta(){const a=new J;q(a,new _e(.351,.351,.238,40),ge,0,0,0).rotation.z=Math.PI/2;for(const e of[-1,1]){for(const t of[-.062,0,.062])e>0&&(ae(a,P,t,0,0,.351,.004).rotation.y=Math.PI/2);ae(a,ge,e*.101,0,0,.298,.05).rotation.y=Math.PI/2,ae(a,X,e*.127,0,0,.219,.013).rotation.y=Math.PI/2,q(a,new _e(.18,.18,.022,24),ye,e*.119,0,0).rotation.z=Math.PI/2;for(let t=0;t<8;t++){const s=t*Math.PI/4;x(a,X,e*.138,.117*Math.sin(s),.117*Math.cos(s),.019,.037,.19).rotation.x=-s}ae(a,te,e*.13,0,0,.187,.009).rotation.y=Math.PI/2;for(let t=0;t<5;t++){const s=t*Math.PI*.4;q(a,new _e(.009,.009,.012,6),P,e*.162,.035*Math.cos(s),.035*Math.sin(s)).rotation.z=Math.PI/2}q(a,new _e(.055,.055,.022,20),X,e*.15,0,0).rotation.z=Math.PI/2}return Ke(a),a}class oa{mirrors=[];targets=[];mirrorView=new Wt(42,1.98,.12,430);mirrorIndex=0;nextMirror=-1;halos=[];glow=1;front;rear;root=new J;body=new J;inside=new J;wheels=[];wheel=new J;needles=[];constructor(e){const t=this.body;e.add(this.root),this.root.add(t,this.inside),Ze(t,Y,[[-2.31,.37,.79,.77,.71],[-2.09,.34,.92,.914,.83],[-1.39,.33,.946,.985,.862],[-.71,.295,.953,1.023,.88],[.69,.295,.95,1.057,.88],[1.68,.321,.95,1.076,.86],[2.21,.39,.893,1.05,.81]]);for(const i of[-1,1])x(t,Y,0,.456,i*2.15,1.813,.38,.38,.105);x(t,P,0,.306,0,1.846,.17,4.52,.066),x(t,Y,0,.701,2.185,1.769,.521,.183,.076),x(t,P,0,.332,2.269,1.722,.174,.196,.064),x(t,X,0,.404,2.365,1.51,.026,.014),Ze(t,ce,[[-1.018,.92,.835,1.029,.79],[-.26,.92,.86,1.502,.69],[.36,.94,.864,1.543,.693],[1.811,.975,.836,1.503,.689],[2.182,.964,.841,1.083,.758]]),Ze(t,Y,[[-.36,1.402,.729,1.524,.632],[-.12,1.421,.753,1.563,.67],[.52,1.431,.754,1.587,.68],[1.41,1.425,.75,1.571,.69],[1.923,1.39,.729,1.544,.655]]);for(const i of[-1,1])x(t,te,i*.603,1.578,.781,.013,.012,1.67,.005),x(t,P,i*.57,.563,2.32,.33,.041,.045,.02),x(t,te,i*.57,.568,2.342,.28,.012,.008);x(t,Y,0,.989,2.202,1.68,.13,.143,.044),x(t,P,0,.934,2.285,1.613,.06,.02,.008),x(t,te,0,.797,2.288,.53,.024,.016),x(t,P,0,.482,2.349,1.25,.04,.027,.01),x(t,P,0,1.47,2.047,1.39,.064,.061,.023),x(t,Y,0,1.51,1.923,1.53,.115,.305,.037),x(t,we,0,1.497,2.081,.72,.034,.021);const s=x(t,Dt(ce),0,1.279,2.025,1.475,.546,.034,.016);s.rotation.x=-.722,x(t,P,0,1.067,2.194,1.6,.059,.038),this.rear=It(s),this.front=Rt(this.root),x(t,X,0,.933,2.298,1.612,.011,.009),x(t,P,0,.688,2.279,.565,.163,.028,.021),ea(t,"ERIK 01",.51,.125,0,.692,2.297),ae(t,X,0,.849,2.286,.044,.008),x(t,X,0,.849,2.286,.115,.012,.008),x(t,P,0,.602,-2.337,.92,.305,.081,.035);for(let i=-6;i<=6;i++)x(t,X,i*.065,.607,-2.387,.016,.23,.015);for(const i of[-1,1]){x(t,We,.658*i,.714,-2.307,.415,.114,.046,.017),x(t,P,.911*i,.426,0,.074,.211,2.02,.022),x(t,X,.936*i,.347,0,.043,.035,1.985),x(t,we,i*.702,.882,2.272,.355,.143,.047,.024),x(t,we,i*.817,1.042,2.212,.112,.38,.065,.028).rotation.x=-.31,x(t,ft,i*.695,.919,2.298,.313,.018,.009),x(t,ft,i*.84,.883,2.297,.021,.082,.009),x(t,We,i*.702,.859,2.299,.175,.017,.01),x(t,P,i*.7,.799,2.276,.34,.018,.027);const o=new Zt(new qt({map:Qo,color:16723988,depthWrite:!1,transparent:!0,blending:Bt}));o.position.set(i*.704,.9,2.344),this.halos.push(o),t.add(o);const n=o.clone();n.material=o.material.clone(),n.material.color.setHex(16773072),n.position.set(i*.67,.716,-2.36),this.halos.push(n),t.add(n),x(t,we,i*.704,.461,2.34,.235,.034,.018),x(t,P,i*.63,.292,2.356,.186,.067,.039,.018),x(t,X,i*.683,1.608,.794,.046,.049,1.992,.018);for(const c of[-.08,1.64])x(t,P,i*.682,1.57,c,.071,.074,.179);const l=x(t,Y,i*.76,1.267,-.634,.096,.083,.948,.018);l.rotation.x=-.553,x(t,Y,i*.762,1.269,2.005,.148,.11,.646,.028).rotation.x=.855;for(const c of[.34,1.41])x(t,P,i*.8,1.263,c,.05,.534,.104).rotation.z=i*.278;x(t,X,i*.865,1.057,.61,.039,.026,2.865);for(const c of[.16,1.198])x(t,X,.923*i,.943,c,.032,.042,.192,.013);x(t,P,i*.932,1.069,-.63,.196,.052,.095,.023),x(t,Y,i*1.028,1.119,-.63,.209,.128,.139,.043),x(t,ce,i*1.038,1.12,-.555,.162,.09,.013,.01)}for(let i=0;i<4;i++){const o=i%2?1:-1,n=i<2?-nt:nt,l=ta();l.position.set(o*Ot,st,n),this.wheels.push(l),this.root.add(l),q(t,new vt(.381,.033,6,36,Math.PI),P,o*.934,.352,n).rotation.y=Math.PI/2}this.dashboard(),Ke(t),Ke(this.inside)}dashboard(){const e=this.inside;x(e,Y,0,.849,-1.62,1.79,.088,1.447,.042).rotation.x=-.11,x(e,ge,0,.91,-1.031,1.77,.066,.19,.018),x(e,te,0,.825,-.303,1.69,.019,.036,.008);for(const o of[-1,1]){x(e,P,o*.905,.78,-.127,.106,.284,1.51,.036),x(e,te,o*.864,.879,-.147,.01,.025,1.23);const n=new J;n.position.set(o*1.041,1.056,-.65),n.rotation.set(-.19,o<0?.42:-.71,0,"YXZ"),e.add(n),x(n,P,0,0,0,.255,.147,.084,.024);const l=new ne({vertexColors:!0});this.mirrors.push(l),x(n,ce,0,0,.042,.229,.122,.008,.004);const c=new he(.219,.111,1,5),h=new $e,r=[];for(const p of[5470611,8560298,11977148,8360328,5662308,4280149]){h.setHex(p);for(let g=0;g<2;g++)r.push(h.r,h.g,h.b)}c.setAttribute("color",new Z(r,3)),q(n,c,l,0,0,.047),x(e,P,o*.93,1.002,-.646,.231,.059,.084,.013),x(e,ye,o*.857,.917,-.654,.084,.235,.164,.022).rotation.z=-o*.13,x(e,ye,o*.831,.938,-.674,.071,.188,.384,.016),x(e,P,o*.853,.904,-.547,.102,.136,.62,.045),x(e,ge,o*.89,.902,-.37,.078,.05,.97,.018)}for(const o of[-.796,.465,.619]){x(e,ge,o,.817,-.29,.127,.098,.037,.014);for(let n=0;n<6;n++)x(e,te,o,.778+n*.014,-.265,.107,.005,.006)}x(e,ye,0,.744,-.675,1.91,.384,.74,.089),x(e,P,-.38,1.027,-.659,.578,.236,.386,.069);for(const o of[-1,1]){x(e,ye,o*.862,1.32,-.57,.087,.074,1.32,.024).rotation.x=-.63;const n=-.38+.112*o,l=new J;l.position.set(n,1.038,-.454),e.add(l),q(l,new Gt(.088,48),Ko(o>0),0,0,-.002),ae(l,X,0,0,0,.089,.004);for(let h=0;h<=30;h++){const r=(h-15)*.154;x(l,We,.078*Math.sin(r),.078*Math.cos(r),.005,.002,h%5===0?.014:.006,.002).rotation.z=-r}const c=new J;l.add(c),this.needles.push(c),x(c,Jo,0,.034,.011,.003,.069,.003)}e.add(this.wheel),this.wheel.position.set(-.38,.794,-.295),ae(this.wheel,ge,0,0,0,.188,.018),x(this.wheel,P,0,0,0,.356,.049,.036,.014),x(this.wheel,P,0,-.02,0,.159,.128,.071,.031),ae(this.wheel,X,0,0,.037,.023,.003),x(e,te,.193,.837,-.318,.291,.199,.04,.019),x(e,P,.193,.837,-.31,.273,.189,.044,.015),x(e,ce,.193,.837,-.286,.253,.164,.015);const t=document.createElement("canvas");t.width=384,t.height=248;const s=t.getContext("2d");s.fillStyle="#152a30",s.fillRect(0,0,384,248),s.fillStyle="#a5d6be",s.font="bold 28px sans-serif",s.fillText("ERIK",28,55),s.fillStyle="#c1dada",s.font="18px sans-serif",s.fillText("ON THE ROAD",28,85),s.beginPath(),s.moveTo(0,214),s.lineTo(133,124),s.lineTo(192,174),s.lineTo(252,103),s.lineTo(384,194),s.lineTo(384,248),s.lineTo(0,248),s.fillStyle="#376359",s.fill(),s.fillStyle="#ffcb7a",s.beginPath(),s.arc(309,69,32,0,Math.PI*2),s.fill();const i=new re(t);i.colorSpace=ie,q(e,new he(.244,.15),new ne({map:i,toneMapped:!1}),.193,.837,-.273)}reflect(e,t,s,i){const o=[0,0,192,288,448][i];if(this.targets.length&&(!this.inside.visible||o!==this.targets[0].width)&&(this.targets.forEach(c=>c.dispose()),this.targets=[],this.nextMirror=-1,this.mirrors.forEach(c=>{c.map=null,c.vertexColors=!0,c.needsUpdate=!0})),!o||!this.inside.visible||s<this.nextMirror)return;const n=!this.targets.length;if(n)for(const c of this.mirrors){const h=new xt(o,o/2);h.texture.repeat.x=-1,h.texture.offset.x=1,c.map=h.texture,c.vertexColors=!1,c.needsUpdate=!0,this.targets.push(h)}this.nextMirror=s+1/[1,1,16,24,40][i];const l=e.shadowMap.autoUpdate;try{this.root.visible=!1,e.shadowMap.autoUpdate=!1;for(let c=0;c<(n?2:1);c++){const h=this.mirrorIndex++%2,r=h*2-1,p=this.mirrorView;p.position.set(r,1.04,-.6).applyQuaternion(this.root.quaternion).add(this.root.position),p.rotation.set(-.101,this.root.rotation.y+Math.PI+r*.22,0,"YXZ"),e.setRenderTarget(this.targets[h]),e.render(t,p)}}finally{e.setRenderTarget(null),this.root.visible=!0,e.shadowMap.autoUpdate=l}}update(e,t,s,i){this.root.position.set(e.x-t,e.y,e.z-s),this.root.rotation.set(e.pitch,-e.heading,e.roll,"YXZ"),this.inside.visible=i,this.body.visible=!i,this.wheel.rotation.z=-e.steer*11,this.needles[0].rotation.z=2.31-e.rpm/6e3*4.62,this.needles[1].rotation.z=2.31-Math.abs(e.speed)*3.6/180*4.62,we.emissiveIntensity=e.braking?1.95:.225,this.halos.forEach((o,n)=>{const l=e.braking&&n%2===0?1:.42;o.visible=this.glow>0,o.scale.set(.74+l*.38,.41+l*.35,1),o.material.opacity=l*(this.glow===2?.62:.35)}),this.wheels.forEach((o,n)=>{o.visible=!i,o.position.y=e.wheels[n],o.rotation.set(-e.travel/st,n<2?-e.wheelAngle:0,0,"YXZ")})}}const dt=[{sun:[-.653,.201,-.763],key:16765589,strength:4.15,zenith:16774109,bounce:10525336,fill:1.26,haze:15128509,exposure:1.01},{sun:[-.59,.94,-.35],key:16773074,strength:2.86,zenith:14282239,bounce:12101520,fill:1.39,haze:12770545,exposure:.91},{sun:[-.62,.76,-.77],key:16770750,strength:2.73,zenith:14215935,bounce:10266027,fill:1.51,haze:12833243,exposure:.98}];function aa(){const a=new Uint8Array(65536);for(let t=0;t<a.length;t++)a[t]=N(t,7)*255;const e=new gt(a,256,256,no);return e.wrapS=e.wrapT=Ge,e.magFilter=e.minFilter=io,e.needsUpdate=!0,e}const ht=Qe+`
uniform float clock,warm,rain,flash,drops,bow;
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
  #ifdef LAKE
  // Integrate the bright disk over the small waves within a pixel.
  float disk=.94*pow(nearSun,315.)*(1.-mask*.87);
  #else
  float disk=(2.8*pow(nearSun,1170.)+14.*smoothstep(.999883,.999967,nearSun))*(1.-mask*.87);
  #endif
  vec3 lit=mix(air,cloud,mask)+disk*sunlight*(1.-smoothstep(.35,.86,rain));
  vec3 storm=vec3(.16,.202,.263)*(.42+cover*.91+.35*exp(-y*6.));
  float arc=(dot(d,sun)+.74)*34.;
  vec3 spectrum=max(vec3(0.),1.-abs(vec3(arc)-vec3(.34,0.,-.34))*2.);
  return mix(lit,storm,rain*rain*.96)+flash*vec3(.65,.74,1.)+bow*spectrum*.19*smoothstep(.02,.12,d.y);

}
`,pt=`
varying vec3 wp;
void main(){
  vec4 p=modelMatrix*vec4(position,1.0);wp=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,ut=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function sa(a){const e=new de,t={...oe,sun:{value:e},clock:{value:0},grain:{value:aa()},offset:{value:new se},flash:{value:0},drops:{value:0},bow:{value:0},frozen:{value:0},warm:{value:1},rain:{value:0},hasLakeMap:{value:0},lakeMap:{value:null}},s=new ee(new eo(2900,40,20),new Pe({uniforms:t,vertexShader:pt,side:to,depthWrite:!1,fragmentShader:ht+`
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
    `+ut})),i=new ee(new he(4300,4300),new Pe({uniforms:t,vertexShader:pt,transparent:!0,depthWrite:!0,defines:{LAKE:1},fragmentShader:ht+`
    uniform vec2 offset;
    uniform samplerCube lakeMap;
    uniform float frozen,hasLakeMap;
    // Continuous slopes instead of sharp changes between noise texels.
    // Fade each band before its wavelength falls below a screen pixel.
    vec2 ripple(vec2 uv,float footprint){
      vec2 f=fract(uv);
      vec2 q=floor(uv)+f*f*(3.-2.*f)+.5;
      return (vec2(n(q),n(q+vec2(73.,29.)))-.5)*(1.-smoothstep(.18,1.1,footprint));
    }
    void main(){
      vec2 p=wp.xz+offset;
      float span=max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
      float dist=length(wp-cameraPosition);
      vec3 d=normalize(wp-cameraPosition);
      vec2 wind=mat2(.8,.6,-.6,.8)*p;
      vec2 roll=ripple(wind*vec2(.055,.20)+clock*vec2(.023,.12),span*.15);
      vec2 swell=ripple(wind*vec2(.38,.93)+clock*vec2(.075,.26),span*.93);
      vec2 wave=ripple(wind*vec2(1.48,3.8)+clock*vec2(-.18,.61)+swell*.8,span*3.8);
      vec2 crossWave=ripple(p*vec2(6.7,3.5)-clock*vec2(.87,.41),span*6.7);
      vec2 tilt=roll*.032+swell*vec2(.033,.052)+wave*vec2(.045,.078)+crossWave*(.036+.021*rain);
      vec2 capillary=ripple(wind*vec2(4.7,12.5)+wave*1.7+clock*vec2(.53,1.26),span*9.);
      tilt+=capillary*vec2(.024,.043);
      // At grazing angles a pixel covers many metres of water. Represent
      // residual wave groups in angular space, below the pixel frequency.
      vec2 bands=ripple(vec2(dot(d.xz,vec2(52.,-87.)),d.y*294.)+
        roll*1.2+clock*vec2(.12,.37),294.*length(fwidth(d)));
      tilt+=bands*.044*smoothstep(.03,.52,span);
      if(drops>.01&&span<.13){
        vec2 cell=p*2.9;
        vec2 local=fract(cell)-.5;
        float age=fract(clock*1.9+n(floor(cell)));
        float ring=length(local)-.42*age;
        tilt+=drops*local*.53*exp(-560.*ring*ring)*(1.-age)*(1.-smoothstep(.03,.13,span));
      }
      vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
      vec3 r=reflect(d,N);
      r.y=sqrt(r.y*r.y+.00012);
      r=normalize(r);
      vec3 reflection=sky(r);
      if(hasLakeMap>.5){
        float lod=.85+.65*smoothstep(.03,2.,span);
        reflection=mix(reflection,textureLod(lakeMap,r,lod).rgb,.66*(1.-smoothstep(.035,.31,r.y)));
      }
      float fresnel=.058+.61*pow(1.-clamp(-dot(d,N),0.,1.),4.);
      float haze=smoothstep(230.,1450.,dist);
      float opacity=mix(.19,1.,smoothstep(9.,68.,dist));
      float alpha=mix(fresnel,1.,opacity);
      vec3 lakeColor=mix(vec3(.012,.062,.059),reflection,fresnel/alpha);
      lakeColor=mix(lakeColor,vec3(.45,.62,.7)*(.83+.29*fbm(p*.08)),frozen);
      alpha=mix(alpha,1.,frozen);
      gl_FragColor=vec4(mix(lakeColor,vec3(.61,.71,.76),haze),alpha);
    `+ut}));i.material.polygonOffset=!0,i.material.polygonOffsetFactor=.35,i.material.polygonOffsetUnits=1,i.rotation.x=-Math.PI/2,i.renderOrder=-1,s.renderOrder=4,a.add(s,i);const o=new bt,n=new oo;o.castShadow=!0,o.shadow.bias=-19e-5,o.shadow.normalBias=.036,a.add(o,o.target,n);let l=.00258;const c=new $e(9017768),h=a.fog=new ao(12836071);function r(u,v){const m=dt[v.light],f=ro[v.shadows];e.fromArray(m.sun).normalize(),oe.sunDir.value.copy(e),oe.evening.value=+(v.light===0),oe.rainy.value=+(v.light===2),t.warm.value=+(v.light===0),t.rain.value=+(v.light===2),o.color.setHex(m.key),o.intensity=m.strength,n.color.setHex(m.zenith),n.groundColor.setHex(m.bounce),n.intensity=m.fill,u.toneMappingExposure=m.exposure,h.color.setHex(m.haze),h.density=l=[.0039,.00258,.00194,.00152,.00124][v.distance]*(v.light===2?1.12:1),u.shadowMap.enabled=f>0,(o.shadow.mapSize.x!==f||!f)&&(o.shadow.map?.dispose(),o.shadow.map=null,o.shadow.mapSize.set(f||1024,f||1024));const d=[40,44,61,89][v.shadows];Object.assign(o.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:348}),o.shadow.camera.updateProjectionMatrix()}function p(u,v,m,f,d,w){const b=dt[w.light];oe.rainy.value=t.rain.value=d.cloud,t.flash.value=d.flash,t.drops.value=w.particles>=2?d.fall*(1-d.snow):0,t.bow.value=d.wet*Math.max(0,1-d.cloud*2)*Math.max(0,1-d.fall*12),o.intensity=b.strength*(1-d.cloud)**1.65,n.intensity=b.fill+d.cloud*.32+d.flash*2.5,h.color.setHex(b.haze).lerp(c,d.cloud*.89),h.color.addScalar(d.flash*.27);const M=De(u.position.x+m,u.position.z+f),S=it("snow",M.u,M.v);t.frozen.value=S,h.density=l*(1+.58*it("marsh",M.u,M.v)+.21*S)+d.haze*.006,oe.elapsed.value=v,t.clock.value=v,t.offset.value.set(m,f),s.position.copy(u.position),i.position.set(u.position.x,0,u.position.z);const D=2*o.shadow.camera.right/o.shadow.mapSize.x,F=new de(e.z,0,-e.x).normalize(),R=new de().crossVectors(e,F),T=o.target.position.copy(u.position);T.x+=m,T.z+=f;for(const U of[F,R]){const E=T.dot(U);T.addScaledVector(U,Math.round(E/D)*D-E)}T.x-=m,T.z-=f,o.position.copy(T).addScaledVector(e,173)}function g(u){t.lakeMap.value=u,t.hasLakeMap.value=u?1:0}return{apply:r,tick:p,sun:e,lake:i,reflect:g,cover:()=>t.rain.value}}function na(a,e,t){const s=document.createElement("canvas");s.width=1024,s.height=512;const i=s.getContext("2d"),o=i.createLinearGradient(0,0,0,512);o.addColorStop(0,"#427ab4"),o.addColorStop(.33,"#89b7df"),o.addColorStop(.486,t?"#ffebc4":"#eaf6ff"),o.addColorStop(.503,"#a6b0a1"),o.addColorStop(.62,"#585a43"),o.addColorStop(1,"#34393b"),i.fillStyle=o,i.fillRect(0,0,1024,512);const n=512+Math.atan2(a.z,a.x)*512/Math.PI,l=256-Math.asin(a.y)*512/Math.PI,c=i.createRadialGradient(n,l,1,n,l,114);if(c.addColorStop(0,"#fffde0"),c.addColorStop(1,"#fff6d100"),i.fillStyle=c,i.fillRect(0,0,1024,255),e)for(let r=0;r<1024;r++){const p=12+29*(.5+.5*Math.sin(r*.074))*N(r>>2,16)+N(r,8)*8;i.fillStyle="#283e32",i.fillRect(r,256-p,1,p+19)}const h=new re(s);return h.colorSpace=ie,h.mapping=so,h}class ia{constructor(e,t){this.scene=e,this.sky=t}baked;capture;probe;last=new de(1/0,0,0);cover=0;next=0;key="";release(){this.key="",this.sky.reflect(null),this.scene.environment=null,this.baked?.dispose(),this.capture?.dispose(),this.probe=void 0,this.capture=void 0,this.baked=void 0,this.last.x=1/0,this.next=0}apply(e){const t=e.light+":"+e.reflection;t!==this.key&&(this.release(),this.key=t,this.baked=na(this.sky.sun,e.reflection>=2,e.light===0),this.scene.environment=this.baked,this.scene.environmentIntensity=e.reflection===0?.34:.69,e.reflection>=3&&(this.capture=new Kt(e.reflection===4?256:128,{type:Qt,generateMipmaps:!0,minFilter:$t}),this.probe=new Jt(.35,3650,this.capture)))}tick(e,t,s,i,o){if(!this.probe||!this.capture||o<this.next)return;const n=new de(s,0,i),l=this.sky.cover();if(this.last.distanceTo(n)<14&&Math.abs(l-this.cover)<.18)return;this.cover=l,this.last.copy(n),this.next=o+1.2;const c=e.shadowMap.autoUpdate,h=this.scene.environment;try{e.shadowMap.autoUpdate=!1,this.scene.environment=this.baked,t.visible=!1,this.sky.lake.visible=!1,this.probe.position.copy(t.position).y+=1.38,this.probe.update(e,this.scene),this.sky.reflect(this.capture.texture),this.scene.environment=this.capture.texture}catch(r){this.scene.environment=h,this.probe=void 0,console.warn(r)}finally{t.visible=!0,this.sky.lake.visible=!0,e.shadowMap.autoUpdate=c}}}class ra{target;scene=new wt;view=new lo(-1,1,1,-1,0,1);u={rgb:{value:null},depths:{value:null},sunUV:{value:new se},size:{value:new se},clips:{value:new se},strength:{value:0},level:{value:0}};constructor(){const e=new Pe({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`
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
        }`});this.scene.add(new ee(new he(2,2),e))}release(){this.target?.dispose(),this.target=void 0,this.u.rgb.value=null,this.u.depths.value=null}draw(e,t,s,i,o,n=1){if(!o||!e.extensions.has("EXT_color_buffer_float")){this.target&&this.release(),e.render(t,s);return}const{width:l,height:c}=e.domElement,h=o===3&&l*c<=84e5?Math.min(2,e.capabilities.maxSamples):0;(!this.target||this.target.samples!==h)&&(this.target?.dispose(),this.target=new xt(l,c,{type:fo,depthTexture:new co(l,c),samples:h}));const r=this.target;r.setSize(l,c),e.setRenderTarget(r),e.render(t,s),e.setRenderTarget(null);const p=i.clone().multiplyScalar(1100).add(s.position).project(s);this.u.rgb.value=r.texture,this.u.depths.value=r.depthTexture,this.u.level.value=o,this.u.size.value.set(l,c),this.u.clips.value.set(s.near,s.far),this.u.sunUV.value.set(p.x*.5+.5,p.y*.5+.5),this.u.strength.value=p.z>1?0:n*Math.min(1,Math.max(0,1-Math.max(0,Math.abs(p.x)-.87,Math.abs(p.y)-.87)*6)),e.render(this.scene,this.view)}}class la{cursor=0;count=144;x=NaN;z=NaN;mark=new yt;mesh;born=new ho(new Float32Array(this.count).fill(-100),1);time={value:0};constructor(e){const t=new he(.21,.49).rotateX(-Math.PI/2);t.setAttribute("born",this.born);const s=new ne({color:3154712,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});s.onBeforeCompile=i=>{i.uniforms.clock=this.time,i.vertexShader=`attribute float born;uniform float clock;varying float life;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        life=1.-smoothstep(3.,11.,clock-born);
      `),i.fragmentShader=`varying float life;
`+i.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=life;
#include <opaque_fragment>`)},this.mesh=new Ve(t,s,this.count),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}clear(){this.born.array.fill(-100),this.born.needsUpdate=!0,this.x=NaN}update(e,t,s,i,o){if(e.airborne){this.x=NaN;return}const n=Math.hypot(e.x-this.x,e.z-this.z);if(this.mesh.position.set(-i,0,-o),this.time.value=s,this.mesh.visible=t>0,n>10&&this.clear(),!(n<.42)){if(t&&n<=10&&(e.kind==="grass"||e.kind==="gravel")){const l=Math.sin(e.heading),c=Math.cos(e.heading),h=Math.ceil(n/.46);for(let r=1;r<=h;r++)for(const p of[-.85,.85]){const g=this.x+(e.x-this.x)*r/h+p*c-1.36*l,u=this.z+(e.z-this.z)*r/h+p*l+1.36*c,{h:v,kind:m}=po(g,u);m===e.kind&&(this.mark.position.set(g,v+(m==="grass"?.034:.13),u),this.mark.rotation.set(e.pitch,-e.heading,e.roll,"YXZ"),this.mark.updateMatrix(),this.mesh.setMatrixAt(this.cursor,this.mark.matrix),this.born.setX(this.cursor,s),this.cursor=(this.cursor+1)%this.count)}this.born.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0}this.x=e.x,this.z=e.z}}}const qe=256;class ca{cursor=0;serial=0;remainder=0;lastX=NaN;lastZ=NaN;pos=new Me(new Float32Array(qe*3),3).setUsage(Ee);velocity=new Me(new Float32Array(qe*3),3).setUsage(Ee);info=new Me(new Float32Array(qe*4),4).setUsage(Ee);uniforms={wetness:{value:0},time:{value:0},pixels:{value:500},cameraXZ:{value:new se},tail:{value:0}};points;constructor(e){const t=new pe;t.setAttribute("position",this.pos),t.setAttribute("velocity",this.velocity),t.setAttribute("info",this.info),this.info.array.fill(-100);const s=new Pe({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 velocity;
        attribute vec4 info;
        uniform float time,pixels,tail,wetness;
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
          // Keep the earth-coloured dry dust low and soft, separate from wheel spray.
          float dust=1.-max(water,leaf);
          size*=1.-.27*dust;
          gl_PointSize=clamp(pixels*size/max(.1,-eye.z),1.,186.);
          vec3 color=mix(vec3(.64,.39,.18),vec3(.76,.843,.91),water);
          color=mix(color,vec3(.53,.44,.056),leaf)+vec3(.39,.01,0.)*tail*(1.-a);
          tint=vec4(color,mix(1.-.38*dust,wetness,water)*(.17+leaf*.68)*(1.-a)*smoothstep(0.,.11,a));
        }`,fragmentShader:`
        varying vec4 tint;
        void main(){
          vec2 uv=gl_PointCoord*2.-1.;
          float v=max(0.,1.-dot(uv,uv));
          gl_FragColor=vec4(tint.rgb,tint.a*v*v);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.points=new uo(t,s),this.points.frustumCulled=!1,e.add(this.points)}clear(){this.info.array.fill(-100),this.info.needsUpdate=!0,this.remainder=0,this.lastX=NaN,this.lastZ=NaN}update(e,t,s,i,o,n,l,c){const h=[0,56,128,256][t],r=h===0||Math.hypot(e.x-this.lastX,e.z-this.lastZ)>10;if(this.lastX=e.x,this.lastZ=e.z,r&&this.points.visible&&(this.info.array.fill(-100),this.info.needsUpdate=!0),this.points.visible=!r,r)return;this.points.geometry.setDrawRange(0,h),this.uniforms.wetness.value=s,this.uniforms.time.value=o,this.uniforms.pixels.value=c,this.uniforms.cameraXZ.value.set(n,l),this.uniforms.tail.value=e.braking?1:0;const p=Math.abs(e.speed);if(e.airborne||!s&&e.kind==="road"||p<1.6||i<=0)return;const g=(s?Math.sqrt(s):e.kind==="gravel"?1.32:1)*mo((p-1.6)/13)*[0,34,65,125][t];if(this.remainder+=i*g,this.remainder<1)return;const u=Math.sin(e.heading),v=Math.cos(e.heading),m=e.speed<0?-1:1;for(;this.remainder>=1;){this.remainder--;const f=this.serial++,d=this.cursor++%h,w=f%2?1:-1,b=N(f,87),M=N(f,13),S=e.kind==="grass"&&M<.52,D=w*(.81+.16*b),F=m*(1.67+M*.36),R=w*(b+.18),T=m*(M+.3);this.pos.setXYZ(d,e.x+v*D-u*F,e.y+.22,e.z+u*D+v*F),this.velocity.setXYZ(d,v*R-u*T,S?1.69+b:s?.61+b:.45+.28*b,u*R+v*T),this.info.setXYZW(d,o,S?.54:s?.55:.82+b*.49,S?2:s?1:0,.51+M*.72)}this.pos.needsUpdate=this.velocity.needsUpdate=this.info.needsUpdate=!0}}class fa extends J{anchor=new de(NaN,0,0);parentWorld=new go;updateMatrixWorld(){this.parent&&this.position.equals(this.anchor)&&this.parent.matrixWorld.equals(this.parentWorld)||(super.updateMatrixWorld(!0),this.parent&&(this.parentWorld.copy(this.parent.matrixWorld),this.anchor.copy(this.position)))}}function Ce(a,e=0){const t=document.createElement("canvas");t.width=512,t.height=768;const s=t.getContext("2d");let i=0;const o=()=>N(i++,e*79+(a?61:97));function n(f,d,w,b,M,S){s.beginPath(),s.moveTo(f,d),s.lineTo(w,b),s.strokeStyle=S,s.lineWidth=M,s.stroke()}for(let f=0;f<18;f++)n(256,768,256,59+f*37,2+f*.74,a?"#4b3826":e?"#665242":"#a9997c");if(a)for(let f=0;f<154;f++){const d=627-f*3.93,w=f%2?1:-1,b=(.39+o()*.61)*(9+Math.pow(d/625,.9)*(e?164:218)),M=b*(o()-.2)*.49,S=b*(.15+.18*o()),D=o()*12;n(256,d,256+w*b,d+M,1.3,"#493928");for(let F=0;F<68;F++){const R=F/68,T=256+w*b*R,U=d+R*M+S*Math.sin(R*2.85)*.5,E=(o()-.13)*w*16,B=(o()-.34)*Math.min(83,(1.28-R)*b*.72),z=9+D+6*o()+7*R-B*.105;n(T,U,T+E,U+B,3.8,"hsl(129,29%,"+z+"%)");for(let G=0;G<7;G++){const L=o();n(T+E*L,U+B*L,T+E*L+(o()-.5)*17,U+B*L+(o()-.65)*17,1.63,"hsl(102,29%,"+(z+10*o())+"%)")}}}else for(let f=0;f<24;f++){const d=f%2?-1:1,w=613-f*17,b=(e?196:153)*(.37+.62*o())*Math.sin(.54+f*.106),M=Math.min(w-133,94+165*o()),S=256+b*d,D=w-M;n(256,w,S,D,3+3*o(),"#62563d");for(let F=0;F<6;F++){const R=.37+.63*o(),T=256+R*b*d,U=w-R*M,E=T+(o()-.42)*62,B=U-o()*48;n(T,U,E,B,1.9,"#51412d");const z=17+33*o(),G=32-U*.024+9*o();for(let L=0;L<8;L++){const V=z*o(),H=o()*6.28,le=E+V*Math.cos(H),I=B+V*Math.sin(H),y=G+o()*8+(B-I)*.21;s.fillStyle="hsl("+(e?83:96)+",39%,"+(y-8)+"%)",s.beginPath(),s.ellipse(le,I,11,13,0,0,6.29),s.fill();for(let _=0;_<41;_++){const k=o()*6.28,C=27*Math.sqrt(o()),A=C*Math.sin(k);s.fillStyle="hsl("+(80+24*o())+",42%,"+(y-A*.34+7*o())+"%)",s.beginPath(),s.ellipse(le+C*Math.cos(k),I+A,1.4+o()*4.5,1.8+o()*4.5,k,0,Math.PI*2),s.fill()}}}}for(let f=0;f<90;f++){const d=f/90,w=2*Math.PI*d,b=256+Math.cos(w)*(a?35:82)*o(),M=68+Math.sin(w)*32*o();if(!a){n(256,210,b,M,.9,"#574428");for(let S=0;S<38;S++){const D=18*o(),F=o()*Math.PI*2;s.fillStyle="hsl("+(82+o()*23)+",39%,"+(31+o()*14)+"%)",s.fillRect(b+Math.cos(F)*D,M+Math.sin(F)*D,3.8,5.4)}}}const l=new re(t);l.colorSpace=ie,l.anisotropy=4;const c=new me({map:l,alphaTest:.31,side:ve,emissive:593158}),h=a?9.8:e?13.5:11.2,r=a?15.7:e?11.2:14.1,p=[],g=[],u=[],v=[];for(let f=0;f<4;f++){const d=f*Math.PI/4;for(let b=0;b<4;b++){const M=b%2-.5;p.push(h*M*Math.cos(d),b<2?-.68:r,h*M*Math.sin(d)),u.push(b%2,b<2?0:1),v.push(M*1.03*Math.cos(d),.84,M*1.03*Math.sin(d))}const w=f*4;g.push(w,w+1,w+2,w+2,w+1,w+3)}const m=new pe;return m.setAttribute("position",new Z(p,3)),m.setAttribute("normal",new Z(v,3)),m.setAttribute("uv",new Z(u,2)),m.setIndex(g),c.alphaToCoverage=!0,c.onBeforeCompile=f=>{f.uniforms.gust=j.gust,f.uniforms.windTime=j.windTime,f.vertexShader=`uniform float windTime,gust;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase=instanceMatrix[3].x*.16+windTime*.79+instanceMatrix[3].z*.094;
      transformed.x+=(1.+gust*2.)*uv.y*uv.y*(.093*sin(phase)+.055*sin(phase*.56+windTime*.74));
      transformed.z+=.048*uv.y*uv.y*cos(phase*1.71);
    `),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      #if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )
        float ice=smoothstep(1.18,1.95,vColor.b);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.87,.94),ice*(.5+.5*smoothstep(.025,.16,diffuseColor.g)));
      #endif
    `),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)},{mat:c,geometry:m}}const ke={pine:Ce(!0),birch:Ce(!1),spruce:Ce(!0,1),oak:Ce(!1,1)};for(const a of["pine","birch"]){const e=ke[a],t=e.geometry.clone();t.setIndex([0,1,2,2,1,3,8,9,10,10,9,11]),ke[a+"Far"]={geometry:t,mat:e.mat}}function da(a){return 2+a*2}function ha(a,e,t,s,i,o){const n=a+t*171+(s?0:71),l=f=>N(e,n,7*o+f),c=e+2*l(0),h=Mt(a,c,t,s,i),r=ue(c*.14,n),p=fe(.19,.62,r),g=h+.13+l(1)*vo(1.15,3.55,p),u=fe(.6,1.8,g)*(1-fe(2.6,4.2,g)),v=l(2)<.018+.25*fe(.52,.79,r)*u,m=(.39+.65*l(4))*(.71+.46*p+.32*u);return{at:c,angle:l(5)*Math.PI*2,offset:g,kind:v?"flower":"grass",size:m}}function pa(a,e,t,s,i,o){const n=a+t*171+(s?0:71);if(!(o<2||N(e,n,215)>=(o-1)*(i?.24:.15)))return{along:.1+.8*N(e,n,216),across:.27+.44*N(e,n,217),size:.06+.092*N(e,n,218),angle:N(e,n,219)*Math.PI*2}}function Be(a,e){const t=document.createElement("canvas");t.width=384,t.height=192;const s=t.getContext("2d");let i=0;const o=()=>N(a?19:e?31:77,i++);for(let u=0;u<174;u++){const v=o()*384,m=(.4+o()*.6)*Math.sin(Math.PI*v/384),f=m*(a?158:134),d=(o()-.5)*(a?42:77),w=188-f;s.fillStyle="hsl("+(a?56+o()*22:64+o()*21)+",43%,"+(23+o()*30)+"%)",s.beginPath(),s.moveTo(v,192),s.quadraticCurveTo(v+d*.2,184-f*.73,v+d,w),s.lineTo(v+1+o()*1.7,192),s.fill(),m>.39&&o()<.11&&(s.strokeStyle=a?"#854c21":e?o()>.42?"#f6e5ad":"#efbb39":"#c6b96c",s.lineWidth=e?6:a?4:2.4,s.beginPath(),s.moveTo(v+d,w+4),s.lineTo(v+d*1.11,w-(e?2:11)),s.stroke())}if(!a){const u=s.createLinearGradient(0,115,0,192);u.addColorStop(0,"rgba(39,44,16,0)"),u.addColorStop(1,"rgba(32,32,12,.57)"),s.globalCompositeOperation="source-atop",s.fillStyle=u,s.fillRect(0,115,384,77),s.globalCompositeOperation="source-over";for(let v=0;v<13;v++){const m=42+o()*300,f=m+o()*54-27,d=188-(90+o()*78)*Math.sin(Math.PI*m/384);s.strokeStyle="#96854c",s.lineWidth=1.6,s.beginPath(),s.moveTo(m,192),s.quadraticCurveTo(m,d+47,f,d),s.stroke(),s.fillStyle=e?"#fff1c8":"#c3ad70";for(let w=0;w<5;w++)s.beginPath(),s.ellipse(f+(w%2?1:-1)*w*1.35,d+w*(e?1.3:3.4),e?3:1.55,3.3,w%2?.65:-.65,0,Math.PI*2),s.fill()}}const n=new re(t);n.colorSpace=ie;const l=new me({map:n,alphaTest:.29,side:ve,emissive:1119491});l.alphaToCoverage=!0,l.customProgramCacheKey=()=>a?"reed":"verge",l.onBeforeCompile=u=>{u.uniforms.windTime=j.windTime;const v=a?"(.044*(1.-smoothstep(14.,55.,length((modelViewMatrix*vec4(plant,1.)).xyz))))":".056";u.vertexShader=`uniform float windTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 plant=instanceMatrix[3].xyz;
      float breeze=sin(plant.z*.47+windTime*1.4+plant.x*.73);
      transformed.x+=${v}*uv.y*breeze;
      vNormal=normalize(normalMatrix*vec3(.09*breeze,.87,.17));
    `),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`),a&&(u.vertexShader=`varying float reedY;
`+u.vertexShader.replace("#include <project_vertex>",`
        reedY=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
        #include <project_vertex>
      `),u.fragmentShader=`varying float reedY;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,smoothstep(-.23,.04,reedY));
        #include <opaque_fragment>
      `))};const c=[],h=[],r=[],p=[];for(let u=0;u<2;u++){const v=u*1.57;for(let f=0;f<4;f++){const d=(f%2-.5)*(a?1.46:1.25);c.push(d*Math.cos(v),f<2?-.08:a?1.25:e?.6:.48,d*Math.sin(v)),h.push(f%2,f<2?0:1),p.push(0,1,0)}const m=4*u;r.push(m,m+1,m+2,m+2,m+1,m+3)}const g=new pe;return g.setAttribute("position",new Z(c,3)),g.setAttribute("normal",new Z(p,3)),g.setAttribute("uv",new Z(h,2)),g.setIndex(r),{mat:l,geometry:g}}const ua=Vo();function Oe(a){const e=new xo(1,a===0?1:3);e.deleteAttribute("uv"),e.deleteAttribute("normal");const t=bo(e);e.dispose();const s=t.attributes.position,i=o=>Math.sign(o)*Math.abs(o)**(.72+.09*a);for(let o=0;o<s.count;o++){const n=s.getX(o),l=s.getY(o),c=s.getZ(o),h=.82+.29*ue(a*13+n*1.65+l,c*1.75-l)+.096*ue(n*5,c*5+l),r=i(l)*h*(.33+.083*a)-.06+.078*n-.042*c;s.setXYZ(o,(i(n)*h+.16*l)*.54,r,(i(c)*h-.11*n)*(.86-.085*a))}return t.computeVertexNormals(),{geometry:t,mat:ua}}function ma(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"rgba(24,18,8,.59)"),t.addColorStop(.4,"rgba(24,18,8,.29)"),t.addColorStop(1,"rgba(24,18,8,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const s=new he(10,10);s.rotateX(-Math.PI/2);const i=new ne({map:new re(a),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return{geometry:s,mat:i}}const Te={grass:Be(!1,!1),flower:Be(!1,!0),reed:Be(!0,!1),shade:ma(),rock0:Oe(0),rock1:Oe(1),rock2:Oe(2)};function ga(a,e,t,s){const i=a.vertices;if(!i.some((r,p)=>p%3===1&&r<.55)||!i.some((r,p)=>p%3===1&&r>-.55))return{vertices:i,colors:a.colors,indices:e};const o=Array.from(i),n=Array.from(a.colors);let l=e;for(let r=0;r<2;r++){let p=function(m,f){const d=o[3*m+1],w=o[3*f+1];if(Math.min(d,w)>.55||Math.max(d,w)<-.55)return-1;const b=Math.min(m,f)*v+Math.max(m,f),M=u.get(b);if(M!==void 0)return M;const S=o.length/3;u.set(b,S);for(let D=0;D<3;D++)o.push((o[3*m+D]+o[3*f+D])*.5),n.push((n[3*m+D]+n[3*f+D])*.5);return t.push((t[2*m]+t[2*f])*.5,0),S};const g=[],u=new Map,v=o.length/3;for(let m=0;m<l.length;m+=3){const f=l[m],d=l[m+1],w=l[m+2],b=p(f,d),M=p(d,w),S=p(w,f);b<0&&M<0&&S<0?g.push(f,d,w):b>=0&&M>=0&&S>=0?g.push(f,b,S,b,d,M,M,w,S,b,M,S):b<0&&M<0?g.push(w,S,d,S,f,d):M<0&&S<0?g.push(f,b,w,b,d,w):S<0&&b<0?g.push(d,M,f,M,w,f):b<0?g.push(w,S,M,S,f,d,S,d,M):M<0?g.push(f,b,S,b,d,w,b,w,S):g.push(d,M,b,M,w,f,M,f,b)}l=g}const c=a.i*$,h=a.j*$;for(let r=0;r<o.length;r+=3){const p=o[r+1];if(Math.abs(p)>=.31)continue;const g=c+o[r],u=h+o[r+2],v=.22*(ue(g*.46,u*.46)-.5)+.095*(ue(g*1.35,u*1.35)-.5);o[r+1]+=v*(1-fe(.025,.31,Math.abs(p)))}return s>=0&&va(o,l,c,h,s,a.props),{vertices:new Float32Array(o),colors:new Float32Array(n),indices:l}}function va(a,e,t,s,i,o){for(let n=0;n<e.length;n+=3){const l=3*e[n],c=3*e[n+1],h=3*e[n+2];if(Math.min(a[l+1],a[c+1],a[h+1])>.55||Math.max(a[l+1],a[c+1],a[h+1])<-.43)continue;const r=b=>N(n+t,s,b+571),p=Math.sqrt(r(0)),g=r(1)*p,u=b=>a[l+b]*(1-p)+a[c+b]*(p-g)+a[h+b]*g,v=t+u(0),m=u(1),f=s+u(2);if(m<-.43||m>.55)continue;const d=ue(v*.19+8,f*.19),w=r(2)*Math.PI*2;if(d>.61&&m>-.32&&m<.36)r(3)<.32+.14*i&&o.push({x:v,y:m,z:f,angle:w,s:.52+r(4)*.84,k:"reed"});else if(r(3)<(.17+.064*i)*(.55+fe(.44,.16,d))){const b=.105+Math.pow(r(4),2.6)*(.58+.62*r(5));if(m<-.19-.31*b||m>.32&&b>.51)continue;o.push({x:v,y:m,z:f,angle:w,s:b,k:b<.32?"rock0":r(6)<.5?"rock1":"rock2"})}}}const xa=Ho(),ba=[ct(!1),ct(!0)],wa=new me({vertexColors:!0,side:ve}),ya=Yo(),mt=new me({color:11974833}),_t=[];for(let a=0;a<O;a++)for(let e=0;e<O;e++){const t=a*(O+1)+e;_t.push(t,t+O+1,t+1,t+1,t+O+1,t+O+2)}function Ma(a,e){const t=new pe,s=[];for(let n=0;n<a.vertices.length;n+=3){const l=He(a.i*$+(n/3%(O+1)-O/2)*$/O,a.j*$+(Math.floor(n/3/(O+1))-O/2)*$/O);s.push(l.d-l.width,0)}const i=ga(a,_t,s,e);t.setAttribute("position",new Me(i.vertices,3)),t.setAttribute("color",new Me(i.colors,3)),t.setAttribute("uv",new Z(s,2)),t.setIndex(i.indices),t.computeVertexNormals();const o=new ee(t,xa);return o.receiveShadow=!0,o.renderOrder=2,o}function ka(a,e,t,s,i){const o=e.i*$,n=e.j*$,l=[],c=new Et(o,n,t);if(s)for(let r=0;r<e.vertices.length;r+=3){const p=e.vertices[r]+o,g=e.vertices[r+1],u=e.vertices[r+2]+n,v=N(r,e.i,e.j+34);if(g>1&&v<.033*(i+1)){const{u:m,v:f}=De(p,u),d=He(m,f);d.d>d.width+2&&e.props.push({x:p,y:g,z:u,angle:v*47,s:.76+v*3,k:v<.029?"flower":"grass"})}}function h(r,p,g,u,v,m=!1){const f=m?2.55:v?2.75:4.45,d=[],w=[],b=[],M=[];let S=new Map,D=new Map,F=g;const R=(z,G,L)=>{const V=z===F?S:z===F+2?D:void 0;let H=V?.get(G);if(!H){const le=r?p+G:z,I=r?z:p+G,{x:y,z:_}=Ue(le,I);H=[y-o,Le(le,I),_-n],V?.set(G,H)}return[H[0],H[1]+L,H[2]]},T=Po(r,m),U=r?960:640;for(let z=g;z<u;z+=2){F=z;const G=S;S=D,D=G,D.clear();const L=Math.abs(z+1-Math.round((z+1)/U)*U)<(r?5:6),V=Co(r,p,z,f),H=r&&Math.abs(z+1-320-Math.round((z+1-320)/960)*960)<6,le=c.segment(R,p,z,f,T,r,V,L||H);for(const I of[-1,1]){if(le){const y=R(z,I*f,T),_=R(z+2,I*f,T);s&&t.push(To(y,_,o,n));for(const k of[.48,.87]){const C=[y[0],y[1]+k,y[2]],A=[_[0],_[1]+k,_[2]];l.push(...C,...A,y[0],C[1]+.1,y[2],y[0],C[1]+.1,y[2],...A,_[0],A[1]+.1,_[2])}if(V&&z%16===0){const k=R(z+2,I*f,T-.4),C=R(z,I*f,T-.4),A=Math.max(2,C[1]+1);l.push(...C,...k,C[0],C[1]-A,C[2],C[0],C[1]-A,C[2],...k,k[0],k[1]-A,k[2])}if(l.push(...y,..._,y[0],y[1]-.45,y[2],y[0],y[1]-.45,y[2],..._,_[0],_[1]-.45,_[2]),z%6===0){const k=R(z+.14,I*f,T);l.push(...y,...k,y[0],y[1]+1,y[2],...k,k[0],k[1]+1,k[2],y[0],y[1]+1,y[2])}}if(!v&&!L&&!V&&z%32===0){const[y,_,k]=R(z,I*(f+.6),0);e.props.push({x:y+o,y:_,z:k+n,k:"post",angle:r?0:1.57,s:1})}if(s&&!V&&!L)for(let y=0;y<da(i);y++){const _=ha(p,z,I,r,v,y),k=p+I*(f+_.offset),C=r?k:_.at,A=r?_.at:k,ze=He(C,A);if(ze.d<ze.width+.39)continue;const{x:Ne,z:be}=Ue(C,A);e.props.push({x:Ne,y:Le(C,A),z:be,k:_.kind,angle:_.angle,s:_.size})}}if(!V&&!L)for(const I of[-1,1]){const y=d.length/3;for(const k of[z,z+2])for(const C of[0,Mt(p,k,I,r,v)])d.push(...R(k,I*(f+C),C?-.035:T)),w.push(.5+I*(.5+C/(2*f)),(k-Math.floor(g/120)*120)/12),b.push(0);r===(I===1)?M.push(y,y+2,y+1,y+2,y+3,y+1):M.push(y,y+1,y+2,y+2,y+1,y+3);const _=pa(p,z,I,r,v,i);if(_){const{along:k,across:C,size:A,angle:ze}=_,Ne=Math.max(0,1-k-C),be=Math.max(0,k+C-1),Fe=W=>d[3*y+W]*Ne+d[3*y+3+W]*(C-be)+d[3*y+6+W]*(k-be)+d[3*y+9+W]*be,et=Fe(0),tt=Fe(1),ot=Fe(2),je=d.length/3;d.push(et,tt+.41*A,ot);for(let W=0;W<6;W++){const at=ze+W*Math.PI/3;d.push(et+.67*A*Math.cos(at),tt-.26*A,ot+A*Math.sin(at)),M.push(je,je+1+(W+1)%6,je+1+W)}for(let W=0;W<7;W++)w.push(1.09,0),b.push(0)}}for(const I of[0,1]){const y=I?f:0,_=I?0:-f,k=d.length/3;for(const C of[z,z+2])for(const A of[_,y])d.push(...R(C,A,T+(A===0?.025:0))),w.push(A/(2*f)+.5,(C-Math.floor(g/120)*120)/12),b.push(L?0:1);r?M.push(k,k+2,k+1,k+2,k+3,k+1):M.push(k,k+1,k+2,k+2,k+1,k+3)}}const E=new pe;E.setAttribute("position",new Z(d,3)),E.setAttribute("uv",new Z(w,2)),E.setAttribute("painted",new Z(b,1)),E.setIndex(M),E.computeVertexNormals();const B=new ee(E,ba[+v]);B.receiveShadow=!0,B.renderOrder=1,a.add(B)}if(e.i%2===0&&h(!0,o,n-160,n+160,e.i%4!==0),e.j%3===0&&h(!1,n,o-160,o+160,e.j%6!==0),(e.j-1)%3===0)for(let r=Math.floor((o-188)/640)*640;r<=o+188;r+=640){const p=Ft(r,n),g=r+p*188,u=Math.max(o-160,Math.min(r,g)),v=Math.min(o+160,Math.max(r,g));if(u<v&&h(!1,n,u,v,!0,!0),g>=o-160&&g<o+160){jt(a,e,g,n,p);const m=g+p*14,f=n+10;_o(m,f)>1&&e.props.push({...Ue(m,f),y:Le(m,f),angle:0,k:"home",s:.62})}}if(c.attach(a),l.length){const r=new pe;r.setAttribute("position",new Z(l,3)),r.computeVertexNormals(),mt.side=ve,a.add(new ee(r,mt))}}class _a{constructor(e,t,s){this.d=e,this.close=t,this.plants=s,this.group.add(Ma(e,t?s:-1)),ka(this.group,e,this.blocks,t,s),t&&(Nt(this.group,e),wo(this.group,e));const i={};for(const n of e.props){if((n.k==="grass"||n.k==="flower"||n.k==="pine"||n.k==="birch")&&!yo(n))continue;const l=n.k==="pine"||n.k==="birch";if(n.k==="grass"||n.k==="flower"){const{u:r,v:p}=De(n.x,n.z);if(["snow","desert","canyon"].includes(rt(r,p)))continue}const c=N(Math.floor(n.x),Math.floor(n.z),652);if(l&&c>[.5,.75,.9,.98,1][s])continue;let h=n.k;l&&(t?N(Math.floor(n.x),Math.ceil(n.z))>.52&&(h=h==="pine"?"spruce":"oak"):h+="Far"),(i[h]??=[]).push(n),!l&&!Te[n.k]&&n.k!=="post"&&this.blocks.push(...Mo(n)),t&&(l||n.k==="home"||n.k==="church"||n.k==="barn")&&(i.shade??=[]).push({...n,y:n.y+.12,s:n.s*(l?1.06:2.33)})}const o=new yt;for(const[n,l]of Object.entries(i)){const c=new Ve(Te[n]?.geometry??ke[n]?.geometry??ko[n],Te[n]?.mat??ke[n]?.mat??(["home","barn","church"].includes(n)?ya:wa),l.length),h=n.startsWith("rock");c.castShadow=t&&(!Te[n]||h),c.receiveShadow=t&&n!=="shade",l.forEach((r,p)=>{o.position.set(r.x-e.i*$,r.y,r.z-e.j*$),o.rotation.y=r.angle,o.scale.setScalar(r.s),ke[n]&&(o.scale.y*=.82+.4*N(r.x|0,r.z|0)),h&&o.scale.set(r.s*(.65+.6*N(p,44)),r.s*(.66+.6*N(p,45)),r.s),o.updateMatrix(),c.setMatrixAt(p,o.matrix);const g=.76+.31*N(p,e.i,e.j),u=new $e(g,g,g*.965);if(["birch","pine","oak","spruce","birchFar","pineFar"].includes(n)){const{u:v,v:m}=De(r.x,r.z);rt(v,m)==="snow"&&u.setRGB(1.9,1.62,3.8),So(v,m)==="Höstskogen"&&u.setRGB(2.51,.49+N(p,44)*.59,.18)}if(h){const v=N(p,e.i,93)-.5;u.setRGB(g*(1+.34*v),g,g*(.97-.35*v))}else if(n==="grass"||n==="flower"){const v=fe(.27,.75,ue(r.x*.095,r.z*.095));u.setRGB(g*(.78+.48*v),g*(.86+.13*v),g*(.87-.16*v))}c.setColorAt(p,u)}),this.group.add(c)}}group=new fa;blocks=[];dispose(){this.group.removeFromParent();for(const e of this.group.children)e instanceof Ve?e.dispose():(e instanceof ee||e instanceof zo)&&e.geometry.dispose()}}const Q=new wt,Se=new oa(Q),Ie=sa(Q),Je=new ia(Q,Ie),Ct=new la(Q),Tt=new ra,Pt=new ca(Q);async function Ca(a){await kt(a.textures)}function Ta(a,e){Se.glow=e.glow,Oo(e),Ie.apply(a,e),Je.apply(e),kt(e.textures)}function Pa(a){Se.reflect(a,Q,0,0),Tt.release(),Je.release(),Q.traverse(e=>{e instanceof bt&&(e.shadow.map?.dispose(),e.shadow.map=null)}),Ct.clear(),Pt.clear()}function Da(a,e,t,s,i,o,n,l,c){j.originXZ.value.set(i,o),j.windTime.value=n,j.vehicleXZ.value.set(t.x,t.z),j.vehicleDir.value.set(Math.sin(t.heading),-Math.cos(t.heading)),j.braking.value=+t.braking,j.wet.value=c.wet,j.gust.value=c.wind,j.rainHits.value=s.particles>=2?c.rain*(1-c.snow):0,j.beads.value=s.particles>=2?c.wet:0,Ie.tick(e,n,i,o,c,s),Q.environmentIntensity=(s.reflection===0?.34:.69)*(1-.48*c.cloud),j.contact.value=0,Je.tick(a,Se.root,t.x,t.z,n),Ct.update(t,s.particles,n,i,o),Pt.update(t,s.particles,c.wet,l,n,i,o,a.domElement.height),Se.reflect(a,Q,n,s.reflection),j.contact.value=+Se.body.visible,Tt.draw(a,Q,e,Ie.sun,s.post,1-c.cloud)}export{_a as Chunk,Ta as apply,Da as draw,Pa as park,Ca as prepare,Q as scene,Se as vehicle};
