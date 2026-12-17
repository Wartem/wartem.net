import{a as Dt,b as It,c as At,R as Ft,l as Nt,S as Et,w as Lt,r as Ut}from"./screen-B8o7srxQ.js";import{U as ne,M as me,D as xe,V as ve,a3 as jt,R as He,a4 as Xt,S as le,a5 as Wt,u as vt,Q as Ae,a6 as Zt,G as J,a7 as qt,a8 as Bt,a9 as Ot,E as Gt,H as nt,J as rt,K as xt,N as re,P as he,c as Je,F as Z,aa as Vt,C as ce,ab as bt,B as pe,e as Ht,b as Te,o as ee,m as Yt,ac as Kt,ad as $t,v as Qt,ae as Jt,af as eo,W as to,X as De,Y as oo,Z as wt,_ as ao,a1 as so,h as D,ag as io,$ as no,x as ro,i as ke,ah as lt,a2 as lo,a0 as yt,ai as co,aj as fo,ak as ho,O as Mt,al as po,n as Ye,am as uo,p as Se,an as Ue,ao as mo,ap as go,aq as vo,ar as kt,as as ue,at as xo,z as de,I as bo,au as wo,T as $,f as yo,g as Mo,j as je,k as ko,l as So,av as zo,aw as _o,L as Co,ax as Ke,A as O,q as To,r as Xe,w as We,s as Po,t as Ro,y as Do}from"./index-B6oHb5ua.js";/*! The MIT License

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
 */const Io="/onroad/assets/day-C9Oyk-u8.webp",Ao="/onroad/assets/evening-C_5VqRbF.webp",Fo="/onroad/assets/field-Bl6Q_aF-.webp",No="/onroad/assets/gravel-surface-DC_427Tt.webp",Eo="/onroad/assets/gravel-NNrFvSqI.webp",Lo="/onroad/assets/ground-surface-frQ0Evfx.webp",Uo="/onroad/assets/ground-L7kQiwxS.webp",jo="/onroad/assets/planks-Ns9e408-.webp",Xo="/onroad/assets/road-surface-C_59eR8l.webp",Wo="/onroad/assets/road-CRE9nKNR.webp",Zo="/onroad/assets/stones-gXYDPuua.webp",qo=Object.assign({"./art/day.webp":Io,"./art/evening.webp":Ao,"./art/field.webp":Fo,"./art/gravel-surface.webp":No,"./art/gravel.webp":Eo,"./art/ground-surface.webp":Lo,"./art/ground.webp":Uo,"./art/planks.webp":jo,"./art/road-surface.webp":Xo,"./art/road.webp":Wo,"./art/stones.webp":Zo}),Bo=["road","gravel","ground"],$e=["day","evening","road","gravel","ground","field","planks","stones","road-surface","gravel-surface","ground-surface"];function Oo(a){const e=a.endsWith("-surface")?[128,128,212]:a==="road"?[102,102,105]:a==="field"?[78,87,42]:[161,141,109],t=new vt(new Uint8Array([...e,255]),1,1);return a.endsWith("-surface")||(t.colorSpace=le),t.needsUpdate=!0,t}const Y=Object.fromEntries($e.map(a=>[a,{value:Oo(a)}]));let Ze=0,ct=-1;const Go={road:4096,field:2048,gravel:2048};async function St(a){if(a===ct)return;ct=a;const e=++Ze,t=Wt[a],s=async r=>{const o=r==="day"||r==="evening",n=Y[r],i=o?Math.min(t*2,4096):Math.min(t,Go[r]??1024);if(n.value.image?.width!==i)try{const l=await fetch(qo["./art/"+r+".webp"]);if(!l.ok)throw Error(String(l.status));const m=await l.blob(),d=await createImageBitmap(m,{resizeWidth:i,resizeHeight:o?i/4:i,resizeQuality:"high",imageOrientation:"flipY",colorSpaceConversion:"none"});if(e!==Ze){d.close();return}const c=new jt(d);c.wrapS=He,c.wrapT=o?Xt:He,r.endsWith("-surface")||(c.colorSpace=le),c.anisotropy=[2,4,8,8][a],c.needsUpdate=!0;const g=n.value;n.value=c,g.dispose(),g.image instanceof ImageBitmap&&g.image.close()}catch(l){console.warn("Material missing",r,l)}};for(let r=0;r<$e.length&&e===Ze;r+=3)await Promise.all($e.slice(r,r+3).map(s))}const se={dayTex:Y.day,eveningTex:Y.evening,sunDir:{value:new ve},evening:{value:1},rainy:{value:0},elapsed:{value:0}},et=`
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
`,E={originXZ:{value:new ne},wet:{value:0},gust:{value:0},rainHits:{value:0},beads:{value:0},windTime:{value:0},fine:{value:1},asphaltTex:Y.road,stoneTex:Y.stones,grassTex:Y.field,soilTex:Y.ground,soilNR:Y["ground-surface"],woodTex:Y.planks,vehicleXZ:{value:new ne},vehicleDir:{value:new ne},braking:{value:0},contact:{value:0}};function Vo(a){E.fine.value=+(a.textures!==0)}const zt=`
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
`,Ho=`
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
`;function Fe(a,e=!1){Object.assign(a.uniforms,E),a.vertexShader=`varying vec3 absolute; varying vec2 coord; uniform vec2 originXZ;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec4 pos=vec4(position,1.);
    #ifdef USE_INSTANCING
      pos=instanceMatrix*pos;
    #endif
    absolute=(modelMatrix*pos).xyz+vec3(originXZ.x,0.,originXZ.y);
    coord=uv;
  `),a.fragmentShader=`varying vec3 absolute; varying vec2 coord; uniform float wet,fine;
  `+zt+(e?Ho:"")+a.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
      float distanceHaze=length(absolute-(cameraPosition+vec3(originXZ.x,0.,originXZ.y)))*fogDensity;
      float lowMist=exp(-max(0.,absolute.y)*.092);
      float depthFog=1.-exp(-distanceHaze*distanceHaze*(.85+.68*lowMist));
      gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,depthFog);
    #endif
  `),a.fragmentShader=`uniform vec2 originXZ;
`+a.fragmentShader}function ft(a){const e=new Ae({roughness:.82,metalness:0}),t=Bo[a?1:0];return e.customProgramCacheKey=()=>t,e.onBeforeCompile=s=>{Fe(s,!0),Object.assign(s.uniforms,{aggregate:Y[t],packedNR:Y[a?"gravel-surface":"road-surface"]}),s.vertexShader=`attribute float painted;varying float markings;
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
    `)},e}const _t=`
  if(absolute.y<0.){
    vec3 eye=cameraPosition+vec3(originXZ.x,0.,originXZ.y)-absolute;
    float path=-absolute.y/max(.21,normalize(eye).y);
    outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,exp(-vec3(3.2,1.78,1.51)*path));
  }
`;function Yo(){const a=new Ae({color:9670278,roughness:.89});return a.onBeforeCompile=e=>{Fe(e),e.fragmentShader=`uniform sampler2D stoneTex,soilNR;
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
      `).replace("#include <opaque_fragment>",_t+`
#include <opaque_fragment>`)},a}function Ko(){const a=new me({vertexColors:!0});return a.onBeforeCompile=e=>{Fe(e,!0),e.vertexShader=`varying vec3 fieldMasks;
`+zt+e.vertexShader.replace("coord=uv;",`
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
        ${_t}
        vec2 rel=absolute.xz-vehicleXZ;
        if(contact>0. && dot(rel,rel)<12.){
          float lateral=abs(dot(rel,vec2(vehicleDir.y,-vehicleDir.x)));
          outgoingLight*=contactLight(lateral,dot(rel,vehicleDir));
        }
        #include <opaque_fragment>
      `)},a}function $o(){const a=new me({vertexColors:!0,side:xe});return a.onBeforeCompile=e=>{Fe(e),e.fragmentShader=`uniform sampler2D woodTex;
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
    `)},a}const be=(a,e=.1,t=.53)=>new Ae({color:a,metalness:e,roughness:t}),H=new Kt({color:1992074,metalness:.42,roughness:.29,clearcoat:.76,clearcoatRoughness:.18,envMapIntensity:1.75}),X=be(11647674,.79,.24),ge=be(1448735),T=be(1053721),Me=be(2633267),fe=be(2507346,.35,.17);fe.envMapIntensity=2.28;fe.onBeforeCompile=a=>{Object.assign(a.uniforms,se),a.fragmentShader=et+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float shape=smoothstep(.04,.7,R.y);
    R.y=abs(R.y)*.48;
    vec3 pane=cloudsAt(normalize(R));
    outgoingLight+=mix(vec3(.006,.011,.013),pane*vec3(.095,.145,.19),shape);
    #include <opaque_fragment>
  `)};const dt=new re({color:16723475}),ae=be(6121581,.7,.38);function Qe(a){const e=new Map;for(const t of a.children)if(t instanceof ee&&!t.material.transparent){const s=e.get(t.material)??[];s.push(t),e.set(t.material,s)}for(const[t,s]of e){if(s.length<2)continue;const r=s.map(o=>{o.updateMatrix();const n=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return(!t.hasOwnProperty("map")||!t.map)&&n.deleteAttribute("uv"),n.applyMatrix4(o.matrix),o.removeFromParent(),o.geometry.dispose(),n});q(a,Yt(r),t,0,0,0),r.forEach(o=>o.dispose())}}function Qo(a){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),s=t.createRadialGradient(128,128,30,128,128,125);s.addColorStop(0,"#1d282c"),s.addColorStop(1,"#0b1115"),t.fillStyle=s,t.fillRect(0,0,256,256),t.textAlign="center",t.textBaseline="middle",t.font="bold 17px sans-serif";for(let o=0;o<7;o++){const n=4.62*(o/6-.5);t.fillStyle=o>4&&!a?"#ee713a":"#dfeff6",t.fillText(String(a?o*30:o),128+82*Math.sin(n),128-82*Math.cos(n))}t.font="15px sans-serif",t.fillStyle="#cadfd8",t.fillText(a?"km/h":"× 1000",128,180);const r=new ce(e);return r.colorSpace=le,new re({map:r,toneMapped:!1})}function Jo(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"#ffffff"),t.addColorStop(.3,"rgba(255,244,227,.31)"),t.addColorStop(1,"rgba(255,246,236,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ce(a)}const ea=Jo();H.onBeforeCompile=a=>{a.uniforms.beads=E.beads,a.fragmentShader=`varying vec3 coatP; uniform float beads;
`+a.fragmentShader,a.vertexShader=`varying vec3 coatP;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coatP=position;`),Object.assign(a.uniforms,se),a.fragmentShader=et+a.fragmentShader.replace("#include <opaque_fragment>",`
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
  `)};const ye=new Ae({color:11210769,emissive:16718345,emissiveIntensity:.32}),qe=new re({color:16776421}),ta=new re({color:16734255});function q(a,e,t,s,r,o){const n=new ee(e,t);return n.position.set(s,r,o),a.add(n),n.castShadow=!0,n.receiveShadow=!0,n}function b(a,e,t,s,r,o,n,i,l=0){return q(a,l?new Ft(o,n,i,2,l):new Ht(o,n,i),e,t,s,r)}function ie(a,e,t,s,r,o,n){return q(a,new xt(o,n,10,40),e,t,s,r)}function oa(a,e,t,s,r,o,n){const i=document.createElement("canvas");i.width=512,i.height=128;const l=i.getContext("2d");l.fillStyle="#eff2eb",l.fillRect(0,0,512,128),l.fillStyle="#275088",l.fillRect(0,0,47,128),l.fillStyle="white",l.font="36px sans-serif",l.fillText("S",12,104),l.fillStyle="#172027",l.font="bold 110px monospace",l.textAlign="center",l.fillText(e,275,103);const m=new ce(i);m.colorSpace=le,q(a,new he(t,s),new me({map:m}),r,o,n)}function Be(a,e,t){const s=[],r=[];t.forEach(([n,i,l,m,d],c)=>{for(const[g,h]of[[-l,i],[-l,i+.11],[-d-.035,m-.04],[-d+.05,m],[0,m+.016],[d-.05,m],[d+.035,m-.04],[l,i+.11],[l,i]])s.push(g,h,n);if(c>0)for(let g=0;g<8;g++){const h=(c-1)*9+g;r.push(h,h+9,h+1,h+1,h+9,h+10)}});for(let n=1;n<8;n++){const i=9*(t.length-1);r.push(0,n,n+1,i,i+n+1,i+n)}const o=new pe;o.setAttribute("position",new Z(s,3)),o.setIndex(r),o.computeVertexNormals(),e.side=xe,q(a,o,e,0,0,0)}function aa(){const a=new J;q(a,new Te(.351,.351,.238,40),ge,0,0,0).rotation.z=Math.PI/2;for(const e of[-1,1]){for(const t of[-.062,0,.062])e>0&&(ie(a,T,t,0,0,.351,.004).rotation.y=Math.PI/2);ie(a,ge,e*.101,0,0,.298,.05).rotation.y=Math.PI/2,ie(a,X,e*.127,0,0,.219,.013).rotation.y=Math.PI/2,q(a,new Te(.18,.18,.022,24),Me,e*.119,0,0).rotation.z=Math.PI/2;for(let t=0;t<8;t++){const s=t*Math.PI/4;b(a,X,e*.138,.117*Math.sin(s),.117*Math.cos(s),.019,.037,.19).rotation.x=-s}ie(a,ae,e*.13,0,0,.187,.009).rotation.y=Math.PI/2;for(let t=0;t<5;t++){const s=t*Math.PI*.4;q(a,new Te(.009,.009,.012,6),T,e*.162,.035*Math.cos(s),.035*Math.sin(s)).rotation.z=Math.PI/2}q(a,new Te(.055,.055,.022,20),X,e*.15,0,0).rotation.z=Math.PI/2}return Qe(a),a}class sa{mirrors=[];targets=[];mirrorView=new Zt(42,1.98,.12,430);mirrorIndex=0;nextMirror=-1;halos=[];glow=1;front;rear;root=new J;body=new J;inside=new J;wheels=[];wheel=new J;needles=[];constructor(e){const t=this.body;e.add(this.root),this.root.add(t,this.inside),Be(t,H,[[-2.31,.37,.79,.77,.71],[-2.09,.34,.92,.914,.83],[-1.39,.33,.946,.985,.862],[-.71,.295,.953,1.023,.88],[.69,.295,.95,1.057,.88],[1.68,.321,.95,1.076,.86],[2.21,.39,.893,1.05,.81]]);for(const r of[-1,1])b(t,H,0,.456,r*2.15,1.813,.38,.38,.105);b(t,T,0,.306,0,1.846,.17,4.52,.066),b(t,H,0,.701,2.185,1.769,.521,.183,.076),b(t,T,0,.332,2.269,1.722,.174,.196,.064),b(t,X,0,.404,2.365,1.51,.026,.014),Be(t,fe,[[-1.018,.92,.835,1.029,.79],[-.26,.92,.86,1.502,.69],[.36,.94,.864,1.543,.693],[1.811,.975,.836,1.503,.689],[2.182,.964,.841,1.083,.758]]),Be(t,H,[[-.36,1.402,.729,1.524,.632],[-.12,1.421,.753,1.563,.67],[.52,1.431,.754,1.587,.68],[1.41,1.425,.75,1.571,.69],[1.923,1.39,.729,1.544,.655]]);for(const r of[-1,1])b(t,ae,r*.603,1.578,.781,.013,.012,1.67,.005),b(t,T,r*.57,.563,2.32,.33,.041,.045,.02),b(t,ae,r*.57,.568,2.342,.28,.012,.008);b(t,H,0,.989,2.202,1.68,.13,.143,.044),b(t,T,0,.934,2.285,1.613,.06,.02,.008),b(t,ae,0,.797,2.288,.53,.024,.016),b(t,T,0,.482,2.349,1.25,.04,.027,.01),b(t,T,0,1.47,2.047,1.39,.064,.061,.023),b(t,H,0,1.51,1.923,1.53,.115,.305,.037),b(t,ye,0,1.497,2.081,.72,.034,.021);const s=b(t,Dt(fe),0,1.279,2.025,1.475,.546,.034,.016);s.rotation.x=-.722,b(t,T,0,1.067,2.194,1.6,.059,.038),this.rear=It(s),this.front=At(this.root),b(t,X,0,.933,2.298,1.612,.011,.009),b(t,T,0,.688,2.279,.565,.163,.028,.021),oa(t,"ERIK 01",.51,.125,0,.692,2.297),ie(t,X,0,.849,2.286,.044,.008),b(t,X,0,.849,2.286,.115,.012,.008),b(t,T,0,.602,-2.337,.92,.305,.081,.035);for(let r=-6;r<=6;r++)b(t,X,r*.065,.607,-2.387,.016,.23,.015);for(const r of[-1,1]){b(t,qe,.658*r,.714,-2.307,.415,.114,.046,.017),b(t,T,.911*r,.426,0,.074,.211,2.02,.022),b(t,X,.936*r,.347,0,.043,.035,1.985),b(t,ye,r*.702,.882,2.272,.355,.143,.047,.024),b(t,ye,r*.817,1.042,2.212,.112,.38,.065,.028).rotation.x=-.31,b(t,dt,r*.695,.919,2.298,.313,.018,.009),b(t,dt,r*.84,.883,2.297,.021,.082,.009),b(t,qe,r*.702,.859,2.299,.175,.017,.01),b(t,T,r*.7,.799,2.276,.34,.018,.027);const o=new qt(new Bt({map:ea,color:16723988,depthWrite:!1,transparent:!0,blending:Ot}));o.position.set(r*.704,.9,2.344),this.halos.push(o),t.add(o);const n=o.clone();n.material=o.material.clone(),n.material.color.setHex(16773072),n.position.set(r*.67,.716,-2.36),this.halos.push(n),t.add(n),b(t,ye,r*.704,.461,2.34,.235,.034,.018),b(t,T,r*.63,.292,2.356,.186,.067,.039,.018),b(t,X,r*.683,1.608,.794,.046,.049,1.992,.018);for(const l of[-.08,1.64])b(t,T,r*.682,1.57,l,.071,.074,.179);const i=b(t,H,r*.76,1.267,-.634,.096,.083,.948,.018);i.rotation.x=-.553,b(t,H,r*.762,1.269,2.005,.148,.11,.646,.028).rotation.x=.855;for(const l of[.34,1.41])b(t,T,r*.8,1.263,l,.05,.534,.104).rotation.z=r*.278;b(t,X,r*.865,1.057,.61,.039,.026,2.865);for(const l of[.16,1.198])b(t,X,.923*r,.943,l,.032,.042,.192,.013);b(t,T,r*.932,1.069,-.63,.196,.052,.095,.023),b(t,H,r*1.028,1.119,-.63,.209,.128,.139,.043),b(t,fe,r*1.038,1.12,-.555,.162,.09,.013,.01)}for(let r=0;r<4;r++){const o=r%2?1:-1,n=r<2?-rt:rt,i=aa();i.position.set(o*Gt,nt,n),this.wheels.push(i),this.root.add(i),q(t,new xt(.381,.033,6,36,Math.PI),T,o*.934,.352,n).rotation.y=Math.PI/2}this.dashboard(),Qe(t),Qe(this.inside)}dashboard(){const e=this.inside;b(e,H,0,.849,-1.62,1.79,.088,1.447,.042).rotation.x=-.11,b(e,ge,0,.91,-1.031,1.77,.066,.19,.018),b(e,ae,0,.825,-.303,1.69,.019,.036,.008);for(const o of[-1,1]){b(e,T,o*.905,.78,-.127,.106,.284,1.51,.036),b(e,ae,o*.864,.879,-.147,.01,.025,1.23);const n=new J;n.position.set(o*1.041,1.056,-.65),n.rotation.set(-.19,o<0?.42:-.71,0,"YXZ"),e.add(n),b(n,T,0,0,0,.255,.147,.084,.024);const i=new re({vertexColors:!0});this.mirrors.push(i),b(n,fe,0,0,.042,.229,.122,.008,.004);const l=new he(.219,.111,1,5),m=new Je,d=[];for(const c of[5470611,8560298,11977148,8360328,5662308,4280149]){m.setHex(c);for(let g=0;g<2;g++)d.push(m.r,m.g,m.b)}l.setAttribute("color",new Z(d,3)),q(n,l,i,0,0,.047),b(e,T,o*.93,1.002,-.646,.231,.059,.084,.013),b(e,Me,o*.857,.917,-.654,.084,.235,.164,.022).rotation.z=-o*.13,b(e,Me,o*.831,.938,-.674,.071,.188,.384,.016),b(e,T,o*.853,.904,-.547,.102,.136,.62,.045),b(e,ge,o*.89,.902,-.37,.078,.05,.97,.018)}for(const o of[-.796,.465,.619]){b(e,ge,o,.817,-.29,.127,.098,.037,.014);for(let n=0;n<6;n++)b(e,ae,o,.778+n*.014,-.265,.107,.005,.006)}b(e,Me,0,.744,-.675,1.91,.384,.74,.089),b(e,T,-.38,1.027,-.659,.578,.236,.386,.069);for(const o of[-1,1]){b(e,Me,o*.862,1.32,-.57,.087,.074,1.32,.024).rotation.x=-.63;const n=-.38+.112*o,i=new J;i.position.set(n,1.038,-.454),e.add(i),q(i,new Vt(.088,48),Qo(o>0),0,0,-.002),ie(i,X,0,0,0,.089,.004);for(let m=0;m<=30;m++){const d=(m-15)*.154;b(i,qe,.078*Math.sin(d),.078*Math.cos(d),.005,.002,m%5===0?.014:.006,.002).rotation.z=-d}const l=new J;i.add(l),this.needles.push(l),b(l,ta,0,.034,.011,.003,.069,.003)}e.add(this.wheel),this.wheel.position.set(-.38,.794,-.295),ie(this.wheel,ge,0,0,0,.188,.018),b(this.wheel,T,0,0,0,.356,.049,.036,.014),b(this.wheel,T,0,-.02,0,.159,.128,.071,.031),ie(this.wheel,X,0,0,.037,.023,.003),b(e,ae,.193,.837,-.318,.291,.199,.04,.019),b(e,T,.193,.837,-.31,.273,.189,.044,.015),b(e,fe,.193,.837,-.286,.253,.164,.015);const t=document.createElement("canvas");t.width=384,t.height=248;const s=t.getContext("2d");s.fillStyle="#152a30",s.fillRect(0,0,384,248),s.fillStyle="#a5d6be",s.font="bold 28px sans-serif",s.fillText("ERIK",28,55),s.fillStyle="#c1dada",s.font="18px sans-serif",s.fillText("ON THE ROAD",28,85),s.beginPath(),s.moveTo(0,214),s.lineTo(133,124),s.lineTo(192,174),s.lineTo(252,103),s.lineTo(384,194),s.lineTo(384,248),s.lineTo(0,248),s.fillStyle="#376359",s.fill(),s.fillStyle="#ffcb7a",s.beginPath(),s.arc(309,69,32,0,Math.PI*2),s.fill();const r=new ce(t);r.colorSpace=le,q(e,new he(.244,.15),new re({map:r,toneMapped:!1}),.193,.837,-.273)}reflect(e,t,s,r){const o=[0,0,192,288,448][r];if(this.targets.length&&(!this.inside.visible||o!==this.targets[0].width)&&(this.targets.forEach(l=>l.dispose()),this.targets=[],this.nextMirror=-1,this.mirrors.forEach(l=>{l.map=null,l.vertexColors=!0,l.needsUpdate=!0})),!o||!this.inside.visible||s<this.nextMirror)return;const n=!this.targets.length;if(n)for(const l of this.mirrors){const m=new bt(o,o/2);m.texture.repeat.x=-1,m.texture.offset.x=1,l.map=m.texture,l.vertexColors=!1,l.needsUpdate=!0,this.targets.push(m)}this.nextMirror=s+1/[1,1,16,24,40][r];const i=e.shadowMap.autoUpdate;try{this.root.visible=!1,e.shadowMap.autoUpdate=!1;for(let l=0;l<(n?2:1);l++){const m=this.mirrorIndex++%2,d=m*2-1,c=this.mirrorView;c.position.set(d,1.04,-.6).applyQuaternion(this.root.quaternion).add(this.root.position),c.rotation.set(-.101,this.root.rotation.y+Math.PI+d*.22,0,"YXZ"),e.setRenderTarget(this.targets[m]),e.render(t,c)}}finally{e.setRenderTarget(null),this.root.visible=!0,e.shadowMap.autoUpdate=i}}update(e,t,s,r){this.root.position.set(e.x-t,e.y,e.z-s),this.root.rotation.set(e.pitch,-e.heading,e.roll,"YXZ"),this.inside.visible=r,this.body.visible=!r,this.wheel.rotation.z=-e.steer*11,this.needles[0].rotation.z=2.31-e.rpm/6e3*4.62,this.needles[1].rotation.z=2.31-Math.abs(e.speed)*3.6/180*4.62,ye.emissiveIntensity=e.braking?1.95:.225,this.halos.forEach((o,n)=>{const i=e.braking&&n%2===0?1:.42;o.visible=this.glow>0,o.scale.set(.74+i*.38,.41+i*.35,1),o.material.opacity=i*(this.glow===2?.62:.35)}),this.wheels.forEach((o,n)=>{o.visible=!r,o.position.y=e.wheels[n],o.rotation.set(-e.travel/nt,n<2?-e.wheelAngle:0,0,"YXZ")})}}const ht=[{sun:[-.653,.201,-.763],key:16765589,strength:4.15,zenith:16774109,bounce:10525336,fill:1.26,haze:15128509,exposure:1.01},{sun:[-.59,.94,-.35],key:16773074,strength:2.86,zenith:14282239,bounce:12101520,fill:1.39,haze:12770545,exposure:.91},{sun:[-.62,.76,-.77],key:16770750,strength:2.73,zenith:14215935,bounce:10266027,fill:1.51,haze:12833243,exposure:.98}];function ia(){const a=new Uint8Array(65536);for(let t=0;t<a.length;t++)a[t]=D(t,7)*255;const e=new vt(a,256,256,no);return e.wrapS=e.wrapT=He,e.magFilter=e.minFilter=ro,e.needsUpdate=!0,e}const pt=et+`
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
`,ut=`
varying vec3 wp;
void main(){
  vec4 p=modelMatrix*vec4(position,1.0);wp=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,mt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function na(a){const e=new ve,t={...se,sun:{value:e},clock:{value:0},grain:{value:ia()},offset:{value:new ne},flash:{value:0},drops:{value:0},bow:{value:0},frozen:{value:0},warm:{value:1},rain:{value:0},hasLakeMap:{value:0},lakeMap:{value:null}},s=new ee(new to(2900,40,20),new De({uniforms:t,vertexShader:ut,side:oo,depthWrite:!1,fragmentShader:pt+`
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
    `+mt})),r=new ee(new he(4300,4300),new De({uniforms:t,vertexShader:ut,transparent:!0,depthWrite:!0,defines:{LAKE:1},fragmentShader:pt+`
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
    `+mt}));r.material.polygonOffset=!0,r.material.polygonOffsetFactor=.35,r.material.polygonOffsetUnits=1,r.rotation.x=-Math.PI/2,r.renderOrder=-1,s.renderOrder=4,a.add(s,r);const o=new wt,n=new ao;o.castShadow=!0,o.shadow.bias=-19e-5,o.shadow.normalBias=.036,a.add(o,o.target,n);let i=.00258;const l=new Je(9017768),m=a.fog=new so(12836071);function d(h,x){const u=ht[x.light],f=lo[x.shadows];e.fromArray(u.sun).normalize(),se.sunDir.value.copy(e),se.evening.value=+(x.light===0),se.rainy.value=+(x.light===2),t.warm.value=+(x.light===0),t.rain.value=+(x.light===2),o.color.setHex(u.key),o.intensity=u.strength,n.color.setHex(u.zenith),n.groundColor.setHex(u.bounce),n.intensity=u.fill,h.toneMappingExposure=u.exposure,m.color.setHex(u.haze),m.density=i=[.0039,.00258,.00194,.00152,.00124][x.distance]*(x.light===2?1.12:1),h.shadowMap.enabled=f>0,(o.shadow.mapSize.x!==f||!f)&&(o.shadow.map?.dispose(),o.shadow.map=null,o.shadow.mapSize.set(f||1024,f||1024));const p=[40,44,61,89][x.shadows];Object.assign(o.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:1,far:348}),o.shadow.camera.updateProjectionMatrix()}function c(h,x,u,f,p,v){const w=ht[v.light];se.rainy.value=t.rain.value=p.cloud,t.flash.value=p.flash,t.drops.value=v.particles>=2?p.fall*(1-p.snow):0,t.bow.value=p.wet*Math.max(0,1-p.cloud*2)*Math.max(0,1-p.fall*12),o.intensity=w.strength*(1-p.cloud)**1.65,n.intensity=w.fill+p.cloud*.32+p.flash*2.5,m.color.setHex(w.haze).lerp(l,p.cloud*.89),m.color.addScalar(p.flash*.27);const M=ke(h.position.x+u,h.position.z+f),S=lt("snow",M.u,M.v);t.frozen.value=S,m.density=i*(1+.58*lt("marsh",M.u,M.v)+.21*S)+p.haze*.006,se.elapsed.value=x,t.clock.value=x,t.offset.value.set(u,f),s.position.copy(h.position),r.position.set(h.position.x,0,h.position.z);const P=2*o.shadow.camera.right/o.shadow.mapSize.x,A=new ve(e.z,0,-e.x).normalize(),N=new ve().crossVectors(e,A),C=o.target.position.copy(h.position);C.x+=u,C.z+=f;for(const F of[A,N]){const B=C.dot(F);C.addScaledVector(F,Math.round(B/P)*P-B)}C.x-=u,C.z-=f,o.position.copy(C).addScaledVector(e,173)}function g(h){t.lakeMap.value=h,t.hasLakeMap.value=h?1:0}return{apply:d,tick:c,sun:e,lake:r,reflect:g,cover:()=>t.rain.value}}function ra(a,e,t){const s=document.createElement("canvas");s.width=1024,s.height=512;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,"#427ab4"),o.addColorStop(.33,"#89b7df"),o.addColorStop(.486,t?"#ffebc4":"#eaf6ff"),o.addColorStop(.503,"#a6b0a1"),o.addColorStop(.62,"#585a43"),o.addColorStop(1,"#34393b"),r.fillStyle=o,r.fillRect(0,0,1024,512);const n=512+Math.atan2(a.z,a.x)*512/Math.PI,i=256-Math.asin(a.y)*512/Math.PI,l=r.createRadialGradient(n,i,1,n,i,114);if(l.addColorStop(0,"#fffde0"),l.addColorStop(1,"#fff6d100"),r.fillStyle=l,r.fillRect(0,0,1024,255),e)for(let d=0;d<1024;d++){const c=12+29*(.5+.5*Math.sin(d*.074))*D(d>>2,16)+D(d,8)*8;r.fillStyle="#283e32",r.fillRect(d,256-c,1,c+19)}const m=new ce(s);return m.colorSpace=le,m.mapping=io,m}class la{constructor(e,t){this.scene=e,this.sky=t}baked;capture;probe;spare;face=0;elevation=0;last=new ve(1/0,0,0);cover=0;next=0;key="";release(){this.key="",this.sky.reflect(null),this.scene.environment=null,this.spare?.dispose(),this.spare=void 0,this.face=0,this.baked?.dispose(),this.capture?.dispose(),this.probe=void 0,this.capture=void 0,this.baked=void 0,this.last.x=1/0,this.next=0}apply(e){const t=e.light+":"+e.reflection;t!==this.key&&(this.release(),this.key=t,this.baked=ra(this.sky.sun,e.reflection>=2,e.light===0),this.scene.environment=this.baked,this.scene.environmentIntensity=e.reflection===0?.34:.69,e.reflection>=3&&(this.capture=new $t(e.reflection===4?256:128,{type:Jt,generateMipmaps:!0,minFilter:Qt}),this.spare=this.capture.clone(),this.probe=new eo(.35,3650,this.capture)))}tick(e,t,s,r,o){if(!this.probe||!this.capture||!this.spare)return;if((o+1.2<this.next||this.face&&Math.hypot(s-this.last.x,r-this.last.z)>100)&&(this.face=0,this.next=0,this.last.x=1/0),!this.face){if(o<this.next)return;const x=this.sky.cover();if(Math.hypot(s-this.last.x,r-this.last.z)<14&&Math.abs(x-this.cover)<.18)return;this.cover=x,this.last.set(s,0,r),this.elevation=t.position.y+1.38,this.next=o+1.2}const n=e.getRenderTarget(),i=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=this.capture.texture,d=this.probe,c=this.face,g=e.shadowMap.autoUpdate,h=this.scene.environment;try{if(e.shadowMap.autoUpdate=!1,this.scene.environment=this.baked,t.visible=!1,this.sky.lake.visible=!1,d.position.set(this.last.x+t.position.x-s,this.elevation,this.last.z+t.position.z-r),d.coordinateSystem!==e.coordinateSystem&&(d.coordinateSystem=e.coordinateSystem,d.updateCoordinateSystem()),d.updateMatrixWorld(),m.generateMipmaps=c===5,e.setRenderTarget(this.capture,c),e.render(this.scene,d.children[c]),this.scene.environment=h,++this.face===6){m.needsPMREMUpdate=!0,this.sky.reflect(m),this.scene.environment=m;const x=this.capture;this.capture=this.spare,this.spare=x,this.face=0}return c}catch(x){this.scene.environment=h,this.probe=void 0,console.warn(x)}finally{m.generateMipmaps=!0,e.setRenderTarget(n,i,l),t.visible=!0,this.sky.lake.visible=!0,e.shadowMap.autoUpdate=g}}}class ca{target;scene=new yt;view=new co(-1,1,1,-1,0,1);u={rgb:{value:null},depths:{value:null},sunUV:{value:new ne},size:{value:new ne},clips:{value:new ne},strength:{value:0},level:{value:0}};constructor(){const e=new De({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`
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
        }`});this.scene.add(new ee(new he(2,2),e))}release(){this.target?.dispose(),this.target=void 0,this.u.rgb.value=null,this.u.depths.value=null}draw(e,t,s,r,o,n=1){if(!o||!e.extensions.has("EXT_color_buffer_float")){this.target&&this.release(),e.render(t,s);return}const{width:i,height:l}=e.domElement,m=o===3&&i*l<=84e5?Math.min(2,e.capabilities.maxSamples):0;(!this.target||this.target.samples!==m)&&(this.target?.dispose(),this.target=new bt(i,l,{type:ho,depthTexture:new fo(i,l),samples:m}));const d=this.target;d.setSize(i,l),e.setRenderTarget(d),e.render(t,s),e.setRenderTarget(null);const c=r.clone().multiplyScalar(1100).add(s.position).project(s);this.u.rgb.value=d.texture,this.u.depths.value=d.depthTexture,this.u.level.value=o,this.u.size.value.set(i,l),this.u.clips.value.set(s.near,s.far),this.u.sunUV.value.set(c.x*.5+.5,c.y*.5+.5),this.u.strength.value=c.z>1?0:n*Math.min(1,Math.max(0,1-Math.max(0,Math.abs(c.x)-.87,Math.abs(c.y)-.87)*6)),e.render(this.scene,this.view)}}class fa{cursor=0;count=144;x=NaN;z=NaN;mark=new Mt;mesh;born=new po(new Float32Array(this.count).fill(-100),1);time={value:0};constructor(e){const t=new he(.21,.49).rotateX(-Math.PI/2);t.setAttribute("born",this.born);const s=new re({color:3154712,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});s.onBeforeCompile=r=>{r.uniforms.clock=this.time,r.vertexShader=`attribute float born;uniform float clock;varying float life;
`+r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        life=1.-smoothstep(3.,11.,clock-born);
      `),r.fragmentShader=`varying float life;
`+r.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=life;
#include <opaque_fragment>`)},this.mesh=new Ye(t,s,this.count),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}clear(){this.born.array.fill(-100),this.born.needsUpdate=!0,this.x=NaN}update(e,t,s,r,o){if(e.airborne){this.x=NaN;return}const n=Math.hypot(e.x-this.x,e.z-this.z);if(this.mesh.position.set(-r,0,-o),this.time.value=s,this.mesh.visible=t>0,n>10&&this.clear(),!(n<.42)){if(t&&n<=10&&(e.kind==="grass"||e.kind==="gravel")){const i=Math.sin(e.heading),l=Math.cos(e.heading),m=Math.ceil(n/.46);for(let d=1;d<=m;d++)for(const c of[-.85,.85]){const g=this.x+(e.x-this.x)*d/m+c*l-1.36*i,h=this.z+(e.z-this.z)*d/m+c*i+1.36*l,{h:x,kind:u}=uo(g,h);u===e.kind&&(this.mark.position.set(g,x+(u==="grass"?.034:.13),h),this.mark.rotation.set(e.pitch,-e.heading,e.roll,"YXZ"),this.mark.updateMatrix(),this.mesh.setMatrixAt(this.cursor,this.mark.matrix),this.born.setX(this.cursor,s),this.cursor=(this.cursor+1)%this.count)}this.born.needsUpdate=this.mesh.instanceMatrix.needsUpdate=!0}this.x=e.x,this.z=e.z}}}const Oe=256;class da{cursor=0;serial=0;remainder=0;lastX=NaN;lastZ=NaN;pos=new Se(new Float32Array(Oe*3),3).setUsage(Ue);velocity=new Se(new Float32Array(Oe*3),3).setUsage(Ue);info=new Se(new Float32Array(Oe*4),4).setUsage(Ue);uniforms={wetness:{value:0},time:{value:0},pixels:{value:500},cameraXZ:{value:new ne},tail:{value:0}};points;constructor(e){const t=new pe;t.setAttribute("position",this.pos),t.setAttribute("velocity",this.velocity),t.setAttribute("info",this.info),this.info.array.fill(-100);const s=new De({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`});this.points=new mo(t,s),this.points.frustumCulled=!1,e.add(this.points)}clear(){this.info.array.fill(-100),this.info.needsUpdate=!0,this.remainder=0,this.lastX=NaN,this.lastZ=NaN}update(e,t,s,r,o,n,i,l){const m=[0,56,128,256][t],d=m===0||Math.hypot(e.x-this.lastX,e.z-this.lastZ)>10;if(this.lastX=e.x,this.lastZ=e.z,d&&this.points.visible&&(this.info.array.fill(-100),this.info.needsUpdate=!0),this.points.visible=!d,d)return;this.points.geometry.setDrawRange(0,m),this.uniforms.wetness.value=s,this.uniforms.time.value=o,this.uniforms.pixels.value=l,this.uniforms.cameraXZ.value.set(n,i),this.uniforms.tail.value=e.braking?1:0;const c=Math.abs(e.speed);if(e.airborne||!s&&e.kind==="road"||c<1.6||r<=0)return;const g=(s?Math.sqrt(s):e.kind==="gravel"?1.32:1)*go((c-1.6)/13)*[0,34,65,125][t];if(this.remainder+=r*g,this.remainder<1)return;const h=Math.sin(e.heading),x=Math.cos(e.heading),u=e.speed<0?-1:1;for(;this.remainder>=1;){this.remainder--;const f=this.serial++,p=this.cursor++%m,v=f%2?1:-1,w=D(f,87),M=D(f,13),S=e.kind==="grass"&&M<.52,P=v*(.81+.16*w),A=u*(1.67+M*.36),N=v*(w+.18),C=u*(M+.3);this.pos.setXYZ(p,e.x+x*P-h*A,e.y+.22,e.z+h*P+x*A),this.velocity.setXYZ(p,x*N-h*C,S?1.69+w:s?.61+w:.45+.28*w,h*N+x*C),this.info.setXYZW(p,o,S?.54:s?.55:.82+w*.49,S?2:s?1:0,.51+M*.72)}this.pos.needsUpdate=this.velocity.needsUpdate=this.info.needsUpdate=!0}}class ha extends J{anchor=new ve(NaN,0,0);parentWorld=new vo;updateMatrixWorld(){this.parent&&this.position.equals(this.anchor)&&this.parent.matrixWorld.equals(this.parentWorld)||(super.updateMatrixWorld(!0),this.parent&&(this.parentWorld.copy(this.parent.matrixWorld),this.anchor.copy(this.position)))}}function Pe(a,e=0){const t=document.createElement("canvas");t.width=512,t.height=768;const s=t.getContext("2d");let r=0;const o=()=>D(r++,e*79+(a?61:97));function n(f,p,v,w,M,S){s.beginPath(),s.moveTo(f,p),s.lineTo(v,w),s.strokeStyle=S,s.lineWidth=M,s.stroke()}for(let f=0;f<18;f++)n(256,768,256,59+f*37,2+f*.74,a?"#4b3826":e?"#665242":"#a9997c");if(a)for(let f=0;f<154;f++){const p=627-f*3.93,v=f%2?1:-1,w=(.39+o()*.61)*(9+Math.pow(p/625,.9)*(e?164:218)),M=w*(o()-.2)*.49,S=w*(.15+.18*o()),P=o()*12;n(256,p,256+v*w,p+M,1.3,"#493928");for(let A=0;A<68;A++){const N=A/68,C=256+v*w*N,F=p+N*M+S*Math.sin(N*2.85)*.5,B=(o()-.13)*v*16,U=(o()-.34)*Math.min(83,(1.28-N)*w*.72),te=9+P+6*o()+7*N-U*.105;n(C,F,C+B,F+U,3.8,"hsl(129,29%,"+te+"%)");for(let _=0;_<7;_++){const j=o();n(C+B*j,F+U*j,C+B*j+(o()-.5)*17,F+U*j+(o()-.65)*17,1.63,"hsl(102,29%,"+(te+10*o())+"%)")}}}else for(let f=0;f<24;f++){const p=f%2?-1:1,v=613-f*17,w=(e?196:153)*(.37+.62*o())*Math.sin(.54+f*.106),M=Math.min(v-133,94+165*o()),S=256+w*p,P=v-M;n(256,v,S,P,3+3*o(),"#62563d");for(let A=0;A<6;A++){const N=.37+.63*o(),C=256+N*w*p,F=v-N*M,B=C+(o()-.42)*62,U=F-o()*48;n(C,F,B,U,1.9,"#51412d");const te=17+33*o(),_=32-F*.024+9*o();for(let j=0;j<8;j++){const K=te*o(),G=o()*6.28,V=B+K*Math.cos(G),oe=U+K*Math.sin(G),R=_+o()*8+(U-oe)*.21;s.fillStyle="hsl("+(e?83:96)+",39%,"+(R-8)+"%)",s.beginPath(),s.ellipse(V,oe,11,13,0,0,6.29),s.fill();for(let y=0;y<41;y++){const z=o()*6.28,k=27*Math.sqrt(o()),I=k*Math.sin(z);s.fillStyle="hsl("+(80+24*o())+",42%,"+(R-I*.34+7*o())+"%)",s.beginPath(),s.ellipse(V+k*Math.cos(z),oe+I,1.4+o()*4.5,1.8+o()*4.5,z,0,Math.PI*2),s.fill()}}}}for(let f=0;f<90;f++){const p=f/90,v=2*Math.PI*p,w=256+Math.cos(v)*(a?35:82)*o(),M=68+Math.sin(v)*32*o();if(!a){n(256,210,w,M,.9,"#574428");for(let S=0;S<38;S++){const P=18*o(),A=o()*Math.PI*2;s.fillStyle="hsl("+(82+o()*23)+",39%,"+(31+o()*14)+"%)",s.fillRect(w+Math.cos(A)*P,M+Math.sin(A)*P,3.8,5.4)}}}const i=new ce(t);i.colorSpace=le,i.anisotropy=4;const l=new me({map:i,alphaTest:.31,side:xe,emissive:593158}),m=a?9.8:e?13.5:11.2,d=a?15.7:e?11.2:14.1,c=[],g=[],h=[],x=[];for(let f=0;f<4;f++){const p=f*Math.PI/4;for(let w=0;w<4;w++){const M=w%2-.5;c.push(m*M*Math.cos(p),w<2?-.68:d,m*M*Math.sin(p)),h.push(w%2,w<2?0:1),x.push(M*1.03*Math.cos(p),.84,M*1.03*Math.sin(p))}const v=f*4;g.push(v,v+1,v+2,v+2,v+1,v+3)}const u=new pe;return u.setAttribute("position",new Z(c,3)),u.setAttribute("normal",new Z(x,3)),u.setAttribute("uv",new Z(h,2)),u.setIndex(g),l.alphaToCoverage=!0,l.onBeforeCompile=f=>{f.uniforms.gust=E.gust,f.uniforms.windTime=E.windTime,f.vertexShader=`uniform float windTime,gust;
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
normal *= faceDirection;`)},{mat:l,geometry:u}}const ze={pine:Pe(!0),birch:Pe(!1),spruce:Pe(!0,1),oak:Pe(!1,1)};for(const a of["pine","birch"]){const e=ze[a],t=e.geometry.clone();t.setIndex([0,1,2,2,1,3,8,9,10,10,9,11]),ze[a+"Far"]={geometry:t,mat:e.mat}}function pa(a){return 2+a*2}function ua(a,e,t,s,r,o){const n=a+t*171+(s?0:71),i=f=>D(e,n,7*o+f),l=e+2*i(0),m=kt(a,l,t,s,r),d=ue(l*.14,n),c=de(.19,.62,d),g=m+.13+i(1)*xo(1.15,3.55,c),h=de(.6,1.8,g)*(1-de(2.6,4.2,g)),x=i(2)<.018+.25*de(.52,.79,d)*h,u=(.39+.65*i(4))*(.71+.46*c+.32*h);return{at:l,angle:i(5)*Math.PI*2,offset:g,kind:x?"flower":"grass",size:u}}function ma(a,e,t,s,r,o){const n=a+t*171+(s?0:71);if(!(o<2||D(e,n,215)>=(o-1)*(r?.24:.15)))return{along:.1+.8*D(e,n,216),across:.27+.44*D(e,n,217),size:.06+.092*D(e,n,218),angle:D(e,n,219)*Math.PI*2}}function Ge(a,e){const t=document.createElement("canvas");t.width=384,t.height=192;const s=t.getContext("2d");let r=0;const o=()=>D(a?19:e?31:77,r++);for(let h=0;h<174;h++){const x=o()*384,u=(.4+o()*.6)*Math.sin(Math.PI*x/384),f=u*(a?158:134),p=(o()-.5)*(a?42:77),v=188-f;s.fillStyle="hsl("+(a?56+o()*22:64+o()*21)+",43%,"+(23+o()*30)+"%)",s.beginPath(),s.moveTo(x,192),s.quadraticCurveTo(x+p*.2,184-f*.73,x+p,v),s.lineTo(x+1+o()*1.7,192),s.fill(),u>.39&&o()<.11&&(s.strokeStyle=a?"#854c21":e?o()>.42?"#f6e5ad":"#efbb39":"#c6b96c",s.lineWidth=e?6:a?4:2.4,s.beginPath(),s.moveTo(x+p,v+4),s.lineTo(x+p*1.11,v-(e?2:11)),s.stroke())}if(!a){const h=s.createLinearGradient(0,115,0,192);h.addColorStop(0,"rgba(39,44,16,0)"),h.addColorStop(1,"rgba(32,32,12,.57)"),s.globalCompositeOperation="source-atop",s.fillStyle=h,s.fillRect(0,115,384,77),s.globalCompositeOperation="source-over";for(let x=0;x<13;x++){const u=42+o()*300,f=u+o()*54-27,p=188-(90+o()*78)*Math.sin(Math.PI*u/384);s.strokeStyle="#96854c",s.lineWidth=1.6,s.beginPath(),s.moveTo(u,192),s.quadraticCurveTo(u,p+47,f,p),s.stroke(),s.fillStyle=e?"#fff1c8":"#c3ad70";for(let v=0;v<5;v++)s.beginPath(),s.ellipse(f+(v%2?1:-1)*v*1.35,p+v*(e?1.3:3.4),e?3:1.55,3.3,v%2?.65:-.65,0,Math.PI*2),s.fill()}}const n=new ce(t);n.colorSpace=le;const i=new me({map:n,alphaTest:.29,side:xe,emissive:1119491});i.alphaToCoverage=!0,i.customProgramCacheKey=()=>a?"reed":"verge",i.onBeforeCompile=h=>{h.uniforms.windTime=E.windTime;const x=a?"(.044*(1.-smoothstep(14.,55.,length((modelViewMatrix*vec4(plant,1.)).xyz))))":".056";h.vertexShader=`uniform float windTime;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 plant=instanceMatrix[3].xyz;
      float breeze=sin(plant.z*.47+windTime*1.4+plant.x*.73);
      transformed.x+=${x}*uv.y*breeze;
      vNormal=normalize(normalMatrix*vec3(.09*breeze,.87,.17));
    `),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`),a&&(h.vertexShader=`varying float reedY;
`+h.vertexShader.replace("#include <project_vertex>",`
        reedY=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
        #include <project_vertex>
      `),h.fragmentShader=`varying float reedY;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight=mix(vec3(.012,.062,.059),outgoingLight,smoothstep(-.23,.04,reedY));
        #include <opaque_fragment>
      `))};const l=[],m=[],d=[],c=[];for(let h=0;h<2;h++){const x=h*1.57;for(let f=0;f<4;f++){const p=(f%2-.5)*(a?1.46:1.25);l.push(p*Math.cos(x),f<2?-.08:a?1.25:e?.6:.48,p*Math.sin(x)),m.push(f%2,f<2?0:1),c.push(0,1,0)}const u=4*h;d.push(u,u+1,u+2,u+2,u+1,u+3)}const g=new pe;return g.setAttribute("position",new Z(l,3)),g.setAttribute("normal",new Z(c,3)),g.setAttribute("uv",new Z(m,2)),g.setIndex(d),{mat:i,geometry:g}}const ga=Yo();function Ve(a){const e=new bo(1,a===0?1:3);e.deleteAttribute("uv"),e.deleteAttribute("normal");const t=wo(e);e.dispose();const s=t.attributes.position,r=o=>Math.sign(o)*Math.abs(o)**(.72+.09*a);for(let o=0;o<s.count;o++){const n=s.getX(o),i=s.getY(o),l=s.getZ(o),m=.82+.29*ue(a*13+n*1.65+i,l*1.75-i)+.096*ue(n*5,l*5+i),d=r(i)*m*(.33+.083*a)-.06+.078*n-.042*l;s.setXYZ(o,(r(n)*m+.16*i)*.54,d,(r(l)*m-.11*n)*(.86-.085*a))}return t.computeVertexNormals(),{geometry:t,mat:ga}}function va(){const a=document.createElement("canvas");a.width=a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"rgba(24,18,8,.59)"),t.addColorStop(.4,"rgba(24,18,8,.29)"),t.addColorStop(1,"rgba(24,18,8,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const s=new he(10,10);s.rotateX(-Math.PI/2);const r=new re({map:new ce(a),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return{geometry:s,mat:r}}const Re={grass:Ge(!1,!1),flower:Ge(!1,!0),reed:Ge(!0,!1),shade:va(),rock0:Ve(0),rock1:Ve(1),rock2:Ve(2)};function xa(a,e,t,s){const r=a.vertices;if(!r.some((d,c)=>c%3===1&&d<.55)||!r.some((d,c)=>c%3===1&&d>-.55))return{vertices:r,colors:a.colors,indices:e};const o=Array.from(r),n=Array.from(a.colors);let i=e;for(let d=0;d<2;d++){let c=function(u,f){const p=o[3*u+1],v=o[3*f+1];if(Math.min(p,v)>.55||Math.max(p,v)<-.55)return-1;const w=Math.min(u,f)*x+Math.max(u,f),M=h.get(w);if(M!==void 0)return M;const S=o.length/3;h.set(w,S);for(let P=0;P<3;P++)o.push((o[3*u+P]+o[3*f+P])*.5),n.push((n[3*u+P]+n[3*f+P])*.5);return t.push((t[2*u]+t[2*f])*.5,0),S};const g=[],h=new Map,x=o.length/3;for(let u=0;u<i.length;u+=3){const f=i[u],p=i[u+1],v=i[u+2],w=c(f,p),M=c(p,v),S=c(v,f);w<0&&M<0&&S<0?g.push(f,p,v):w>=0&&M>=0&&S>=0?g.push(f,w,S,w,p,M,M,v,S,w,M,S):w<0&&M<0?g.push(v,S,p,S,f,p):M<0&&S<0?g.push(f,w,v,w,p,v):S<0&&w<0?g.push(p,M,f,M,v,f):w<0?g.push(v,S,M,S,f,p,S,p,M):M<0?g.push(f,w,S,w,p,v,w,v,S):g.push(p,M,w,M,v,f,M,f,w)}i=g}const l=a.i*$,m=a.j*$;for(let d=0;d<o.length;d+=3){const c=o[d+1];if(Math.abs(c)>=.31)continue;const g=l+o[d],h=m+o[d+2],x=.22*(ue(g*.46,h*.46)-.5)+.095*(ue(g*1.35,h*1.35)-.5);o[d+1]+=x*(1-de(.025,.31,Math.abs(c)))}return s>=0&&ba(o,i,l,m,s,a.props),{vertices:new Float32Array(o),colors:new Float32Array(n),indices:i}}function ba(a,e,t,s,r,o){for(let n=0;n<e.length;n+=3){const i=3*e[n],l=3*e[n+1],m=3*e[n+2];if(Math.min(a[i+1],a[l+1],a[m+1])>.55||Math.max(a[i+1],a[l+1],a[m+1])<-.43)continue;const d=w=>D(n+t,s,w+571),c=Math.sqrt(d(0)),g=d(1)*c,h=w=>a[i+w]*(1-c)+a[l+w]*(c-g)+a[m+w]*g,x=t+h(0),u=h(1),f=s+h(2);if(u<-.43||u>.55)continue;const p=ue(x*.19+8,f*.19),v=d(2)*Math.PI*2;if(p>.61&&u>-.32&&u<.36)d(3)<.32+.14*r&&o.push({x,y:u,z:f,angle:v,s:.52+d(4)*.84,k:"reed"});else if(d(3)<(.17+.064*r)*(.55+de(.44,.16,p))){const w=.105+Math.pow(d(4),2.6)*(.58+.62*d(5));if(u<-.19-.31*w||u>.32&&w>.51)continue;o.push({x,y:u,z:f,angle:v,s:w,k:w<.32?"rock0":d(6)<.5?"rock1":"rock2"})}}}const wa=Ko(),ya=[ft(!1),ft(!0)],Ma=new me({vertexColors:!0,side:xe}),ka=$o(),gt=new me({color:11974833}),Ct=[];for(let a=0;a<O;a++)for(let e=0;e<O;e++){const t=a*(O+1)+e;Ct.push(t,t+O+1,t+1,t+1,t+O+1,t+O+2)}function Sa(a,e){const t=new pe,s=[];for(let n=0;n<a.vertices.length;n+=3){const i=Ke(a.i*$+(n/3%(O+1)-O/2)*$/O,a.j*$+(Math.floor(n/3/(O+1))-O/2)*$/O);s.push(i.d-i.width,0)}const r=xa(a,Ct,s,e);t.setAttribute("position",new Se(r.vertices,3)),t.setAttribute("color",new Se(r.colors,3)),t.setAttribute("uv",new Z(s,2)),t.setIndex(r.indices),t.computeVertexNormals();const o=new ee(t,wa);return o.receiveShadow=!0,o.renderOrder=2,o}function za(a,e,t,s,r,o){const n=e.i*$,i=e.j*$,l=[],m=new Et(n,i,t,o,e);if(s)for(let c=0;c<e.vertices.length;c+=3){const g=e.vertices[c]+n,h=e.vertices[c+1],x=e.vertices[c+2]+i,u=D(c,e.i,e.j+34);if(h>1&&u<.033*(r+1)){const{u:f,v:p}=ke(g,x),v=Ke(f,p);v.d>v.width+2&&e.props.push({x:g,y:h,z:x,angle:u*47,s:.76+u*3,k:u<.029?"flower":"grass"})}}function d(c,g,h,x,u,f=!1){const p=f?2.55:u?2.75:4.45,v=[],w=[],M=[],S=[];let P=new Map,A=new Map,N=h;const C=(_,j,K)=>{const G=_===N?P:_===N+2?A:void 0;let V=G?.get(j);if(!V){const oe=c?g+j:_,R=c?_:g+j,{x:y,z}=We(oe,R);V=[y-n,Xe(oe,R),z-i],G?.set(j,V)}return[V[0],V[1]+K,V[2]]},F=Do(c,f),B=c?960:640;for(let _=h;_<x;_+=2){N=_;const j=P;P=A,A=j,A.clear();const K=Math.abs(_+1-Math.round((_+1)/B)*B)<(c?5:6),G=Po(c,g,_,p),V=c&&Math.abs(_+1-320-Math.round((_+1-320)/960)*960)<6,oe=m.segment(C,g,_,p,F,c,G,K||V);for(const R of[-1,1]){if(G&&_%16===0){const y=C(_+2,R*p,F-.4),z=C(_,R*p,F-.4),k=Math.max(2,z[1]+1);l.push(...z,...y,z[0],z[1]-k,z[2],z[0],z[1]-k,z[2],...y,y[0],y[1]-k,y[2])}if(oe){const y=C(_,R*p,F),z=C(_+2,R*p,F);s&&t.push(Ro(y,z,n,i));for(const k of[.48,.87]){const I=[y[0],y[1]+k,y[2]],L=[z[0],z[1]+k,z[2]];l.push(...I,...L,y[0],I[1]+.1,y[2],y[0],I[1]+.1,y[2],...L,z[0],L[1]+.1,z[2])}if(l.push(...y,...z,y[0],y[1]-.45,y[2],y[0],y[1]-.45,y[2],...z,z[0],z[1]-.45,z[2]),_%6===0){const k=C(_+.14,R*p,F);l.push(...y,...k,y[0],y[1]+1,y[2],...k,k[0],k[1]+1,k[2],y[0],y[1]+1,y[2])}}if(!u&&!K&&!G&&_%32===0){const[y,z,k]=C(_,R*(p+.6),0);e.props.push({x:y+n,y:z,z:k+i,k:"post",angle:c?0:1.57,s:1})}if(s&&!G&&!K)for(let y=0;y<pa(r);y++){const z=ua(g,_,R,c,u,y),k=g+R*(p+z.offset),I=c?k:z.at,L=c?z.at:k,Ce=Ke(I,L);if(Ce.d<Ce.width+.39)continue;const{x:Ne,z:we}=We(I,L);e.props.push({x:Ne,y:Xe(I,L),z:we,k:z.kind,angle:z.angle,s:z.size})}}if(!G&&!K)for(const R of[-1,1]){const y=v.length/3;for(const k of[_,_+2])for(const I of[0,kt(g,k,R,c,u)])v.push(...C(k,R*(p+I),I?-.035:F)),w.push(.5+R*(.5+I/(2*p)),(k-Math.floor(h/120)*120)/12),M.push(0);c===(R===1)?S.push(y,y+2,y+1,y+2,y+3,y+1):S.push(y,y+1,y+2,y+2,y+1,y+3);const z=ma(g,_,R,c,u,r);if(z){const{along:k,across:I,size:L,angle:Ce}=z,Ne=Math.max(0,1-k-I),we=Math.max(0,k+I-1),Ee=W=>v[3*y+W]*Ne+v[3*y+3+W]*(I-we)+v[3*y+6+W]*(k-we)+v[3*y+9+W]*we,ot=Ee(0),at=Ee(1),st=Ee(2),Le=v.length/3;v.push(ot,at+.41*L,st);for(let W=0;W<6;W++){const it=Ce+W*Math.PI/3;v.push(ot+.67*L*Math.cos(it),at-.26*L,st+L*Math.sin(it)),S.push(Le,Le+1+(W+1)%6,Le+1+W)}for(let W=0;W<7;W++)w.push(1.09,0),M.push(0)}}for(const R of[0,1]){const y=R?p:0,z=R?0:-p,k=v.length/3;for(const I of[_,_+2])for(const L of[z,y])v.push(...C(I,L,F+(L===0?.025:0))),w.push(L/(2*p)+.5,(I-Math.floor(h/120)*120)/12),M.push(K?0:1);c?S.push(k,k+2,k+1,k+2,k+3,k+1):S.push(k,k+1,k+2,k+2,k+1,k+3)}}const U=new pe;U.setAttribute("position",new Z(v,3)),U.setAttribute("uv",new Z(w,2)),U.setAttribute("painted",new Z(M,1)),U.setIndex(S),U.computeVertexNormals();const te=new ee(U,ya[+u]);te.receiveShadow=!0,te.renderOrder=1,a.add(te)}if(e.i%2===0&&d(!0,n,i-160,i+160,e.i%4!==0),e.j%3===0&&d(!1,i,n-160,n+160,e.j%6!==0),(e.j-1)%3===0)for(let c=Math.floor((n-188)/640)*640;c<=n+188;c+=640){const g=Lt(c,i),h=c+g*188,x=Math.max(n-160,Math.min(c,h)),u=Math.min(n+160,Math.max(c,h));if(x<u&&d(!1,i,x,u,!0,!0),h>=n-160&&h<n+160){e.detail!==0&&Ut(a,e,h,i,g);const f=h+g*14,p=i+10;e.density!==0&&To(f,p)>1&&e.props.push({...We(f,p),y:Xe(f,p),angle:0,k:"home",s:.62})}}if(m.attach(a),l.length){const c=new pe;c.setAttribute("position",new Z(l,3)),c.computeVertexNormals(),gt.side=xe,a.add(new ee(c,gt))}}class Ta{constructor(e,t,s,r=2){this.d=e,this.close=t,this.plants=s,this.group.add(Sa(e,t?s:-1)),za(this.group,e,this.blocks,t,s,r),t&&(Nt(this.group,e),yo(this.group,e,this.blocks));const o={};for(const i of e.props){if((i.k==="grass"||i.k==="flower"||i.k==="pine"||i.k==="birch")&&!Mo(i))continue;const l=i.k==="pine"||i.k==="birch";if(i.k==="grass"||i.k==="flower"){const{u:c,v:g}=ke(i.x,i.z);if(["snow","desert","canyon"].includes(je(c,g)))continue}const m=D(Math.floor(i.x),Math.floor(i.z),652);if(l&&m>[.5,.75,.9,.98,1][s])continue;let d=i.k;if(l&&(t?D(Math.floor(i.x),Math.ceil(i.z))>.52&&(d=d==="pine"?"spruce":"oak"):d+="Far"),i.k==="home"){const{u:c,v:g}=ke(i.x,i.z);d=ko(i,je(c,g))}(o[d]??=[]).push(i),!l&&!Re[i.k]&&i.k!=="post"&&this.blocks.push(...So(i)),t&&(l||i.k==="home"||i.k==="church"||i.k==="barn")&&(o.shade??=[]).push({...i,y:i.y+.12,s:i.s*(l?1.06:2.33)})}const n=new Mt;for(const[i,l]of Object.entries(o)){const m=new Ye(Re[i]?.geometry??ze[i]?.geometry??zo[i],Re[i]?.mat??ze[i]?.mat??(["home","barn","church","ochre","sage","cream"].includes(i)?ka:Ma),l.length),d=i.startsWith("rock");m.castShadow=t&&(!Re[i]||d),m.receiveShadow=t&&i!=="shade",l.forEach((c,g)=>{n.position.set(c.x-e.i*$,c.y,c.z-e.j*$),n.rotation.y=c.angle,n.scale.setScalar(c.s),ze[i]&&(n.scale.y*=.82+.4*D(c.x|0,c.z|0)),d&&n.scale.set(c.s*(.65+.6*D(g,44)),c.s*(.66+.6*D(g,45)),c.s),n.updateMatrix(),m.setMatrixAt(g,n.matrix);const h=.76+.31*D(g,e.i,e.j),x=new Je(h,h,h*.965);if(["birch","pine","oak","spruce","birchFar","pineFar"].includes(i)){const{u,v:f}=ke(c.x,c.z);je(u,f)==="snow"&&x.setRGB(1.9,1.62,3.8),_o(u,f)==="Höstskogen"&&x.setRGB(2.51,.49+D(g,44)*.59,.18)}if(d){const u=D(g,e.i,93)-.5;x.setRGB(h*(1+.34*u),h,h*(.97-.35*u))}else if(i==="grass"||i==="flower"){const u=de(.27,.75,ue(c.x*.095,c.z*.095));x.setRGB(h*(.78+.48*u),h*(.86+.13*u),h*(.87-.16*u))}m.setColorAt(g,x)}),this.group.add(m)}}group=new ha;blocks=[];dispose(){this.group.removeFromParent();for(const e of this.group.children)e instanceof Ye?e.dispose():(e instanceof ee||e instanceof Co)&&e.geometry.dispose()}}const Q=new yt,_e=new sa(Q),Ie=na(Q),tt=new la(Q,Ie),Tt=new fa(Q),Pt=new ca,Rt=new da(Q);async function Pa(a){await St(a.textures)}function Ra(a,e){_e.glow=e.glow,Vo(e),Ie.apply(a,e),tt.apply(e),St(e.textures)}function Da(a){_e.reflect(a,Q,0,0),Pt.release(),tt.release(),Q.traverse(e=>{e instanceof wt&&(e.shadow.map?.dispose(),e.shadow.map=null)}),Tt.clear(),Rt.clear()}function Ia(a,e,t,s,r,o,n,i,l){E.originXZ.value.set(r,o),E.windTime.value=n,E.vehicleXZ.value.set(t.x,t.z),E.vehicleDir.value.set(Math.sin(t.heading),-Math.cos(t.heading)),E.braking.value=+t.braking,E.wet.value=l.wet,E.gust.value=l.wind,E.rainHits.value=s.particles>=2?l.rain*(1-l.snow):0,E.beads.value=s.particles>=2?l.wet:0,Ie.tick(e,n,r,o,l,s),Q.environmentIntensity=(s.reflection===0?.34:.69)*(1-.48*l.cloud),E.contact.value=0;const m=tt.tick(a,_e.root,t.x,t.z,n);return Tt.update(t,s.particles,n,r,o),Rt.update(t,s.particles,l.wet,i,n,r,o,a.domElement.height),_e.reflect(a,Q,n,s.reflection),E.contact.value=+_e.body.visible,Pt.draw(a,Q,e,Ie.sun,s.post,1-l.cloud),m}export{Ta as Chunk,Ra as apply,Ia as draw,Da as park,Pa as prepare,Q as scene,_e as vehicle};
