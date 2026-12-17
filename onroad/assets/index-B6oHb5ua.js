const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/legacy-JBTrxyCD.js","assets/screen-B8o7srxQ.js","assets/modern-Q-ZgfJI7.js"])))=>i.map(i=>d[i]);
/*! The MIT License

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
 */(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Vh="modulepreload",Hh=function(n){return"/onroad/"+n},Kl={},Zl=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let a=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),u=o?.nonce||o?.getAttribute("nonce");r=a(t.map(l=>{if(l=Hh(l),l in Kl)return;Kl[l]=!0;const c=l.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":Vh,c||(p.as="script"),p.crossOrigin="",p.href=l,u&&p.setAttribute("nonce",u),document.head.appendChild(p),c)return new Promise((f,g)=>{p.addEventListener("load",f),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},Gh=new Map;function Wh(){Gh.clear()}function Y_(n,e){const t=at(Math.floor(n.x),Math.floor(n.z),810);return e==="desert"||e==="canyon"?t<.4?"ochre":"cream":e==="snow"?t<.55?"home":t<.8?"sage":"ochre":t<.38?"home":t<.62?"ochre":t<.8?"sage":"cream"}const _l=260512,Mt=320,{sin:ct,cos:aa,hypot:hn,abs:_t,round:Zt,min:ai,max:ts,floor:Sn}=Math,Ie=(n,e=0,t=1)=>ts(e,ai(t,n)),ut=(n,e,t)=>n+(e-n)*t;function Ye(n,e,t){const i=Ie((t-n)/(e-n));return i*i*(3-2*i)}function at(n,e,t=0){let i=Math.imul(n,1597334677)^Math.imul(e,3812015801)^Math.imul(t+_l,1013904223);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function _n(n,e){const t=Sn(n),i=Sn(e),r=Ye(0,1,n-t),s=Ye(0,1,e-i);return ut(ut(at(t,i),at(t+1,i),r),ut(at(t,i+1),at(t+1,i+1),r),s)}function Lu(n,e,t){const i=Zt(n/640)*640,r=Zt((e-620)/960)*960+620;if(i%1280===0||_t(e-r)>148||_t(n-i)>148)return{u:n,v:e};const s=n-i,a=e-r,o=hn(s,a);if(o>=148||Ar(i,r)!=="pass")return{u:n,v:e};const u=t*2.35*(1-Ye(12,148,o));return{u:i+aa(u)*s-ct(u)*a,v:r+ct(u)*s+aa(u)*a}}function Du(n){const{a:e,b:t,t:i}=ki(0,n),r=([s])=>s==="pass"?39:s==="fjord"?29:0;return ut(r(e),r(t),i)*ct(n/58)+73*ct(n/203)+21*ct(n/71)+7*ct(n/35)+210*ct(n/1209)}function Iu(n){return 42*ct(n/131)+13*ct(n/51)+175*ct(n/953)}function vt(n,e){const t=Lu(n,e,1),i=t.u+Du(t.v);return{x:i,z:t.v+Iu(i)}}function Ut(n,e){const t=e-Iu(n);return Lu(n-Du(t),t,-1)}function Li(n){return Sn(n/Mt+.5)}const Mr=[["country","Landsbygd",.18,.27,.078,0],["woods","Barrskog",.09,.17,.052,36],["pass","Bergspass",.31,.29,.24,184],["fjord","Fjordar",.16,.22,.14,18],["coast","Klippkust",.32,.32,.26,22],["isles","Skärgård",.25,.32,.18,0],["marsh","Myrmark",.27,.25,.085,0],["snow","Vinter",.96,.98,1,65],["tundra","Tundra",.42,.37,.26,130],["canyon","Röd canyon",.63,.19,.075,90],["desert","Öken",.88,.59,.26,28]];let Kt=Mr;function xl(n){const e=Mr.filter(t=>Array.isArray(n)&&n.includes(t[0]));return e.length?e:Mr}function vo(n){Kt=xl(n),_o=NaN,Wh(),hr.clear(),Yr.clear(),Kr.clear(),Zr.clear()}const Sr=4800;let _o=NaN,$l=NaN,Jl;function ki(n,e){if(n===_o&&e===$l)return Jl;_o=n,$l=e;const t=hn(n,e)+240*ct(n/870)*ct(e/1100),i=Sn(t/Sr+.5),r=i%Kt.length,s=t-i*Sr,a=Kt[r],o=Kt[(r+(s<0?-1:1)+Kt.length)%Kt.length],u=.5*Ye(1500,2400,_t(s));return Jl={a,b:o,t:u,offset:s}}function K_(n,e,t){const{a:i,b:r,t:s}=ki(e,t);return ut(+(i[0]===n),+(r[0]===n),s)}function Ar(n,e){return ki(n,e).a[0]}function Uu(n){const e=Kt.findIndex(s=>s[0]===n);if(e<=0&&Kt[0][0]==="country")return $h();const t=-Math.max(0,e)*Sr+245,i=vt(1.78,t),r=vt(1.78,t-2);return{...i,heading:Math.atan2(r.x-i.x,i.z-r.z)}}const Nu={country:[0,.3,24],woods:[90,.7,41],pass:[184,.9,76],fjord:[158,.8,48],coast:[126,.65,32],isles:[5,.15,9],marsh:[5,.1,5],snow:[82,.35,18],tundra:[175,.75,44],canyon:[140,.8,48],desert:[55,.55,30]};function Xh(n,e,t){return at(e,t,751)<Nu[n][1]}let Ql=NaN,ec=NaN,tc="";const Zn=[0,0,0,0];function xo(n,e){const t=hn(n,e),i=Zt(t/Sr),r=_t(t-i*Sr),s=Kt[i%Kt.length][0],[a,,o]=Nu[s],u=(1+aa(Math.PI*r/2400))*.5,l=Sn(n/960),c=Sn(e/960);if(l!==Ql||c!==ec||s!==tc){Ql=l,ec=c,tc=s;const v=(m,d)=>Xh(s,m,d)?.65+.35*at(m,d,753):0;Zn[0]=v(l,c),Zn[1]=v(l+1,c),Zn[2]=v(l,c+1),Zn[3]=v(l+1,c+1)}const h=Ye(0,1,n/960-l),p=Ye(0,1,e/960-c),f=ut(ut(Zn[0],Zn[1],h),ut(Zn[2],Zn[3],h),p),g=s==="pass"?1-Ye(0,1200,r):1-Ye(1520,2400,r);return a*u+o*f*g*Ye(360,760,t)}const qh=(n,e)=>Ye(3850,5e3,n+350*ct(e/650)+480*ct(e/1400));function ur(n,e){const t=_n(n/680+45,e/680+8),r=6+(10+24*_n(n/1850+2,e/1850+76))*(t-.33)+5*(_n(n/210,e/210)-.5)+1.2*ct(e/93+n/140),s=1-Ye(.58,1.15,hn((n+243)/255,(e+5)/410)),{a,b:o,t:u}=ki(n,e),l=_n(n/560+7,e/470+3),c=1-Ye(285,1150,_t(n-5400+380*ct(e/760))),h=Ye(.52,.88,l+.44*c)*qh(n,e),p=1-Ye(.07,.26,_n(n/430+34,e/540+57)),f=ut(r,-6,p*Ye(450,900,hn(n,e)));function g([v]){switch(v){case"country":return ut(f,-6,ts(s,h*.25,Ye(900,1300,_t(e))*(1-Ye(12,45,_t(n-356-58*ct(e/220))))));case"isles":return ut(r,-6,Ye(.26,.64,l));case"coast":return ut(7+5*t,-6,Ye(0,40,470*ct(n/610)-12+9*ct(e/170)));case"fjord":return ut(-8,7+2*t,Ye(208,239,_t(n+268+18*ct(e/170))));case"snow":return ut(-4,6+7*t,Ye(74,120,hn(n-202,(e-Zt(e/4800)*4800-180)*.42)));case"marsh":return 6*(l-.47);case"desert":return 7+3*ct(e/35+ct(n/90))+5*t;case"canyon":return 6+9*t;case"pass":case"tundra":return 6+10*t;default:return f}}return u?ut(g(a),g(o),u):g(a)}function wn(n,e,t=Bt(n,e).d){const i=ur(n,e),{a:r,b:s,t:a}=ki(n,e),o=_n(n/350,e/320),u=Ye(10,125,t);function l([h]){switch(h){case"pass":return 235*o*o*u;case"fjord":return Ye(268,560,_t(n+268+18*ct(e/170)))*(135+170*o)*u;case"canyon":return(115*Ye(.42,.54,o)+45*Ye(.63,.67,o))*Ye(10,65,t);case"coast":return 90*o*u;case"tundra":return 90*u*o;case"snow":return 45*u*o;case"desert":return 14*u*(1+ct(n/28+ct(e/62)));default:return 0}}const c=_t(e-Zt((e-650)/960)*960-650);return r[0]==="canyon"&&c<95?ut(-3,i+xo(n,e)+l(r),Ye(40,95,c)):i+(xo(n,e)+ut(l(r),l(s),a))*Ye(0,5,i)}function jh(n,e){const{a:t}=ki(n,e),i=_n(n/510+17,e/720-6);return t[0]==="woods"&&i>.68?"Bokskogen":t[0]==="woods"&&i<.29?"Höstskogen":t[0]==="pass"&&i>.71?"Alpdalen":t[0]==="tundra"&&i>.64?"Ljunghöjden":t[0]!=="country"?t[1]:hn(n+243,e)<480?"Björksjön":ku(n,e)>.59?"Storskogen":_t(n-356-58*ct(e/220))<94&&_t(e)>900?"Ådalen":["Lövåsen","Grönadal","Solängen","Kvarnvik","Ängsmark","Tallheden"][Sn(at(Li(n/5),Li(e/5),49)*6)]}function ku(n,e){const{a:t,b:i,t:r}=ki(n,e),s=_n(n/335+12,e/310+72)*.65+_n(n/127+20,e/155)*.35;function a([o]){switch(o){case"woods":return .79+.21*s;case"snow":return .54+.46*s;case"desert":case"canyon":case"tundra":return 0;case"pass":case"marsh":return s*.65;default:return s}}return r?ut(a(t),a(i),r):a(t)}function Bt(n,e){const t=Zt(n/(Mt*2))*Mt*2,i=Zt(e/(Mt*3))*Mt*3,r=_t(n-t),s=_t(e-i),a=r<=s,o=a?t:i,u=a?t%(4*Mt)!==0:i%(6*Mt)!==0,l={vertical:a,line:o,t:a?e:n,gravel:u,width:u?2.75:4.45,d:ai(r,s)},c=Zt((e-320)/960)*960+320,h=at(t,c,52)>.45?1:-1,p=t+h*188,f=hn(e-c,n-Ie(n,ai(t,p),ts(t,p)));return f<l.d?{vertical:!1,line:c,t:Ie(n,ai(t,p),ts(t,p)),gravel:!0,d:f,width:2.55,end:p}:l}const hr=new Map,Yr=new Map;function vs(n,e,t){const i=n+","+e+","+Number(t),r=Yr.get(i);if(r!==void 0)return r;const s=f=>t?f%960===0||(f-320)%960===0:f%640===0,a=t?e:n,o=s(a)?12:0,u=s(a+160)?148:160;let l=1/0;const c=f=>t?vt(n,e+f):vt(n+f,e);let h=c(o);for(let f=o+4;f<=u;f+=4){const g=c(f);l=ai(l,hn(g.x-h.x,g.z-h.z)/4),h=g}const p=.174*l*(u-o-12);return Yr.size>16384&&Yr.clear(),Yr.set(i,p),p}function Ti(n,e,t=10){const i=n+","+e+","+t,r=hr.get(i);if(r!==void 0)return r;if(t>0){let h=Ti(n,e,t-1);return n%640===0&&(h=ai(h,Ti(n,e-160,t-1)+vs(n,e-160,!0),Ti(n,e+160,t-1)+vs(n,e,!0))),(e%960===0||(e-320)%960===0)&&(h=ai(h,Ti(n-160,e,t-1)+vs(n-160,e,!1),Ti(n+160,e,t-1)+vs(n,e,!1))),hr.set(i,h),h}const s=ur(n,e)*.32+(ur(n-74,e)+ur(n+74,e)+ur(n,e-74)+ur(n,e+74))*.17,a=hn(n,e),o=Zt(a/Sr),u=Kt[o%Kt.length][5],l=xo(n,e),c=ut(Ie(s*.8+1.25,1.95,16),7,Ye(0,40,u))+l;return hr.size>65536&&hr.clear(),hr.set(i,c),c}function gn(n,e,t=Bt(n,e),i){if(t.d>39)return i??wn(n,e,t.d);const r=o=>t.vertical?Ti(t.line,o):Ti(o,t.line),s=Zt(t.t/160)*160;let a=r(s);if(Math.abs(t.t-s)>.001){const o=oa(t,t.t),u=oa(t,t.t+1),l=vt(n,e),c=u.x-o.x,h=u.z-o.z,p=Ie(((l.x-o.x)*c+(l.z-o.z)*h)/(c*c+h*h),-9,9),f=t.t-s+p*Ye(0,12,Math.abs(t.t-s)),g=s+Math.sign(f)*160,v=t.vertical?s%960===0||(s-320)%960===0:s%640===0,m=t.vertical?g%960===0||(g-320)%960===0:g%640===0,d=v?12:0,b=160-d-(m?12:0),x=12,_=Ie(_t(f)-d,0,b),w=_<x?_*_/(2*x):_>b-x?b-x-(b-_)**2/(2*x):_-x/2;a=ut(a,r(g),w/(b-x))}return t.d<=t.width+3?a:ut(a,i??wn(n,e,t.d),Ye(t.width+3,39,t.d))}function Ml(n,e,t){const i=wn(n,e,t.d);return t.d>39||i<.85&&t.d<36?i:gn(n,e,t,i)}const Kr=new Map;function _s(n,e){const t=n+","+e;let i=Kr.get(t);return i||(i={...vt(n,e),y:Ml(n,e,Bt(n,e))},Kr.size>=16384&&Kr.clear(),Kr.set(t,i)),i}function mr(n,e,t,i,r){const s=i.x-t.x,a=i.z-t.z,o=r.x-t.x,u=r.z-t.z,l=s*u-a*o;if(_t(l)<1e-8)return;const c=((n-t.x)*u-(e-t.z)*o)/l,h=((e-t.z)*s-(n-t.x)*a)/l;if(c<-1e-5||h<-1e-5||c+h>1.00001)return;const p=i.y-t.y,f=r.y-t.y;return{h:t.y+c*p+h*f,grade:hn(p*u-f*a,s*f-o*p)/_t(l),low:ai(t.y,i.y,r.y)}}function cs(n,e,{u:t,v:i}=Ut(n,e)){const r=Mt/Qh,s=Sn(t/r)*r,a=Sn(i/r)*r;function o(l,c){const h=_s(l+r,c),p=_s(l,c+r);return mr(n,e,_s(l,c),h,p)??mr(n,e,_s(l+r,c+r),h,p)}const u=o(s,a);if(u)return u;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)if(l||c){const h=o(s+l*r,a+c*r);if(h)return h}}function Yh(n,e,t,i,r){const s=n/Mt+t*31+(i?0:97),a=_n(e/12,s);return(r?.29:.38)+.34*a+.145*_n(e/2.6,s+9)}function Kh(n,e){return n?.109:e?.074:.082}const Zr=new Map;function xs(n,e,t,i,r,s){const{vertical:a,line:o,width:u,gravel:l}=t,c=[+a,o,i,u,r,+s].join(",");let h=Zr.get(c);if(!h){h=[];const m=Kh(a,t.end!==void 0);for(const d of[i,i+2]){const b=s?[u,u+Yh(o,d,r,a,l)]:[0,u];for(const x of b){const _=a?o+r*x:d,w=a?d:o+r*x;h.push({...vt(_,w),y:gn(_,w)+(x>u?-.035:m+(x===0?.025:0))})}}Zr.size>2048&&Zr.clear(),Zr.set(c,h)}const[p,f,g,v]=h;return r<0&&!s?(mr(n,e,f,p,v)??mr(n,e,g,p,v))?.h:(mr(n,e,p,f,g)??mr(n,e,v,f,g))?.h}function Zh(n,e,t=!1){const i=Ut(n,e),{u:r,v:s}=i,a=Bt(r,s),o=()=>cs(n,e,i)?.h??Ml(r,s,a);if(a.d>a.width+1)return o();const u=Sn(a.t/2)*2,l=(a.vertical?r:s)-a.line,c=l<0?-1:1;let h=xs(n,e,a,u,c,!1);if(h===void 0&&_t(l)<.3&&(h=xs(n,e,a,u,-c,!1)),h===void 0&&a.d<=a.width+.1){const p=u+(a.t<u+1?-2:2);(a.end===void 0||_t(p+1-a.end)<188)&&(h=xs(n,e,a,p,c,!1))}if(h!==void 0)return h;if(!t&&a.d>a.width-.25){const p=a.vertical?960:640;if(_t(u+1-Zt((u+1)/p)*p)>=(a.vertical?5:6)&&!Sl(a.vertical,a.line,u,a.width)){const f=xs(n,e,a,u,c,!0);if(f!==void 0)return ts(f,o())}}return o()}function Z_(n){const e=Ut(n.x,n.z),t=Bt(e.u,e.v);if(t.d<=t.width)return!1;const i=cs(n.x,n.z,e);return!i||i.low<=.55||i.grade>.85||i.h<.7?!1:(n.y=i.h,!0)}function un(n,e){const t=Ut(n,e),{u:i,v:r}=t,s=Bt(i,r);if(s.d<=s.width)return{h:gn(i,r,s),kind:s.gravel?"gravel":"road",u:i,v:r};const a=cs(n,e,t)?.h??Ml(i,r,s);return{h:a,kind:a<.2?"water":"grass",u:i,v:r}}function Sl(n,e,t,i){const r=s=>n?wn(e,s):wn(s,e);if(r(t)<1.07||r(t+2)<1.07)return!0;if(r(t-6)>=1.07&&r(t+8)>=1.07)return!1;for(const s of[-1,1]){const a=e+s*i,o=n?a:t+1,u=n?t+1:a,{x:l,z:c}=vt(o,u),h=cs(l,c,{u:o,v:u});if(h&&h.low<.85&&gn(o,u)-h.h>.65)return!0}return!1}function Fu(n,e){const t=Bt(n,e);if(t.d<=t.width||t.d>t.width+9)return!1;const i=Sn(t.t/2)*2;for(const r of[0,-2,2,-4,4,-6,6])if(Sl(t.vertical,t.line,i+r,t.width))return!0;return!1}function Ou(n,e){const t=Zt((e-144)/960)*960+144;return n%1280===0&&_t(e-t)<56&&Ar(n,t)==="pass"}function oa(n,e,t=0){return n.vertical?vt(n.line+t,e):vt(e,n.line+t)}function Qr(n,e,t){const{u:i,v:r}=Ut(n,e),s=Bt(i,r),a=s.end!==void 0&&_t(s.t-s.end)<8?s.end-Math.sign(s.end-Zt(s.end/640)*640)*10:s.t,o=oa(s,a),u=oa(s,a-1);let l=Math.atan2(u.x-o.x,o.z-u.z);return aa(l-t)<0&&(l+=Math.PI),{...o,heading:l}}function Bu(){return Uu(Kt[0][0])}function $h(){const n=vt(1.78,197),e=vt(1.78,195);return{...n,heading:Math.atan2(e.x-n.x,n.z-e.z)}}function Jh(n,e,t){const i=[];for(let r=-t;r<=t;r++)for(let s=-t;s<=t;s++){const a=hn(r,s);a<=t+.2&&i.push([n+r+","+(e+s),a])}return new Map(i.sort((r,s)=>r[1]-s[1]))}const Qh=64,yl=["Original","Förhöjd","Vidvinkel","Nära vindrutan","Panoramavy","Extra förhöjd"],ed=[[0,0,0,0],[6,2,-1,65],[1,6,0,75],[3,18,-2,70],[4,-3,1,82],[13,2,-2,65]];function Mo(n=!1){return{style:n?1:0,place:n?2:0,scale:100,opacity:n?48:78,visible:0,speed:!0,engine:!0,gear:!0,x:n?100:0,y:100}}function td(n){const e=(t,i,r,s=0)=>Number.isInteger(t)&&t>=i&&t<=r?t:s;n.seat=e(n.seat,0,yl.length-1),n.lift=e(n.lift,-4,13),n.forward=e(n.forward,-5,19),n.tilt=e(n.tilt,-9,9),n.meters=[!1,!0].map((t,i)=>{const r=n.meters?.[i],s=Mo(t);if(!r)return s;for(const a of["gear","speed","engine"])typeof r[a]=="boolean"&&(s[a]=r[a]);return s.style=e(r.style,0,3,s.style),s.place=e(r.place,0,5,s.place),s.opacity=e(r.opacity,0,100,s.opacity),s.scale=e(r.scale,50,150,100),s.visible=e(r.visible,0,2),s.x=e(r.x,0,100,s.x),s.y=e(r.y,0,100,s.y),s})}function nd(n,e,t){const i=document.getElementById("cameraOptions"),r=(f,g,v=i)=>{const m=document.createElement("label");return m.append(f,g),v.append(m),m};function s(f,g,v,m,d=i){const b=document.createElement("select");return g.forEach((x,_)=>b.add(new Option(x,String(_)))),b.value=String(v),b.onchange=()=>{m(+b.value),e()},r(f,b,d),b}function a(f,g,v,m,d,b=i){const x=document.createElement("input"),_=document.createElement("output");return Object.assign(x,{type:"range",min:g,max:v,value:m}),r(f,x,b).append(_),x.oninput=()=>{_.textContent=x.value,d(+x.value)},x.onchange=e,_.textContent=x.value,w=>{x.value=String(w),_.textContent=x.value}}s("Förarvy",yl,n.seat,f=>{n.seat=f;const[g,v,m,d]=ed[f];o(n.lift=g),u(n.forward=v),l(n.tilt=m),n.zoomCab=0,n.graphics.interior=d||60,n.classic.interior=d||54,t()});const o=a("Sitthöjd (cm)",-4,13,n.lift,f=>n.lift=f),u=a("Framåt (cm)",-5,19,n.forward,f=>n.forward=f),l=a("Lutning (°)",-9,9,n.tilt,f=>n.tilt=f),c=document.createElement("div"),h=s("Hastighetsmätare",["Utanför bilen","Förarperspektiv"],+n.inside,p);i.append(c);function p(f){const g=n.meters[f];c.replaceChildren(),s("Utseende",["Klassisk","Kompakt","Digital","Minimalistisk"],g.style,d=>g.style=d,c);const v=s("Placering",["Nedre vänster","Mitten","Nedre höger","Övre vänster","Övre höger","Egen"],g.place,d=>g.place=d,c);a("Storlek (%)",50,150,g.scale,d=>g.scale=d,c),a("Bakgrund (%)",0,100,g.opacity,d=>g.opacity=d,c),s("Synlighet",["Alltid","Endast utanför bilen","Aldrig"],g.visible,d=>g.visible=d,c);for(const[d,b]of[["speed","Hastighet"],["engine","Motor"],["gear","Växel"]]){const x=document.createElement("input");x.type="checkbox",x.checked=g[d],x.onchange=()=>{g[d]=x.checked,e()},r(b,x,c)}const m=document.createElement("button");m.textContent="Flytta mätaren",c.append(m),m.onclick=()=>{const d=document.createElement("dialog"),b=document.createElement("button");d.id="moveDial",b.textContent="Klar",b.onclick=()=>d.close("ok"),d.append(b),document.body.append(d);const x=document.querySelector(".dial"),_=x.nextSibling,w=x.parentNode,T={...g};x.hidden=!1,Js="",d.append(x),d.showModal();const C=(L,M)=>{T.place=5,T.x=Math.round(Ie(L,0,100)),T.y=Math.round(Ie(M,0,100)),So(x,T,!0)};So(x,T,!0),x.onpointerdown=L=>x.setPointerCapture(L.pointerId),x.onpointermove=L=>{if(!x.hasPointerCapture(L.pointerId))return;const M=x.getBoundingClientRect();C(100*(L.clientX-12-M.width/2)/(innerWidth-24-M.width),100*(L.clientY-12-M.height/2)/(innerHeight-24-M.height))},d.addEventListener("nudge",L=>{const M=L.detail,[S,P]=zu(T);C(S+(M===14?-2:M===15?2:0),P+(M===12?-2:M===13?2:0))}),d.onclose=()=>{x.onpointermove=x.onpointerdown=null,w.insertBefore(x,_),d.remove(),d.returnValue==="ok"&&(Object.assign(g,T),v.value=String(g.place),e()),Vu(n)}}}return p(+h.value),()=>{h.value=String(+n.inside),p(+h.value)}}function zu(n){return[[0,100],[50,100],[100,100],[0,0],[100,0],[n.x,n.y]][n.place]}function So(n,e,t=!1){const[i,r]=zu(e);n.dataset.style=String(e.style),n.querySelector("#mode").hidden=!e.engine,n.querySelector("#gear").hidden=!e.gear,n.querySelector("#speed").hidden=n.querySelector("small").hidden=!e.speed,n.style.background="rgba(12,33,31,"+e.opacity/100+")";const s=Math.min(e.scale/100,(innerWidth-24)/n.offsetWidth,(innerHeight-24)/n.offsetHeight),a=n.offsetWidth*s,o=n.offsetHeight*s,u=12+(innerWidth-a-24)*i/100;let l=12+(innerHeight-o-24)*r/100;if(!t){const c=document.querySelectorAll(".brand,.tools,#location,.leftHand,.rightHand,#fps"),h=p=>Array.from(c).some(f=>{const g=f.getBoundingClientRect();return g.width&&u+a+5>g.left&&u<g.right+5&&p+o+6>g.top&&p<g.bottom+6});for(let p=0;p<innerHeight&&h(l);p+=6){const f=l-p,g=l+p;if(f>=5&&!h(f)){l=f;break}if(g+o<=innerHeight-5&&!h(g)){l=g;break}}}Object.assign(n.style,{left:u+"px",top:l+"px",bottom:"auto",transformOrigin:"top left",transform:"scale("+s+")"})}let Js="";function Vu(n){const e=document.querySelector(".dial");if(e.closest("#moveDial")){Js="";return}const t=n.meters[+n.inside],i=[n.inside,n.legacy,n.graphics.hud,n.classic.hud,n.graphics.edge,n.classic.edge,innerWidth,innerHeight,n.compass,n.wipers,n.language,e.parentElement.className,JSON.stringify(t)].join();i!==Js&&(Js=i,e.hidden=t.visible===2||t.visible===1&&n.inside||!t.speed&&!t.engine&&!t.gear,e.hidden||So(e,t))}const la=[{name:"Standard",response:"normal",turn:100,agility:100,stability:100,grip:100,slip:100,brakes:100,weather:100},{name:"Lugn",response:"soft",turn:90,agility:76,stability:136,grip:110,slip:36,brakes:95,weather:60},{name:"Sport",response:"sport",turn:110,agility:132,stability:110,grip:113,slip:115,brakes:119,weather:110},{name:"Utmanande",response:"sport",turn:105,agility:148,stability:80,grip:88,slip:172,brakes:106,weather:140}],Hu={agility:"Styrrespons",stability:"Stabilitet",grip:"Sidogrepp",slip:"Sladd",brakes:"Bromskraft",weather:"Väglagets påverkan"},ca=Object.keys(Hu);function bl(n){return Object.fromEntries(ca.map(e=>[e,n&&Number.isFinite(n[e])&&n[e]>=30&&n[e]<=180?n[e]:100]))}function Gu(n){const e=la[n.handling];return n.turnStrength===e.turn&&n.response===e.response&&ca.every(t=>n.tuning[t]===e[t])?e.name:"Anpassad"}function id(n,e,t){const i=document.getElementById("driveOptions"),r=i.querySelector("select"),s=i.querySelectorAll("input")[1],a=document.createElement("label"),o=document.createElement("select");a.append("Körprofil",o),i.prepend(a),la.forEach((v,m)=>o.add(new Option(v.name,String(m))));const u=new Option("Anpassad","custom");u.disabled=!0,o.add(u);const l=document.createElement("details"),c=document.createElement("summary");c.textContent="Köregenskaper",l.append(c),i.append(l),e.tuning=n.tuning;function h(){o.value=Gu(n)==="Anpassad"?"custom":String(n.handling)}r.addEventListener("change",h),s.addEventListener("input",h);const p=ca.map(v=>{const m=document.createElement("label"),d=document.createElement("input"),b=document.createElement("output");Object.assign(d,{type:"range",min:30,max:180});const x=()=>{d.value=String(n.tuning[v]),b.textContent=d.value+"%"};return d.oninput=()=>{n.tuning[v]=+d.value,x(),h()},d.onchange=t,m.append(Hu[v],d,b),l.append(m),x(),x});function f(v){n.handling=v;const m=la[v];r.value=n.response=e.response=m.response,s.value=String(m.turn),s.dispatchEvent(new Event("input"));for(const d of ca)n.tuning[d]=m[d];p.forEach(d=>d()),h(),t()}o.onchange=()=>f(+o.value);const g=document.createElement("button");g.textContent="Återställ körprofil",g.onclick=()=>f(n.handling),l.append(g),h()}const ns={auto:"Dynamiskt",clear:"Klart",broken:"Växlande molnighet",cloud:"Mulet",drizzle:"Duggregn",rain:"Regn",heavy:"Skyfall",storm:"Åskväder",fog:"Lätt dimma",snow:"Snöfall",blizzard:"Snöoväder",after:"Efter regnet"},Wu=["broken","cloud","drizzle","rain","heavy","storm","fog","snow","blizzard"],ua={weather:"auto",pace:1,excluded:[],manualPeriod:1.33,lightning:1,weatherGrip:!1,wipers:"auto",weatherVolume:48,wiperVolume:34};function rd(n){(typeof n.weather!="string"||!Object.hasOwn(ns,n.weather))&&(n.weather="auto"),[.5,1,2].includes(n.pace)||(n.pace=1),[0,1,2].includes(n.lightning)||(n.lightning=1),typeof n.weatherGrip!="boolean"&&(n.weatherGrip=!1),[4,1.33,.86].includes(n.manualPeriod)||(n.manualPeriod=1.33),n.excluded=Wu.filter(e=>Array.isArray(n.excluded)&&n.excluded.includes(e)),n.wipers!=="manual"&&(n.wipers="auto");for(const e of["weatherVolume","wiperVolume"])(!Number.isFinite(n[e])||n[e]<0||n[e]>100)&&(n[e]=ua[e])}const $n={clear:[0,0,0,0,.1],broken:[.38,0,0,.02,.22],cloud:[.78,0,0,.08,.28],drizzle:[.76,.18,0,.14,.24],rain:[.9,.55,0,.21,.38],heavy:[.99,.92,0,.4,.68],storm:[1,1,0,.47,1],fog:[.55,0,0,.78,.08],snow:[.72,.44,1,.28,.24],blizzard:[.94,.97,1,.65,.95],after:[.24,0,0,.06,.17]};function sd(n,e){return(n==="desert"||n==="canyon")&&(e*=.83),["fjord","coast","isles"].includes(n)&&(e=.14+.86*e),n==="marsh"&&e<.12?"fog":e<.35?"clear":e<.65?"broken":e<.8?"cloud":e>=.97?"fog":n==="snow"||n==="tundra"&&e>.88?e>.95?"blizzard":"snow":e<.88?"drizzle":e<.95?"rain":e<.962?"heavy":"storm"}class nc{phase=0;wait=0;moving=!1;duration=1;get position(){return .5-.5*Math.cos(this.phase*Math.PI*2)}step(e,t){this.wait-=e,!this.moving&&t&&(this.wait<=0||t<2)&&(this.moving=!0,this.duration=Math.min(1.33,t)),this.moving&&(this.phase+=e/this.duration,this.phase>=1&&(this.phase=0,this.moving=!1,this.wait=Math.max(0,t-this.duration)))}}class Xu{mode="clear";remaining=270;wet=0;seed=Math.floor(Math.random()*1e8);cloud=0;fall=0;snow=0;haze=0;wind=0;windBase=0;time=0;exposure=1;flash=0;strike=0;thunder=0;distance=0;rumble=0;boltAge=10;nextBolt=5;manual=!1;front=new nc;rear=new nc;last;biome="";rate=1/55;constructor(e){if(e&&typeof e.mode=="string"&&Object.hasOwn($n,e.mode)&&Number.isFinite(e.seed)&&Number.isFinite(e.wet)&&Number.isFinite(e.remaining)){this.mode=e.mode,this.remaining=Ie(e.remaining,0,720),this.seed=e.seed,this.wet=$n[this.mode][1]?Ie(e.wet):0;const t=e.transition,i=Array.isArray(t)&&t.length===5&&t.every(r=>Number.isFinite(r)&&r>=0&&r<=1);[this.cloud,this.fall,this.snow,this.haze,this.windBase]=i?t:$n[this.mode],$n[this.mode][1]||(this.fall=0)}}save(){return{mode:this.mode,remaining:this.remaining,seed:this.seed,wet:this.wet,transition:[this.cloud,this.fall,this.snow,this.haze,this.windBase]}}get rain(){return this.fall*this.exposure}get grip(){return 1-this.wet*(.17+.12*this.snow)}step(e,t,i,r){const{u:s,v:a}=Ut(i,r),o=Math.round(s/640)*640,u=Ar(s,a);this.time+=e;const l=e*t.pace,c=this.last!==t.weather,h=Math.abs(s-o)<5&&Ou(o,a);this.exposure+=Ie((h?0:1)-this.exposure,-e*4,e*4),t.weather!=="auto"?(this.mode=t.weather,this.rate=1/3):((c&&this.last!==void 0||this.mode==="after")&&(this.remaining=0),this.remaining-=l,this.remaining<=0&&(this.mode=sd(u,at(++this.seed,75)),this.remaining=240+480*at(this.seed,19),this.rate=1/(30+60*at(this.seed,8))),this.biome!==u&&$n[this.mode][1]&&(u==="snow"||u==="tundra"?this.mode=["heavy","blizzard","storm"].includes(this.mode)?"blizzard":"snow":u==="desert"||u==="canyon"?this.mode="broken":(this.mode==="snow"||this.mode==="blizzard")&&(this.mode="rain")),t.excluded.includes(this.mode)&&(this.mode==="storm"&&!t.excluded.includes("rain")?this.mode="rain":this.mode==="blizzard"&&!t.excluded.includes("snow")?this.mode="snow":this.mode="clear")),this.biome=u,c&&t.weather!=="auto"&&this.last===void 0&&([this.cloud,this.fall,this.snow,this.haze,this.windBase]=$n[this.mode]),this.last===void 0&&!$n[this.mode][1]&&(this.wet=this.fall=0),c&&this.last!==void 0&&this.mode==="after"&&this.wet===0&&(this.wet=1),this.last=t.weather;const[p,f,g,v,m]=$n[this.mode],d=this.rate*(t.weather==="auto"?l:e),b=(w,T,C=1)=>w+Ie(T-w,-d*C,d*C);this.cloud=b(this.cloud,p),this.fall=b(this.fall,f&&this.cloud<.44&&this.fall===0?0:f,1.25),this.snow=b(this.snow,g,2),this.haze=b(this.haze,v),this.windBase=b(this.windBase,m),this.wind=this.windBase*(1+.25*Math.sin(this.time*.73)+.16*Math.sin(this.time*1.67)),this.wet=Ie(this.wet+(this.fall>0?e*this.fall/19:-e/30)),this.wet<1e-10&&(this.wet=0);const x=t.wipers==="manual"?this.manual?t.manualPeriod:0:this.rain<.025?0:this.rain<.32?4:this.rain<.74?1.33:.86;t.wipers==="auto"&&(this.manual=!1),this.front.step(e,x),this.rear.step(e,x?x*2.6:0),this.boltAge+=e,this.mode==="storm"&&this.fall>.6?(this.nextBolt-=e)<=0&&(this.strike++,this.boltAge=0,this.distance=420+at(this.seed,this.strike)*1800,this.nextBolt=10+at(this.strike,64)*23):this.nextBolt=4,this.flash=(t.lightning===2?1:t.lightning===1?.22:0)*Math.exp(-this.boltAge*7)*this.exposure;const _=this.distance/343;this.strike&&this.boltAge>=_&&this.boltAge-e<_&&this.thunder++,this.rumble=this.strike&&this.boltAge>=_?Math.exp(-(this.boltAge-_)*.76)*(1-this.distance/3400):0}}const ha={motor:55,ambient:40,effects:48,mute:!1,soundMode:"follow",voice:6,pops:"follow",intensity:30,frequency:25,intake:45,exhaust:65,dynamic:!0,overrun:!0,shifts:!0,turbo:!0};function ad(n){for(const e of["motor","ambient","effects","frequency","intensity","intake","exhaust"])(!Number.isFinite(n[e])||n[e]<0||n[e]>100)&&(n[e]=ha[e]);for(const e of["mute","dynamic","overrun","shifts","turbo"])typeof n[e]!="boolean"&&(n[e]=ha[e]);["original","follow","fixed"].includes(n.soundMode)||(n.soundMode="follow"),["off","follow","all"].includes(n.pops)||(n.pops="follow"),(!Number.isInteger(n.voice)||n.voice<1||n.voice>6)&&(n.voice=6)}const Qs=[{name:"Vardagsbil",cyl:4,harmonics:[.45,.21,.08,.04],bass:.12,cutoff:230,air:.5},{name:"Kompakt",cyl:3,harmonics:[.43,.34,.19,.09],bass:.19,cutoff:360,air:.8},{name:"Familjebil",cyl:4,harmonics:[.52,.32,.13,.08],bass:.27,cutoff:390,air:.7},{name:"Sportturbo",cyl:4,harmonics:[.44,.36,.25,.16],bass:.31,cutoff:610,air:1.2},{name:"Rak sexa",cyl:6,harmonics:[.53,.29,.17,.12],bass:.23,cutoff:740,air:1},{name:"V8",cyl:8,harmonics:[.47,.24,.14,.08],bass:.49,cutoff:480,air:1.1}];function qu(n,e){return n.soundMode==="original"?0:n.soundMode==="fixed"?n.voice:e.profile}function od(n,e){const t=Math.min(1,Math.max(0,(n-1)/2.2)),i=Math.min(1,Math.max(0,(n-3.45)/2)),r=n>=3.2&&n<3.45,s=Math.max(0,1-(n-5.5)/1.9),a=n<1||r||n>=5.5?0:.92;return{profile:e,reverse:!1,gear:n<3.2?1:2,throttle:a,load:a,slope:0,speed:(8*t+7*i)*Math.min(1,s),rpm:800+(n<3.2?2050*t:950+1150*i)*Math.min(1,s)}}class ld{start=1/0;high=-1/0;next=0;reset(){this.start=1/0,this.high=-1/0}sample(e,t,i,r=Math.random){const s=qu(i,t);if(!s||i.mute||!i.motor||!i.exhaust||!i.dynamic||!i.intensity||t.reverse||i.pops==="off"||i.pops==="follow"&&s<4)return this.reset(),0;if(e-this.high>.3&&this.reset(),t.throttle>.6)return Number.isFinite(this.start)||(this.start=e),this.high=e,0;const a=this.high-this.start>=.35;if((!a||t.throttle<.2)&&this.reset(),!a||t.throttle>=.2||e<this.next||t.speed<8/3.6||t.rpm<1500)return 0;const o=i.frequency/100*(i.pops==="all"?1:[.7,1,1.3][s-4]);return r()>=o?0:(this.next=e+1.2,1+Math.floor(r()**2*3))}}const yo={brightness:"Ljusstyrka",contrast:"Kontrast",shadows:"Skuggor",highlights:"Högdagrar",saturation:"Färgmättnad",sharpness:"Skärpa",gamma:"Mellantoner",blacks:"Svärta",whites:"Vitpunkt",warmth:"Färgtemperatur",tint:"Färgton",vibrance:"Lyster"},Xn=Object.keys(yo);function At(n){const e={};for(const t of Xn){const i=n?.[t];e[t]=typeof i=="number"&&Number.isFinite(i)?Math.min(100,Math.max(-100,Math.round(i))):0}return e}const dr={Original:At(),"Tydligare väg":At({contrast:21,shadows:28,highlights:-19,sharpness:36,saturation:8}),"Ljusare skuggor":At({shadows:58,gamma:17,highlights:-12}),"Mindre bländning":At({highlights:-54,whites:-26,warmth:9,shadows:12}),"Hög kontrast":At({contrast:45,sharpness:30,shadows:22,blacks:12}),"Mjuka färger":At({contrast:-17,saturation:-19,warmth:12,sharpness:-14}),Färgrik:At({vibrance:50,saturation:15,contrast:10}),Svartvitt:At({saturation:-100,contrast:16})};function cd(n){return Xn.some(e=>n[e]!==0)}function vn(n){return n.legacy?n.classicPicture:n.picture}const bo=["Låg","Medel","Hög","Mycket hög","Ultra"],ud=["Varm eftermiddag","Klar sommardag","Svalt dagsljus"],hd=[50,60,75,87.5,100],dd=[512,1024,2048,4096],fd=[0,1024,2048,4096],pd=[2,3,4,5,6];function Ta(n){return{scale:hd[n],distance:n,textures:[0,1,2,2,3][n],shadows:[1,2,2,3,3][n],plants:n,reflection:[0,1,2,3,4][n],particles:[0,1,2,3,3][n],glow:[0,1,1,2,2][n],post:[0,0,1,2,3][n]}}function El(n,e,t){const i={...Ta(n),light:0,adaptive:!1,ceiling:5,auto:!1,target:60,exterior:54,interior:60,edge:!1,hud:100,fps:!1,...t};if(!e)return i;const r={...i};for(const a of["edge","auto","fps","adaptive"])typeof e[a]=="boolean"&&(r[a]=e[a]);e.target===30&&(r.target=30);const s={ceiling:5,light:2,scale:100,interior:85,exterior:78,hud:150,plants:4,distance:4,textures:3,shadows:3,reflection:4,particles:3,glow:2,post:3};for(const a of Object.keys(s)){const o=a==="scale"?1:a==="interior"||a==="exterior"?42:a==="hud"?75:0,u=e[a];typeof u=="number"&&Number.isFinite(u)&&u>=o&&u<=s[a]&&(a==="scale"||Number.isInteger(u))&&(r[a]=u)}return r}function ic(n,e,t,i,r=8192){const s=Math.min(t*i/100,r/Math.max(n,e),Math.sqrt(16777216/Math.max(1,n*e)));return{w:Math.max(1,Math.round(n*s)),h:Math.max(1,Math.round(e*s))}}class md{value=60;elapsed=0;frames=0;fast=0;warmup=2;reset(e){this.value=e.scale,this.elapsed=0,this.frames=0,this.fast=0,this.warmup=2}sample(e,t){if(!t.auto||e<=0||e>1)return!1;if(this.warmup>0)return this.warmup-=e,!1;if(this.elapsed+=e,this.frames++,this.elapsed<2)return!1;const i=this.frames/this.elapsed;this.frames=0,this.elapsed=0,this.fast=i>t.target*.97?this.fast+1:0;const r=this.value;return i<t.target*.88?this.value=Math.max(Math.min(40,t.scale),this.value-5):this.fast>=3&&(this.fast=0,this.value=Math.min(t.scale,this.value+2.5)),this.value!==r?(this.warmup=1,!0):!1}}function Aa(n,e=globalThis.devicePixelRatio||1){return{scale:Math.min(100,Math.max(40,2.5*Math.round([.85,1.3,1.8][n]*40/e))),distance:[0,2,3][n],shadows:n?2:0}}function ju(n,e){return El(n,e,{...Aa(n),interior:54,post:0})}function gd(n){return/swiftshader|llvmpipe|softpipe|software (?:rasterizer|renderer|adapter)|basic render driver|\bwarp\b|lavapipe/i.test(n)}function vd(n,e){return e?{...n,distance:0,plants:0,textures:0,shadows:0,post:0,particles:0,glow:0,reflection:0}:n}function _d(n,e,t,i,r,s){if(!s)return ic(n,e,t,i,r);const a=Math.sqrt(32e4/(n*e));return ic(n,e,Math.min(t*i/100,a),100,r)}const vr=["reverse","response","wipe","camera","down","up","","","pause","settings","horn","center","zoomIn","zoomOut","preset","sound"],fr={density:2,detail:2,guardrails:2,meters:[Mo(),Mo(!0)],seat:0,lift:0,forward:0,tilt:0,buttons:[...vr],padDead:12,padSensitivity:100,speedVersion:2,handling:0,tuning:bl(),language:"sv",renderMode:"auto",naturalJumps:!0,brakeReverse:!0,turnStrength:100,presets:[],classicPreset:"",modernPreset:"",zoomOutdoors:6.9,zoomCab:0,invertX:!1,invertY:!0,landscapes:[],dragCamera:!0,autoCenter:!0,lookSpeed:100,legacy:!1,classicQuality:1,classic:ju(1),picture:At(),classicPicture:At(),touch:"auto",graphics:El(1),quality:1,sensitivity:100,range:900,dead:2,limit:250,...ua,...ha,response:"normal",inside:!1,compass:!0},wl={response:"Växla gasrespons",wipe:"Vindrutetorkare",zoomIn:"Zooma in",zoomOut:"Zooma ut",camera:"Kamera",center:"Centrera kamera",preset:"Nästa bildförval",reset:"Till väg",reverse:"Backa / framåt",horn:"Tuta",up:"Starkare",down:"Svagare",pause:"Paus",sound:"Ljud",1:"Läge 1",2:"Läge 2",3:"Läge 3",4:"Läge 4",5:"Läge 5",6:"Läge 6"},Yu={KeyG:"response",KeyT:"wipe",Equal:"zoomIn",NumpadAdd:"zoomIn",Minus:"zoomOut",Slash:"zoomOut",NumpadSubtract:"zoomOut",KeyC:"camera",KeyV:"center",KeyB:"preset",KeyF:"reset",KeyR:"reverse",KeyH:"horn",KeyE:"up",KeyQ:"down",KeyP:"pause",KeyM:"sound",Escape:"settings"};function Tl(n,e){return e>=0?n.axes[e]:n.buttons[-1-e]?.value}function xd(n,e,t,i){if(!Number.isFinite(n))return 0;const r=n-e.rest,s=t&&r*(e.hi-e.rest)<0?e.lo:e.hi;if(Math.abs(s-e.rest)<.08)return 0;const a=r/(s-e.rest);return(s===e.lo&&t?-1:1)*Ie((a-i)/(1-i))}function Md(n,e){const t=e.pad,i=(s,a=!1)=>xd(Tl(n,s.n),s,a,e.dead/100),r=i(t.steer,!0);return{steer:Ie(r*900/e.range*e.sensitivity/100,-1,1),gas:i(t.gas),brake:i(t.brake)}}function Ku(n,e){return n.id===e.id&&[e.steer,e.gas,e.brake].every(t=>Number.isFinite(Tl(n,t.n)))}function Zu(n){return[...n.axes,...n.buttons.map(e=>e.value)]}function rc(n,e,t=!1){const i=Zu(n);let r=.23,s;for(let a=0;a<(t?n.axes.length:i.length);a++){const o=Math.abs(i[a]-e[a]);o>r&&(r=o,s=a)}if(s!==void 0)return{n:s<n.axes.length?s:n.axes.length-s-1,rest:e[s],value:i[s]}}function Eo(){try{return Array.from(navigator.getGamepads?.()??[]).filter(n=>!!n&&n.connected)}catch{return[]}}class Sd{constructor(e,t){this.s=e,this.action=t}keys=new Set;held=new Set;zoomHeld(){const e=t=>this.held.has(t)||[...this.keys].some(i=>Yu[i]===t);return Number(e("zoomIn"))-Number(e("zoomOut"))}steering=0;wasActive=!1;ready=!1;clear(){this.keys.clear(),this.steering=0,this.ready=!1}sample(e,t){const i=this.s.pad,r=!!(i&&e&&Ku(e,i));this.wasActive&&!r&&(this.clear(),this.action("lost")),this.wasActive=r;const s=r?Md(e,this.s):{steer:0,gas:0,brake:0},a=new Set;if(r){!this.ready&&s.gas<.05&&s.brake<.1&&(this.ready=!0);for(const[l,c]of Object.entries(i.buttons))e.buttons[c]?.pressed&&(a.add(l),!this.held.has(l)&&l!=="horn"&&this.action(l))}this.held=a;const o=(l,c)=>this.keys.has(l)||this.keys.has(c),u=+o("KeyD","ArrowRight")-+o("KeyA","ArrowLeft");return this.steering+=(u-this.steering)*(1-Math.exp(-t*(u?3.5:6.5)*Math.max(1,this.s.turnStrength/200))),{steer:Math.abs(this.steering)>.012?this.steering:s.steer,gas:o("KeyW","ArrowUp")?1:this.ready?s.gas:0,brakeOnly:this.keys.has("Space")||!!(r&&!this.ready&&s.brake>.03),brake:o("KeyS","ArrowDown")||this.keys.has("Space")?1:s.brake,horn:this.keys.has("KeyH")||a.has("horn")}}}const yd=["A","B","X","Y","LB","RB","LT","RT","View","Menu","LS","RS","↑","↓","←","→"];function $u(n,e){return n.find(t=>t.mapping==="standard"&&t.axes.length>=4&&t.buttons.length>=16&&t.id!==e?.pad?.id)}function bd(n,e){return Math.sign(n)*Ie((Math.abs(n)-e/100)/(1-e/100))}let sc;function Ed(n,e){if(n.id==="moveDial"&&e>=12&&e<=15){n.dispatchEvent(new CustomEvent("nudge",{detail:e}));return}const t=[...n.querySelectorAll("button:not(:disabled),input:not(:disabled),select:not(:disabled),summary")].filter(o=>o.getClientRects().length&&o.checkVisibility()),i=document.activeElement,r=t.indexOf(i),s=e===12||e===14?-1:1,a=o=>{sc?.classList.remove("padFocus"),sc=o,o.classList.add("padFocus"),o.focus({preventScroll:!0}),o.scrollIntoView({block:"center"})};if(e===1||e===9){n.id==="menu"&&n.classList.contains("editing")?document.getElementById("pictureDone").click():n.close("");return}if(r<0){t.length&&a(t[0]);return}if(e===12||e===13){a(t[(r+t.length+s)%t.length]);return}if(i instanceof HTMLInputElement&&i.type==="text"){const o=" ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789";e===2&&(i.value=i.value.slice(0,-1)),e===0&&i.value.length<i.maxLength&&(i.value+="A"),(e===14||e===15)&&(i.value=i.value.slice(0,-1)+o[(o.indexOf(i.value.slice(-1))+s+o.length)%o.length]),i.dispatchEvent(new Event("input",{bubbles:!0}));return}if(e===14||e===15||e===0&&i instanceof HTMLSelectElement){if(i instanceof HTMLInputElement&&i.type==="range")s>0?i.stepUp():i.stepDown();else if(i instanceof HTMLSelectElement){const o=[...i.options].filter(l=>!l.disabled&&!l.hidden);if(!o.length)return;const u=o.findIndex(l=>l.selected);i.value=o[u<0?0:(u+s+o.length)%o.length].value}else{a(t[(r+t.length+s)%t.length]);return}for(const o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}))}else e===0&&i.click()}class wd{id="";held=[];repeat=0;ready=!1;active=!1;poll(e,t,i){const r=e?e.index+" "+e.id:"";if(r!==this.id&&(this.active&&t("padLost"),this.active=this.ready=!1,this.id=r,this.held=e?.buttons.flatMap((l,c)=>l.pressed?[c]:[])??[],this.repeat=performance.now()+430),!e)return;const s=e.buttons.flatMap((l,c)=>l.pressed?[c]:[]),a=[...document.querySelectorAll("dialog[open]")].pop(),o=performance.now(),u=s.filter(l=>!this.held.includes(l)||a&&l>=12&&l<=15&&o>=this.repeat);if(u.length&&(this.repeat=o+(this.held.includes(u[0])?110:410)),this.held=s,document.hidden||!document.hasFocus()){this.ready=!1;return}if(a){this.ready=!1,u.length&&Ed(a,u[0]);return}if(i){!this.ready&&e.buttons[6].value<.05&&e.buttons[7].value<.05&&(this.ready=!0);for(const l of u){const c=i.buttons[l];if(c&&c!=="horn"){this.active=!0,t(c);break}}}}merge(e,t,i,r,s){if(!e||!this.ready)return;const a=p=>bd(e.axes[p],t.padDead),o=a(0),u=a(2),l=a(3),c=e.buttons[7].value,h=e.buttons[6].value;(o||u||l||c>.04||h>.04)&&(this.active=!0),o&&(s.steer=Ie(o*t.padSensitivity/100,-1,1)),s.brake=Math.max(s.brake,h),s.gas=s.brake>.03?0:Math.max(s.gas,c),s.horn||=this.held.some(p=>t.buttons[p]==="horn"),(u||l)&&r.stick(u,l,i)}first(e){const t=()=>{e.open&&(this.poll($u(Eo()),()=>{}),requestAnimationFrame(t))};t()}}function Td(){try{return!!navigator.getGamepads?.()}catch{return!1}}function Ad(n,e){const t=document.createElement("details"),i=document.createElement("summary");i.textContent="Xbox",t.append(i),document.getElementById("driving").append(t);const r=document.createElement("p");r.textContent=Td()?"Tryck på en knapp. ↑ ↓ väljer, ← → ändrar, A bekräftar, B går tillbaka. RT gas, LT broms.":"Använd HTTPS eller localhost för handkontroll.",t.append(r);const s=[];yd.forEach((o,u)=>{if([6,7,9].includes(u))return;const l=document.createElement("label"),c=document.createElement("select");c.add(new Option("—",""));for(const[h,p]of Object.entries(wl))c.add(new Option(p,h));c.value=n.buttons[u],s[u]=c,c.onchange=()=>{const h=n.buttons.indexOf(c.value);c.value&&h!==-1&&h!==u&&(s[h].value=n.buttons[h]=n.buttons[u]),n.buttons[u]=c.value,e()},l.append(o,c),t.append(l)});const a=document.createElement("button");a.textContent="Nollställ",a.onclick=()=>{n.buttons=[...vr],s.forEach((o,u)=>o.value=vr[u]),e()},t.append(a),t.id="xbox"}const ac={Grafikstyrning:["Graphics control","Grafiksteuerung","Gestion graphique","Control gráfico","Controlo gráfico"],"Automatisk grafik":["Automatic graphics","Automatische Grafik","Graphismes automatiques","Gráficos automáticos","Gráficos automáticos"],"Automatisk upplösning":["Automatic resolution","Automatische Auflösung","Résolution automatique","Resolución automática","Resolução automática"],Manuell:["Manual","Manuell","Manuel","Manual","Manual"],"Högsta automatiska grafiknivå":["Maximum automatic quality","Maximale automatische Qualität","Qualité automatique maximale","Calidad automática máxima","Qualidade automática máxima"],"Utvärdera grafiken igen":["Reassess graphics","Grafik neu bewerten","Réévaluer les graphismes","Reevaluar los gráficos","Reavaliar gráficos"],"Lås aktuell grafik":["Lock current graphics","Aktuelle Grafik beibehalten","Conserver les graphismes actuels","Fijar gráficos actuales","Fixar gráficos atuais"],"Visa prestanda under körning":["Show performance while driving","Leistung während der Fahrt anzeigen","Afficher les performances en conduite","Mostrar rendimiento al conducir","Mostrar desempenho durante a condução"],Mobil:["Mobile","Mobil","Mobile","Móvil","Móvel"],Balanserad:["Balanced","Ausgewogen","Équilibré","Equilibrado","Equilibrado"],Mäter:["Measuring","Messung läuft","Mesure en cours","Midiendo","A medir"],"Sänkt för bättre flyt":["Reduced for smoother driving","Für flüssigere Fahrt reduziert","Qualité réduite pour plus de fluidité","Calidad reducida para mayor fluidez","Qualidade reduzida para maior fluidez"],Stabil:["Stable","Stabil","Stable","Estable","Estável"],"Provar högre kvalitet":["Trying higher quality","Höhere Qualität wird getestet","Essai de qualité supérieure","Probando mayor calidad","A testar qualidade superior"],"Aktiv profil":["Active profile","Aktives Profil","Profil actif","Perfil activo","Perfil ativo"],"Mjukvarugrafik begränsar kvaliteten":["Software rendering limits quality","Software-Rendering begrenzt die Qualität","Le rendu logiciel limite la qualité","El renderizado por software limita la calidad","A renderização por software limita a qualidade"],"Lätt läge ersätter grafikprofilen":["Light mode overrides your profile","Leichter Modus ersetzt das Grafikprofil","Le mode léger remplace le profil","El modo ligero sustituye al perfil","O modo leve substitui o perfil"],Grafiktest:["Graphics test","Grafiktest","Test graphique","Prueba gráfica","Teste gráfico"],"Hämta mätdata":["Download measurements","Messdaten herunterladen","Télécharger les mesures","Descargar mediciones","Descarregar medições"],"Enbart pixeltak":["Pixel cap only","Nur Pixelbegrenzung","Plafond de pixels seul","Solo límite de píxeles","Apenas limite de píxeis"],"Avsluta test":["End test","Test beenden","Terminer le test","Finalizar prueba","Terminar teste"],"Endast broar":["Bridges only","Nur Brücken","Ponts uniquement","Solo puentes","Só pontes"],Vägräcken:["Guardrails","Leitplanken","Glissières de sécurité","Guardarraíles","Guardas de proteção"],"Växla gasrespons":["Cycle throttle response","Gasannahme wechseln","Changer la réponse de l’accélérateur","Cambiar respuesta del acelerador","Alternar resposta do acelerador"],"Extra förhöjd":["Extra raised","Extra hoch","Très surélevée","Muy elevada","Muito elevada"],"Kör i det svenska landskapet":["Drive through Sweden","Durch Schweden fahren","Parcourez la Suède","Conduce por Suecia","Dirija pela Suécia"],Pausa:["Pause","Pausieren","Pause","Pausa","Pausar"],"Till väg":["Return to road","Zur Straße","Revenir sur la route","Volver a la carretera","Voltar à estrada"],"Byt kamera":["Switch camera","Kamera wechseln","Changer de caméra","Cambiar cámara","Trocar câmera"],Vindrutetorkare:["Wipers","Scheibenwischer","Essuie-glaces","Limpiaparabrisas","Limpadores"],Ljud:["Sound","Ton","Son","Sonido","Som"],Inställningar:["Settings","Einstellungen","Paramètres","Ajustes","Configurações"],"Svagare motor":["Lower engine","Schwächerer Motor","Moteur moins puissant","Motor menos potente","Motor menos potente"],Motor:["Engine","Motor","Moteur","Motor","Motor"],"Starkare motor":["Higher engine","Stärkerer Motor","Moteur plus puissant","Motor más potente","Motor mais potente"],"Styr genom att dra åt vänster eller höger":["Drag left or right to steer","Zum Lenken nach links oder rechts ziehen","Glissez à gauche ou à droite pour tourner","Arrastra a los lados para girar","Arraste para os lados para virar"],Tuta:["Horn","Hupe","Klaxon","Bocina","Buzina"],"Backa vid stopp":["Reverse when stopped","Im Stand rückwärts","Reculer à l’arrêt","Marcha atrás en parado","Ré com o carro parado"],Broms:["Brake","Bremse","Frein","Freno","Freio"],Gas:["Gas","Gas","Accélérer","Acelerar","Acelerar"],"Fortsätt köra":["Resume","Weiterfahren","Reprendre","Continuar","Continuar"],"Förbereder landskapet…":["Preparing landscape…","Landschaft wird geladen…","Chargement du paysage…","Cargando paisaje…","Carregando paisagem…"],"Vill du spara dina framsteg?":["Save your progress?","Fortschritt speichern?","Sauvegarder votre progression ?","¿Guardar tu progreso?","Salvar seu progresso?"],"Spelet kan läsa och spara din position, vädret och dina inställningar i den här webbläsaren så att du kan fortsätta där du slutade.":["The game can read and save your position, weather and settings in this browser so you can resume your drive.","Das Spiel kann Position, Wetter und Einstellungen in diesem Browser lesen und speichern, damit du weiterfahren kannst.","Le jeu peut lire et enregistrer votre position, la météo et vos réglages dans ce navigateur pour reprendre la partie.","El juego puede leer y guardar tu posición, el clima y los ajustes en este navegador para continuar tu partida.","O jogo pode ler e salvar sua posição, o clima e as configurações neste navegador para continuar a partida."],"Du kan spela lika fritt utan att spara. Då lämnas tidigare sparningar orörda. Bara ditt val sparas då. Du kan ändra det och radera sparade uppgifter under Inställningar → Körning.":["Without saving, only your choice is stored. Earlier saves stay intact. Change this choice or erase saved data in Settings → Driving.","Ohne Speichern wird nur deine Wahl gespeichert. Alte Spielstände bleiben erhalten. Unter Einstellungen → Fahren kannst du dies ändern oder Daten löschen.","Sans sauvegarde, seul votre choix est mémorisé. Les sauvegardes restent intactes. Modifiez ce choix ou effacez les données dans Paramètres → Conduite.","Sin guardar, solo se recuerda tu elección. Se conservan las partidas anteriores. Cambia la opción o borra los datos en Ajustes → Conducción.","Sem salvar, só sua escolha é registrada. Os dados anteriores são mantidos. Mude a opção ou apague os dados em Configurações → Direção."],"Spara på enheten":["Save on device","Auf Gerät speichern","Enregistrer sur l’appareil","Guardar en el dispositivo","Salvar no dispositivo"],"Spela utan att spara":["Play without saving","Ohne Speichern spielen","Jouer sans sauvegarder","Jugar sin guardar","Jogar sem salvar"],"Kör vidare →":["Resume →","Weiter →","Reprendre →","Continuar →","Continuar →"],Körning:["Driving","Fahren","Conduite","Conducción","Direção"],"Ratt & pedaler":["Wheel & pedals","Lenkrad & Pedale","Volant et pédales","Volante y pedales","Volante e pedais"],"Bild & ljud":["Video & sound","Bild & Ton","Image et son","Imagen y sonido","Imagem e som"],"Lokal sparning":["Local saves","Lokale Speicherung","Sauvegarde locale","Guardado local","Dados locais"],"Sparningen finns i den här webbläsaren tills du raderar den eller webbläsaren rensar platsdata. Du kan stänga av sparning och behålla det du redan sparat.":["Data stays here until you or the browser clear it. Turning saving off keeps earlier saves.","Daten bleiben bis zur Löschung durch dich oder den Browser erhalten, auch bei deaktiviertem Speichern.","Les données restent ici jusqu’à leur suppression par vous ou le navigateur, même si vous désactivez la sauvegarde.","Los datos se conservan hasta que tú o el navegador los borren, incluso si desactivas el guardado.","Os dados ficam aqui até você ou o navegador apagá-los, mesmo se desativar o salvamento."],"Radera sparade uppgifter":["Erase saved data","Spielstand löschen","Effacer les données","Borrar datos guardados","Apagar dados salvos"],"Välj med 1–6, Q och E eller med växelspaken. Varje motor växlar automatiskt.":["Use 1–6, Q/E or the shifter. All engines shift automatically.","Mit 1–6, Q/E oder Schalthebel wählen. Alle Motoren schalten automatisch.","Utilisez 1–6, Q/E ou le levier. Vitesses automatiques.","Usa 1–6, Q/E o la palanca. Cambio automático.","Use 1–6, Q/E ou a alavanca. Câmbio automático."],Pekstyrning:["Touch controls","Touchsteuerung","Contrôles tactiles","Control táctil","Controles de toque"],Automatisk:["Automatic","Automatisch","Automatique","Automático","Automático"],På:["On","Ein","Activé","Sí","Ligado"],Av:["Off","Aus","Désactivé","No","Desligado"],"Dra ratten åt sidan. Håll Gas och dra uppåt för mer gas eller nedåt för mindre. Håll Broms för att stanna. Tryck på D/R när bilen står still för att byta riktning.":["Drag to steer. Slide Gas up or down for more or less power. Hold Brake to stop. Tap D/R at rest to change direction.","Zum Lenken ziehen. Gas hoch oder runter schieben. Bremse zum Anhalten halten. Im Stand mit D/R die Richtung wechseln.","Glissez pour tourner. Faites glisser Accélérer vers le haut ou le bas. Maintenez Frein pour arrêter. D/R à l’arrêt pour changer de sens.","Arrastra para girar. Desliza Acelerar arriba o abajo. Mantén Freno para parar. Pulsa D/R en parado para cambiar de sentido.","Arraste para virar. Deslize Acelerar para cima ou baixo. Segure Freio para parar. Toque D/R com o carro parado para mudar de direção."],"Högre styrutslag ger snävare svängar. 100 % är ursprungsläget.":["Higher steering gives tighter turns. Default 100%.","Mehr Lenkeinschlag für engere Kurven. Standard 100 %.","Plus de braquage pour tourner plus court. Par défaut 100 %.","Más giro para curvas cerradas. Por defecto 100 %.","Aumente para curvas mais fechadas. Padrão 100%."],"Stanna, släpp bromsen och tryck igen för att backa. Släpp för att stanna. Mellanslag bromsar alltid.":["Stop, release and brake again to reverse. Release to stop. Space always brakes.","Anhalten, loslassen und erneut bremsen zum Rückwärtsfahren. Loslassen zum Stoppen. Leertaste bremst immer.","À l’arrêt, relâchez puis freinez pour reculer. Relâchez pour arrêter. Espace freine toujours.","Para, suelta y frena de nuevo para retroceder. Suelta para parar. Espacio siempre frena.","Pare, solte e freie de novo para dar ré. Solte para parar. Espaço sempre freia."],Tangentbord:["Keyboard","Tastatur","Clavier","Teclado","Teclado"],"Gas och broms":["Gas and brake","Gas und Bremse","Accélérateur et frein","Acelerador y freno","Acelerador e freio"],Styr:["Steer","Lenken","Tourner","Girar","Virar"],Mellanslag:["Space","Leertaste","Espace","Espacio","Espaço"],"Backa / framåt vid stopp":["Reverse / forward at rest","Im Stand zurück / vor","Marche arrière / avant à l’arrêt","Atrás / adelante en parado","Ré / frente ao parar"],"Till närmaste väg":["Nearest road","Nächste Straße","Route la plus proche","Carretera más cercana","Estrada mais próxima"],Kamera:["Camera","Kamera","Caméra","Cámara","Câmera"],"Centrera kameran":["Center camera","Kamera zentrieren","Centrer la caméra","Centrar cámara","Centralizar câmera"],"Nästa eget bildförval":["Next custom preset","Nächste eigene Vorlage","Préréglage perso suivant","Siguiente ajuste propio","Próximo ajuste pessoal"],Paus:["Pause","Pause","Pause","Pausa","Pausa"],"Till startplatsen":["Return to start","Zum Start","Retour au départ","Volver al inicio","Voltar ao início"],"Landskap och startplats":["Landscapes and start","Landschaften und Start","Paysages et départ","Paisajes y salida","Paisagens e partida"],"Markera vilka landskap du vill köra genom. Välj sedan var du vill börja. Du kan köra vidare till alla markerade områden.":["Select landscapes, then your starting point. All selected areas are connected.","Wähle Landschaften und dann den Start. Alle gewählten Gebiete sind erreichbar.","Choisissez les paysages puis le départ. Toutes les zones sélectionnées sont reliées.","Elige los paisajes y luego la salida. Todas las zonas elegidas están conectadas.","Escolha as paisagens e a partida. Todas as áreas selecionadas são conectadas."],"Markera alla":["Select all","Alle auswählen","Tout sélectionner","Seleccionar todo","Selecionar tudo"],Grafik:["Graphics","Grafik","Graphismes","Gráficos","Gráficos"],Grafikstil:["Graphics style","Grafikstil","Style graphique","Estilo gráfico","Estilo gráfico"],"Byter grafikstil…":["Switching style…","Stilwechsel…","Changement de style…","Cambiando estilo…","Mudando estilo…"],Bildförval:["Picture preset","Bildvorlage","Préréglage image","Ajuste de imagen","Ajuste de imagem"],"Justera bilden":["Adjust picture","Bild anpassen","Régler l’image","Ajustar imagen","Ajustar imagem"],"Ljusstyrka, kontrast, färg och skärpa":["Brightness, contrast, color and sharpness","Helligkeit, Kontrast, Farbe und Schärfe","Luminosité, contraste, couleur et netteté","Brillo, contraste, color y nitidez","Brilho, contraste, cor e nitidez"],Grafikprofil:["Graphics preset","Grafikprofil","Profil graphique","Perfil gráfico","Perfil gráfico"],Prestandaläge:["Performance mode","Leistungsmodus","Mode performance","Rendimiento","Desempenho"],Lätt:["Light","Leicht","Léger","Ligero","Leve"],"Följ grafikprofil":["Use graphics preset","Grafikprofil verwenden","Selon le profil","Usar perfil gráfico","Usar perfil gráfico"],"Webbläsaren använder mjukvarugrafik. Kontrollera grafikacceleration och starta om hela webbläsaren.":["Software rendering detected. Check hardware acceleration and restart the browser.","Softwaregrafik erkannt. Hardwarebeschleunigung prüfen und Browser neu starten.","Rendu logiciel. Vérifiez l’accélération matérielle et redémarrez le navigateur.","Renderizado por software. Revisa la aceleración y reinicia el navegador.","Renderização por software. Verifique a aceleração e reinicie o navegador."],"Avancerad grafik":["Advanced graphics","Erweiterte Grafik","Graphismes avancés","Gráficos avanzados","Gráficos avançados"],"Kamera och instrument":["Camera and instruments","Kamera und Anzeigen","Caméra et instruments","Cámara e instrumentos","Câmera e instrumentos"],"Dra i spelbilden med ett finger eller vänster musknapp. Zooma med scrollhjulet, + och − eller två fingrar. Dubbeltryck eller tryck V för att centrera och återställa zoom.":["Drag to look. Zoom with wheel, +/− or two fingers. Double tap or V to reset.","Ziehen zum Umsehen. Zoom mit Mausrad, +/− oder zwei Fingern. Doppeltippen oder V zum Zurücksetzen.","Glissez pour regarder. Zoom avec molette, +/− ou deux doigts. Double toucher ou V pour réinitialiser.","Arrastra para mirar. Zoom con rueda, +/− o dos dedos. Doble toque o V para restablecer.","Arraste para olhar. Zoom com roda, +/− ou dois dedos. Toque duas vezes ou V para restaurar."],"Automatisk centrering":["Auto-center","Automatisch zentrieren","Recentrage auto","Centrado automático","Centralização automática"],"Vid körning":["While driving","Beim Fahren","En roulant","Al conducir","Ao dirigir"],Aldrig:["Never","Nie","Jamais","Nunca","Nunca"],"När bilen står stilla behåller kameran alltid din vinkel. Vid körning kan den återgå mjukt när du släpper.":["View stays fixed at rest and can return gently while driving.","Im Stand bleibt der Blick fest, beim Fahren kann er sanft zurückkehren.","La vue reste fixe à l’arrêt et peut revenir doucement en roulant.","La vista se mantiene al parar y puede volver suavemente al conducir.","A vista fica fixa ao parar e pode voltar suavemente ao dirigir."],Väder:["Weather","Wetter","Météo","Clima","Clima"],Bildjustering:["Picture adjustment","Bildeinstellung","Réglage image","Ajuste de imagen","Ajuste de imagem"],"Visa före":["Show before","Vorher","Avant","Antes","Antes"],Klar:["Done","Fertig","Terminé","Listo","Pronto"],Förval:["Preset","Vorlage","Préréglage","Ajuste","Ajuste"],"Spara eget förval":["Save custom preset","Eigene Vorlage speichern","Enregistrer un préréglage","Guardar ajuste propio","Salvar ajuste pessoal"],"Namn på förvalet":["Preset name","Vorlagenname","Nom du préréglage","Nombre del ajuste","Nome do ajuste"],"Till exempel Kvällsljus":["E.g. Evening light","Z. B. Abendlicht","Ex. Lumière du soir","Ej. Atardecer","Ex. Entardecer"],Spara:["Save","Speichern","Enregistrer","Guardar","Salvar"],"Ta bort":["Delete","Löschen","Supprimer","Eliminar","Excluir"],"Förvalen sparas i den här webbläsaren. Tryck B när du kör för att växla mellan dem.":["Saved in this browser. Press B while driving to cycle presets.","Im Browser gespeichert. Beim Fahren mit B wechseln.","Enregistré ici. Appuyez sur B en roulant pour changer.","Guardado en este navegador. Pulsa B al conducir para cambiar.","Salvo no navegador. Pressione B ao dirigir para alternar."],Nollställ:["Reset","Zurücksetzen","Réinitialiser","Restablecer","Restaurar"],Ångra:["Undo","Rückgängig","Annuler","Deshacer","Desfazer"],"Tryck på ett värde för att nollställa det. Ångra återgår till bilden du började med.":["Tap a value to reset it. Undo restores the starting picture.","Wert zum Zurücksetzen antippen. Rückgängig stellt das Anfangsbild wieder her.","Touchez une valeur pour la réinitialiser. Annuler restaure l’image initiale.","Toca un valor para restablecerlo. Deshacer restaura la imagen inicial.","Toque no valor para restaurá-lo. Desfazer recupera a imagem inicial."],"Grafiken pausades. Ladda om sidan för att fortsätta.":["Graphics paused. Reload.","Grafik pausiert. Neu laden.","Graphismes en pause. Rechargez.","Gráficos en pausa. Recarga.","Gráficos pausados. Recarregue."],"Webbläsaren kunde inte spara ditt val. Du spelar utan att spara.":["Choice not saved. Playing without saving.","Auswahl nicht gespeichert. Spiel ohne Speichern.","Choix non enregistré. Partie sans sauvegarde.","No se guardó la opción. Jugarás sin guardar.","Escolha não salva. Jogo sem salvar."],"Lokal sparning är på":["Local saves on","Speichern aktiv","Sauvegarde activée","Guardado activo","Salvamento ativo"],"Lokal sparning är av":["Local saves off","Speichern aus","Sauvegarde désactivée","Guardado inactivo","Salvamento desativado"],"Stäng av sparning":["Disable saving","Speichern deaktivieren","Désactiver la sauvegarde","Desactivar guardado","Desativar salvamento"],"Aktivera och ladda sparat spel":["Enable and load save","Aktivieren und laden","Activer et charger","Activar y cargar","Ativar e carregar"],"Tidigare sparningar finns kvar.":["Previous saves kept.","Spielstände behalten.","Sauvegardes conservées.","Partidas conservadas.","Dados mantidos."],"Sparning avstängd för den här sessionen.":["Saving off for this session.","Speichern für diese Sitzung aus.","Sauvegarde désactivée pour cette session.","Guardado desactivado esta sesión.","Salvamento desativado nesta sessão."],"Spelet startar om och laddar din tidigare sparning om den finns. Den här körningen försvinner. Fortsätta?":["Restart and load any previous save? This drive will be lost.","Neu starten und alten Spielstand laden? Diese Fahrt geht verloren.","Redémarrer et charger la sauvegarde éventuelle ? Ce trajet sera perdu.","¿Reiniciar y cargar la partida anterior si existe? Perderás este viaje.","Reiniciar e carregar dados anteriores se existirem? Esta viagem será perdida."],"Webbläsaren kunde inte spara valet.":["Could not save choice.","Auswahl nicht gespeichert.","Choix non enregistré.","No se guardó la opción.","Escolha não salva."],"Radera spelets sparade position, väder och inställningar i den här webbläsaren? Sparning stängs av. Det går inte att ångra.":["Permanently erase position, weather and settings here and disable saving?","Position, Wetter und Einstellungen hier endgültig löschen und Speichern ausschalten?","Effacer définitivement position, météo et paramètres ici et désactiver la sauvegarde ?","¿Borrar definitivamente posición, clima y ajustes aquí y desactivar el guardado?","Apagar definitivamente posição, clima e ajustes aqui e desativar o salvamento?"],"Raderar…":["Deleting…","Löschen…","Suppression…","Borrando…","Apagando…"],"Sparade uppgifter raderade.":["Data erased.","Daten gelöscht.","Données effacées.","Datos borrados.","Dados apagados."],"Kunde inte bekräfta raderingen. Stäng andra spelflikar och försök igen.":["Deletion unconfirmed. Close other game tabs and retry.","Löschung unbestätigt. Andere Spieltabs schließen und erneut versuchen.","Suppression non confirmée. Fermez les autres onglets du jeu et réessayez.","Borrado sin confirmar. Cierra las demás pestañas del juego y reintenta.","Exclusão não confirmada. Feche outras abas do jogo e tente de novo."],"WebGL 2 behövs för körningen. Kontrollera grafikaccelerationen i webbläsaren. Rattprovet finns på /ratt.":["WebGL 2 required. Check acceleration. Test wheel at /ratt.","WebGL 2 erforderlich. Beschleunigung prüfen. Lenkradtest unter /ratt.","WebGL 2 requis. Vérifiez l’accélération. Test du volant sur /ratt.","Se necesita WebGL 2. Revisa la aceleración. Prueba el volante en /ratt.","Requer WebGL 2. Verifique a aceleração. Teste o volante em /ratt."],"Lätt läge · reducerad grafik ·":["Light mode · reduced graphics ·","Leicht · reduzierte Grafik ·","Mode léger · graphismes réduits ·","Ligero · gráficos reducidos ·","Leve · gráficos reduzidos ·"],"Grafikstilen kunde inte laddas. Försök igen.":["Style unavailable. Retry.","Stil nicht verfügbar. Erneut versuchen.","Style indisponible. Réessayez.","Estilo no disponible. Reintenta.","Estilo indisponível. Tente novamente."],"Ratten kopplades från.":["Wheel disconnected.","Lenkrad getrennt.","Volant déconnecté.","Volante desconectado.","Volante desconectado."],"Torkare på":["Wipers on","Wischer an","Essuie-glaces activés","Limpiaparabrisas activado","Limpadores ligados"],"Torkare av":["Wipers off","Wischer aus","Essuie-glaces désactivés","Limpiaparabrisas desactivado","Limpadores desligados"],"Automatiska torkare · ändra under Väder":["Automatic wipers · change under Weather","Automatische Wischer · unter Wetter ändern","Essuie-glaces auto · voir Météo","Limpiaparabrisas automático · ver Clima","Limpadores automáticos · veja Clima"],"Bild ·":["Picture ·","Bild ·","Image ·","Imagen ·","Imagem ·"],"Spara ett förval under Bild & ljud → Justera bilden.":["Save a preset under Video & sound → Adjust picture.","Vorlage unter Bild & Ton → Bild anpassen speichern.","Enregistrez via Image et son → Régler l’image.","Guarda en Imagen y sonido → Ajustar imagen.","Salve em Imagem e som → Ajustar imagem."],"Stanna först för att byta körriktning.":["Stop before changing direction.","Vor Richtungswechsel anhalten.","Arrêtez-vous avant de changer de sens.","Detente antes de cambiar de sentido.","Pare antes de mudar de direção."],"Just nu ·":["Now ·","Jetzt ·","Actuellement ·","Ahora ·","Agora ·"],MOTOR:["ENGINE","MOTOR","MOTEUR","MOTOR","MOTOR"],"Ljudet är aktiverat.":["Sound enabled.","Ton aktiv.","Son activé.","Sonido activado.","Som ligado."],"Tryck på en tangent eller klicka för att aktivera ljudet.":["Press a key or click for sound.","Taste drücken oder klicken für Ton.","Appuyez sur une touche ou cliquez pour le son.","Pulsa una tecla o haz clic para activar el sonido.","Pressione uma tecla ou clique para ativar o som."],"Tillbaka på vägen":["Back on the road","Wieder auf der Straße","Retour sur la route","De vuelta en carretera","De volta à estrada"],"Kunde inte starta spelet.":["Could not start game.","Spielstart fehlgeschlagen.","Démarrage impossible.","No se pudo iniciar.","Falha ao iniciar."],Gasrespons:["Throttle response","Gasannahme","Réponse accélérateur","Respuesta del acelerador","Resposta do acelerador"],Mjuk:["Soft","Sanft","Douce","Suave","Suave"],Sport:["Sport","Sport","Sport","Deportivo","Esportivo"],"Fartgräns för alla motorer":["Speed cap for all engines","Tempolimit für alle Motoren","Limite pour tous les moteurs","Límite para todos los motores","Limite para todos os motores"],Styrutslag:["Steering angle","Lenkeinschlag","Braquage","Ángulo de giro","Ângulo de direção"],"Naturliga hopp":["Natural jumps","Natürliche Sprünge","Sauts naturels","Saltos naturales","Saltos naturais"],"Backa med bromsen vid stopp":["Brake to reverse at rest","Im Stand mit Bremse zurück","Freiner à l’arrêt pour reculer","Frenar en parado para retroceder","Frear ao parar para dar ré"],Förarperspektiv:["Driver view","Fahrersicht","Vue conducteur","Vista del conductor","Vista do motorista"],Känslighet:["Sensitivity","Empfindlichkeit","Sensibilité","Sensibilidad","Sensibilidade"],"Virtuellt rattutslag":["Virtual wheel range","Virtueller Lenkwinkel","Rotation virtuelle","Giro virtual","Rotação virtual"],Dödzon:["Dead zone","Totzone","Zone morte","Zona muerta","Zona morta"],"Dra för att styra kameran":["Drag to look","Ziehen zum Umsehen","Glisser pour regarder","Arrastrar para mirar","Arrastar para olhar"],"Horisontell riktning":["Horizontal direction","Horizontal","Sens horizontal","Dirección horizontal","Direção horizontal"],"Vertikal riktning":["Vertical direction","Vertikal","Sens vertical","Dirección vertical","Direção vertical"],Inverterad:["Inverted","Invertiert","Inversé","Invertida","Invertida"],"Visa kompass och plats":["Show compass and location","Kompass und Ort anzeigen","Boussole et lieu","Brújula y lugar","Bússola e local"],Väderläge:["Weather mode","Wettermodus","Mode météo","Modo de clima","Modo de clima"],"Lås aktuellt väder":["Lock current weather","Wetter festhalten","Figer la météo","Fijar clima actual","Fixar clima atual"],Väderväxling:["Weather changes","Wetterwechsel","Évolution météo","Cambios de clima","Mudanças de clima"],Långsam:["Slow","Langsam","Lent","Lento","Lento"],Snabb:["Fast","Schnell","Rapide","Rápido","Rápido"],Blixtljus:["Lightning","Blitze","Éclairs","Relámpagos","Relâmpagos"],Dämpat:["Dim","Gedämpft","Atténué","Tenue","Suave"],Fullt:["Full","Voll","Complet","Completo","Completo"],"Manuella (T)":["Manual (T)","Manuell (T)","Manuel (T)","Manual (T)","Manual (T)"],Torkarhastighet:["Wiper speed","Wischtempo","Vitesse de balayage","Velocidad de barrido","Velocidade dos limpadores"],Intervall:["Intermittent","Intervall","Intermittent","Intermitente","Intermitente"],"Mindre väggrepp vid väta och snö":["Less grip in rain and snow","Weniger Haftung bei Regen und Schnee","Moins d’adhérence sous la pluie et la neige","Menos agarre en lluvia y nieve","Menos aderência na chuva e neve"],"Stäng av allt ljud":["Mute all","Stumm","Tout couper","Silenciar todo","Silenciar tudo"],Omgivning:["Ambience","Umgebung","Ambiance","Ambiente","Ambiente"],"Däck och signalhorn":["Tires and horn","Reifen und Hupe","Pneus et klaxon","Neumáticos y bocina","Pneus e buzina"],Motorljud:["Engine sound","Motorklang","Son moteur","Sonido del motor","Som do motor"],"Följ motor 1–6":["Follow engine 1–6","Je nach Motor 1–6","Selon moteur 1–6","Según motor 1–6","Conforme motor 1–6"],"Samma ljud för alla":["Same for all","Für alle gleich","Identique pour tous","Igual para todos","Igual para todos"],Ljudprofil:["Sound profile","Klangprofil","Profil sonore","Perfil de sonido","Perfil sonoro"],"Prova motorljud":["Preview engine","Motor anhören","Écouter le moteur","Probar motor","Ouvir motor"],Avgasljud:["Exhaust","Auspuff","Échappement","Escape","Escapamento"],Insug:["Intake","Ansaugung","Admission","Admisión","Admissão"],"Dynamiska effekter":["Dynamic effects","Dynamische Effekte","Effets dynamiques","Efectos dinámicos","Efeitos dinâmicos"],Motorbroms:["Engine braking","Motorbremse","Frein moteur","Freno motor","Freio motor"],Växlingar:["Shifts","Schaltvorgänge","Changements de vitesse","Cambios","Trocas de marcha"],"Turbo (ljudprofil 4)":["Turbo (sound 4)","Turbo (Klang 4)","Turbo (son 4)","Turbo (sonido 4)","Turbo (som 4)"],Avgasknallar:["Exhaust pops","Fehlzündungen","Crépitements","Petardeo","Estalos"],"Följ motor (4–6)":["Follow engine (4–6)","Je nach Motor (4–6)","Selon moteur (4–6)","Según motor (4–6)","Conforme motor (4–6)"],"Alla motorer":["All engines","Alle Motoren","Tous les moteurs","Todos los motores","Todos os motores"],Styrka:["Intensity","Stärke","Intensité","Intensidad","Intensidade"],Frekvens:["Frequency","Häufigkeit","Fréquence","Frecuencia","Frequência"],"Återställ ljud":["Reset sound","Ton zurücksetzen","Réinitialiser le son","Restaurar sonido","Restaurar som"],Stoppa:["Stop","Stopp","Arrêter","Parar","Parar"],"Starta här":["Start here","Hier starten","Partir ici","Empezar aquí","Começar aqui"],"Bara det valda landskapet visas.":["Only the selected landscape.","Nur die gewählte Landschaft.","Paysage sélectionné uniquement.","Solo el paisaje elegido.","Só a paisagem escolhida."],"landskap längs vägen.":["landscapes along the way.","Landschaften unterwegs.","paysages en route.","paisajes en ruta.","paisagens no caminho."],"Säker anslutning":["Secure connection","Sichere Verbindung","Connexion sécurisée","Conexión segura","Conexão segura"],"HTTP på lokalt nätverk":["Local HTTP","Lokales HTTP","HTTP local","HTTP local","HTTP local"],"Gamepad API finns":["Gamepad API available","Gamepad API verfügbar","API manette disponible","API de mando disponible","API de controle disponível"],"Gamepad API saknas":["No Gamepad API","Keine Gamepad API","API manette absente","Sin API de mando","Sem API de controle"],"Anslut ratten, tryck på en rattknapp och vrid lite. Om inget syns, kontrollera drivrutinen och prova en säker anslutning. Tangentbordet fungerar ändå.":["Connect a wheel, press a button and turn it. Check drivers and HTTPS if missing. Keyboard still works.","Lenkrad anschließen, Taste drücken und drehen. Treiber und HTTPS prüfen. Tastatur funktioniert weiterhin.","Branchez le volant, appuyez et tournez. Vérifiez pilotes et HTTPS. Le clavier fonctionne toujours.","Conecta el volante, pulsa un botón y gira. Revisa controladores y HTTPS. El teclado sigue activo.","Conecte o volante, pressione um botão e gire. Verifique drivers e HTTPS. O teclado continua ativo."],Enhet:["Device","Gerät","Appareil","Dispositivo","Dispositivo"],Axel:["Axis","Achse","Axe","Eje","Eixo"],"Aktiva knappar":["Active buttons","Aktive Tasten","Boutons actifs","Botones activos","Botões ativos"],"Ingen tydlig rörelse. Håll kvar i ändläget och prova igen.":["No clear movement. Hold at the limit and retry.","Keine Bewegung erkannt. Am Anschlag halten und wiederholen.","Mouvement insuffisant. Maintenez en butée et réessayez.","Movimiento insuficiente. Mantén al máximo y reintenta.","Movimento insuficiente. Segure no limite e tente de novo."],"Håll kvar och välj Spara.":["Hold and select Save.","Halten und Speichern wählen.","Maintenez et enregistrez.","Mantén y pulsa Guardar.","Segure e escolha Salvar."],Avbryt:["Cancel","Abbrechen","Annuler","Cancelar","Cancelar"],"Ratten är kalibrerad. Välj en funktion och tryck sedan på en rattknapp eller lägg i växeln från neutralläget. Välj samma funktion igen för att avbryta.":["Calibrated. Select a function then press a button or shift from neutral. Select again to cancel.","Kalibriert. Funktion wählen, Taste drücken oder Gang aus Leerlauf einlegen. Erneut wählen zum Abbrechen.","Calibré. Choisissez une fonction puis appuyez ou passez une vitesse depuis le point mort. Répétez pour annuler.","Calibrado. Elige función y pulsa un botón o cambia desde punto muerto. Repite para cancelar.","Calibrado. Escolha função e aperte um botão ou engate a partir do neutro. Repita para cancelar."],"Kalibrera en gång för att kunna köra med ratten.":["Calibrate the wheel once to drive.","Lenkrad einmal kalibrieren.","Calibrez le volant une fois.","Calibra el volante una vez.","Calibre o volante uma vez."],"Kalibrera om":["Recalibrate","Neu kalibrieren","Recalibrer","Recalibrar","Recalibrar"],Kalibrera:["Calibrate","Kalibrieren","Calibrer","Calibrar","Calibrar"],"Rensa knappar":["Clear bindings","Tasten löschen","Effacer les touches","Borrar botones","Limpar botões"],"Zooma in":["Zoom in","Vergrößern","Zoom avant","Acercar","Aproximar"],"Zooma ut":["Zoom out","Verkleinern","Zoom arrière","Alejar","Afastar"],"Nästa bildförval":["Next preset","Nächste Vorlage","Préréglage suivant","Siguiente ajuste","Próximo ajuste"],"Backa / framåt":["Reverse / forward","Zurück / vor","Arrière / avant","Atrás / adelante","Ré / frente"],Starkare:["Stronger","Stärker","Plus puissant","Más potente","Mais potente"],Svagare:["Weaker","Schwächer","Moins puissant","Menos potente","Menos potente"],Anpassad:["Custom","Benutzerdefiniert","Personnalisé","Personalizado","Personalizado"],Grundljus:["Lighting","Beleuchtung","Éclairage","Iluminación","Iluminação"],"3D-upplösning":["3D resolution","3D-Auflösung","Résolution 3D","Resolución 3D","Resolução 3D"],"Anpassa upplösning automatiskt":["Auto resolution","Automatische Auflösung","Résolution auto","Resolución automática","Resolução automática"],"Mål för bildfrekvens":["Target frame rate","Zielbildrate","Fréquence cible","FPS objetivo","FPS alvo"],"Visa bildfrekvens och upplösning":["Show FPS and resolution","FPS und Auflösung anzeigen","Afficher FPS et résolution","Mostrar FPS y resolución","Mostrar FPS e resolução"],Siktavstånd:["View distance","Sichtweite","Distance de vue","Distancia de visión","Distância de visão"],Kort:["Short","Kurz","Courte","Corta","Curta"],Långt:["Long","Weit","Longue","Larga","Longa"],"Mycket långt":["Very long","Sehr weit","Très longue","Muy larga","Muito longa"],Maximalt:["Maximum","Maximal","Maximum","Máxima","Máxima"],Texturer:["Textures","Texturen","Textures","Texturas","Texturas"],"Upp till":["Up to","Bis zu","Jusqu’à","Hasta","Até"],Solskuggor:["Sun shadows","Sonnenschatten","Ombres solaires","Sombras solares","Sombras solares"],Växtlighet:["Vegetation","Vegetation","Végétation","Vegetación","Vegetação"],Gles:["Sparse","Spärlich","Clairsemée","Escasa","Escassa"],Tät:["Dense","Dicht","Dense","Densa","Densa"],"Mycket tät":["Very dense","Sehr dicht","Très dense","Muy densa","Muito densa"],Reflektioner:["Reflections","Spiegelungen","Reflets","Reflejos","Reflexos"],Enkla:["Simple","Einfach","Simples","Simples","Simples"],Himmel:["Sky","Himmel","Ciel","Cielo","Céu"],Landskap:["Landscape","Landschaft","Paysage","Paisaje","Paisagem"],Dynamiska:["Dynamic","Dynamisch","Dynamiques","Dinámicos","Dinâmicos"],"Dynamiska HD":["Dynamic HD","Dynamisch HD","Dynamiques HD","Dinámicos HD","Dinâmicos HD"],"Hjulsprut och damm":["Spray and dust","Spritzwasser und Staub","Projections et poussière","Salpicaduras y polvo","Respingos e poeira"],Lite:["Low","Wenig","Peu","Poco","Pouco"],Mycket:["High","Viel","Beaucoup","Mucho","Muito"],Ljusglöd:["Bloom","Lichtschein","Halo","Resplandor","Brilho difuso"],Diskret:["Subtle","Dezent","Discret","Sutil","Sutil"],Förstärkt:["Enhanced","Verstärkt","Renforcé","Intenso","Intenso"],Efterbehandling:["Post-processing","Nachbearbeitung","Post-traitement","Posprocesado","Pós-processamento"],Kontaktsskuggor:["Contact shadows","Kontaktschatten","Ombres de contact","Sombras de contacto","Sombras de contato"],"Skuggor och solstrålar":["Shadows and sun rays","Schatten und Sonnenstrahlen","Ombres et rayons","Sombras y rayos","Sombras e raios"],"Hög precision":["High precision","Hohe Präzision","Haute précision","Alta precisión","Alta precisão"],"Synfält bakom bilen":["Outside field of view","Sichtfeld außen","Champ de vision extérieur","Campo de visión exterior","Campo de visão externo"],"Synfält i bilen":["Inside field of view","Sichtfeld innen","Champ de vision intérieur","Campo de visión interior","Campo de visão interno"],Instrumentstorlek:["Instrument size","Anzeigengröße","Taille des instruments","Tamaño de instrumentos","Tamanho dos instrumentos"],"Flytta instrumenten till ytterkanterna":["Move instruments to edges","Anzeigen an den Rand","Instruments aux bords","Instrumentos en bordes","Instrumentos nas bordas"],"Egen bild":["Custom picture","Eigenes Bild","Image perso","Imagen propia","Imagem própria"],"Mina förval":["My presets","Meine Vorlagen","Mes préréglages","Mis ajustes","Meus ajustes"],Inbyggda:["Built-in","Integriert","Intégrés","Integrados","Integrados"],"Välj ett annat namn. Det namnet används av spelet.":["Name reserved. Choose another.","Name reserviert. Anderen wählen.","Nom réservé. Changez de nom.","Nombre reservado. Elige otro.","Nome reservado. Escolha outro."],"Skriv ett namn först.":["Enter a name.","Namen eingeben.","Entrez un nom.","Escribe un nombre.","Digite um nome."],"Ersätt bildförvalet ”":["Replace preset “","Vorlage ersetzen „","Remplacer le préréglage «","¿Reemplazar ajuste “","Substituir ajuste “"],"Sparat ·":["Saved ·","Gespeichert ·","Enregistré ·","Guardado ·","Salvo ·"],"Ta bort bildförvalet ”":["Delete preset “","Vorlage löschen „","Supprimer le préréglage «","¿Eliminar ajuste “","Excluir ajuste “"],"Förvalet togs bort. Bilden är oförändrad.":["Preset deleted. Picture unchanged.","Vorlage gelöscht. Bild unverändert.","Préréglage supprimé. Image inchangée.","Ajuste eliminado. Imagen sin cambios.","Ajuste excluído. Imagem inalterada."],"Visa efter":["Show after","Nachher","Après","Después","Depois"],Ljusstyrka:["Brightness","Helligkeit","Luminosité","Brillo","Brilho"],Kontrast:["Contrast","Kontrast","Contraste","Contraste","Contraste"],Skuggor:["Shadows","Schatten","Ombres","Sombras","Sombras"],Högdagrar:["Highlights","Spitzlichter","Hautes lumières","Luces","Realces"],Färgmättnad:["Saturation","Sättigung","Saturation","Saturación","Saturação"],Skärpa:["Sharpness","Schärfe","Netteté","Nitidez","Nitidez"],Mellantoner:["Midtones","Mitteltöne","Tons moyens","Tonos medios","Tons médios"],Svärta:["Blacks","Schwarzpunkt","Noirs","Negros","Pretos"],Vitpunkt:["White point","Weißpunkt","Point blanc","Punto blanco","Ponto branco"],Färgtemperatur:["Temperature","Farbtemperatur","Température","Temperatura","Temperatura"],Färgton:["Tint","Farbton","Teinte","Tinte","Matiz"],Lyster:["Vibrance","Dynamik","Vibrance","Intensidad","Vivacidade"],"Tydligare väg":["Clearer road","Klarere Straße","Route nette","Carretera más clara","Estrada mais clara"],"Ljusare skuggor":["Lighter shadows","Hellere Schatten","Ombres claires","Sombras claras","Sombras claras"],"Mindre bländning":["Less glare","Weniger Blendung","Moins de reflets","Menos reflejos","Menos reflexos"],"Hög kontrast":["High contrast","Hoher Kontrast","Contraste élevé","Contraste alto","Alto contraste"],"Mjuka färger":["Soft colors","Sanfte Farben","Couleurs douces","Colores suaves","Cores suaves"],Färgrik:["Colorful","Farbenfroh","Coloré","Colorido","Colorido"],Svartvitt:["Monochrome","Schwarzweiß","Noir et blanc","Blanco y negro","Preto e branco"],Låg:["Low","Niedrig","Faible","Bajo","Baixo"],Medel:["Medium","Mittel","Moyen","Medio","Médio"],Hög:["High","Hoch","Élevé","Alto","Alto"],"Mycket hög":["Very high","Sehr hoch","Très élevé","Muy alto","Muito alto"],"Varm eftermiddag":["Warm afternoon","Warmer Nachmittag","Après-midi chaud","Tarde cálida","Tarde quente"],"Klar sommardag":["Clear summer day","Klarer Sommertag","Journée d’été","Día de verano","Dia de verão"],"Svalt dagsljus":["Cool daylight","Kühles Tageslicht","Lumière froide","Luz fría","Luz fria"],Vardagsbil:["Everyday car","Alltagsauto","Citadine","Utilitario","Popular"],Kompakt:["Compact","Kompakt","Compacte","Compacto","Compacto"],Familjebil:["Family car","Familienauto","Familiale","Familiar","Familiar"],Sportturbo:["Sport turbo","Sportturbo","Turbo sport","Turbo deportivo","Turbo esportivo"],"Rak sexa":["Straight six","Reihensechser","Six en ligne","Seis en línea","Seis em linha"],Landsbygd:["Countryside","Land","Campagne","Campo","Campo"],Barrskog:["Conifer forest","Nadelwald","Conifères","Coníferas","Coníferas"],Bergspass:["Mountain pass","Bergpass","Col de montagne","Puerto de montaña","Passo de montanha"],Fjordar:["Fjords","Fjorde","Fjords","Fiordos","Fiordes"],Klippkust:["Rocky coast","Felsküste","Côte rocheuse","Costa rocosa","Costa rochosa"],Skärgård:["Archipelago","Schären","Archipel","Archipiélago","Arquipélago"],Myrmark:["Marsh","Moor","Marais","Pantano","Pântano"],Vinter:["Winter","Winter","Hiver","Invierno","Inverno"],"Röd canyon":["Red canyon","Rote Schlucht","Canyon rouge","Cañón rojo","Cânion vermelho"],Öken:["Desert","Wüste","Désert","Desierto","Deserto"],Dynamiskt:["Dynamic","Dynamisch","Dynamique","Dinámico","Dinâmico"],Klart:["Clear","Klar","Dégagé","Despejado","Limpo"],"Växlande molnighet":["Partly cloudy","Wolkig","Éclaircies","Parcialmente nublado","Parcialmente nublado"],Mulet:["Overcast","Bedeckt","Couvert","Cubierto","Nublado"],Duggregn:["Drizzle","Nieselregen","Bruine","Llovizna","Garoa"],Regn:["Rain","Regen","Pluie","Lluvia","Chuva"],Skyfall:["Downpour","Starkregen","Averse","Aguacero","Chuva forte"],Åskväder:["Thunderstorm","Gewitter","Orage","Tormenta","Tempestade"],"Lätt dimma":["Light fog","Leichter Nebel","Brume","Neblina","Névoa"],Snöfall:["Snow","Schneefall","Neige","Nieve","Neve"],Snöoväder:["Blizzard","Schneesturm","Tempête de neige","Ventisca","Nevasca"],"Efter regnet":["After rain","Nach Regen","Après la pluie","Tras la lluvia","Após a chuva"],Automatiskt:["Automatic","Automatisch","Automatique","Automático","Automático"],Torkare:["Wipers","Scheibenwischer","Essuie-glaces","Limpiaparabrisas","Limpadores"],Automatiska:["Automatic","Automatisch","Automatique","Automático","Automático"],"Centrera kamera":["Center camera","Kamera zentrieren","Centrer la caméra","Centrar cámara","Centralizar câmera"],Maximal:["Maximum","Maximal","Maximum","Máxima","Máxima"],"Läge 1":["Mode 1","Stufe 1","Mode 1","Modo 1","Modo 1"],"Läge 2":["Mode 2","Stufe 2","Mode 2","Modo 2","Modo 2"],"Läge 3":["Mode 3","Stufe 3","Mode 3","Modo 3","Modo 3"],"Läge 4":["Mode 4","Stufe 4","Mode 4","Modo 4","Modo 4"],"Läge 5":["Mode 5","Stufe 5","Mode 5","Modo 5","Modo 5"],"Läge 6":["Mode 6","Stufe 6","Mode 6","Modo 6","Modo 6"],Normal:["Normal","Normal","Normal","Normal","Normal"],Original:["Original","Original","Original","Original","Original"],Modern:["Modern","Modern","Modern","Modern","Modern"],Legacy:["Legacy","Legacy","Legacy","Legacy","Legacy"],Tundra:["Tundra","Tundra","Tundra","Tundra","Tundra"],Ultra:["Ultra","Ultra","Ultra","Ultra","Ultra"],V8:["V8","V8","V8","V8","V8"],Standard:["Standard","Standard","Standard","Standard","Standard"],Språk:["Language","Sprache","Langue","Idioma","Idioma"],"Avancerat motorljud":["Advanced engine sound","Erweiterter Motorklang","Son moteur avancé","Sonido avanzado","Som avançado"],"Väder som får förekomma":["Allowed weather","Erlaubtes Wetter","Météos autorisées","Climas permitidos","Climas permitidos"],"Klart väder ingår alltid. Snöfall och snöoväder förekommer i kalla landskap.":["Clear always included. Snow only in cold regions.","Klar immer aktiv. Schnee nur in kalten Gebieten.","Ciel dégagé toujours inclus. Neige en zones froides.","Despejado siempre incluido. Nieve en zonas frías.","Tempo limpo sempre incluído. Neve em áreas frias."],"Centrera ratten och släpp alla pedaler.":["Center wheel and release pedals.","Lenkrad zentrieren und Pedale loslassen.","Centrez le volant et relâchez les pédales.","Centra el volante y suelta los pedales.","Centralize o volante e solte os pedais."],"Vrid ratten helt åt vänster.":["Turn fully left.","Ganz nach links drehen.","Tournez à fond à gauche.","Gira al máximo a la izquierda.","Vire tudo à esquerda."],"Vrid ratten helt åt höger.":["Turn fully right.","Ganz nach rechts drehen.","Tournez à fond à droite.","Gira al máximo a la derecha.","Vire tudo à direita."],"Centrera ratten och tryck ned endast gaspedalen helt.":["Center wheel and fully press only gas.","Lenkrad zentrieren und nur Gas durchtreten.","Centrez et enfoncez seulement l’accélérateur.","Centra y pisa solo el acelerador a fondo.","Centralize e pressione só o acelerador até o fim."],"Släpp gasen och tryck ned endast bromsen helt.":["Release gas and press only brake fully.","Gas loslassen und nur Bremse durchtreten.","Relâchez et enfoncez seulement le frein.","Suelta y pisa solo el freno a fondo.","Solte e pressione só o freio até o fim."],axlar:["axes","Achsen","axes","ejes","eixos"],knappar:["buttons","Tasten","boutons","botones","botões"],"3D-vy":["3D view","3D-Ansicht","Vue 3D","Vista 3D","Vista 3D"],pixlar:["pixels","Pixel","pixels","píxeles","pixels"],Testläge:["Test mode","Testmodus","Mode test","Modo de prueba","Modo de teste"],"Kopiera position":["Copy position","Position kopieren","Copier la position","Copiar posición","Copiar posição"],Återvänd:["Return","Zurück","Retour","Volver","Voltar"],Kurva:["Curve","Kurve","Virage","Curva","Curva"],Bro:["Bridge","Brücke","Pont","Puente","Ponte"],By:["Village","Dorf","Village","Pueblo","Vila"],"Hög fart":["High speed","Hohes Tempo","Grande vitesse","Alta velocidad","Alta velocidade"],Fortsätt:["Continue","Weiter","Continuer","Continuar","Continuar"],Körprofil:["Driving profile","Fahrprofil","Profil de conduite","Perfil de conducción","Perfil de direção"],Köregenskaper:["Handling","Fahrverhalten","Comportement","Comportamiento","Comportamento"],Lugn:["Relaxed","Ruhig","Détendu","Tranquilo","Tranquilo"],Utmanande:["Challenging","Anspruchsvoll","Exigeant","Exigente","Desafiador"],Styrrespons:["Steering response","Lenkreaktion","Réactivité","Respuesta de giro","Resposta de direção"],Stabilitet:["Stability","Stabilität","Stabilité","Estabilidad","Estabilidade"],Sidogrepp:["Lateral grip","Seitenhaftung","Adhérence latérale","Agarre lateral","Aderência lateral"],Sladd:["Slip","Schlupf","Glissade","Derrape","Derrapagem"],Bromskraft:["Brake force","Bremskraft","Force de freinage","Fuerza de frenado","Força de frenagem"],"Väglagets påverkan":["Surface influence","Straßeneinfluss","Effet du sol","Efecto del terreno","Efeito do piso"],"Återställ körprofil":["Reset handling","Fahrprofil zurücksetzen","Réinitialiser la conduite","Restaurar perfil","Restaurar perfil"],"Handkontrollen kopplades från.":["Controller disconnected.","Controller getrennt.","Manette déconnectée.","Mando desconectado.","Controle desconectado."],"Tryck på en knapp. ↑ ↓ väljer, ← → ändrar, A bekräftar, B går tillbaka. RT gas, LT broms.":["Press a button. ↑ ↓ select, ← → change, A confirm, B back. RT gas, LT brake.","Taste drücken. ↑ ↓ wählen, ← → ändern, A bestätigen, B zurück. RT Gas, LT Bremse.","Appuyez. ↑ ↓ choisir, ← → modifier, A valider, B retour. RT accélérer, LT freiner.","Pulsa un botón. ↑ ↓ elegir, ← → cambiar, A aceptar, B volver. RT acelerar, LT frenar.","Aperte um botão. ↑ ↓ escolher, ← → mudar, A confirmar, B voltar. RT acelerar, LT frear."],"Använd HTTPS eller localhost för handkontroll.":["Use HTTPS or localhost for gamepads.","Für Controller HTTPS oder localhost verwenden.","Utilisez HTTPS ou localhost pour la manette.","Usa HTTPS o localhost para el mando.","Use HTTPS ou localhost para o controle."],Förhöjd:["Raised","Erhöht","Surélevée","Elevada","Elevada"],Vidvinkel:["Wide angle","Weitwinkel","Grand angle","Gran angular","Grande angular"],"Nära vindrutan":["Near windshield","Scheibennah","Près du pare-brise","Cerca del parabrisas","Perto do para-brisa"],Panoramavy:["Panorama","Panorama","Panorama","Panorámica","Panorâmica"],Förarvy:["Driver view","Fahrersicht","Vue conducteur","Vista del conductor","Vista do motorista"],"Sitthöjd (cm)":["Seat height (cm)","Sitzhöhe (cm)","Hauteur (cm)","Altura (cm)","Altura (cm)"],"Framåt (cm)":["Forward (cm)","Nach vorn (cm)","Avance (cm)","Avance (cm)","Avanço (cm)"],"Lutning (°)":["Tilt (°)","Neigung (°)","Inclinaison (°)","Inclinación (°)","Inclinação (°)"],Hastighetsmätare:["Speedometer","Tacho","Compteur","Velocímetro","Velocímetro"],"Utanför bilen":["Exterior","Außen","Extérieur","Exterior","Exterior"],Utseende:["Appearance","Aussehen","Aspect","Aspecto","Aparência"],Klassisk:["Classic","Klassisch","Classique","Clásico","Clássico"],Digital:["Digital","Digital","Numérique","Digital","Digital"],Minimalistisk:["Minimal","Minimal","Minimaliste","Minimalista","Minimalista"],Placering:["Position","Position","Position","Posición","Posição"],"Nedre vänster":["Bottom left","Unten links","Bas gauche","Abajo izquierda","Inferior esquerdo"],Mitten:["Center","Mitte","Centre","Centro","Centro"],"Nedre höger":["Bottom right","Unten rechts","Bas droite","Abajo derecha","Inferior direito"],"Övre vänster":["Top left","Oben links","Haut gauche","Arriba izquierda","Superior esquerdo"],"Övre höger":["Top right","Oben rechts","Haut droit","Arriba derecha","Superior direito"],Egen:["Custom","Eigene","Personnalisée","Personalizada","Personalizada"],"Storlek (%)":["Size (%)","Größe (%)","Taille (%)","Tamaño (%)","Tamanho (%)"],"Bakgrund (%)":["Background (%)","Hintergrund (%)","Fond (%)","Fondo (%)","Fundo (%)"],Synlighet:["Visibility","Sichtbarkeit","Visibilité","Visibilidad","Visibilidade"],Alltid:["Always","Immer","Toujours","Siempre","Sempre"],"Endast utanför bilen":["Outside only","Nur außen","Extérieur seulement","Solo exterior","Só externo"],Hastighet:["Speed","Tempo","Vitesse","Velocidad","Velocidade"],Växel:["Gear","Gang","Rapport","Marcha","Marcha"],"Flytta mätaren":["Move speedometer","Tacho verschieben","Déplacer le compteur","Mover velocímetro","Mover velocímetro"],Bebyggelse:["Settlements","Ortschaften","Localités","Poblaciones","Povoados"],Vägdetaljer:["Roadside details","Straßendetails","Détails routiers","Detalles de carretera","Detalhes da estrada"],Sällsynt:["Rare","Selten","Rare","Escasa","Rara"],Småstad:["Small town","Kleinstadt","Petite ville","Ciudad pequeña","Cidade pequena"],Normalt:["Normal","Normal","Normal","Normal","Normal"],"Kunde inte skapa landskapet. Ladda om sidan.":["Landscape loading failed. Reload the page.","Landschaft konnte nicht geladen werden. Seite neu laden.","Échec du chargement. Rechargez la page.","No se pudo cargar el paisaje. Recarga la página.","Falha ao carregar a paisagem. Recarregue a página."]},Ju={sv:"Svenska",en:"English",de:"Deutsch",fr:"Français",es:"Español",pt:"Português"};let da=-1;const oc=Object.keys(Ju),lc=new WeakMap;function zt(n){if(da<0)return n;const e=s=>ac[s]?.[da]??s;if(ac[n])return e(n);if(n.startsWith("Just nu · "))return e("Just nu ·")+" "+e(n.slice(10));const t=n.match(/^(.+) (\([A-Za-z]+\))$/);if(t)return e(t[1])+" "+t[2];if(n.startsWith("Nollställ ")){const s=n.slice(10);return e("Nollställ")+" "+e(s.charAt(0).toUpperCase()+s.slice(1))}const i=n.match(/^(Bild ·|Sparat ·|Axel|Aktiva knappar|Enhet|Motor|MOTOR|Upp till|Lätt läge · reducerad grafik ·)( .*)$/);if(i)return e(i[1])+i[2];if(n.startsWith("3D-vy "))return n.replace("3D-vy",e("3D-vy")).replace("pixlar",e("pixlar"));if(n.includes(" axlar · "))return n.replace("axlar",e("axlar")).replace("knappar",e("knappar"));const r=n.match(/^(\d+ )(landskap längs vägen\.)$/);return r?r[1]+e(r[2]):n.split(/( · | – | Håll kvar och välj Spara\.)/).map(s=>s.startsWith(" Håll")?" "+e(s.trim()):e(s)).join("")}function fa(n){if(n instanceof Text||n instanceof Attr){const e=lc.get(n)??n.nodeValue??"";if(!e.trim())return;const t=e.replace(e.trim(),()=>zt(e.trim()));n.nodeValue!==t&&(lc.set(n,e),n.nodeValue=t)}else if(n instanceof Element){if(n instanceof HTMLOptionElement&&/^p\d+$/.test(n.value)||n.matches("script,style,svg,[data-language]"))return;for(const e of["title","aria-label","placeholder","label"]){const t=n.getAttributeNode(e);t&&fa(t)}n.childNodes.forEach(fa)}}function Qu(n){const e=oc.includes(n)?n:"sv";return da=oc.indexOf(e)-1,document.documentElement.lang=e,document.querySelectorAll("[data-language]").forEach(t=>t.value=e),fa(document.body),e}function cc(n,e){const t=document.createElement("label"),i=document.createElement("select");i.dataset.language="";for(const[r,s]of Object.entries(Ju))i.add(new Option(s,r));i.onchange=()=>e(Qu(i.value)),t.append("Språk",i),n.prepend(t)}function Rd(){new MutationObserver(n=>{if(da>=0)for(const e of n)e.addedNodes.forEach(fa)}).observe(document.body,{subtree:!0,childList:!0})}function pa(n){return new Promise(e=>{const t=document.createElement("dialog"),i=document.createElement("form");i.method="dialog",i.append(n,document.createElement("br"));for(const r of["Avbryt","Fortsätt"]){const s=document.createElement("button");s.value=r,s.textContent=r,i.append(s)}t.className="confirmChoice",t.append(i),document.body.append(t),t.onclose=()=>{t.remove(),e(t.returnValue==="Fortsätt")},t.showModal()})}function Cd(n,e,t){const i=document.createElement("details"),r=document.createElement("summary");r.textContent="Testläge",i.append(r),document.getElementById("driving").append(i);function s(l,c){const h=document.createElement("button");h.textContent=l,h.onclick=c,i.append(h)}if(!new URLSearchParams(location.search).has("test")){s("Testläge",()=>{const l=new URL(location.href);l.searchParams.set("test","1"),window.open(l,"_blank","noopener")});return}document.getElementById("savingPanel").hidden=!0;const a=document.createElement("pre"),o=document.createElement("input");a.id="trial",document.body.append(a),o.type="text",i.append(o),s("Kopiera position",async()=>{o.value=JSON.stringify(e.savePose),o.select();try{await navigator.clipboard.writeText(o.value)}catch{o.focus(),o.select()}}),s("Återvänd",()=>{try{const l=JSON.parse(o.value);if([l.x,l.z,l.heading].every(c=>Number.isFinite(c)&&Math.abs(c)<1e7)){t(l);return}}catch{}o.focus(),o.select()});function u(l){const c=vt(0,l);t(Qr(c.x,c.z,0))}return s("Regn",()=>{const l=document.querySelector("#weatherOptions select");l.value="heavy",l.dispatchEvent(new Event("change")),u(195)}),s("Kurva",()=>u(-4650)),s("Bro",()=>{for(let l=300;l>-3e4;l-=2)if(Sl(!0,0,l,4)){u(l+34);break}}),s("By",()=>u(-600)),s("Småstad",()=>u(-30730)),s("Hög fart",()=>{e.choose(6),u(0),e.speed=e.limit/3.6}),(l,c)=>{const{u:h,v:p}=Ut(e.x,e.z);a.textContent=[zt("Testläge")+" · "+l+" fps",e.x.toFixed(2)+" / "+e.z.toFixed(2)+" / "+(e.heading*180/Math.PI).toFixed(1)+"°",(e.speed*3.6).toFixed(1)+" km/h · "+e.accel.toFixed(2)+" m/s²",zt(Mr.find(f=>f[0]===Ar(h,p))[1])+" · "+zt(ns[c]),zt(Gu(n))+" · "+zt(n.inside?yl[n.seat]:"Utanför bilen")].join(`
`)}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Al="180",Pd=0,uc=1,Ld=2,eh=1,th=2,Vn=3,hi=0,Wt=1,xn=2,oi=0,_r=1,hc=2,dc=3,fc=4,Dd=5,Ai=100,Id=101,Ud=102,Nd=103,kd=104,Fd=200,Od=201,Bd=202,zd=203,wo=204,To=205,Vd=206,Hd=207,Gd=208,Wd=209,Xd=210,qd=211,jd=212,Yd=213,Kd=214,Ao=0,Ro=1,Co=2,yr=3,Po=4,Lo=5,Do=6,Io=7,Rl=0,Zd=1,$d=2,li=0,Jd=1,Qd=2,ef=3,nh=4,tf=5,nf=6,rf=7,ih=300,br=301,Er=302,Uo=303,No=304,Ra=306,ko=1e3,Ci=1001,Fo=1002,Ht=1003,sf=1004,Ms=1005,An=1006,Ia=1007,Pi=1008,Pn=1009,rh=1010,sh=1011,is=1012,Cl=1013,Di=1014,Rn=1015,us=1016,Pl=1017,Ll=1018,rs=1020,ah=35902,oh=35899,lh=1021,Dl=1022,Mn=1023,ss=1026,as=1027,Il=1028,Ul=1029,ch=1030,Nl=1031,kl=1033,ea=33776,ta=33777,na=33778,ia=33779,Oo=35840,Bo=35841,zo=35842,Vo=35843,Ho=36196,Go=37492,Wo=37496,Xo=37808,qo=37809,jo=37810,Yo=37811,Ko=37812,Zo=37813,$o=37814,Jo=37815,Qo=37816,el=37817,tl=37818,nl=37819,il=37820,rl=37821,sl=36492,al=36494,ol=36495,ll=36283,cl=36284,ul=36285,hl=36286,af=3200,of=3201,Fl=0,lf=1,si="",on="srgb",wr="srgb-linear",ma="linear",rt="srgb",Hi=7680,pc=519,cf=512,uf=513,hf=514,uh=515,df=516,ff=517,pf=518,mf=519,dl=35044,$_=35048,mc="300 es",Cn=2e3,ga=2001;class Rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ua=Math.PI/180,fl=180/Math.PI;function ci(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function gf(n,e){return(n%e+e)%e}function Na(n,e,t){return(1-t)*n+t*e}function Tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function st(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let u=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3];const p=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||u!==p||l!==f||c!==g){let m=1-o;const d=u*p+l*f+c*g+h*v,b=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const w=Math.sqrt(x),T=Math.atan2(w,d*b);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const _=o*b;if(u=u*m+p*_,l=l*m+f*_,c=c*m+g*_,h=h*m+v*_,m===1-o){const w=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=w,l*=w,c*=w,h*=w}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],u=i[r+1],l=i[r+2],c=i[r+3],h=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+c*h+u*f-l*p,e[t+1]=u*g+c*p+l*h-o*f,e[t+2]=l*g+c*f+o*p-u*h,e[t+3]=c*g-o*h-u*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(i/2),c=o(r/2),h=o(s/2),p=u(i/2),f=u(r/2),g=u(s/2);switch(a){case"XYZ":this._x=p*c*h+l*f*g,this._y=l*f*h-p*c*g,this._z=l*c*g+p*f*h,this._w=l*c*h-p*f*g;break;case"YXZ":this._x=p*c*h+l*f*g,this._y=l*f*h-p*c*g,this._z=l*c*g-p*f*h,this._w=l*c*h+p*f*g;break;case"ZXY":this._x=p*c*h-l*f*g,this._y=l*f*h+p*c*g,this._z=l*c*g+p*f*h,this._w=l*c*h-p*f*g;break;case"ZYX":this._x=p*c*h-l*f*g,this._y=l*f*h+p*c*g,this._z=l*c*g-p*f*h,this._w=l*c*h+p*f*g;break;case"YZX":this._x=p*c*h+l*f*g,this._y=l*f*h+p*c*g,this._z=l*c*g-p*f*h,this._w=l*c*h-p*f*g;break;case"XZY":this._x=p*c*h-l*f*g,this._y=l*f*h-p*c*g,this._z=l*c*g+p*f*h,this._w=l*c*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],l=t[2],c=t[6],h=t[10],p=i+o+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-u)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(c-u)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(u+c)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(u+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,l=t._z,c=t._w;return this._x=i*c+a*o+r*l-s*u,this._y=r*c+a*u+s*o-i*l,this._z=s*c+a*l+i*u-r*o,this._w=a*c-i*o-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const u=1-o*o;if(u<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(u),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,p=Math.sin(t*c)/l;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*r-o*i),c=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+u*l+a*h-o*c,this.y=i+u*c+o*l-s*h,this.z=r+u*h+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-i*u,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new B,gc=new hs;class We{constructor(e,t,i,r,s,a,o,u,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,l)}set(e,t,i,r,s,a,o,u,l){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=u,c[6]=i,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],u=i[6],l=i[1],c=i[4],h=i[7],p=i[2],f=i[5],g=i[8],v=r[0],m=r[3],d=r[6],b=r[1],x=r[4],_=r[7],w=r[2],T=r[5],C=r[8];return s[0]=a*v+o*b+u*w,s[3]=a*m+o*x+u*T,s[6]=a*d+o*_+u*C,s[1]=l*v+c*b+h*w,s[4]=l*m+c*x+h*T,s[7]=l*d+c*_+h*C,s[2]=p*v+f*b+g*w,s[5]=p*m+f*x+g*T,s[8]=p*d+f*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-i*s*c+i*o*u+r*s*l-r*a*u}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=c*a-o*l,p=o*u-c*s,f=l*s-a*u,g=t*h+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*l-c*i)*v,e[2]=(o*i-r*a)*v,e[3]=p*v,e[4]=(c*t-r*u)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*u-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const u=Math.cos(s),l=Math.sin(s);return this.set(i*u,i*l,-i*(u*a+l*o)+a+e,-r*l,r*u,-r*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new We;function hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vf(){const n=va("canvas");return n.style.display="block",n}const vc={};function os(n){n in vc||(vc[n]=!0,console.warn(n))}function _f(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const _c=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xf(){const n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===rt&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}const Je=xf();function qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gi;class Mf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gi===void 0&&(Gi=va("canvas")),Gi.width=e.width,Gi.height=e.height;const r=Gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=va("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qn(t[i]/255)*255):t[i]=qn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sf=0;class Ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Oa(r[a].image)):s.push(Oa(r[a]))}else s=Oa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yf=0;const Ba=new B;class Ct extends Rr{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,i=Ci,r=Ci,s=An,a=Pi,o=Mn,u=Pn,l=Ct.DEFAULT_ANISOTROPY,c=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ci(),this.name="",this.source=new Ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=ih;Ct.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const u=e.elements,l=u[0],c=u[4],h=u[8],p=u[1],f=u[5],g=u[9],v=u[2],m=u[6],d=u[10];if(Math.abs(c-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(f+1)/2,w=(d+1)/2,T=(c+p)/4,C=(h+v)/4,L=(g+m)/4;return x>_&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=C/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=L/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=C/s,r=L/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-c)*(p-c));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(p-c)/b,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bf extends Rr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ct(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ol(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends bf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class dh extends Ct{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ef extends Ct{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),ys.subVectors(this.max,Nr),Wi.subVectors(e.a,Nr),Xi.subVectors(e.b,Nr),qi.subVectors(e.c,Nr),Jn.subVectors(Xi,Wi),Qn.subVectors(qi,Xi),mi.subVectors(Wi,qi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-mi.z,mi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,mi.z,0,-mi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-mi.y,mi.x,0];return!za(t,Wi,Xi,qi,ys)||(t=[1,0,0,0,1,0,0,0,1],!za(t,Wi,Xi,qi,ys))?!1:(bs.crossVectors(Jn,Qn),t=[bs.x,bs.y,bs.z],za(t,Wi,Xi,qi,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new B,new B,new B,new B,new B,new B,new B,new B],dn=new B,Ss=new Fi,Wi=new B,Xi=new B,qi=new B,Jn=new B,Qn=new B,mi=new B,Nr=new B,ys=new B,bs=new B,gi=new B;function za(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){gi.fromArray(n,s);const o=r.x*Math.abs(gi.x)+r.y*Math.abs(gi.y)+r.z*Math.abs(gi.z),u=e.dot(gi),l=t.dot(gi),c=i.dot(gi);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>o)return!1}return!0}const wf=new Fi,kr=new B,Va=new B;class Oi{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);const t=kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Va)),this.expandByPoint(kr.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fn=new B,Ha=new B,Es=new B,ei=new B,Ga=new B,ws=new B,Wa=new B;class Bl{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ha.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Ha);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ei.dot(this.direction),u=-ei.dot(Es),l=ei.lengthSq(),c=Math.abs(1-a*a);let h,p,f,g;if(c>0)if(h=a*u-o,p=a*o-u,g=s*c,h>=0)if(p>=-g)if(p<=g){const v=1/c;h*=v,p*=v,f=h*(h+a*p+2*o)+p*(a*h+p+2*u)+l}else p=s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*u)+l;else p=-s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*u)+l;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-u),s),f=-h*h+p*(p+2*u)+l):p<=g?(h=0,p=Math.min(Math.max(-s,-u),s),f=p*(p+2*u)+l):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-u),s),f=-h*h+p*(p+2*u)+l);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*u)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ha).addScaledVector(Es,p),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const i=Fn.dot(this.direction),r=Fn.dot(Fn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,u=i+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,u;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),c>=0?(s=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(s=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,u=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,u=(e.min.z-p.z)*h),i>u||o>r)||((o>i||i!==i)&&(i=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,r,s){Ga.subVectors(t,e),ws.subVectors(i,e),Wa.crossVectors(Ga,ws);let a=this.direction.dot(Wa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);const u=o*this.direction.dot(ws.crossVectors(ei,ws));if(u<0)return null;const l=o*this.direction.dot(Ga.cross(ei));if(l<0||u+l>a)return null;const c=-o*ei.dot(Wa);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,r,s,a,o,u,l,c,h,p,f,g,v,m){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,u,l,c,h,p,f,g,v,m)}set(e,t,i,r,s,a,o,u,l,c,h,p,f,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=u,d[2]=l,d[6]=c,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ji.setFromMatrixColumn(e,0).length(),s=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),u=Math.cos(r),l=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*c,f=a*h,g=o*c,v=o*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=f+g*l,t[5]=p-v*l,t[9]=-o*u,t[2]=v-p*l,t[6]=g+f*l,t[10]=a*u}else if(e.order==="YXZ"){const p=u*c,f=u*h,g=l*c,v=l*h;t[0]=p+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=f*o-g,t[6]=v+p*o,t[10]=a*u}else if(e.order==="ZXY"){const p=u*c,f=u*h,g=l*c,v=l*h;t[0]=p-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*c,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const p=a*c,f=a*h,g=o*c,v=o*h;t[0]=u*c,t[4]=g*l-f,t[8]=p*l+v,t[1]=u*h,t[5]=v*l+p,t[9]=f*l-g,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const p=a*u,f=a*l,g=o*u,v=o*l;t[0]=u*c,t[4]=v-p*h,t[8]=g*h+f,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=f*h+g,t[10]=p-v*h}else if(e.order==="XZY"){const p=a*u,f=a*l,g=o*u,v=o*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=p*h+v,t[5]=a*c,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*c,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Af)}lookAt(e,t,i){const r=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ti.crossVectors(i,jt),ti.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ti.crossVectors(i,jt)),ti.normalize(),Ts.crossVectors(jt,ti),r[0]=ti.x,r[4]=Ts.x,r[8]=jt.x,r[1]=ti.y,r[5]=Ts.y,r[9]=jt.y,r[2]=ti.z,r[6]=Ts.z,r[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],u=i[8],l=i[12],c=i[1],h=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],b=i[3],x=i[7],_=i[11],w=i[15],T=r[0],C=r[4],L=r[8],M=r[12],S=r[1],P=r[5],A=r[9],U=r[13],N=r[2],O=r[6],V=r[10],W=r[14],F=r[3],$=r[7],J=r[11],he=r[15];return s[0]=a*T+o*S+u*N+l*F,s[4]=a*C+o*P+u*O+l*$,s[8]=a*L+o*A+u*V+l*J,s[12]=a*M+o*U+u*W+l*he,s[1]=c*T+h*S+p*N+f*F,s[5]=c*C+h*P+p*O+f*$,s[9]=c*L+h*A+p*V+f*J,s[13]=c*M+h*U+p*W+f*he,s[2]=g*T+v*S+m*N+d*F,s[6]=g*C+v*P+m*O+d*$,s[10]=g*L+v*A+m*V+d*J,s[14]=g*M+v*U+m*W+d*he,s[3]=b*T+x*S+_*N+w*F,s[7]=b*C+x*P+_*O+w*$,s[11]=b*L+x*A+_*V+w*J,s[15]=b*M+x*U+_*W+w*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],l=e[13],c=e[2],h=e[6],p=e[10],f=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*u*h-r*l*h-s*o*p+i*l*p+r*o*f-i*u*f)+v*(+t*u*f-t*l*p+s*a*p-r*a*f+r*l*c-s*u*c)+m*(+t*l*h-t*o*f-s*a*h+i*a*f+s*o*c-i*l*c)+d*(-r*o*c-t*u*h+t*o*p+r*a*h-i*a*p+i*u*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],c=e[8],h=e[9],p=e[10],f=e[11],g=e[12],v=e[13],m=e[14],d=e[15],b=h*m*l-v*p*l+v*u*f-o*m*f-h*u*d+o*p*d,x=g*p*l-c*m*l-g*u*f+a*m*f+c*u*d-a*p*d,_=c*v*l-g*h*l+g*o*f-a*v*f-c*o*d+a*h*d,w=g*h*u-c*v*u-g*o*p+a*v*p+c*o*m-a*h*m,T=t*b+i*x+r*_+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=b*C,e[1]=(v*p*s-h*m*s-v*r*f+i*m*f+h*r*d-i*p*d)*C,e[2]=(o*m*s-v*u*s+v*r*l-i*m*l-o*r*d+i*u*d)*C,e[3]=(h*u*s-o*p*s-h*r*l+i*p*l+o*r*f-i*u*f)*C,e[4]=x*C,e[5]=(c*m*s-g*p*s+g*r*f-t*m*f-c*r*d+t*p*d)*C,e[6]=(g*u*s-a*m*s-g*r*l+t*m*l+a*r*d-t*u*d)*C,e[7]=(a*p*s-c*u*s+c*r*l-t*p*l-a*r*f+t*u*f)*C,e[8]=_*C,e[9]=(g*h*s-c*v*s-g*i*f+t*v*f+c*i*d-t*h*d)*C,e[10]=(a*v*s-g*o*s+g*i*l-t*v*l-a*i*d+t*o*d)*C,e[11]=(c*o*s-a*h*s-c*i*l+t*h*l+a*i*f-t*o*f)*C,e[12]=w*C,e[13]=(c*v*r-g*h*r+g*i*p-t*v*p-c*i*m+t*h*m)*C,e[14]=(g*o*r-a*v*r-g*i*u+t*v*u+a*i*m-t*o*m)*C,e[15]=(a*h*r-c*o*r+c*i*u-t*h*u-a*i*p+t*o*p)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,u=e.z,l=s*a,c=s*o;return this.set(l*a+i,l*o-r*u,l*u+r*o,0,l*o+r*u,c*o+i,c*u-r*a,0,l*u-r*o,c*u+r*a,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,l=s+s,c=a+a,h=o+o,p=s*l,f=s*c,g=s*h,v=a*c,m=a*h,d=o*h,b=u*l,x=u*c,_=u*h,w=i.x,T=i.y,C=i.z;return r[0]=(1-(v+d))*w,r[1]=(f+_)*w,r[2]=(g-x)*w,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(p+d))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+x)*C,r[9]=(m-b)*C,r[10]=(1-(p+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ji.set(r[0],r[1],r[2]).length();const a=ji.set(r[4],r[5],r[6]).length(),o=ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fn.copy(this);const l=1/s,c=1/a,h=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=c,fn.elements[5]*=c,fn.elements[6]*=c,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Cn,u=!1){const l=this.elements,c=2*s/(t-e),h=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r);let g,v;if(u)g=s/(a-s),v=a*s/(a-s);else if(o===Cn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ga)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Cn,u=!1){const l=this.elements,c=2/(t-e),h=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,v;if(u)g=1/(a-s),v=a/(a-s);else if(o===Cn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===ga)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ji=new B,fn=new ot,Tf=new B(0,0,0),Af=new B(1,1,1),ti=new B,Ts=new B,jt=new B,Mc=new ot,Sc=new hs;class yn{constructor(e=0,t=0,i=0,r=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],l=r[5],c=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rf=0;const yc=new B,Yi=new hs,On=new ot,As=new B,Fr=new B,Cf=new B,Pf=new hs,bc=new B(1,0,0),Ec=new B(0,1,0),wc=new B(0,0,1),Tc={type:"added"},Lf={type:"removed"},Ki={type:"childadded",child:null},Xa={type:"childremoved",child:null};class yt extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new B,t=new yn,i=new hs,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new We}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?As.copy(e):As.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Fr,As,this.up):On.lookAt(As,Fr,this.up),this.quaternion.setFromRotationMatrix(On),r&&(On.extractRotation(r.matrixWorld),Yi.setFromRotationMatrix(On),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){const h=u[l];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),l=a(e.textures),c=a(e.images),h=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const u=[];for(const l in o){const c=o[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}yt.DEFAULT_UP=new B(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new B,Bn=new B,qa=new B,zn=new B,Zi=new B,$i=new B,Ac=new B,ja=new B,Ya=new B,Ka=new B,Za=new ft,$a=new ft,Ja=new ft;class cn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pn.subVectors(e,t),r.cross(pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pn.subVectors(r,t),Bn.subVectors(i,t),qa.subVectors(e,t);const a=pn.dot(pn),o=pn.dot(Bn),u=pn.dot(qa),l=Bn.dot(Bn),c=Bn.dot(qa),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,f=(l*u-o*c)*p,g=(a*c-o*u)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,r,s,a,o,u){return this.getBarycoord(e,t,i,r,zn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,zn.x),u.addScaledVector(a,zn.y),u.addScaledVector(o,zn.z),u)}static getInterpolatedAttribute(e,t,i,r,s,a){return Za.setScalar(0),$a.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Za,s.x),a.addScaledVector($a,s.y),a.addScaledVector(Ja,s.z),a}static isFrontFacing(e,t,i,r){return pn.subVectors(i,t),Bn.subVectors(e,t),pn.cross(Bn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),pn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return cn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Zi.subVectors(r,i),$i.subVectors(s,i),ja.subVectors(e,i);const u=Zi.dot(ja),l=$i.dot(ja);if(u<=0&&l<=0)return t.copy(i);Ya.subVectors(e,r);const c=Zi.dot(Ya),h=$i.dot(Ya);if(c>=0&&h<=c)return t.copy(r);const p=u*h-c*l;if(p<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(i).addScaledVector(Zi,a);Ka.subVectors(e,s);const f=Zi.dot(Ka),g=$i.dot(Ka);if(g>=0&&f<=g)return t.copy(s);const v=f*l-u*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector($i,o);const m=c*g-f*h;if(m<=0&&h-c>=0&&f-g>=0)return Ac.subVectors(s,r),o=(h-c)/(h-c+(f-g)),t.copy(r).addScaledVector(Ac,o);const d=1/(m+v+p);return a=v*d,o=p*d,t.copy(i).addScaledVector(Zi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Qa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=gf(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Qa(a,s,e+1/3),this.g=Qa(a,s,e),this.b=Qa(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=ph[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Je.workingToColorSpace(It.copy(this),e),Math.round(je(It.r*255,0,255))*65536+Math.round(je(It.g*255,0,255))*256+Math.round(je(It.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(It.copy(this),t);const i=It.r,r=It.g,s=It.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let u,l;const c=(o+a)/2;if(o===a)u=0,l=0;else{const h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case i:u=(r-s)/h+(r<s?6:0);break;case r:u=(s-i)/h+2;break;case s:u=(i-r)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=on){Je.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,r=It.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Rs);const i=Na(ni.h,Rs.h,t),r=Na(ni.s,Rs.s,t),s=Na(ni.l,Rs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Ge;Ge.NAMES=ph;let Df=0;class jn extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=_r,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=To,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mh extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new B,Cs=new ze;let If=0;class $t{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:If++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}}class gh extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vh extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Uf=0;const sn=new ot,eo=new yt,Ji=new B,Yt=new Fi,Or=new Fi,Tt=new B;class xt extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?vh:gh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,i){return sn.makeTranslation(e,t,i),this.applyMatrix4(sn),this}scale(e,t,i){return sn.makeScale(e,t,i),this.applyMatrix4(sn),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Yt.min,Or.min),Yt.expandByPoint(Tt),Tt.addVectors(Yt.max,Or.max),Yt.expandByPoint(Tt)):(Yt.expandByPoint(Or.min),Yt.expandByPoint(Or.max))}Yt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],u=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Tt.fromBufferAttribute(o,l),u&&(Ji.fromBufferAttribute(e,l),Tt.add(Ji)),r=Math.max(r,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let L=0;L<i.count;L++)o[L]=new B,u[L]=new B;const l=new B,c=new B,h=new B,p=new ze,f=new ze,g=new ze,v=new B,m=new B;function d(L,M,S){l.fromBufferAttribute(i,L),c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),p.fromBufferAttribute(s,L),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),c.sub(l),h.sub(l),f.sub(p),g.sub(p);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(P),o[L].add(v),o[M].add(v),o[S].add(v),u[L].add(m),u[M].add(m),u[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,M=b.length;L<M;++L){const S=b[L],P=S.start,A=S.count;for(let U=P,N=P+A;U<N;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new B,_=new B,w=new B,T=new B;function C(L){w.fromBufferAttribute(r,L),T.copy(w);const M=o[L];x.copy(M),x.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(T,M);const P=_.dot(u[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,M=b.length;L<M;++L){const S=b[L],P=S.start,A=S.count;for(let U=P,N=P+A;U<N;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const r=new B,s=new B,a=new B,o=new B,u=new B,l=new B,c=new B,h=new B;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,g),u.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(c),u.add(c),l.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,u.x,u.y,u.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,u){const l=o.array,c=o.itemSize,h=o.normalized,p=new l.constructor(u.length*c);let f=0,g=0;for(let v=0,m=u.length;v<m;v++){o.isInterleavedBufferAttribute?f=u[v]*o.data.stride+o.offset:f=u[v]*c;for(let d=0;d<c;d++)p[g++]=l[f++]}return new $t(p,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,i=this.index.array,r=this.attributes;for(const o in r){const u=r[o],l=e(u,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const u=[],l=s[o];for(let c=0,h=l.length;c<h;c++){const p=l[c],f=e(p,i);u.push(f)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const l=i[u];e.data.attributes[u]=l.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],c=[];for(let h=0,p=l.length;h<p;h++){const f=l[h];c.push(f.toJSON(e.data))}c.length>0&&(r[u]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const c=r[l];this.setAttribute(l,c.clone(t))}const s=e.morphAttributes;for(const l in s){const c=[],h=s[l];for(let p=0,f=h.length;p<f;p++)c.push(h[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,c=a.length;l<c;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new ot,vi=new Bl,Ps=new Oi,Cc=new B,Ls=new B,Ds=new B,Is=new B,to=new B,Us=new B,Pc=new B,Ns=new B;class Vt extends yt{constructor(e=new xt,t=new mh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let u=0,l=s.length;u<l;u++){const c=o[u],h=s[u];c!==0&&(to.fromBufferAttribute(h,e),a?Us.addScaledVector(to,c):Us.addScaledVector(to.sub(t),c))}t.add(Us)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),vi.copy(e.ray).recast(e.near),!(Ps.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Ps,Cc)===null||vi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(s).invert(),vi.copy(e.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=x;_<w;_+=3){const T=o.getX(_),C=o.getX(_+1),L=o.getX(_+2);r=ks(this,d,e,i,l,c,h,T,C,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const b=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);r=ks(this,a,e,i,l,c,h,b,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(u.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=x;_<w;_+=3){const T=_,C=_+1,L=_+2;r=ks(this,d,e,i,l,c,h,T,C,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(u.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const b=m,x=m+1,_=m+2;r=ks(this,a,e,i,l,c,h,b,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Nf(n,e,t,i,r,s,a,o){let u;if(e.side===Wt?u=i.intersectTriangle(a,s,r,!0,o):u=i.intersectTriangle(r,s,a,e.side===hi,o),u===null)return null;Ns.copy(o),Ns.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:n}}function ks(n,e,t,i,r,s,a,o,u,l){n.getVertexPosition(o,Ls),n.getVertexPosition(u,Ds),n.getVertexPosition(l,Is);const c=Nf(n,e,t,i,Ls,Ds,Is,Pc);if(c){const h=new B;cn.getBarycoord(Pc,Ls,Ds,Is,h),r&&(c.uv=cn.getInterpolatedAttribute(r,o,u,l,h,new ze)),s&&(c.uv1=cn.getInterpolatedAttribute(s,o,u,l,h,new ze)),a&&(c.normal=cn.getInterpolatedAttribute(a,o,u,l,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const p={a:o,b:u,c:l,normal:new B,materialIndex:0};cn.getNormal(Ls,Ds,Is,p.normal),c.face=p,c.barycoord=h}return c}class Cr extends xt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],l=[],c=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2));function g(v,m,d,b,x,_,w,T,C,L,M){const S=_/C,P=w/L,A=_/2,U=w/2,N=T/2,O=C+1,V=L+1;let W=0,F=0;const $=new B;for(let J=0;J<V;J++){const he=J*P-U;for(let Ue=0;Ue<O;Ue++){const ae=Ue*S-A;$[v]=ae*b,$[m]=he*x,$[d]=N,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[d]=T>0?1:-1,c.push($.x,$.y,$.z),h.push(Ue/C),h.push(1-J/L),W+=1}}for(let J=0;J<L;J++)for(let he=0;he<C;he++){const Ue=p+he+O*J,ae=p+he+O*(J+1),ie=p+(he+1)+O*(J+1),Pe=p+(he+1)+O*J;u.push(Ue,ae,Pe),u.push(ae,ie,Pe),F+=6}o.addGroup(f,F,M),f+=F,p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ot(n){const e={};for(let t=0;t<n.length;t++){const i=Tr(n[t]);for(const r in i)e[r]=i[r]}return e}function kf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _h(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Ff={clone:Tr,merge:Ot};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xh extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new B,Lc=new ze,Dc=new ze;class ln extends xh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*i/l,r*=a.width/u,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,er=1;class zf extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(Qi,er,e,t);r.layers=this.layers,this.add(r);const s=new ln(Qi,er,e,t);s.layers=this.layers,this.add(s);const a=new ln(Qi,er,e,t);a.layers=this.layers,this.add(a);const o=new ln(Qi,er,e,t);o.layers=this.layers,this.add(o);const u=new ln(Qi,er,e,t);u.layers=this.layers,this.add(u);const l=new ln(Qi,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,u]=t;for(const l of t)this.remove(l);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,l,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,u),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Mh extends Ct{constructor(e=[],t=br,i,r,s,a,o,u,l,c){super(e,t,i,r,s,a,o,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Mh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Cr(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:oi});s.uniforms.tEquirect.value=t;const a=new Vt(r,s),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=An),new zf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Fs extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hf={type:"move"};class no{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=c.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Fs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Sh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new Sh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gf extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ft=new B;class _a{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xf extends jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let tr;const Br=new B,nr=new B,ir=new B,rr=new ze,zr=new ze,yh=new ot,Os=new B,Vr=new B,Bs=new B,Ic=new ze,io=new ze,Uc=new ze;class J_ extends yt{constructor(e=new Xf){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wf(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new _a(i,3,0,!1)),tr.setAttribute("uv",new _a(i,2,3,!1))}this.geometry=tr,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;zs(Os.set(-.5,-.5,0),ir,a,nr,r,s),zs(Vr.set(.5,-.5,0),ir,a,nr,r,s),zs(Bs.set(.5,.5,0),ir,a,nr,r,s),Ic.set(0,0),io.set(1,0),Uc.set(1,1);let o=e.ray.intersectTriangle(Os,Vr,Bs,!1,Br);if(o===null&&(zs(Vr.set(-.5,.5,0),ir,a,nr,r,s),io.set(0,1),o=e.ray.intersectTriangle(Os,Bs,Vr,!1,Br),o===null))return;const u=e.ray.origin.distanceTo(Br);u<e.near||u>e.far||t.push({distance:u,point:Br.clone(),uv:cn.getInterpolation(Br,Os,Vr,Bs,Ic,io,Uc,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function zs(n,e,t,i,r,s){rr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(zr.x=s*rr.x-r*rr.y,zr.y=r*rr.x+s*rr.y):zr.copy(rr),n.copy(e),n.x+=zr.x,n.y+=zr.y,n.applyMatrix4(yh)}class qf extends Ct{constructor(e=null,t=1,i=1,r,s,a,o,u,l=Ht,c=Ht,h,p){super(null,a,o,u,l,c,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl extends $t{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const sr=new ot,Nc=new ot,Vs=[],kc=new Fi,jf=new ot,Hr=new Vt,Gr=new Oi;class Yf extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),kc.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Gr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,sr),Nc.multiplyMatrices(i,sr),Hr.matrixWorld=Nc,Hr.raycast(e,Vs);for(let a=0,o=Vs.length;a<o;a++){const u=Vs[a];u.instanceId=s,u.object=this,t.push(u)}Vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qf(new Float32Array(r*this.count),r,this.count,Il,Rn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,u=r*e;s[u]=o,s.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ro=new B,Kf=new B,Zf=new We;class yi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ro.subVectors(i,t).cross(Kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ro),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zf.getNormalMatrix(e),r=this.coplanarPoint(ro).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Oi,$f=new ze(.5,.5),Hs=new B;class zl{constructor(e=new yi,t=new yi,i=new yi,r=new yi,s=new yi,a=new yi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],l=s[3],c=s[4],h=s[5],p=s[6],f=s[7],g=s[8],v=s[9],m=s[10],d=s[11],b=s[12],x=s[13],_=s[14],w=s[15];if(r[0].setComponents(l-a,f-c,d-g,w-b).normalize(),r[1].setComponents(l+a,f+c,d+g,w+b).normalize(),r[2].setComponents(l+o,f+h,d+v,w+x).normalize(),r[3].setComponents(l-o,f-h,d-v,w-x).normalize(),i)r[4].setComponents(u,p,m,_).normalize(),r[5].setComponents(l-u,f-p,d-m,w-_).normalize();else if(r[4].setComponents(l-u,f-p,d-m,w-_).normalize(),t===Cn)r[5].setComponents(l+u,f+p,d+m,w+_).normalize();else if(t===ga)r[5].setComponents(u,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=$f.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Hs.x=r.normal.x>0?e.max.x:e.min.x,Hs.y=r.normal.y>0?e.max.y:e.min.y,Hs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vl extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xa=new B,Ma=new B,Fc=new ot,Wr=new Bl,Gs=new Oi,so=new B,Oc=new B;class Jf extends yt{constructor(e=new xt,t=new Vl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)xa.fromBufferAttribute(t,r-1),Ma.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xa.distanceTo(Ma);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(r),Gs.radius+=s,e.ray.intersectsSphere(Gs)===!1)return;Fc.copy(r).invert(),Wr.copy(e.ray).applyMatrix4(Fc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,c=i.index,p=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const d=c.getX(v),b=c.getX(v+1),x=Ws(this,e,Wr,u,d,b,v);x&&t.push(x)}if(this.isLineLoop){const v=c.getX(g-1),m=c.getX(f),d=Ws(this,e,Wr,u,v,m,g-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const d=Ws(this,e,Wr,u,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){const v=Ws(this,e,Wr,u,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ws(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(xa.fromBufferAttribute(o,r),Ma.fromBufferAttribute(o,s),t.distanceSqToSegment(xa,Ma,so,Oc)>i)return;so.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(so);if(!(l<e.near||l>e.far))return{distance:l,point:Oc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Bc=new B,zc=new B;class bh extends Jf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Bc.fromBufferAttribute(t,r),zc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Bc.distanceTo(zc);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qf extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vc=new ot,ml=new Bl,Xs=new Oi,qs=new B;class Q_ extends yt{constructor(e=new xt,t=new Qf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(r),Xs.radius+=s,e.ray.intersectsSphere(Xs)===!1)return;Vc.copy(r).invert(),ml.copy(e.ray).applyMatrix4(Vc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=i.index,h=i.attributes.position;if(l!==null){const p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=p,v=f;g<v;g++){const m=l.getX(g);qs.fromBufferAttribute(h,m),Hc(qs,m,u,r,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=p,v=f;g<v;g++)qs.fromBufferAttribute(h,g),Hc(qs,g,u,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Hc(n,e,t,i,r,s,a){const o=ml.distanceSqToPoint(n);if(o<t){const u=new B;ml.closestPointToPoint(n,u),u.applyMatrix4(i);const l=r.ray.origin.distanceTo(u);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ep extends Ct{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ht,this.minFilter=Ht,this.generateMipmaps=!1,this.needsUpdate=!0}}class ex extends Ct{constructor(e,t,i,r,s,a,o,u,l){super(e,t,i,r,s,a,o,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eh extends Ct{constructor(e,t,i=Di,r,s,a,o=Ht,u=Ht,l,c=ss,h=1){if(c!==ss&&c!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,r,s,a,o,u,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wh extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Th extends xt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],u=[],l=new B,c=new ze;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const f=i+h/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[p]/e+1)/2,c.y=(a[p+1]/e+1)/2,u.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Dn extends xt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const l=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],p=[],f=[];let g=0;const v=[],m=i/2;let d=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(p,3)),this.setAttribute("uv",new Qe(f,2));function b(){const _=new B,w=new B;let T=0;const C=(t-e)/i;for(let L=0;L<=s;L++){const M=[],S=L/s,P=S*(t-e)+e;for(let A=0;A<=r;A++){const U=A/r,N=U*u+o,O=Math.sin(N),V=Math.cos(N);w.x=P*O,w.y=-S*i+m,w.z=P*V,h.push(w.x,w.y,w.z),_.set(O,C,V).normalize(),p.push(_.x,_.y,_.z),f.push(U,1-S),M.push(g++)}v.push(M)}for(let L=0;L<r;L++)for(let M=0;M<s;M++){const S=v[M][L],P=v[M+1][L],A=v[M+1][L+1],U=v[M][L+1];(e>0||M!==0)&&(c.push(S,P,U),T+=3),(t>0||M!==s-1)&&(c.push(P,A,U),T+=3)}l.addGroup(d,T,0),d+=T}function x(_){const w=g,T=new ze,C=new B;let L=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let A=1;A<=r;A++)h.push(0,m*S,0),p.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let A=0;A<=r;A++){const N=A/r*u+o,O=Math.cos(N),V=Math.sin(N);C.x=M*V,C.y=m*S,C.z=M*O,h.push(C.x,C.y,C.z),p.push(0,S,0),T.x=O*.5+.5,T.y=V*.5*S+.5,f.push(T.x,T.y),g++}for(let A=0;A<r;A++){const U=w+A,N=P+A;_===!0?c.push(N,N+1,U):c.push(N+1,N,U),L+=3}l.addGroup(d,L,_===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends Dn{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ca(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hl extends xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),c(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const x=new B,_=new B,w=new B;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],_),f(t[T+2],w),u(x,_,w,b)}function u(b,x,_,w){const T=w+1,C=[];for(let L=0;L<=T;L++){C[L]=[];const M=b.clone().lerp(_,L/T),S=x.clone().lerp(_,L/T),P=T-L;for(let A=0;A<=P;A++)A===0&&L===T?C[L][A]=M:C[L][A]=M.clone().lerp(S,A/P)}for(let L=0;L<T;L++)for(let M=0;M<2*(T-L)-1;M++){const S=Math.floor(M/2);M%2===0?(p(C[L][S+1]),p(C[L+1][S]),p(C[L][S])):(p(C[L][S+1]),p(C[L+1][S+1]),p(C[L+1][S]))}}function l(b){const x=new B;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(b),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function c(){const b=new B;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];const _=m(b)/2/Math.PI+.5,w=d(b)/Math.PI+.5;a.push(_,1-w)}g(),h()}function h(){for(let b=0;b<a.length;b+=6){const x=a[b+0],_=a[b+2],w=a[b+4],T=Math.max(x,_,w),C=Math.min(x,_,w);T>.9&&C<.1&&(x<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function p(b){s.push(b.x,b.y,b.z)}function f(b,x){const _=b*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const b=new B,x=new B,_=new B,w=new B,T=new ze,C=new ze,L=new ze;for(let M=0,S=0;M<s.length;M+=9,S+=6){b.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),w.copy(b).add(x).add(_).divideScalar(3);const P=m(w);v(T,S+0,b,P),v(C,S+2,x,P),v(L,S+4,_,P)}}function v(b,x,_,w){w<0&&b.x===1&&(a[x]=b.x-1),_.x===0&&_.z===0&&(a[x]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.vertices,e.indices,e.radius,e.details)}}class Gl extends Hl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gl(e.radius,e.detail)}}class Bi extends xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),u=Math.floor(r),l=o+1,c=u+1,h=e/o,p=t/u,f=[],g=[],v=[],m=[];for(let d=0;d<c;d++){const b=d*p-a;for(let x=0;x<l;x++){const _=x*h-s;g.push(_,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-d/u)}}for(let d=0;d<u;d++)for(let b=0;b<o;b++){const x=b+l*d,_=b+l*(d+1),w=b+1+l*(d+1),T=b+1+l*d;f.push(x,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wl extends xt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const u=Math.min(a+o,Math.PI);let l=0;const c=[],h=new B,p=new B,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const b=[],x=d/i;let _=0;d===0&&a===0?_=.5/t:d===i&&u===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const T=w/t;h.x=-e*Math.cos(r+T*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+T*s)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(T+_,1-x),b.push(l++)}c.push(b)}for(let d=0;d<i;d++)for(let b=0;b<t;b++){const x=c[d][b+1],_=c[d][b],w=c[d+1][b],T=c[d+1][b+1];(d!==0||a>0)&&f.push(x,_,T),(d!==i-1||u<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xl extends xt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],u=[],l=[],c=new B,h=new B,p=new B;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),p.subVectors(h,c).normalize(),u.push(p.x,p.y,p.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,d=(r+1)*(f-1)+g,b=(r+1)*f+g;a.push(v,m,b),a.push(m,d,b)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tp extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tx extends tp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class np extends jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ip extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rp extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ah extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class nx extends Ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ao=new ot,Gc=new B,Wc=new B;class sp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wc),t.updateMatrixWorld(),ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ql extends xh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,u=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ap extends sp{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ix extends Ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class op extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class lp extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Xc(n,e,t,i){const r=cp(i);switch(t){case lh:return n*e;case Il:return n*e/r.components*r.byteLength;case Ul:return n*e/r.components*r.byteLength;case ch:return n*e*2/r.components*r.byteLength;case Nl:return n*e*2/r.components*r.byteLength;case Dl:return n*e*3/r.components*r.byteLength;case Mn:return n*e*4/r.components*r.byteLength;case kl:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Vo:return Math.max(n,16)*Math.max(e,8)/4;case Oo:case zo:return Math.max(n,8)*Math.max(e,8)/2;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sl:case al:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ul:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cp(n){switch(n){case Pn:case rh:return{byteLength:1,components:1};case is:case sh:case us:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case Di:case Cl:case Rn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function up(n){const e=new WeakMap;function t(o,u){const l=o.array,c=o.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,l,c),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,u,l){const c=u.array,h=u.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,c);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(l,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(n.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,u),l.version=o.version}}return{get:r,remove:s,update:a}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,um=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ng=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:hp,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:vp,aomap_pars_fragment:_p,batching_pars_vertex:xp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:yp,bsdfs:bp,iridescence_fragment:Ep,bumpmap_pars_fragment:wp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Cp,color_fragment:Pp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Ip,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:kp,displacementmap_pars_vertex:Fp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:jp,fog_vertex:Yp,fog_pars_vertex:Kp,fog_fragment:Zp,fog_pars_fragment:$p,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:em,lights_lambert_pars_fragment:tm,lights_pars_begin:nm,lights_toon_fragment:rm,lights_toon_pars_fragment:sm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:um,lights_fragment_maps:hm,lights_fragment_end:dm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:vm,map_pars_fragment:_m,map_particle_fragment:xm,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:ym,morphinstance_vertex:bm,morphcolor_vertex:Em,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Rm,normal_fragment_maps:Cm,normal_pars_fragment:Pm,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:zm,project_vertex:Vm,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:jm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Km,skinbase_vertex:Zm,skinning_pars_vertex:$m,skinning_vertex:Jm,skinnormal_vertex:Qm,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:rg,transmission_pars_fragment:sg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:ug,background_frag:hg,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:vg,distanceRGBA_vert:_g,distanceRGBA_frag:xg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:yg,linedashed_frag:bg,meshbasic_vert:Eg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ig,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:kg,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:zg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Gg},pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},En={basic:{uniforms:Ot([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Ot([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Ot([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Ot([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Ot([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Ot([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Ot([pe.points,pe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Ot([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Ot([pe.common,pe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Ot([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Ot([pe.sprite,pe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Ot([pe.common,pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Ot([pe.lights,pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};En.physical={uniforms:Ot([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const js={r:0,b:0,g:0},xi=new yn,Wg=new ot;function Xg(n,e,t,i,r,s,a){const o=new Ge(0);let u=s===!0?0:1,l,c,h=null,p=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const w=g(x);w===null?d(o,u):w&&w.isColor&&(d(w,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===Ra)?(c===void 0&&(c=new Vt(new Cr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Tr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),xi.copy(_.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(xi)),c.material.toneMapped=Je.getTransfer(w.colorSpace)!==rt,(h!==w||p!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,p=w.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Vt(new Bi(2,2),new Ln({name:"BackgroundMaterial",uniforms:Tr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Je.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||p!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,p=w.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(js,_h(n)),i.buffers.color.setClear(js.r,js.g,js.b,_,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),u=_,d(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(x){u=x,d(o,u)},render:v,addToRenderList:m,dispose:b}}function qg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(S,P,A,U,N){let O=!1;const V=h(U,A,P);s!==V&&(s=V,l(s.object)),O=f(S,U,A,N),O&&g(S,U,A,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(S,P,A,U),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function u(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function h(S,P,A){const U=A.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let O=N[P.id];O===void 0&&(O={},N[P.id]=O);let V=O[U];return V===void 0&&(V=p(u()),O[U]=V),V}function p(S){const P=[],A=[],U=[];for(let N=0;N<t;N++)P[N]=0,A[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,P,A,U){const N=s.attributes,O=P.attributes;let V=0;const W=A.getAttributes();for(const F in W)if(W[F].location>=0){const J=N[F];let he=O[F];if(he===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(S,P,A,U){const N={},O=P.attributes;let V=0;const W=A.getAttributes();for(const F in W)if(W[F].location>=0){let J=O[F];J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const he={};he.attribute=J,J&&J.data&&(he.data=J.data),N[F]=he,V++}s.attributes=N,s.attributesNum=V,s.index=U}function v(){const S=s.newAttributes;for(let P=0,A=S.length;P<A;P++)S[P]=0}function m(S){d(S,0)}function d(S,P){const A=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;A[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),N[S]!==P&&(n.vertexAttribDivisor(S,P),N[S]=P)}function b(){const S=s.newAttributes,P=s.enabledAttributes;for(let A=0,U=P.length;A<U;A++)P[A]!==S[A]&&(n.disableVertexAttribArray(A),P[A]=0)}function x(S,P,A,U,N,O,V){V===!0?n.vertexAttribIPointer(S,P,A,N,O):n.vertexAttribPointer(S,P,A,U,N,O)}function _(S,P,A,U){v();const N=U.attributes,O=A.getAttributes(),V=P.defaultAttributeValues;for(const W in O){const F=O[W];if(F.location>=0){let $=N[W];if($===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const J=$.normalized,he=$.itemSize,Ue=e.get($);if(Ue===void 0)continue;const ae=Ue.buffer,ie=Ue.type,Pe=Ue.bytesPerElement,Y=ie===n.INT||ie===n.UNSIGNED_INT||$.gpuType===Cl;if($.isInterleavedBufferAttribute){const Z=$.data,ue=Z.stride,ve=$.offset;if(Z.isInstancedInterleavedBuffer){for(let Ae=0;Ae<F.locationSize;Ae++)d(F.location+Ae,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ae=0;Ae<F.locationSize;Ae++)m(F.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Ae=0;Ae<F.locationSize;Ae++)x(F.location+Ae,he/F.locationSize,ie,J,ue*Pe,(ve+he/F.locationSize*Ae)*Pe,Y)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)d(F.location+Z,$.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Z=0;Z<F.locationSize;Z++)x(F.location+Z,he/F.locationSize,ie,J,he*Pe,he/F.locationSize*Z*Pe,Y)}}else if(V!==void 0){const J=V[W];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(F.location,J);break;case 3:n.vertexAttrib3fv(F.location,J);break;case 4:n.vertexAttrib4fv(F.location,J);break;default:n.vertexAttrib1fv(F.location,J)}}}}b()}function w(){L();for(const S in i){const P=i[S];for(const A in P){const U=P[A];for(const N in U)c(U[N].object),delete U[N];delete P[A]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const A in P){const U=P[A];for(const N in U)c(U[N].object),delete U[N];delete P[A]}delete i[S.id]}function C(S){for(const P in i){const A=i[P];if(A[S.id]===void 0)continue;const U=A[S.id];for(const N in U)c(U[N].object),delete U[N];delete A[S.id]}}function L(){M(),a=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function jg(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];t.update(f,i,1)}function u(l,c,h,p){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],c[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,c,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=c[v]*p[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Yg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Mn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!L)}function u(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function Kg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new yi,o=new We,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||i!==0||r;return r=p,i=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{const b=s?0:i,x=b*4;let _=d.clippingState||null;u.value=_,_=c(g,p,x,f);for(let w=0;w!==x;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,p,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=u.value,g!==!0||m===null){const d=f+v*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(h[x]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Zg(n){let e=new WeakMap;function t(a,o){return o===Uo?a.mapping=br:o===No&&(a.mapping=Er),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Uo||o===No)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const l=new Vf(u.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const gr=4,qc=[.125,.215,.35,.446,.526,.582],Ri=20,oo=new ql,jc=new Ge;let lo=null,co=0,uo=0,ho=!1;const bi=(1+Math.sqrt(5))/2,ar=1/bi,Yc=[new B(-bi,ar,0),new B(bi,ar,0),new B(-ar,0,bi),new B(ar,0,bi),new B(0,bi,-ar),new B(0,bi,ar),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],$g=new B;class Kc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=$g}=s;lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,r,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lo,co,uo),this._renderer.xr.enabled=ho,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:us,format:Mn,colorSpace:wr,depthBuffer:!1},r=Zc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jg(s)),this._blurMaterial=Qg(s,e,t)}return r}_compileMaterial(e){const t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,i,r,s){const u=new ln(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(jc),h.toneMapping=li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new mh({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Vt(new Cr,v);let d=!1;const b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,d=!0):(v.color.copy(jc),d=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(u.up.set(0,l[x],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+c[x],s.y,s.z)):_===1?(u.up.set(0,0,l[x]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+c[x],s.z)):(u.up.set(0,l[x],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+c[x]));const w=this._cubeSize;Ys(r,_*w,x>2?w:0,w,w),h.setRenderTarget(r),d&&h.render(m,u),h.render(e,u)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===br||e.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const u=this._cubeSize;Ys(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(a,oo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Yc[(r-s-1)%Yc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new Vt(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=s/g,m=isFinite(s)?1+Math.floor(c*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const d=[];let b=0;for(let C=0;C<Ri;++C){const L=C/v,M=Math.exp(-L*L/2);d.push(M),C===0?b+=M:C<m&&(b+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-i;const _=this._sizeLods[r],w=3*_*(r>x-gr?r-x+gr:0),T=4*(this._cubeSize-_);Ys(t,w,T,3*_,2*_),u.setRenderTarget(t),u.render(h,oo)}}function Jg(n){const e=[],t=[],i=[];let r=n;const s=n-gr+1+qc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let u=1/o;a>n-gr?u=qc[a-n+gr-1]:a===0&&(u=0),i.push(u);const l=1/(o-2),c=-l,h=1+l,p=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,g=6,v=3,m=2,d=1,b=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(d*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,L=T>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(M,v*g*T),x.set(p,m*g*T);const S=[T,T,T,T,T,T];_.set(S,d*g*T)}const w=new xt;w.setAttribute("position",new $t(b,v)),w.setAttribute("uv",new $t(x,m)),w.setAttribute("faceIndex",new $t(_,d)),e.push(w),r>gr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zc(n,e,t){const i=new Ii(n,e,t);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Qg(n,e,t){const i=new Float32Array(Ri),r=new B(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $c(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Jc(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function e0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const u=o.mapping,l=u===Uo||u===No,c=u===br||u===Er;if(l||c){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Kc(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||c&&f&&r(f)?(t===null&&(t=new Kc(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let u=0;const l=6;for(let c=0;c<l;c++)o[c]!==void 0&&u++;return u===l}function s(o){const u=o.target;u.removeEventListener("dispose",s);const l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function t0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&os("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function n0(n,e,t,i){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function u(h){const p=h.attributes;for(const f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(h){const p=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let x=0,_=b.length;x<_;x+=3){const w=b[x+0],T=b[x+1],C=b[x+2];p.push(w,T,T,C,C,w)}}else if(g!==void 0){const b=g.array;v=g.version;for(let x=0,_=b.length/3-1;x<_;x+=3){const w=x+0,T=x+1,C=x+2;p.push(w,T,T,C,C,w)}}else return;const m=new(hh(p)?vh:gh)(p,1);m.version=v;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function c(h){const p=s.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:u,getWireframeAttribute:c}}function i0(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function u(p,f){n.drawElements(i,f,s,p*a),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*a,g),t.update(f,i,g))}function c(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,i,1)}function h(p,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,v,0,g);let d=0;for(let b=0;b<g;b++)d+=f[b]*v[b];t.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function r0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function s0(n,e,t){const i=new WeakMap,r=new ft;function s(a,o,u){const l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let M=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*w*4*h),C=new dh(T,_,w,h);C.type=Rn,C.needsUpdate=!0;const L=x*4;for(let S=0;S<h;S++){const P=m[S],A=d[S],U=b[S],N=_*w*4*S;for(let O=0;O<P.count;O++){const V=O*L;f===!0&&(r.fromBufferAttribute(P,O),T[N+V+0]=r.x,T[N+V+1]=r.y,T[N+V+2]=r.z,T[N+V+3]=0),g===!0&&(r.fromBufferAttribute(A,O),T[N+V+4]=r.x,T[N+V+5]=r.y,T[N+V+6]=r.z,T[N+V+7]=0),v===!0&&(r.fromBufferAttribute(U,O),T[N+V+8]=r.x,T[N+V+9]=r.y,T[N+V+10]=r.z,T[N+V+11]=U.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new ze(_,w)},i.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",g),u.getUniforms().setValue(n,"morphTargetInfluences",l)}u.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function a0(n,e,t,i){let r=new WeakMap;function s(u){const l=i.render.frame,c=u.geometry,h=e.get(u,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==l&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return h}function a(){r=new WeakMap}function o(u){const l=u.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Ch=new Ct,Qc=new Eh(1,1),Ph=new dh,Lh=new Ef,Dh=new Mh,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),ru=new Float32Array(4);function Pr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=eu[r];if(s===void 0&&(s=new Float32Array(r),eu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pa(n,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function l0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function c0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function u0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function h0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;ru.set(i),n.uniformMatrix2fv(this.addr,!1,ru),wt(t,i)}}function d0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;iu.set(i),n.uniformMatrix3fv(this.addr,!1,iu),wt(t,i)}}function f0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;nu.set(i),n.uniformMatrix4fv(this.addr,!1,nu),wt(t,i)}}function p0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function m0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function g0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function v0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function _0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function M0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function S0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function y0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Qc.compareFunction=uh,s=Qc):s=Ch,t.setTexture2D(e||s,r)}function b0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lh,r)}function E0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Dh,r)}function w0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ph,r)}function T0(n){switch(n){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return u0;case 35674:return h0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return v0;case 5125:return _0;case 36294:return x0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return w0}}function A0(n,e){n.uniform1fv(this.addr,e)}function R0(n,e){const t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function C0(n,e){const t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function P0(n,e){const t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function L0(n,e){const t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D0(n,e){const t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I0(n,e){const t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function U0(n,e){n.uniform1iv(this.addr,e)}function N0(n,e){n.uniform2iv(this.addr,e)}function k0(n,e){n.uniform3iv(this.addr,e)}function F0(n,e){n.uniform4iv(this.addr,e)}function O0(n,e){n.uniform1uiv(this.addr,e)}function B0(n,e){n.uniform2uiv(this.addr,e)}function z0(n,e){n.uniform3uiv(this.addr,e)}function V0(n,e){n.uniform4uiv(this.addr,e)}function H0(n,e,t){const i=this.cache,r=e.length,s=Pa(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ch,s[a])}function G0(n,e,t){const i=this.cache,r=e.length,s=Pa(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Lh,s[a])}function W0(n,e,t){const i=this.cache,r=e.length,s=Pa(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Dh,s[a])}function X0(n,e,t){const i=this.cache,r=e.length,s=Pa(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ph,s[a])}function q0(n){switch(n){case 5126:return A0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return k0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}class j0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T0(t.type)}}class Y0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}}class K0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function su(n,e){n.seq.push(e),n.map[e.id]=e}function Z0(n,e,t){const i=n.name,r=i.length;for(fo.lastIndex=0;;){const s=fo.exec(i),a=fo.lastIndex;let o=s[1];const u=s[2]==="]",l=s[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===r){su(t,l===void 0?new j0(o,n,e):new Y0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new K0(o),su(t,h)),t=h}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Z0(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],u=i[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function au(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $0=37297;let J0=0;function Q0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ou=new We;function ev(n){Je._getMatrix(ou,Je.workingColorSpace,n);const e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Q0(n.getShaderSource(e),o)}else return s}function tv(n,e){const t=ev(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nv(n,e){let t;switch(e){case Jd:t="Linear";break;case Qd:t="Reinhard";break;case ef:t="Cineon";break;case nh:t="ACESFilmic";break;case nf:t="AgX";break;case rf:t="Neutral";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ks=new B;function iv(){Je.getLuminanceCoefficients(Ks);const n=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function sv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function av(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $r(n){return n!==""}function cu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(ov,cv)}const lv=new Map;function cv(n,e){let t=Xe[e];if(t===void 0){const i=lv.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gl(t)}const uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(n){return n.replace(uv,hv)}function hv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function du(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function fv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case Er:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Er:e="ENVMAP_MODE_REFRACTION";break}return e}function mv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Zd:e="ENVMAP_BLENDING_MIX";break;case $d:e="ENVMAP_BLENDING_ADD";break}return e}function gv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vv(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=dv(t),l=fv(t),c=pv(t),h=mv(t),p=gv(t),f=rv(t),g=sv(s),v=r.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),d.length>0&&(d+=`
`)):(m=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),d=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Xe.tonemapping_pars_fragment:"",t.toneMapping!==li?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,tv("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=gl(a),a=cu(a,t),a=uu(a,t),o=gl(o),o=cu(o,t),o=uu(o,t),a=hu(a),o=hu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=b+m+a,_=b+d+o,w=au(r,r.VERTEX_SHADER,x),T=au(r,r.FRAGMENT_SHADER,_);r.attachShader(v,w),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(n.debug.checkShaderErrors){const A=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(w)||"",N=r.getShaderInfoLog(T)||"",O=A.trim(),V=U.trim(),W=N.trim();let F=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,T);else{const J=lu(r,w,"vertex"),he=lu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+J+`
`+he)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||W==="")&&($=!1);$&&(P.diagnostics={runnable:F,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:W,prefix:d}})}r.deleteShader(w),r.deleteShader(T),L=new ra(r,v),M=av(r,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,$0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}let _v=0;class xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Mv(e),t.set(e,i)),i}}class Mv{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}}function Sv(n,e,t,i,r,s,a){const o=new fh,u=new xv,l=new Set,c=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,P,A,U){const N=A.fog,O=U.geometry,V=M.isMeshStandardMaterial?A.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),F=W&&W.mapping===Ra?W.image.height:null,$=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=J!==void 0?J.length:0;let Ue=0;O.morphAttributes.position!==void 0&&(Ue=1),O.morphAttributes.normal!==void 0&&(Ue=2),O.morphAttributes.color!==void 0&&(Ue=3);let ae,ie,Pe,Y;if($){const Ke=En[$];ae=Ke.vertexShader,ie=Ke.fragmentShader}else ae=M.vertexShader,ie=M.fragmentShader,u.update(M),Pe=u.getVertexShaderID(M),Y=u.getFragmentShaderID(M);const Z=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),ve=U.isInstancedMesh===!0,Ae=U.isBatchedMesh===!0,Be=!!M.map,it=!!M.matcap,D=!!W,Ze=!!M.aoMap,Le=!!M.lightMap,ke=!!M.bumpMap,ye=!!M.normalMap,et=!!M.displacementMap,be=!!M.emissiveMap,Ve=!!M.metalnessMap,nt=!!M.roughnessMap,ht=M.anisotropy>0,R=M.clearcoat>0,y=M.dispersion>0,G=M.iridescence>0,j=M.sheen>0,Q=M.transmission>0,K=ht&&!!M.anisotropyMap,Te=R&&!!M.clearcoatMap,oe=R&&!!M.clearcoatNormalMap,Ee=R&&!!M.clearcoatRoughnessMap,xe=G&&!!M.iridescenceMap,re=G&&!!M.iridescenceThicknessMap,me=j&&!!M.sheenColorMap,Ne=j&&!!M.sheenRoughnessMap,we=!!M.specularMap,le=!!M.specularColorMap,Re=!!M.specularIntensityMap,k=Q&&!!M.transmissionMap,se=Q&&!!M.thicknessMap,ce=!!M.gradientMap,ge=!!M.alphaMap,te=M.alphaTest>0,I=!!M.alphaHash,ee=!!M.extensions;let de=li;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(de=n.toneMapping);const He={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:ie,defines:M.defines,customVertexShaderID:Pe,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:wr,alphaToCoverage:!!M.alphaToCoverage,map:Be,matcap:it,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:F,aoMap:Ze,lightMap:Le,bumpMap:ke,normalMap:ye,displacementMap:p&&et,emissiveMap:be,normalMapObjectSpace:ye&&M.normalMapType===lf,normalMapTangentSpace:ye&&M.normalMapType===Fl,metalnessMap:Ve,roughnessMap:nt,anisotropy:ht,anisotropyMap:K,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ee,dispersion:y,iridescence:G,iridescenceMap:xe,iridescenceThicknessMap:re,sheen:j,sheenColorMap:me,sheenRoughnessMap:Ne,specularMap:we,specularColorMap:le,specularIntensityMap:Re,transmission:Q,transmissionMap:k,thicknessMap:se,gradientMap:ce,opaque:M.transparent===!1&&M.blending===_r&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:te,alphaHash:I,combine:M.combine,mapUv:Be&&v(M.map.channel),aoMapUv:Ze&&v(M.aoMap.channel),lightMapUv:Le&&v(M.lightMap.channel),bumpMapUv:ke&&v(M.bumpMap.channel),normalMapUv:ye&&v(M.normalMap.channel),displacementMapUv:et&&v(M.displacementMap.channel),emissiveMapUv:be&&v(M.emissiveMap.channel),metalnessMapUv:Ve&&v(M.metalnessMap.channel),roughnessMapUv:nt&&v(M.roughnessMap.channel),anisotropyMapUv:K&&v(M.anisotropyMap.channel),clearcoatMapUv:Te&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(M.sheenRoughnessMap.channel),specularMapUv:we&&v(M.specularMap.channel),specularColorMapUv:le&&v(M.specularColorMap.channel),specularIntensityMapUv:Re&&v(M.specularIntensityMap.channel),transmissionMapUv:k&&v(M.transmissionMap.channel),thicknessMapUv:se&&v(M.thicknessMap.channel),alphaMapUv:ge&&v(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||ht),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Be||ge),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&Je.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&Je.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ee&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function d(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(b(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const S=g[M.type];let P;if(S){const A=En[S];P=Ff.clone(A.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let A=0,U=c.length;A<U;A++){const N=c[A];if(N.cacheKey===S){P=N,++P.usedTimes;break}}return P===void 0&&(P=new vv(n,S,M,s),c.push(P)),P}function T(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function C(M){u.remove(M)}function L(){u.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:L}}function yv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,u){n.get(a)[o]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,p,f,g,v,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function o(h,p,f,g,v,m){const d=a(h,p,f,g,v,m);f.transmission>0?i.push(d):f.transparent===!0?r.push(d):t.push(d)}function u(h,p,f,g,v,m){const d=a(h,p,f,g,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,p){t.length>1&&t.sort(h||bv),i.length>1&&i.sort(p||fu),r.length>1&&r.sort(p||fu)}function c(){for(let h=e,p=n.length;h<p;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:u,finish:c,sort:l}}function Ev(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new pu,n.set(i,[a])):r>=s.length?(a=new pu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Tv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Av=0;function Rv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cv(n){const e=new wv,t=Tv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const r=new B,s=new ot,a=new ot;function o(l){let c=0,h=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,b=0,x=0,_=0,w=0,T=0,C=0;l.sort(Rv);for(let M=0,S=l.length;M<S;M++){const P=l[M],A=P.color,U=P.intensity,N=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=A.r*U,h+=A.g*U,p+=A.b*U;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],U);C++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,F=t.get(P);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=P.shadow.matrix,b++}i.directional[f]=V,f++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(A).multiplyScalar(U),V.distance=N,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[v]=V;const W=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[v]=W.matrix,P.castShadow){const F=t.get(P);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(A).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const W=P.shadow,F=t.get(P);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,x++}i.point[g]=V,g++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[d]=V,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=p;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==b||L.numPointShadows!==x||L.numSpotShadows!==_||L.numSpotMaps!==w||L.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=b,L.numPointShadows=x,L.numSpotShadows=_,L.numSpotMaps=w,L.numLightProbes=C,i.version=Av++)}function u(l,c){let h=0,p=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const x=l[d];if(x.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(x.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:u,state:i}}function mu(n){const e=new Cv(n),t=[],i=[];function r(c){l.camera=c,t.length=0,i.length=0}function s(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function u(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function Pv(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new mu(n),e.set(r,[o])):s>=a.length?(o=new mu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iv(n,e,t){let i=new zl;const r=new ze,s=new ze,a=new ft,o=new ip({depthPacking:of}),u=new rp,l={},c=t.maxTextureSize,h={[hi]:Wt,[Wt]:hi,[xn]:xn},p=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let d=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),A=n.state;A.setBlending(oi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const U=d!==Vn&&this.type===Vn,N=d===Vn&&this.type!==Vn;for(let O=0,V=T.length;O<V;O++){const W=T[O],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const $=F.getFrameExtents();if(r.multiply($),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/$.x),r.x=s.x*$.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/$.y),r.y=s.y*$.y,F.mapSize.y=s.y)),F.map===null||U===!0||N===!0){const he=this.type!==Vn?{minFilter:Ht,magFilter:Ht}:{};F.map!==null&&F.map.dispose(),F.map=new Ii(r.x,r.y,he),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const J=F.getViewportCount();for(let he=0;he<J;he++){const Ue=F.getViewport(he);a.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),A.viewport(a),F.updateMatrices(W,he),i=F.getFrustum(),_(C,L,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===Vn&&b(F,L),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,P)};function b(T,C){const L=e.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,L,p,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,L,f,v,null)}function x(T,C,L,M){let S=null;const P=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=L.isPointLight===!0?u:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const A=S.uuid,U=C.uuid;let N=l[A];N===void 0&&(N={},l[A]=N);let O=N[U];O===void 0&&(O=S.clone(),N[U]=O,C.addEventListener("dispose",w)),S=O}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Vn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const A=n.properties.get(S);A.light=L}return S}function _(T,C,L,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Vn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const U=e.update(T),N=T.material;if(Array.isArray(N)){const O=U.groups;for(let V=0,W=O.length;V<W;V++){const F=O[V],$=N[F.materialIndex];if($&&$.visible){const J=x(T,$,M,S);T.onBeforeShadow(n,T,C,L,U,J,F),n.renderBufferDirect(L,null,U,J,T,F),T.onAfterShadow(n,T,C,L,U,J,F)}}}else if(N.visible){const O=x(T,N,M,S);T.onBeforeShadow(n,T,C,L,U,O,null),n.renderBufferDirect(L,null,U,O,T,null),T.onAfterShadow(n,T,C,L,U,O,null)}}const A=T.children;for(let U=0,N=A.length;U<N;U++)_(A[U],C,L,M,S)}function w(T){T.target.removeEventListener("dispose",w);for(const L in l){const M=l[L],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Uv={[Ao]:Ro,[Co]:Do,[Po]:Io,[yr]:Lo,[Ro]:Ao,[Do]:Co,[Io]:Po,[Lo]:yr};function Nv(n,e){function t(){let k=!1;const se=new ft;let ce=null;const ge=new ft(0,0,0,0);return{setMask:function(te){ce!==te&&!k&&(n.colorMask(te,te,te,te),ce=te)},setLocked:function(te){k=te},setClear:function(te,I,ee,de,He){He===!0&&(te*=de,I*=de,ee*=de),se.set(te,I,ee,de),ge.equals(se)===!1&&(n.clearColor(te,I,ee,de),ge.copy(se))},reset:function(){k=!1,ce=null,ge.set(-1,0,0,0)}}}function i(){let k=!1,se=!1,ce=null,ge=null,te=null;return{setReversed:function(I){if(se!==I){const ee=e.get("EXT_clip_control");I?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=I;const de=te;te=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(I){I?Z(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(I){ce!==I&&!k&&(n.depthMask(I),ce=I)},setFunc:function(I){if(se&&(I=Uv[I]),ge!==I){switch(I){case Ao:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Do:n.depthFunc(n.GREATER);break;case Io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=I}},setLocked:function(I){k=I},setClear:function(I){te!==I&&(se&&(I=1-I),n.clearDepth(I),te=I)},reset:function(){k=!1,ce=null,ge=null,te=null,se=!1}}}function r(){let k=!1,se=null,ce=null,ge=null,te=null,I=null,ee=null,de=null,He=null;return{setTest:function(Ke){k||(Ke?Z(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(Ke){se!==Ke&&!k&&(n.stencilMask(Ke),se=Ke)},setFunc:function(Ke,Qt,Nt){(ce!==Ke||ge!==Qt||te!==Nt)&&(n.stencilFunc(Ke,Qt,Nt),ce=Ke,ge=Qt,te=Nt)},setOp:function(Ke,Qt,Nt){(I!==Ke||ee!==Qt||de!==Nt)&&(n.stencilOp(Ke,Qt,Nt),I=Ke,ee=Qt,de=Nt)},setLocked:function(Ke){k=Ke},setClear:function(Ke){He!==Ke&&(n.clearStencil(Ke),He=Ke)},reset:function(){k=!1,se=null,ce=null,ge=null,te=null,I=null,ee=null,de=null,He=null}}}const s=new t,a=new i,o=new r,u=new WeakMap,l=new WeakMap;let c={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,b=null,x=null,_=null,w=null,T=null,C=new Ge(0,0,0),L=0,M=!1,S=null,P=null,A=null,U=null,N=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=W>=2);let $=null,J={};const he=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),ae=new ft().fromArray(he),ie=new ft().fromArray(Ue);function Pe(k,se,ce,ge){const te=new Uint8Array(4),I=n.createTexture();n.bindTexture(k,I),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<ce;ee++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(se+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return I}const Y={};Y[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(yr),ke(!1),ye(uc),Z(n.CULL_FACE),Ze(oi);function Z(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function ue(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function ve(k,se){return h[k]!==se?(n.bindFramebuffer(k,se),h[k]=se,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Ae(k,se){let ce=f,ge=!1;if(k){ce=p.get(se),ce===void 0&&(ce=[],p.set(se,ce));const te=k.textures;if(ce.length!==te.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let I=0,ee=te.length;I<ee;I++)ce[I]=n.COLOR_ATTACHMENT0+I;ce.length=te.length,ge=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ce)}function Be(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const it={[Ai]:n.FUNC_ADD,[Id]:n.FUNC_SUBTRACT,[Ud]:n.FUNC_REVERSE_SUBTRACT};it[Nd]=n.MIN,it[kd]=n.MAX;const D={[Fd]:n.ZERO,[Od]:n.ONE,[Bd]:n.SRC_COLOR,[wo]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[Gd]:n.DST_COLOR,[Vd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[To]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Hd]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Kd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ze(k,se,ce,ge,te,I,ee,de,He,Ke){if(k===oi){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&(Z(n.BLEND),v=!0),k!==Dd){if(k!==m||Ke!==M){if((d!==Ai||_!==Ai)&&(n.blendEquation(n.FUNC_ADD),d=Ai,_=Ai),Ke)switch(k){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,x=null,w=null,T=null,C.set(0,0,0),L=0,m=k,M=Ke}return}te=te||se,I=I||ce,ee=ee||ge,(se!==d||te!==_)&&(n.blendEquationSeparate(it[se],it[te]),d=se,_=te),(ce!==b||ge!==x||I!==w||ee!==T)&&(n.blendFuncSeparate(D[ce],D[ge],D[I],D[ee]),b=ce,x=ge,w=I,T=ee),(de.equals(C)===!1||He!==L)&&(n.blendColor(de.r,de.g,de.b,He),C.copy(de),L=He),m=k,M=!1}function Le(k,se){k.side===xn?ue(n.CULL_FACE):Z(n.CULL_FACE);let ce=k.side===Wt;se&&(ce=!ce),ke(ce),k.blending===_r&&k.transparent===!1?Ze(oi):Ze(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function ye(k){k!==Pd?(Z(n.CULL_FACE),k!==P&&(k===uc?n.cullFace(n.BACK):k===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),P=k}function et(k){k!==A&&(V&&n.lineWidth(k),A=k)}function be(k,se,ce){k?(Z(n.POLYGON_OFFSET_FILL),(U!==se||N!==ce)&&(n.polygonOffset(se,ce),U=se,N=ce)):ue(n.POLYGON_OFFSET_FILL)}function Ve(k){k?Z(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function nt(k){k===void 0&&(k=n.TEXTURE0+O-1),$!==k&&(n.activeTexture(k),$=k)}function ht(k,se,ce){ce===void 0&&($===null?ce=n.TEXTURE0+O-1:ce=$);let ge=J[ce];ge===void 0&&(ge={type:void 0,texture:void 0},J[ce]=ge),(ge.type!==k||ge.texture!==se)&&($!==ce&&(n.activeTexture(ce),$=ce),n.bindTexture(k,se||Y[k]),ge.type=k,ge.texture=se)}function R(){const k=J[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(k){ae.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ae.copy(k))}function Ne(k){ie.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function we(k,se){let ce=l.get(se);ce===void 0&&(ce=new WeakMap,l.set(se,ce));let ge=ce.get(k);ge===void 0&&(ge=n.getUniformBlockIndex(se,k.name),ce.set(k,ge))}function le(k,se){const ge=l.get(se).get(k);u.get(se)!==ge&&(n.uniformBlockBinding(se,ge,k.__bindingPointIndex),u.set(se,ge))}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},$=null,J={},h={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,b=null,x=null,_=null,w=null,T=null,C=new Ge(0,0,0),L=0,M=!1,S=null,P=null,A=null,U=null,N=null,ae.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:ue,bindFramebuffer:ve,drawBuffers:Ae,useProgram:Be,setBlending:Ze,setMaterial:Le,setFlipSided:ke,setCullFace:ye,setLineWidth:et,setPolygonOffset:be,setScissorTest:Ve,activeTexture:nt,bindTexture:ht,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:xe,texImage3D:re,updateUBOMapping:we,uniformBlockBinding:le,texStorage2D:oe,texStorage3D:Ee,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:K,compressedTexSubImage3D:Te,scissor:me,viewport:Ne,reset:Re}}function kv(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,c=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return f?new OffscreenCanvas(R,y):va("canvas")}function v(R,y,G){let j=1;const Q=ht(R);if((Q.width>G||Q.height>G)&&(j=G/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(j*Q.width),Te=Math.floor(j*Q.height);h===void 0&&(h=g(K,Te));const oe=y?g(K,Te):h;return oe.width=K,oe.height=Te,oe.getContext("2d").drawImage(R,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Te+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,y,G,j,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=y;if(y===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),y===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){const Te=Q?ma:Je.getTransfer(j);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Te===rt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,y){let G;return R?y===null||y===Di||y===rs?G=n.DEPTH24_STENCIL8:y===Rn?G=n.DEPTH32F_STENCIL8:y===is&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Di||y===rs?G=n.DEPTH_COMPONENT24:y===Rn?G=n.DEPTH_COMPONENT32F:y===is&&(G=n.DEPTH_COMPONENT16),G}function w(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&c.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),S(y)}function L(R){const y=i.get(R);if(y.__webglInit===void 0)return;const G=R.source,j=p.get(G);if(j){const Q=j[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(j).length===0&&p.delete(G)}i.remove(R)}function M(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const G=R.source,j=p.get(G);delete j[y.__cacheKey],a.memory.textures--}function S(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let Q=0;Q<y.__webglFramebuffer[j].length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[j][Q]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=R.textures;for(let j=0,Q=G.length;j<Q;j++){const K=i.get(G[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(G[j])}i.remove(R)}let P=0;function A(){P=0}function U(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function N(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function O(R,y){const G=i.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function V(R,y){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function W(R,y){const G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Y(G,R,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function F(R,y){const G=i.get(R);if(R.version>0&&G.__version!==R.version){Z(G,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}const $={[ko]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},J={[Ht]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},he={[cf]:n.NEVER,[mf]:n.ALWAYS,[uf]:n.LESS,[uh]:n.LEQUAL,[hf]:n.EQUAL,[pf]:n.GEQUAL,[df]:n.GREATER,[ff]:n.NOTEQUAL};function Ue(R,y){if(y.type===Rn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===An||y.magFilter===Ia||y.magFilter===Ms||y.magFilter===Pi||y.minFilter===An||y.minFilter===Ia||y.minFilter===Ms||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,$[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,$[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,$[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,J[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,J[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,he[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ht||y.minFilter!==Ms&&y.minFilter!==Pi||y.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ae(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const j=y.source;let Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));const K=N(y);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[K].usedTimes++;const Te=Q[R.__cacheKey];Te!==void 0&&(Q[R.__cacheKey].usedTimes--,Te.usedTimes===0&&M(y)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return G}function ie(R,y,G){return Math.floor(Math.floor(R/G)/y)}function Pe(R,y,G,j){const K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,j,y.data);else{K.sort((re,me)=>re.start-me.start);let Te=0;for(let re=1;re<K.length;re++){const me=K[Te],Ne=K[re],we=me.start+me.count,le=ie(Ne.start,y.width,4),Re=ie(me.start,y.width,4);Ne.start<=we+1&&le===Re&&ie(Ne.start+Ne.count-1,y.width,4)===le?me.count=Math.max(me.count,Ne.start+Ne.count-me.start):(++Te,K[Te]=Ne)}K.length=Te+1;const oe=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),xe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let re=0,me=K.length;re<me;re++){const Ne=K[re],we=Math.floor(Ne.start/4),le=Math.ceil(Ne.count/4),Re=we%y.width,k=Math.floor(we/y.width),se=le,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Re,k,se,ce,G,j,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Y(R,y,G){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);const Q=ae(R,y),K=y.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+G);const Te=i.get(K);if(K.version!==Te.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);const oe=Je.getPrimaries(Je.workingColorSpace),Ee=y.colorSpace===si?null:Je.getPrimaries(y.colorSpace),xe=y.colorSpace===si||oe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let re=v(y.image,!1,r.maxTextureSize);re=nt(y,re);const me=s.convert(y.format,y.colorSpace),Ne=s.convert(y.type);let we=x(y.internalFormat,me,Ne,y.colorSpace,y.isVideoTexture);Ue(j,y);let le;const Re=y.mipmaps,k=y.isVideoTexture!==!0,se=Te.__version===void 0||Q===!0,ce=K.dataReady,ge=w(y,re);if(y.isDepthTexture)we=_(y.format===as,y.type),se&&(k?t.texStorage2D(n.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,me,Ne,null));else if(y.isDataTexture)if(Re.length>0){k&&se&&t.texStorage2D(n.TEXTURE_2D,ge,we,Re[0].width,Re[0].height);for(let te=0,I=Re.length;te<I;te++)le=Re[te],k?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,le.width,le.height,me,Ne,le.data):t.texImage2D(n.TEXTURE_2D,te,we,le.width,le.height,0,me,Ne,le.data);y.generateMipmaps=!1}else k?(se&&t.texStorage2D(n.TEXTURE_2D,ge,we,re.width,re.height),ce&&Pe(y,re,me,Ne)):t.texImage2D(n.TEXTURE_2D,0,we,re.width,re.height,0,me,Ne,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,we,Re[0].width,Re[0].height,re.depth);for(let te=0,I=Re.length;te<I;te++)if(le=Re[te],y.format!==Mn)if(me!==null)if(k){if(ce)if(y.layerUpdates.size>0){const ee=Xc(le.width,le.height,y.format,y.type);for(const de of y.layerUpdates){const He=le.data.subarray(de*ee/le.data.BYTES_PER_ELEMENT,(de+1)*ee/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,de,le.width,le.height,1,me,He)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,re.depth,me,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,we,le.width,le.height,re.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,re.depth,me,Ne,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,we,le.width,le.height,re.depth,0,me,Ne,le.data)}else{k&&se&&t.texStorage2D(n.TEXTURE_2D,ge,we,Re[0].width,Re[0].height);for(let te=0,I=Re.length;te<I;te++)le=Re[te],y.format!==Mn?me!==null?k?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,le.width,le.height,me,le.data):t.compressedTexImage2D(n.TEXTURE_2D,te,we,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,le.width,le.height,me,Ne,le.data):t.texImage2D(n.TEXTURE_2D,te,we,le.width,le.height,0,me,Ne,le.data)}else if(y.isDataArrayTexture)if(k){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,we,re.width,re.height,re.depth),ce)if(y.layerUpdates.size>0){const te=Xc(re.width,re.height,y.format,y.type);for(const I of y.layerUpdates){const ee=re.data.subarray(I*te/re.data.BYTES_PER_ELEMENT,(I+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,I,re.width,re.height,1,me,Ne,ee)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,Ne,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,me,Ne,re.data);else if(y.isData3DTexture)k?(se&&t.texStorage3D(n.TEXTURE_3D,ge,we,re.width,re.height,re.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,Ne,re.data)):t.texImage3D(n.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,me,Ne,re.data);else if(y.isFramebufferTexture){if(se)if(k)t.texStorage2D(n.TEXTURE_2D,ge,we,re.width,re.height);else{let te=re.width,I=re.height;for(let ee=0;ee<ge;ee++)t.texImage2D(n.TEXTURE_2D,ee,we,te,I,0,me,Ne,null),te>>=1,I>>=1}}else if(Re.length>0){if(k&&se){const te=ht(Re[0]);t.texStorage2D(n.TEXTURE_2D,ge,we,te.width,te.height)}for(let te=0,I=Re.length;te<I;te++)le=Re[te],k?ce&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me,Ne,le):t.texImage2D(n.TEXTURE_2D,te,we,me,Ne,le);y.generateMipmaps=!1}else if(k){if(se){const te=ht(re);t.texStorage2D(n.TEXTURE_2D,ge,we,te.width,te.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ne,re)}else t.texImage2D(n.TEXTURE_2D,0,we,me,Ne,re);m(y)&&d(j),Te.__version=K.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Z(R,y,G){if(y.image.length!==6)return;const j=ae(R,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);const K=i.get(Q);if(Q.version!==K.__version||j===!0){t.activeTexture(n.TEXTURE0+G);const Te=Je.getPrimaries(Je.workingColorSpace),oe=y.colorSpace===si?null:Je.getPrimaries(y.colorSpace),Ee=y.colorSpace===si||Te===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const xe=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,me=[];for(let I=0;I<6;I++)!xe&&!re?me[I]=v(y.image[I],!0,r.maxCubemapSize):me[I]=re?y.image[I].image:y.image[I],me[I]=nt(y,me[I]);const Ne=me[0],we=s.convert(y.format,y.colorSpace),le=s.convert(y.type),Re=x(y.internalFormat,we,le,y.colorSpace),k=y.isVideoTexture!==!0,se=K.__version===void 0||j===!0,ce=Q.dataReady;let ge=w(y,Ne);Ue(n.TEXTURE_CUBE_MAP,y);let te;if(xe){k&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Re,Ne.width,Ne.height);for(let I=0;I<6;I++){te=me[I].mipmaps;for(let ee=0;ee<te.length;ee++){const de=te[ee];y.format!==Mn?we!==null?k?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee,0,0,de.width,de.height,we,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee,0,0,de.width,de.height,we,le,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee,Re,de.width,de.height,0,we,le,de.data)}}}else{if(te=y.mipmaps,k&&se){te.length>0&&ge++;const I=ht(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Re,I.width,I.height)}for(let I=0;I<6;I++)if(re){k?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,me[I].width,me[I].height,we,le,me[I].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Re,me[I].width,me[I].height,0,we,le,me[I].data);for(let ee=0;ee<te.length;ee++){const He=te[ee].image[I].image;k?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee+1,0,0,He.width,He.height,we,le,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee+1,Re,He.width,He.height,0,we,le,He.data)}}else{k?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,we,le,me[I]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,Re,we,le,me[I]);for(let ee=0;ee<te.length;ee++){const de=te[ee];k?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee+1,0,0,we,le,de.image[I]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+I,ee+1,Re,we,le,de.image[I])}}}m(y)&&d(n.TEXTURE_CUBE_MAP),K.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ue(R,y,G,j,Q,K){const Te=s.convert(G.format,G.colorSpace),oe=s.convert(G.type),Ee=x(G.internalFormat,Te,oe,G.colorSpace),xe=i.get(y),re=i.get(G);if(re.__renderTarget=y,!xe.__hasExternalTextures){const me=Math.max(1,y.width>>K),Ne=Math.max(1,y.height>>K);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,Ee,me,Ne,y.depth,0,Te,oe,null):t.texImage2D(Q,K,Ee,me,Ne,0,Te,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,re.__webglTexture,0,et(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,re.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const j=y.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=_(y.stencilBuffer,Q),Te=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=et(y);be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,K,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,R)}else{const j=y.textures;for(let Q=0;Q<j.length;Q++){const K=j[Q],Te=s.convert(K.format,K.colorSpace),oe=s.convert(K.type),Ee=x(K.internalFormat,Te,oe,K.colorSpace),xe=et(y);G&&be(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Ee,y.width,y.height):be(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);const Q=j.__webglTexture,K=et(y);if(y.depthTexture.format===ss)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(y.depthTexture.format===as)be(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Be(R){const y=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=j}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const j=R.texture.mipmaps;j&&j.length>0?Ae(y.__webglFramebuffer[0],R):Ae(y.__webglFramebuffer,R)}else if(G){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),ve(y.__webglDepthbuffer[j],R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}else{const j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ve(y.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(R,y,G){const j=i.get(R);y!==void 0&&ue(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Be(R)}function D(R){const y=R.texture,G=i.get(R),j=i.get(y);R.addEventListener("dispose",C);const Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let Ee=0;Ee<y.mipmaps.length;Ee++)G.__webglFramebuffer[oe][Ee]=n.createFramebuffer()}else G.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)G.__webglFramebuffer[oe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Te)for(let oe=0,Ee=Q.length;oe<Ee;oe++){const xe=i.get(Q[oe]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){const Ee=Q[oe];G.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);const xe=s.convert(Ee.format,Ee.colorSpace),re=s.convert(Ee.type),me=x(Ee.internalFormat,xe,re,Ee.colorSpace,R.isXRRenderTarget===!0),Ne=et(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ue(G.__webglFramebuffer[oe][Ee],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee);else ue(G.__webglFramebuffer[oe],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(y)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let oe=0,Ee=Q.length;oe<Ee;oe++){const xe=Q[oe],re=i.get(xe);let me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),Ue(me,xe),ue(G.__webglFramebuffer,R,xe,n.COLOR_ATTACHMENT0+oe,me,0),m(xe)&&d(me)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,j.__webglTexture),Ue(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ue(G.__webglFramebuffer[Ee],R,y,n.COLOR_ATTACHMENT0,oe,Ee);else ue(G.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,oe,0);m(y)&&d(oe),t.unbindTexture()}R.depthBuffer&&Be(R)}function Ze(R){const y=R.textures;for(let G=0,j=y.length;G<j;G++){const Q=y[G];if(m(Q)){const K=b(R),Te=i.get(Q).__webglTexture;t.bindTexture(K,Te),d(K),t.unbindTexture()}}}const Le=[],ke=[];function ye(R){if(R.samples>0){if(be(R)===!1){const y=R.textures,G=R.width,j=R.height;let Q=n.COLOR_BUFFER_BIT;const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(R),oe=y.length>1;if(oe)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Ee=R.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const re=i.get(y[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,Q,n.NEAREST),u===!0&&(Le.length=0,ke.length=0,Le.push(n.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(K),ke.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const re=i.get(y[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&u){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function et(R){return Math.min(r.maxSamples,R.samples)}function be(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ve(R){const y=a.render.frame;c.get(R)!==y&&(c.set(R,y),R.update())}function nt(R,y){const G=R.colorSpace,j=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==wr&&G!==si&&(Je.getTransfer(G)===rt?(j!==Mn||Q!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=A,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=F,this.rebindTextures=it,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=be}function Fv(n,e){function t(i,r=si){let s;const a=Je.getTransfer(r);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===sh)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===Dl)return n.RGB;if(i===Mn)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===ch)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===zo||i===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Go||i===Wo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ho||i===Go)return a===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xo||i===qo||i===jo||i===Yo||i===Ko||i===Zo||i===$o||i===Jo||i===Qo||i===el||i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$o)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qo)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===al||i===ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sl)return a===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===ul||i===hl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new wh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vv extends Rr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",u=1,l=null,c=null,h=null,p=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new zv,d={},b=t.getContextAttributes();let x=null,_=null;const w=[],T=[],C=new ze;let L=null;const M=new ln;M.viewport=new ft;const S=new ln;S.viewport=new ft;const P=[M,S],A=new lp;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new no,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new no,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new no,w[Y]=Z),Z.getHandSpace()};function O(Y){const Z=T.indexOf(Y.inputSource);if(Z===-1)return;const ue=w[Z];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,l||a),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",W);for(let Y=0;Y<w.length;Y++){const Z=T[Y];Z!==null&&(T[Y]=null,w[Y].disconnect(Z))}U=null,N=null,m.reset();for(const Y in d)delete d[Y];e.setRenderTarget(x),f=null,p=null,h=null,r=null,_=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",V),r.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ve=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?as:ss,ve=b.stencil?rs:Di);const Be={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(Be),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Ii(p.textureWidth,p.textureHeight,{format:Mn,type:Pn,depthTexture:new Eh(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ii(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let Z=0;Z<Y.removed.length;Z++){const ue=Y.removed[Z],ve=T.indexOf(ue);ve>=0&&(T[ve]=null,w[ve].disconnect(ue))}for(let Z=0;Z<Y.added.length;Z++){const ue=Y.added[Z];let ve=T.indexOf(ue);if(ve===-1){for(let Be=0;Be<w.length;Be++)if(Be>=T.length){T.push(ue),ve=Be;break}else if(T[Be]===null){T[Be]=ue,ve=Be;break}if(ve===-1)break}const Ae=w[ve];Ae&&Ae.connect(ue)}}const F=new B,$=new B;function J(Y,Z,ue){F.setFromMatrixPosition(Z.matrixWorld),$.setFromMatrixPosition(ue.matrixWorld);const ve=F.distanceTo($),Ae=Z.projectionMatrix.elements,Be=ue.projectionMatrix.elements,it=Ae[14]/(Ae[10]-1),D=Ae[14]/(Ae[10]+1),Ze=(Ae[9]+1)/Ae[5],Le=(Ae[9]-1)/Ae[5],ke=(Ae[8]-1)/Ae[0],ye=(Be[8]+1)/Be[0],et=it*ke,be=it*ye,Ve=ve/(-ke+ye),nt=Ve*-ke;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(nt),Y.translateZ(Ve),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ht=it+Ve,R=D+Ve,y=et-nt,G=be+(ve-nt),j=Ze*D/R*ht,Q=Le*D/R*ht;Y.projectionMatrix.makePerspective(y,G,j,Q,ht,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Z=Y.near,ue=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),A.near=S.near=M.near=Z,A.far=S.far=M.far=ue,(U!==A.near||N!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,N=A.far),A.layers.mask=Y.layers.mask|6,M.layers.mask=A.layers.mask&3,S.layers.mask=A.layers.mask&5;const ve=Y.parent,Ae=A.cameras;he(A,ve);for(let Be=0;Be<Ae.length;Be++)he(Ae[Be],ve);Ae.length===2?J(A,M,S):A.projectionMatrix.copy(M.projectionMatrix),Ue(Y,A,ve)};function Ue(Y,Z,ue){ue===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return u},this.setFoveation=function(Y){u=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(Y){return d[Y]};let ae=null;function ie(Y,Z){if(c=Z.getViewerPose(l||a),g=Z,c!==null){const ue=c.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ve=!1;ue.length!==A.cameras.length&&(A.cameras.length=0,ve=!0);for(let D=0;D<ue.length;D++){const Ze=ue[D];let Le=null;if(f!==null)Le=f.getViewport(Ze);else{const ye=h.getViewSubImage(p,Ze);Le=ye.viewport,D===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let ke=P[D];ke===void 0&&(ke=new ln,ke.layers.enable(D),ke.viewport=new ft,P[D]=ke),ke.matrix.fromArray(Ze.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ze.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Le.x,Le.y,Le.width,Le.height),D===0&&(A.matrix.copy(ke.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ve===!0&&A.cameras.push(ke)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const D=h.getDepthInformation(ue[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<ue.length;D++){const Ze=ue[D].camera;if(Ze){let Le=d[Ze];Le||(Le=new wh,d[Ze]=Le);const ke=h.getCameraImage(Ze);Le.sourceTexture=ke}}}}for(let ue=0;ue<w.length;ue++){const ve=T[ue],Ae=w[ue];ve!==null&&Ae!==void 0&&Ae.update(ve,Z,l||a)}ae&&ae(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Pe=new Rh;Pe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){ae=Y},this.dispose=function(){}}}const Mi=new yn,Hv=new ot;function Gv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,_h(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),c(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?u(m,d,b,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),x=b.envMap,_=b.envMapRotation;x&&(m.envMap.value=x,Mi.copy(_),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(Mi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function u(m,d,b,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wv(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(b,x){const _=x.program;i.uniformBlockBinding(b,_)}function l(b,x){let _=r[b.id];_===void 0&&(g(b),_=c(b),r[b.id]=_,b.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(b,w);const T=e.render.frame;s[b.id]!==T&&(p(b),s[b.id]=T)}function c(b){const x=h();b.__bindingPointIndex=x;const _=n.createBuffer(),w=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const x=r[b.id],_=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const L=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,S=L.length;M<S;M++){const P=L[M];if(f(P,T,M,w)===!0){const A=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let O=0;O<U.length;O++){const V=U[O],W=v(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,A+N,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,x,_,w){const T=b.value,C=x+"_"+_;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{const L=w[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return w[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(b){const x=b.uniforms;let _=0;const w=16;for(let C=0,L=x.length;C<L;C++){const M=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,P=M.length;S<P;S++){const A=M[S],U=Array.isArray(A.value)?A.value:[A.value];for(let N=0,O=U.length;N<O;N++){const V=U[N],W=v(V),F=_%w,$=F%W.boundary,J=F+$;_+=$,J!==0&&w-J<W.storage&&(_+=w-J),A.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=W.storage}}}const T=_%w;return T>0&&(_+=w-T),b.__size=_,b.__cache={},this}function v(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const b in r)n.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:u,update:l,dispose:d}}class Xv{constructor(e={}){const{canvas:t=vf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=on;let T=0,C=0,L=null,M=-1,S=null;const P=new ft,A=new ft;let U=null;const N=new Ge(0);let O=0,V=t.width,W=t.height,F=1,$=null,J=null;const he=new ft(0,0,V,W),Ue=new ft(0,0,V,W);let ae=!1;const ie=new zl;let Pe=!1,Y=!1;const Z=new ot,ue=new B,ve=new ft,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function it(){return L===null?F:1}let D=i;function Ze(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Al}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",te,!1),D===null){const z="webgl2";if(D=Ze(z,E),D===null)throw Ze(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Le,ke,ye,et,be,Ve,nt,ht,R,y,G,j,Q,K,Te,oe,Ee,xe,re,me,Ne,we,le,Re;function k(){Le=new t0(D),Le.init(),we=new Fv(D,Le),ke=new Yg(D,Le,e,we),ye=new Nv(D,Le),ke.reversedDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),et=new r0(D),be=new yv,Ve=new kv(D,Le,ye,be,ke,we,et),nt=new Zg(_),ht=new e0(_),R=new up(D),le=new qg(D,R),y=new n0(D,R,et,le),G=new a0(D,y,R,et),re=new s0(D,ke,Ve),oe=new Kg(be),j=new Sv(_,nt,ht,Le,ke,le,oe),Q=new Gv(_,be),K=new Ev,Te=new Pv(Le),xe=new Xg(_,nt,ht,ye,G,f,u),Ee=new Iv(_,G,ke),Re=new Wv(D,et,ke,ye),me=new jg(D,Le,et),Ne=new i0(D,Le,et),et.programs=j.programs,_.capabilities=ke,_.extensions=Le,_.properties=be,_.renderLists=K,_.shadowMap=Ee,_.state=ye,_.info=et}k();const se=new Vv(_,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=Le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(V,W,!1))},this.getSize=function(E){return E.set(V,W)},this.setSize=function(E,z,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,W=z,t.width=Math.floor(E*F),t.height=Math.floor(z*F),X===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(V*F,W*F).floor()},this.setDrawingBufferSize=function(E,z,X){V=E,W=z,F=X,t.width=Math.floor(E*X),t.height=Math.floor(z*X),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,z,X,q){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,z,X,q),ye.viewport(P.copy(he).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,z,X,q){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,z,X,q),ye.scissor(A.copy(Ue).multiplyScalar(F).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){ye.setScissorTest(ae=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,X=!0){let q=0;if(E){let H=!1;if(L!==null){const ne=L.texture.format;H=ne===kl||ne===Nl||ne===Ul}if(H){const ne=L.texture.type,fe=ne===Pn||ne===Di||ne===is||ne===rs||ne===Pl||ne===Ll,Se=xe.getClearColor(),_e=xe.getClearAlpha(),De=Se.r,Fe=Se.g,Ce=Se.b;fe?(g[0]=De,g[1]=Fe,g[2]=Ce,g[3]=_e,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=De,v[1]=Fe,v[2]=Ce,v[3]=_e,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}z&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",te,!1),xe.dispose(),K.dispose(),Te.dispose(),be.dispose(),nt.dispose(),ht.dispose(),G.dispose(),le.dispose(),Re.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Nt),se.removeEventListener("sessionend",zi),en.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=et.autoReset,z=Ee.enabled,X=Ee.autoUpdate,q=Ee.needsUpdate,H=Ee.type;k(),et.autoReset=E,Ee.enabled=z,Ee.autoUpdate=X,Ee.needsUpdate=q,Ee.type=H}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function I(E){const z=E.target;z.removeEventListener("dispose",I),ee(z)}function ee(E){de(E),be.remove(E)}function de(E){const z=be.get(E).programs;z!==void 0&&(z.forEach(function(X){j.releaseProgram(X)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,q,H,ne){z===null&&(z=Ae);const fe=H.isMesh&&H.matrixWorld.determinant()<0,Se=ps(E,z,X,q,H);ye.setMaterial(q,fe);let _e=X.index,De=1;if(q.wireframe===!0){if(_e=y.getWireframeAttribute(X),_e===void 0)return;De=2}const Fe=X.drawRange,Ce=X.attributes.position;let qe=Fe.start*De,tt=(Fe.start+Fe.count)*De;ne!==null&&(qe=Math.max(qe,ne.start*De),tt=Math.min(tt,(ne.start+ne.count)*De)),_e!==null?(qe=Math.max(qe,0),tt=Math.min(tt,_e.count)):Ce!=null&&(qe=Math.max(qe,0),tt=Math.min(tt,Ce.count));const gt=tt-qe;if(gt<0||gt===1/0)return;le.setup(H,q,Se,X,_e);let dt,lt=me;if(_e!==null&&(dt=R.get(_e),lt=Ne,lt.setIndex(dt)),H.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*it()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(H.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*it()),H.isLineSegments?lt.setMode(D.LINES):H.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else H.isPoints?lt.setMode(D.POINTS):H.isSprite&&lt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))lt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Oe=H._multiDrawStarts,pt=H._multiDrawCounts,$e=H._multiDrawCount,Xt=_e?R.get(_e).bytesPerElement:1,Vi=be.get(q).currentProgram.getUniforms();for(let qt=0;qt<$e;qt++)Vi.setValue(D,"_gl_DrawID",qt),lt.render(Oe[qt]/Xt,pt[qt])}else if(H.isInstancedMesh)lt.renderInstances(qe,gt,H.count);else if(X.isInstancedBufferGeometry){const Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,pt=Math.min(X.instanceCount,Oe);lt.renderInstances(qe,gt,pt)}else lt.render(qe,gt)};function He(E,z,X){E.transparent===!0&&E.side===xn&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,Un(E,z,X),E.side=hi,E.needsUpdate=!0,Un(E,z,X),E.side=xn):Un(E,z,X)}this.compile=function(E,z,X=null){X===null&&(X=E),d=Te.get(X),d.init(z),x.push(d),X.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();const q=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ne=H.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){const Se=ne[fe];He(Se,X,H),q.add(Se)}else He(ne,X,H),q.add(ne)}),d=x.pop(),q},this.compileAsync=function(E,z,X=null){const q=this.compile(E,z,X);return new Promise(H=>{function ne(){if(q.forEach(function(fe){be.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){H(E);return}setTimeout(ne,10)}Le.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ke=null;function Qt(E){Ke&&Ke(E)}function Nt(){en.stop()}function zi(){en.start()}const en=new Rh;en.setAnimationLoop(Qt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(E){Ke=E,se.setAnimationLoop(E),E===null?en.stop():en.start()},se.addEventListener("sessionstart",Nt),se.addEventListener("sessionend",zi),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,L),d=Te.get(E,x.length),d.init(z),x.push(d),Z.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ie.setFromProjectionMatrix(Z,Cn,z.reversedDepth),Y=this.localClippingEnabled,Pe=oe.init(this.clippingPlanes,Y),m=K.get(E,b.length),m.init(),b.push(m),se.enabled===!0&&se.isPresenting===!0){const ne=_.xr.getDepthSensingMesh();ne!==null&&Lt(ne,z,-1/0,_.sortObjects)}Lt(E,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,J),Be=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Be&&xe.addToRenderList(m,E),this.info.render.frame++,Pe===!0&&oe.beginShadows();const X=d.state.shadowsArray;Ee.render(X,E,z),Pe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(d.setupLights(),z.isArrayCamera){const ne=z.cameras;if(H.length>0)for(let fe=0,Se=ne.length;fe<Se;fe++){const _e=ne[fe];Yn(q,H,E,_e)}Be&&xe.render(E);for(let fe=0,Se=ne.length;fe<Se;fe++){const _e=ne[fe];di(m,E,_e,_e.viewport)}}else H.length>0&&Yn(q,H,E,z),Be&&xe.render(E),di(m,E,z);L!==null&&C===0&&(Ve.updateMultisampleRenderTarget(L),Ve.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,z),le.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],Pe===!0&&oe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Lt(E,z,X,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ie.intersectsSprite(E)){q&&ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);const fe=G.update(E),Se=E.material;Se.visible&&m.push(E,fe,Se,X,ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ie.intersectsObject(E))){const fe=G.update(E),Se=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ve.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ve.copy(fe.boundingSphere.center)),ve.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Se)){const _e=fe.groups;for(let De=0,Fe=_e.length;De<Fe;De++){const Ce=_e[De],qe=Se[Ce.materialIndex];qe&&qe.visible&&m.push(E,fe,qe,X,ve.z,Ce)}}else Se.visible&&m.push(E,fe,Se,X,ve.z,null)}}const ne=E.children;for(let fe=0,Se=ne.length;fe<Se;fe++)Lt(ne[fe],z,X,q)}function di(E,z,X,q){const H=E.opaque,ne=E.transmissive,fe=E.transparent;d.setupLightsView(X),Pe===!0&&oe.setGlobalState(_.clippingPlanes,X),q&&ye.viewport(P.copy(q)),H.length>0&&Kn(H,z,X),ne.length>0&&Kn(ne,z,X),fe.length>0&&Kn(fe,z,X),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Yn(E,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Ii(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?us:Pn,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ne=d.state.transmissionRenderTarget[q.id],fe=q.viewport||P;ne.setSize(fe.z*_.transmissionResolutionScale,fe.w*_.transmissionResolutionScale);const Se=_.getRenderTarget(),_e=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(ne),_.getClearColor(N),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Be&&xe.render(X);const Fe=_.toneMapping;_.toneMapping=li;const Ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Pe===!0&&oe.setGlobalState(_.clippingPlanes,q),Kn(E,X,q),Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne),Le.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let tt=0,gt=z.length;tt<gt;tt++){const dt=z[tt],lt=dt.object,Oe=dt.geometry,pt=dt.material,$e=dt.group;if(pt.side===xn&&lt.layers.test(q.layers)){const Xt=pt.side;pt.side=Wt,pt.needsUpdate=!0,fi(lt,X,q,Oe,pt,$e),pt.side=Xt,pt.needsUpdate=!0,qe=!0}}qe===!0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne))}_.setRenderTarget(Se,_e,De),_.setClearColor(N,O),Ce!==void 0&&(q.viewport=Ce),_.toneMapping=Fe}function Kn(E,z,X){const q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ne=E.length;H<ne;H++){const fe=E[H],Se=fe.object,_e=fe.geometry,De=fe.group;let Fe=fe.material;Fe.allowOverride===!0&&q!==null&&(Fe=q),Se.layers.test(X.layers)&&fi(Se,z,X,_e,Fe,De)}}function fi(E,z,X,q,H,ne){E.onBeforeRender(_,z,X,q,H,ne),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,z,X,q,E,ne),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=Wt,H.needsUpdate=!0,_.renderBufferDirect(X,z,q,H,E,ne),H.side=hi,H.needsUpdate=!0,_.renderBufferDirect(X,z,q,H,E,ne),H.side=xn):_.renderBufferDirect(X,z,q,H,E,ne),E.onAfterRender(_,z,X,q,H,ne)}function Un(E,z,X){z.isScene!==!0&&(z=Ae);const q=be.get(E),H=d.state.lights,ne=d.state.shadowsArray,fe=H.state.version,Se=j.getParameters(E,H.state,ne,z,X),_e=j.getProgramCacheKey(Se);let De=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?ht:nt).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",I),De=new Map,q.programs=De);let Fe=De.get(_e);if(Fe!==void 0){if(q.currentProgram===Fe&&q.lightsStateVersion===fe)return Dr(E,Se),Fe}else Se.uniforms=j.getUniforms(E),E.onBeforeCompile(Se,_),Fe=j.acquireProgram(Se,_e),De.set(_e,Fe),q.uniforms=Se.uniforms;const Ce=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),Dr(E,Se),q.needsLights=ms(E),q.lightsStateVersion=fe,q.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.directionalShadowMap.value=H.state.directionalShadowMap,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotShadowMap.value=H.state.spotShadowMap,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMap.value=H.state.pointShadowMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Fe,q.uniformsList=null,Fe}function Nn(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Dr(E,z){const X=be.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ps(E,z,X,q,H){z.isScene!==!0&&(z=Ae),Ve.resetTextureUnits();const ne=z.fog,fe=q.isMeshStandardMaterial?z.environment:null,Se=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wr,_e=(q.isMeshStandardMaterial?ht:nt).get(q.envMap||fe),De=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Fe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!X.morphAttributes.position,qe=!!X.morphAttributes.normal,tt=!!X.morphAttributes.color;let gt=li;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(gt=_.toneMapping);const dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=dt!==void 0?dt.length:0,Oe=be.get(q),pt=d.state.lights;if(Pe===!0&&(Y===!0||E!==S)){const kt=E===S&&q.id===M;oe.setState(q,E,kt)}let $e=!1;q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==pt.state.version||Oe.outputColorSpace!==Se||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==_e||q.fog===!0&&Oe.fog!==ne||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==oe.numPlanes||Oe.numIntersection!==oe.numIntersection)||Oe.vertexAlphas!==De||Oe.vertexTangents!==Fe||Oe.morphTargets!==Ce||Oe.morphNormals!==qe||Oe.morphColors!==tt||Oe.toneMapping!==gt||Oe.morphTargetsCount!==lt)&&($e=!0):($e=!0,Oe.__version=q.version);let Xt=Oe.currentProgram;$e===!0&&(Xt=Un(q,z,H));let Vi=!1,qt=!1,Ur=!1;const mt=Xt.getUniforms(),nn=Oe.uniforms;if(ye.useProgram(Xt.program)&&(Vi=!0,qt=!0,Ur=!0),q.id!==M&&(M=q.id,qt=!0),Vi||S!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(D,"projectionMatrix",E.projectionMatrix),mt.setValue(D,"viewMatrix",E.matrixWorldInverse);const Gt=mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(D,ue.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,qt=!0,Ur=!0)}if(H.isSkinnedMesh){mt.setOptional(D,H,"bindMatrix"),mt.setOptional(D,H,"bindMatrixInverse");const kt=H.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),mt.setValue(D,"boneTexture",kt.boneTexture,Ve))}H.isBatchedMesh&&(mt.setOptional(D,H,"batchingTexture"),mt.setValue(D,"batchingTexture",H._matricesTexture,Ve),mt.setOptional(D,H,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",H._indirectTexture,Ve),mt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",H._colorsTexture,Ve));const rn=X.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&re.update(H,X,Xt),(qt||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,mt.setValue(D,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(nn.envMap.value=_e,nn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(nn.envMapIntensity.value=z.environmentIntensity),qt&&(mt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&bn(nn,Ur),ne&&q.fog===!0&&Q.refreshFogUniforms(nn,ne),Q.refreshMaterialUniforms(nn,q,F,W,d.state.transmissionRenderTarget[E.id]),ra.upload(D,Nn(Oe),nn,Ve)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ra.upload(D,Nn(Oe),nn,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(D,"center",H.center),mt.setValue(D,"modelViewMatrix",H.modelViewMatrix),mt.setValue(D,"normalMatrix",H.normalMatrix),mt.setValue(D,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const kt=q.uniformsGroups;for(let Gt=0,Da=kt.length;Gt<Da;Gt++){const pi=kt[Gt];Re.update(pi,Xt),Re.bind(pi,Xt)}}return Xt}function bn(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ms(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,X){const q=be.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),be.get(E.texture).__webglTexture=z,be.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const X=be.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const Ir=D.createFramebuffer();this.setRenderTarget=function(E,z=0,X=0){L=E,T=z,C=X;let q=!0,H=null,ne=!1,fe=!1;if(E){const _e=be.get(E);if(_e.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ve.rebindTextures(E,be.get(E.texture).__webglTexture,be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ce=E.depthTexture;if(_e.__boundDepthTexture!==Ce){if(Ce!==null&&be.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(fe=!0);const Fe=be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?H=Fe[z][X]:H=Fe[z],ne=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?H=be.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[X]:H=Fe,P.copy(E.viewport),A.copy(E.scissor),U=E.scissorTest}else P.copy(he).multiplyScalar(F).floor(),A.copy(Ue).multiplyScalar(F).floor(),U=ae;if(X!==0&&(H=Ir),ye.bindFramebuffer(D.FRAMEBUFFER,H)&&q&&ye.drawBuffers(E,H),ye.viewport(P),ye.scissor(A),ye.setScissorTest(U),ne){const _e=be.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,X)}else if(fe){const _e=z;for(let De=0;De<E.textures.length;De++){const Fe=be.get(E.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,Fe.__webglTexture,X,_e)}}else if(E!==null&&X!==0){const _e=be.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(E,z,X,q,H,ne,fe,Se=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){ye.bindFramebuffer(D.FRAMEBUFFER,_e);try{const De=E.textures[Se],Fe=De.format,Ce=De.type;if(!ke.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&X>=0&&X<=E.height-H&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(z,X,q,H,we.convert(Fe),we.convert(Ce),ne))}finally{const De=L!==null?be.get(L).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,q,H,ne,fe,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e)if(z>=0&&z<=E.width-q&&X>=0&&X<=E.height-H){ye.bindFramebuffer(D.FRAMEBUFFER,_e);const De=E.textures[Se],Fe=De.format,Ce=De.type;if(!ke.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,ne.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(z,X,q,H,we.convert(Fe),we.convert(Ce),0);const tt=L!==null?be.get(L).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,tt);const gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _f(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ne),D.deleteBuffer(qe),D.deleteSync(gt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,X=0){const q=Math.pow(2,-X),H=Math.floor(E.image.width*q),ne=Math.floor(E.image.height*q),fe=z!==null?z.x:0,Se=z!==null?z.y:0;Ve.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,fe,Se,H,ne),ye.unbindTexture()};const gs=D.createFramebuffer(),tn=D.createFramebuffer();this.copyTextureToTexture=function(E,z,X=null,q=null,H=0,ne=null){ne===null&&(H!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=H,H=0):ne=0);let fe,Se,_e,De,Fe,Ce,qe,tt,gt;const dt=E.isCompressedTexture?E.mipmaps[ne]:E.image;if(X!==null)fe=X.max.x-X.min.x,Se=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Fe=X.min.y,Ce=X.isBox3?X.min.z:0;else{const rn=Math.pow(2,-H);fe=Math.floor(dt.width*rn),Se=Math.floor(dt.height*rn),E.isDataArrayTexture?_e=dt.depth:E.isData3DTexture?_e=Math.floor(dt.depth*rn):_e=1,De=0,Fe=0,Ce=0}q!==null?(qe=q.x,tt=q.y,gt=q.z):(qe=0,tt=0,gt=0);const lt=we.convert(z.format),Oe=we.convert(z.type);let pt;z.isData3DTexture?(Ve.setTexture3D(z,0),pt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ve.setTexture2DArray(z,0),pt=D.TEXTURE_2D_ARRAY):(Ve.setTexture2D(z,0),pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const $e=D.getParameter(D.UNPACK_ROW_LENGTH),Xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Vi=D.getParameter(D.UNPACK_SKIP_PIXELS),qt=D.getParameter(D.UNPACK_SKIP_ROWS),Ur=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ce);const mt=E.isDataArrayTexture||E.isData3DTexture,nn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const rn=be.get(E),kt=be.get(z),Gt=be.get(rn.__renderTarget),Da=be.get(kt.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,Da.__webglFramebuffer);for(let pi=0;pi<_e;pi++)mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(E).__webglTexture,H,Ce+pi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(z).__webglTexture,ne,gt+pi)),D.blitFramebuffer(De,Fe,fe,Se,qe,tt,fe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||be.has(E)){const rn=be.get(E),kt=be.get(z);ye.bindFramebuffer(D.READ_FRAMEBUFFER,gs),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,tn);for(let Gt=0;Gt<_e;Gt++)mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,H,Ce+Gt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,H),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,ne,gt+Gt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,ne),H!==0?D.blitFramebuffer(De,Fe,fe,Se,qe,tt,fe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(pt,ne,qe,tt,gt+Gt,De,Fe,fe,Se):D.copyTexSubImage2D(pt,ne,qe,tt,De,Fe,fe,Se);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(pt,ne,qe,tt,gt,fe,Se,_e,lt,Oe,dt.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(pt,ne,qe,tt,gt,fe,Se,_e,lt,dt.data):D.texSubImage3D(pt,ne,qe,tt,gt,fe,Se,_e,lt,Oe,dt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ne,qe,tt,fe,Se,lt,Oe,dt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ne,qe,tt,dt.width,dt.height,lt,dt.data):D.texSubImage2D(D.TEXTURE_2D,ne,qe,tt,fe,Se,lt,Oe,dt);D.pixelStorei(D.UNPACK_ROW_LENGTH,$e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vi),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ur),ne===0&&z.generateMipmaps&&D.generateMipmap(pt),ye.unbindTexture()},this.initRenderTarget=function(E){be.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,ye.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Ih(n){return n==="church"?[10,17,7]:n==="barn"?[11,16,5]:[8,12,4.3]}function rx(n){const{x:e,z:t,y:i,k:r,s}=n,a=Math.cos(n.angle),o=-Math.sin(n.angle);if(r==="mill")return[{x:e,z:t,c:a,s:o,w:2.2*s,l:2.2*s,low:i-1,high:i+47*s}];if(!["home","church","barn"].includes(r))return[];const[u,l,c]=Ih(r),h=[{x:e,z:t,c:a,s:o,w:(u/2+.1)*s,l:(l/2+.1)*s,low:i-1.6*s,high:i+(c+u*.32)*s}];return r==="church"&&h.push({x:e+8*o*s,z:t-8*a*s,c:a,s:o,w:2.5*s,l:2.5*s,low:i-1,high:i+24*s}),h}function sx(n,e,t,i,r=1){const s=e[0]-n[0],a=e[2]-n[2],o=Math.hypot(s,a);return{x:t+(n[0]+e[0])/2,z:i+(n[2]+e[2])/2,c:a/o,s:-s/o,w:.06,l:o/2+.012,low:Math.min(n[1],e[1])-.6,high:Math.max(n[1],e[1])+r}}function gu(n,e,t,i,r){const s=e-n.x,a=i-n.z;return t>=n.low-r&&t<=n.high+r&&Math.abs(s*n.c+a*n.s)<n.w+r&&Math.abs(a*n.c-s*n.s)<n.l+r}function vu(n,e){const t=e.x-n.x,i=e.z-n.z,r=Math.cos(e.heading),s=Math.sin(e.heading);let a=1/0,o=0,u=0;function l(c,h){const p=t*c+i*h,g=.953*Math.abs(c*r+h*s)+2.37*Math.abs(h*r-c*s)+n.w*Math.abs(c*n.c+h*n.s)+n.l*Math.abs(h*n.c-c*n.s)-Math.abs(p);return g<a&&(a=g,o=p<0?-c:c,u=p<0?-h:h),g>0}if(l(n.c,n.s)&&l(-n.s,n.c)&&l(r,s)&&l(-s,r))return{depth:a,nx:o,nz:u}}function qv(n,e,t,i){for(let r=0;r<4;r++){let s=!1;for(const a of n){if(i+1.5<a.low||i>a.high||Math.abs(t.x-a.x)>a.w+a.l+3||Math.abs(t.z-a.z)>a.w+a.l+3)continue;const o=vu(a,t);if(!o)continue;const u=vu(a,e)?.depth??0;if(!(o.depth<=u)){if(r===3)return e;t={...t,x:t.x+o.nx*(o.depth-u+1e-5),z:t.z+o.nz*(o.depth-u+1e-5)},s=!0}}if(!s)return t}return e}function jv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,u=new xt;let l=0;for(let c=0;c<n.length;++c){const h=n[c];let p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;u.addGroup(l,f,c),l+=f}}if(t){let c=0;const h=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+c);c+=n[p].attributes.position.count}u.setIndex(h)}for(const c in s){const h=_u(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;u.setAttribute(c,h)}for(const c in a){const h=a[c][0].length;if(h===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[c]=[];for(let p=0;p<h;++p){const f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][p]);const g=_u(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;u.morphAttributes[c].push(g)}}return u}function _u(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){const c=n[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const a=new e(s),o=new $t(a,t,i);let u=0;for(let l=0;l<n.length;++l){const c=n[l];if(c.isInterleavedBufferAttribute){const h=u/t;for(let p=0,f=c.count;p<f;p++)for(let g=0;g<t;g++){const v=c.getComponent(p,g);o.setComponent(p+h,g,v)}}else a.set(c.array,u);u+=c.count*t}return r!==void 0&&(o.gpuType=r),o}function ax(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let a=0;const o=Object.keys(n.attributes),u={},l={},c=[],h=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let b=0,x=o.length;b<x;b++){const _=o[b],w=n.attributes[_];u[_]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);const T=n.morphAttributes[_];T&&(l[_]||(l[_]=[]),T.forEach((C,L)=>{const M=new C.array.constructor(C.count*C.itemSize);l[_][L]=new C.constructor(M,C.itemSize,C.normalized)}))}const f=e*.5,g=Math.log10(1/e),v=Math.pow(10,g),m=f*v;for(let b=0;b<s;b++){const x=i?i.getX(b):b;let _="";for(let w=0,T=o.length;w<T;w++){const C=o[w],L=n.getAttribute(C),M=L.itemSize;for(let S=0;S<M;S++)_+=`${~~(L[h[S]](x)*v+m)},`}if(_ in t)c.push(t[_]);else{for(let w=0,T=o.length;w<T;w++){const C=o[w],L=n.getAttribute(C),M=n.morphAttributes[C],S=L.itemSize,P=u[C],A=l[C];for(let U=0;U<S;U++){const N=h[U],O=p[U];if(P[O](a,L[N](x)),M)for(let V=0,W=M.length;V<W;V++)A[V][O](a,M[V][N](x))}}t[_]=a,c.push(a),a++}}const d=n.clone();for(const b in n.attributes){const x=u[b];if(d.setAttribute(b,new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),b in l)for(let _=0;_<l[b].length;_++){const w=l[b][_];d.morphAttributes[b][_]=new w.constructor(w.array.slice(0,a*w.itemSize),w.itemSize,w.normalized)}}return d.setIndex(c),d}class Lr{parts=[];add(e,t,i,r,s,a=0,o=0){e.index&&(e=e.toNonIndexed()),e.rotateZ(a),e.rotateY(o),e.translate(i,r,s);const u=e.attributes.position,l=e.attributes.normal,c=[];for(let f=0;f<u.count;f++){const g=Math.abs(l.getX(f))>Math.abs(l.getZ(f));c.push(g?u.getZ(f):u.getX(f),Math.abs(l.getY(f))>.65?u.getX(f)*1.23:u.getY(f))}e.setAttribute("uv",new Qe(c,2));const h=new Ge(t),p=[];for(let f=0;f<e.attributes.position.count;f++)p.push(h.r,h.g,h.b);e.setAttribute("color",new Qe(p,3)),this.parts.push(e)}block(e,t,i,r,s,a,o,u=0,l=0){this.add(new Cr(s,a,o),e,t,i,r,u,l)}trunk(e,t,i,r,s,a,o,u=6){this.add(new Dn(s,a,o,u,1,!0),e,t,i,r)}build(){return jv(this.parts)}}function xu(n,e){const t=new Lr;t.trunk(5784374,0,3.8,0,.135,.26,8,4);const i=2;for(let r=0;r<i;r++){const s=r/i;if(n){const o=2.45-s*1.7,u=new Ca(o,8,5,1,!0),l=u.attributes.position;for(let c=0;c<l.count;c++)l.getY(c)<0&&l.setY(c,l.getY(c)-at(r,c%10)*.9);u.computeVertexNormals(),t.add(u,[2113063,2639921,3429426,3956792][Math.floor(s*4)],0,2.4+s*10+8/2,0,0,r*1.23)}else{const a=new Gl(3.5,0),o=0;t.add(a,[5075243,6060330,6851636,7706170][Math.floor(s*4)],o*Math.cos(r*2.4),6.1+4.4*s,o*Math.sin(r*2.4),r,r*.8)}}return t.build()}function or(n,e=10896434,t=6827808){const i=new Lr,r=n==="church",s=n==="barn",[a,o,u]=Ih(n),l=r?16051407:s?9583664:e,c=16774876,h=r?3687235:s?4473666:t;i.block(l,0,(u-1.6)/2,0,a,u+1.6,o),i.block(7828328,0,-.32,0,a+.14,1.3,o+.14);const p=new Dn(1,1,o,3);p.rotateX(-Math.PI/2),p.scale(a/1.732,a*.195,1),i.add(p,l,0,u+a*.093,0),i.block(h,0,u+a*.31+.09,0,.37,.22,o+.96);for(const f of[-1,1]){i.block(h,f*a*.254,u+a*.15,0,a*.622,.23,o+.85,-f*.565),i.block(c,f*a/2,u-.16,0,.23,.18,o+.41);for(const g of[-1,1])i.block(c,f*a/2,u*.5,g*o/2,.27,u,.26);for(let g=-1;g<=1;g++){const v=r?2.9:1.55,m=u*.5,d=g*o*.31;if(s&&g===0){i.block(5254692,f*(a*.5+.1),2,0,.21,4,4.6);continue}i.block(c,f*(a*.5+.05),m,d,.17,v+.27,1.51),i.block(3493978,f*(a*.5+.12),m,d,.08,v,1.18),i.block(c,f*(a*.5+.17),m,d,.044,.061,1.2),i.block(c,f*(a*.5+.17),m,d,.044,v,.057)}i.block(c,0,u*.53,f*o*.5,1.7,1.8,.22),i.block(3953505,0,u*.53,f*(o*.5+.12),1.42,1.5,.08)}if(r){i.block(l,0,7.5,-8,5,16,5),i.trunk(h,0,20,-8,.1,4.17,9,4),i.block(h,0,24.8,-8,.14,2,.14),i.block(h,0,25,-8,1.08,.14,.14);for(const f of[-1,1])i.block(2698282,f*2.51,13.2,-8,.1,2.5,1.25)}else s||i.block(6965309,.8,u+2.6,-2,.78,2.6,.84);return i.build()}function Yv(){const n=new Lr;n.trunk(15068652,0,23,0,1.15,2.2,47,10),n.block(16447982,0,47,0,3,3,5);for(let e=0;e<3;e++){const t=2*Math.PI*e/3+.33;n.block(14804968,-Math.sin(t)*13,47+Math.cos(t)*13,3,1.43,26,.42,t)}return n.build()}function Kv(){const n=new Lr;return n.block(16316646,0,.36,0,.115,1.3,.09),n.block(2435368,0,.84,0,.122,.22,.1),n.block(16762442,0,.845,0,.075,.09,.11),n.build()}function Zv(){const n=new Lr;for(let e=0;e<7;e++){const t=new Ca(.032,.19+at(0,e)*.32,3,1,!0);n.add(t,e%2?10724433:9345342,at(3,e)-.5,.13,at(2,e)-.5,at(4,e)-.5,e)}return n.build()}const ox={pineFar:xu(!0),birchFar:xu(!1),ochre:or("home",15251040,5326139),sage:or("home",8494481,4733493),cream:or("home",15065030,9782059),home:or("home"),barn:or("barn"),church:or("church"),mill:Yv(),post:Kv(),grass:Zv()},sa=new np({vertexColors:!0,side:xn}),Uh={value:0};function $v(n){Uh.value=n}sa.onBeforeCompile=n=>{n.uniforms.breeze=Uh,n.vertexShader=`uniform float breeze;
`+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    if(position.y>6.36 && position.x>.08 && (color.b>.4 || color.r>.95)){
      transformed.z+=.18*position.x*sin(breeze*3.1-position.x*3.8+position.y);
      transformed.y+=.045*position.x*sin(breeze*4.-position.x*5.);
    }
  `)};const Nh={};function Rt(n,e){const t=new Lr;e(t),Nh[n]=t.build()}const In=8937793,Sa=6309685,Pt=15131092,Ui=9845800,Jt=4936012;Rt("mail",n=>{n.block(In,0,.52,0,.11,1.35,.11),n.block(3235396,0,1.22,0,.38,.48,.32),n.block(Jt,0,1.49,0,.44,.07,.39,.09),n.block(Pt,0,1.26,.165,.22,.07,.01);for(const e of[.8,1.35])n.block(e===.8?3231031:5654843,e,.45,0,.46,.91,.52),n.block(Jt,e,.93,0,.51,.08,.56)});Rt("stop",n=>{ds(n,5,3),n.block(Ui,0,1.1,-.72,3.8,2.4,.15);for(const e of[-1.84,1.84])n.block(Ui,e,1.1,0,.16,2.4,1.5),n.block(Pt,e,1.15,.72,.18,2.4,.16);n.block(Jt,0,2.37,0,4.2,.19,1.95),n.block(In,0,.46,-.31,3.55,.14,.53),n.block(Pt,1,1.5,-.625,.6,.77,.04),n.block(1459607,-1.85,2.06,.85,.53,.53,.08),n.block(16763959,-1.85,2.06,.9,.39,.21,.03)});Rt("fence",n=>{for(let e=0;e<5;e++){for(const t of[-.11,.11])n.block(Sa,e*1.6-3.2,.58,t,.085,1.52,.085,t*.45);if(e<4)for(let t=0;t<4;t++)n.block(In,e*1.6-2.4,.24+t*.22,0,1.92,.109,.13,.24)}});Rt("logs",n=>{for(let e=0;e<4;e++)for(let t=0;t<9-e;t++){const i=new Dn(.144,.146,1.04,8).rotateX(Math.PI/2);n.add(i,(t+e)%2?11831636:13478772,(t-4+e/2)*.3,.14+e*.26,0)}});Rt("hay",n=>{n.add(new Dn(.86,.86,1.43,18).rotateX(Math.PI/2),14267499,0,.84,0);for(const e of[-.48,.48])n.add(new Xl(.86,.017,4,18),15458498,0,.84,e)});Rt("flag",n=>{n.trunk(Pt,0,3.95,0,.042,.085,8.2,9);for(let e=0;e<24;e++)for(let t=0;t<10;t++)n.add(new Bi(.1,.15),t===4||t===5||e===8||e===9||e===10?16764160:27303,.11+.1*e,6.45+.15*t,0)});Rt("pole",n=>{n.trunk(Sa,0,3,0,.09,.16,7.8),n.block(Sa,0,6.47,0,1.9,.13,.16);for(const e of[-.75,.75])n.block(Jt,e,6.6,0,.12,.25,.12)});Rt("pier",n=>{for(let e=0;e<28;e++)n.block(In,0,.36,e*.35,2,.15,.333);for(const e of[-.84,.84])for(const t of[0,3,6,9])n.trunk(Sa,e,-2.9,t,.105,.15,7.7);n.block(Pt,1.99,.18,7,1.32,.37,3.7),n.block(3434379,1.99,.39,7,1.34,.1,3.73);for(const e of[6,7,8])n.block(In,1.99,.5,e,1.24,.09,.31)});const Jv={shop:[5.6,4.2,6],station:[3,2,4.5],parking:[2.15,.94,1.5],trailer:[1.65,1,1.6],tractor:[1.6,1,2.4],glasshouse:[3.5,2,3],stop:[1.9,.8,2.4]},ya=3691878,ls=12367010,Ni=2370604,Qv=16758072;function kh(n,e,t){n.block(In,e,.5,t,2,.1,.54),n.block(In,e,.88,t-.22,2,.4,.09);for(const i of[-.78,.78])n.block(Jt,e+i,.2,t,.1,.62,.48)}function ds(n,e=6,t=3.4){n.block(8683379,0,-.17,0,e,.4,t)}Rt("shop",n=>{n.block(ls,0,2.1,0,11.2,6.3,8.4),n.block(Ni,0,5.28,0,11.6,.32,8.8),n.block(1663056,0,3.12,4.3,11.5,.62,.45);for(const e of[-4,-2,0,2,4])n.block(Pt,e,1.42,4.24,1.97,2.61,.12),n.block(ya,e,1.42,4.32,1.82,2.39,.06),n.block(Ni,e,1.45,4.37,.045,2.4,.04),n.block(ya,e,4.22,4.24,1.38,1.04,.1),n.block(Pt,e,3.69,4.28,1.59,.07,.17);for(let e=0;e<18;e++)n.block(e%2?Pt:Ui,(e-8.5)*.62,2.71,4.87,.62,.16,1.45)});Rt("station",n=>{ds(n,11,8);for(const e of[-1,1])n.block(Pt,e*3,2,0,.27,4.35,.27),n.block(Jt,e*2,.21,0,1.8,.42,1.3),n.block(Ui,e*2,1.1,0,.93,1.65,.69),n.block(Pt,e*2,1.56,0,1.02,.92,.72),n.block(Ni,e*2,1.62,.37,.69,.34,.06);n.block(Qv,0,4.16,0,10.7,.57,7.8),n.block(Ui,0,4,0,10.75,.15,7.85)});Rt("square",n=>{ds(n,13,11);for(const e of[-4,0,4])kh(n,e,-3);n.trunk(ls,0,.28,0,2,2,.54,16),n.add(new Dn(1.83,1.83,.12,16),7248555,0,.51,0),n.trunk(ls,0,1,0,.19,.4,1.52),n.add(new Wl(.48,10,8),6390900,0,1.94,0)});Rt("lamp",n=>{n.trunk(Jt,0,2.71,0,.06,.12,6),n.block(Jt,0,5.69,.55,.09,.11,1.24),n.block(Ni,0,5.66,1.19,.47,.16,.78),n.block(16772533,0,5.54,1.19,.4,.11,.73)});Rt("gate",n=>{for(const e of[-2,0,2])n.block(Pt,e,.54,0,.14,1.35,.14);for(const e of[-1,1]){for(const t of[.36,1])n.block(In,e,t,0,2,.09,.07);n.block(Pt,e,.68,0,2.08,.08,.07,e*.31)}});function ba(n,e,t){for(const i of[-1,1])n.add(new Dn(e,e,.31,12).rotateX(Math.PI/2),Ni,t,e,i*.84),n.add(new Dn(.56*e,.56*e,.33,12).rotateX(Math.PI/2),ls,t,e,i*.84)}Rt("parking",n=>{ds(n,8,4);for(const e of[-3,3])n.block(Pt,e,.042,0,.09,.02,3.7);n.block(4287108,0,.64,0,4.3,.65,1.8),n.block(ya,-.19,1.15,0,2.75,.55,1.69),n.block(4287108,-.19,1.45,0,2.71,.09,1.73);for(const e of[-1.46,-.3,1.13])n.block(Jt,e,1.19,0,.12,.58,1.73);for(const e of[-1,1])ba(n,.36,e*1.35),n.block(Pt,2.16,.71,e*.59,.06,.2,.44),n.block(Ui,-2.16,.73,e*.62,.06,.22,.38)});Rt("trailer",n=>{ba(n,.37,0),n.block(Jt,0,.59,0,3.3,.21,1.9);for(const e of[-.89,.89])n.block(ls,0,.91,e,3.3,.51,.08);n.block(Jt,2,.55,0,1.37,.12,.14)});Rt("tractor",n=>{ba(n,.76,-.8),ba(n,.45,1.1),n.block(4092215,.2,1.09,0,3.27,.85,1.2),n.block(ya,-.63,1.92,0,1.53,1.08,1.51),n.block(Pt,-.63,2.52,0,1.66,.14,1.65),n.trunk(Ni,1.22,1.93,.44,.07,.07,1.13)});for(const n of["layby","view"])Rt(n,e=>{if(ds(e,7,5),kh(e,0,0),n==="layby"){e.block(In,0,.82,1,2.2,.11,.8);for(const t of[-.8,.8])e.block(Jt,t,.42,1,.12,.84,.59)}e.block(In,-2.6,.95,0,.16,2.16,.16),e.block(1595269,-2.6,1.8,0,1.44,.95,.1),e.block(Pt,-2.6,1.78,.06,1.16,.67,.04);for(let t=0;t<3;t++)e.block(Jt,-2.6,1.62+t*.14,.09,.84,.04,.03)});for(const n of["glasshouse","boathouse"])Rt(n,e=>{const t=n==="boathouse",i=t?Ui:9546659;for(const r of[-1,1])e.block(i,r*3.3,1.08,0,.12,2.5,4),e.block(t?Ni:i,r*1.72,2.82,0,3.74,.19,4.38,-r*.32);e.block(i,0,1.06,-2,6.6,2.55,.14),t||e.block(i,0,1.06,2,6.6,2.55,.14);for(let r=-3.3;r<3.4;r+=1.1)(!t||Math.abs(r)>3)&&e.block(Pt,r,1.05,2.08,.08,2.6,.1)});const e_=new Vl({color:3290418});function lx(n,e,t=[]){const i=e.i*Mt,r=e.j*Mt,s=new Map;function a(u,l,c,h,p=0){const f=new ot().makeRotationY(p).setPosition(l-i,c,h-r);s.has(u)||s.set(u,[]),s.get(u).push(f)}if(e.detail&&e.i%2===0){const u=[],l=[];for(const c of[...e.props,...e.sites??[]]){if(!["home","barn","church","shop","square","station","stop","layby"].includes(c.k))continue;const{u:h,v:p}=Ut(c.x,c.z),f=Math.sign(h-i);if(Math.abs(h-i)>42||Bt(h,p).d<8)continue;const g=Bt(i,p).width,v=g+.38,m=Math.abs(h-i),d=["shop","square","station"].includes(c.k)?4:1.55,b=d===4?[.21,.205,.19]:[.34,.286,.2];let x;for(let _=v;_<=m;_+=1.5){const w=[];for(const T of[-d,d]){const C=i+_*f,L=p+T,M=vt(C,L),S=cs(M.x,M.z,{u:C,v:L});if(!S||S.low<.6||S.grade>.32)break;w.push([M.x-i,S.h+.09,M.z-r])}if(w.length<2)break;if(x){u.push(...x[0],...w[0],...w[1],...x[0],...w[1],...x[1]);for(let T=0;T<6;T++)l.push(...b)}x=w}}if(u.length){const c=new xt;c.setAttribute("position",new Qe(u,3)),c.setAttribute("color",new Qe(l,3)),c.computeVertexNormals();const h=new Vt(c,sa);h.receiveShadow=!0,n.add(h)}}for(const u of e.sites??[]){if(u.text)continue;a(u.k,u.x,u.y,u.z,u.angle);const l=Jv[u.k];l&&t.push({x:u.x,z:u.z,c:Math.cos(u.angle),s:-Math.sin(u.angle),w:l[0],l:l[1],low:u.y-1,high:u.y+l[2]})}if(e.detail!==0)for(const u of e.props){let l=function(f,g,v,m=0){const d=u.x+(g*h+v*p)*u.s,b=u.z+(v*h-g*p)*u.s,{u:x,v:_}=Ut(d,b),w=Bt(x,_);w.d>w.width+4&&wn(x,_)>1&&a(f,d,gn(x,_),b,c+m)};if(u.k!=="home"&&u.k!=="barn")continue;const c=u.angle,h=Math.cos(c),p=Math.sin(c);if(u.k==="home")l("mail",-2,8),l("logs",0,-7.2),l("fence",6,0,Math.PI/2),at(u.x|0,u.z|0)>.44&&l("flag",5,9);else for(let f=0;f<5;f++)l("hay",10+f*3,11+at(f,r)*9,at(f,i)*3)}const o=Ar(i,r);if(e.detail!==0&&e.i%4===0&&["country","woods","snow"].includes(o)){const u=[];for(let l=r-160;l<r+160;l+=40){const c=i+9,h=vt(c,l),p=vt(c,l+40),f=gn(c,l),g=gn(c,l+40);if(!(wn(c,l)<1||Bt(c,l).d<8)&&(a("pole",h.x,f,h.z),!(wn(c,l+40)<1||Bt(c,l+40).d<8)))for(const v of[-.75,.75])for(let m=0;m<6;m++)for(const d of[m/6,(m+1)/6])u.push(h.x+(p.x-h.x)*d+v-i,f+(g-f)*d+6.6-3.8*d*(1-d),h.z+(p.z-h.z)*d-r)}if(u.length){const l=new xt;l.setAttribute("position",new Qe(u,3)),n.add(new bh(l,e_))}if(e.j%3===0&&wn(i-7,r+30)>1){const l=vt(i-7,r+30),c=vt(i-7,r+31);a("stop",l.x,gn(i-7,r+30),l.z,Math.atan2(c.x-l.x,c.z-l.z)+Math.PI/2)}}if(e.detail!==0&&(o==="pass"||o==="fjord")&&e.i%4===0&&(e.j+1)%3===0){const u=[],l=[];for(let f=-22;f<22;f+=2){const g=v=>4+6*Math.min(1,(22-Math.abs(v))/9);for(const[v,m]of[[f,4],[f,g(f)],[f+2,4],[f+2,4],[f,g(f)],[f+2,g(f+2)]]){const d=vt(i+m,r+v);u.push(d.x-i,gn(i+m,r+v)+.065,d.z-r),l.push(.23,.205,.16)}}const c=new xt;c.setAttribute("position",new Qe(u,3)),c.setAttribute("color",new Qe(l,3)),c.computeVertexNormals();const h=new Vt(c,sa);h.receiveShadow=!0,n.add(h);const p=vt(i+10,r);a("fence",p.x,gn(i+10,r),p.z,Math.PI/2)}if(e.detail!==0)for(let u=0;u<e.vertices.length;u+=3){const l=e.vertices[u+1];if(l<.08||l>.38)continue;const c=i+e.vertices[u],h=r+e.vertices[u+2],{u:p,v:f}=Ut(c,h);if(!(Bt(p,f).d<48)){for(let g=0;g<8;g++){const v=g*Math.PI/4,m=Ut(c+9*Math.sin(v),h+9*Math.cos(v));if(wn(m.u,m.v)<-1){a("pier",c,0,h,v),(e.density??2)>0&&at(e.i,e.j,63)<.35&&a("boathouse",c,0,h,v);break}}if(s.has("pier"))break}}for(const[u,l]of s){const c=new Yf(Nh[u],sa,l.length);l.forEach((h,p)=>c.setMatrixAt(p,h)),c.castShadow=c.receiveShadow=!0,n.add(c)}}const Ei=(n,e,t)=>Math.max(e,Math.min(t,n)),Mu=n=>Math.atan2(Math.sin(n),Math.cos(n));class t_{constructor(e){this.s=e,this.inside=e.inside,this.distance=e.zoomOutdoors,this.offset=e.zoomCab}distance;offset;interior=60;zoom(e){e!==0&&(this.s.inside?this.s.zoomCab=Ei(this.s.zoomCab-e*30,30-this.interior,85-this.interior):this.s.zoomOutdoors=Ei(this.s.zoomOutdoors*Math.exp(-e),4,20))}restoreZoom(){this.s.inside?this.s.zoomCab=0:this.s.zoomOutdoors=6.9}yaw=0;pitch=0;drag;inside;start(e,t,i,r){return!this.s.dragCamera||this.drag?!1:(this.drag={id:e,x:t,y:i,moved:!1,scale:this.s.lookSpeed/100*Math.PI/Math.max(260,r)},!0)}move(e,t,i){const r=this.drag;if(!r||r.id!==e)return;const s=t-r.x,a=i-r.y;if(!r.moved&&Math.hypot(s,a)<4)return;r.moved=!0;const o=this.yaw+s*r.scale*(this.s.invertX?-1:1);this.yaw=this.inside?Ei(o,-1.48,1.48):Mu(o),this.pitch=Ei(this.pitch-a*r.scale*.56*(this.s.invertY?-1:1),this.inside?-.5:-.24,this.inside?.5:1.04),r.x=t,r.y=i}end(e){if(this.drag?.id!==e)return!1;const t=!this.drag.moved;return this.drag=void 0,t}reset(){this.drag=void 0,this.yaw=this.pitch=0,this.inside=this.s.inside}moving=!1;stick(e,t,i){const r=i*this.s.lookSpeed*.024,s=this.yaw+e*r*(this.s.invertX?-1:1);this.yaw=this.inside?Ei(s,-1.48,1.48):Mu(s),this.pitch=Ei(this.pitch+t*r*.58*(this.s.invertY?-1:1),this.inside?-.5:-.24,this.inside?.5:1.04),this.moving=!0}update(e,t){const i=1-Math.exp(-14*t);if(this.distance+=(this.s.zoomOutdoors-this.distance)*i,this.offset+=(this.s.zoomCab-this.offset)*i,this.moving){this.moving=!1;return}if(this.inside!==this.s.inside){this.reset();return}if(this.drag||!this.s.autoCenter||Math.abs(e)<.1||t<=0)return;const r=Math.exp(-6*t);this.yaw*=r,this.pitch*=r,Math.hypot(this.yaw,this.pitch)<5e-4&&this.reset()}}function n_(n,e,t){const i=new t_(e);let r;const s=new Map;let a=0,o=!1;const u=()=>{const[c,h]=s.values();return Math.hypot(c.x-h.x,c.y-h.y)};function l(){r=void 0,o=!1,i.drag=void 0;for(const c of s.keys())n.hasPointerCapture(c)&&n.releasePointerCapture(c);s.clear()}n.addEventListener("wheel",c=>{!t()||c.ctrlKey||c.metaKey||(c.preventDefault(),i.zoom(-Ei(c.deltaY*(c.deltaMode===1?16:c.deltaMode===2?300:1)*.0015,-.4,.4)))},{passive:!1}),n.addEventListener("pointerdown",c=>{if(!(!t()||c.button!==0||s.size>=2)){try{n.setPointerCapture(c.pointerId)}catch{return}s.set(c.pointerId,{x:c.clientX,y:c.clientY}),s.size===2?(o=!0,a=u(),i.drag=void 0,r=void 0):i.start(c.pointerId,c.clientX,c.clientY,Math.min(n.clientWidth,n.clientHeight)),c.preventDefault()}}),n.addEventListener("pointermove",c=>{if(s.has(c.pointerId)){if(!t()||c.pointerType==="mouse"&&!(c.buttons&1)){l();return}if(s.set(c.pointerId,{x:c.clientX,y:c.clientY}),s.size===2){const h=u();a>12&&h>12&&i.zoom(Math.log(h/a)),a=h}else o||i.move(c.pointerId,c.clientX,c.clientY)}}),n.addEventListener("pointerup",c=>{if(!s.delete(c.pointerId))return;if(o){o=s.size>0;return}if(i.move(c.pointerId,c.clientX,c.clientY),!i.end(c.pointerId)){r=void 0;return}const{timeStamp:h,clientX:p,clientY:f}=c;r&&h-r.time<370&&Math.hypot(r.x-p,r.y-f)<34?(i.reset(),i.restoreZoom(),r=void 0):r={time:h,x:p,y:f}});for(const c of["pointercancel","lostpointercapture"])n.addEventListener(c,h=>{s.has(h.pointerId)&&l()});return window.addEventListener("resize",l),{look:i,cancel:l,center(){l(),i.reset()}}}function Su(n,e){const t=(n-e.left)/e.width-.5,i=Ie((Math.abs(t)-.035)/.345);return Math.sign(t)*i*(.52+.48*i)}class i_{contacts=new Map;get(e){for(const t of this.contacts.values())if(t.zone===e)return t.value;return 0}down(e,t,i,r,s){if(this.contacts.has(e))return!1;for(const a of this.contacts.values())if(a.zone===t||t==="gas"&&a.zone==="brake")return!1;return t==="brake"&&this.dropGas(),this.contacts.set(e,{zone:t,startY:r,value:t==="steer"?Su(i,s):t==="gas"?.75:1}),!0}dropGas(){for(const[e,t]of this.contacts)t.zone==="gas"&&this.contacts.delete(e)}move(e,t,i,r,s){const a=this.contacts.get(e);if(a){if(a.zone==="steer")a.value=Su(t,r);else if(a.zone==="gas"&&t<=s)a.zone="brake",a.startY=i,a.value=1;else if(a.zone==="gas"||a.zone==="brake"){const o=(a.startY-i)/Math.max(58,r.height*.84);a.value=Ie((a.zone==="gas"?.75:1)+o)}}}up(e){return this.contacts.delete(e)}clear(){this.contacts.clear()}merge(e){if(!this.contacts.size)return e;for(const t of this.contacts.values())t.zone==="steer"&&(e.steer=t.value),t.zone==="horn"&&(e.horn=!0),t.zone==="brake"&&(e.brake=Math.max(e.brake,t.value)),t.zone==="gas"&&(e.gas=Math.max(e.gas,t.value));return e.brake>0&&(e.gas=0),e}}function r_(n,e,t){return n==="on"||n==="auto"&&(e>0||t)}function s_(n,e,t){const i=new i_,r=document.getElementById("hud"),s=document.querySelector("#touchMode"),a=matchMedia("(any-pointer: coarse)"),o=r.querySelectorAll("[data-hold]"),u=r.querySelector('[data-hold="brake"]'),l=document.getElementById("thumb"),c=document.getElementById("direction"),h=document.getElementById("touchMotor");function p(){const v=i.get("steer");l.style.left=50+v*34+"%",l.style.transform="translate(-50%,-50%) rotate("+v*125+"deg)";for(const m of o){const d=m.dataset.hold,b=i.get(d);m.classList.toggle("pressed",!!b),(d==="gas"||d==="brake")&&m.style.setProperty("--level",b*100+"%")}}function f(){i.clear(),p()}function g(){f(),r.classList.toggle("touch",r_(n.touch,navigator.maxTouchPoints,a.matches))}s.value=n.touch,s.onchange=()=>{n.touch=s.value,g(),e()},a.addEventListener("change",g),window.addEventListener("resize",f),window.addEventListener("orientationchange",f),g();for(const v of o){const m=v.dataset.hold;v.oncontextmenu=d=>d.preventDefault(),v.onpointerdown=d=>{if(d.button!==0||!t())return;d.preventDefault();const b=v.getBoundingClientRect();if(i.down(d.pointerId,m,d.clientX,d.clientY,b)){try{v.setPointerCapture(d.pointerId)}catch{i.up(d.pointerId)}p()}},v.onpointermove=d=>{v.hasPointerCapture(d.pointerId)&&(i.move(d.pointerId,d.clientX,d.clientY,v.getBoundingClientRect(),u.getBoundingClientRect().right),p())},v.onpointerup=v.onpointercancel=v.onlostpointercapture=d=>{i.up(d.pointerId)&&p()}}return{input:i,clear:f,update(v,m,d){if(!r.classList.contains("touch"))return;const b=String(m);h.textContent!==b&&(h.textContent=b),c.getAttribute("aria-pressed")!==String(v)&&(c.classList.toggle("back",v),c.setAttribute("aria-pressed",String(v))),r.classList.toggle("resting",d)}}}class a_{scene=new Gf;view=new ql(-1,1,1,-1,0,1);u={frame:{value:null},pixel:{value:new ze},tones:{value:new ft},range:{value:new ft},color:{value:new ft}};constructor(){const e=new Ln({uniforms:this.u,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
        varying vec2 at;
        void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 at;
        uniform sampler2D frame;
        uniform vec2 pixel;
        uniform vec4 tones,range,color;
        const vec3 lum=vec3(.2126,.7152,.0722);
        void main(){
          vec3 c=texture2D(frame,at).rgb;
          if(range.w!=0.){
            vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
            vec3 avg=.25*(texture2D(frame,at+x).rgb+texture2D(frame,at-x).rgb+
                          texture2D(frame,at+y).rgb+texture2D(frame,at-y).rgb);
            vec3 detail=c-avg;
            c+=range.w>0.?range.w*clamp(detail*1.6,vec3(-.14),vec3(.14)):range.w*detail;
          }
          c=pow(clamp(c,0.,1.),vec3(exp2(-range.x*.84)));
          float l=dot(c,lum);
          float dark=1.-smoothstep(.06,.57,l);
          float light=smoothstep(.43,.94,l);
          float lift=tones.z*dark*.47+tones.w*light*.47;
          c+=lift*(lift>0.?1.-c:c);
          c+=range.z*.29*smoothstep(.55,1.,l)-range.y*.21*(1.-smoothstep(0.,.42,l));
          c=(c-.45)*exp2(tones.y*1.14)+.45+tones.x*.32;
          c+=4.*l*(1.-l)*(vec3(.14,.02,-.16)*color.z+vec3(.075,-.12,.075)*color.w);
          float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
          float sat=(1.+color.x)*(1.+color.y*(1.-smoothstep(.02,.74,chroma)));
          c=mix(vec3(dot(c,lum)),c,sat);
          gl_FragColor=vec4(clamp(c,0.,1.),1.);
        }`});this.scene.add(new Vt(new Bi(2,2),e))}original=At();draw(e,t,i,r=!1){const s=this.u;if(!r&&(i||!cd(t))){s.frame.value?.dispose(),s.frame.value=null;return}const{width:a,height:o}=e.domElement,u=s.frame.value;(!u||u.image.width!==a||u.image.height!==o)&&(u?.dispose(),s.frame.value=new ep(a,o),s.frame.value.format=Dl,s.frame.value.internalFormat="RGB8",s.pixel.value.set(1/a,1/o)),e.copyFramebufferToTexture(s.frame.value),this.preview(e,t,i)}preview(e,t,i){const r=this.u;i&&(t=this.original),r.tones.value.set(t.brightness,t.contrast,t.shadows,t.highlights).multiplyScalar(.01),r.range.value.set(t.gamma,t.blacks,t.whites,t.sharpness).multiplyScalar(.01),r.color.value.set(t.saturation,t.vibrance,t.warmth,t.tint).multiplyScalar(.01),e.render(this.scene,this.view)}}const Gn=.869,Wn=1.36,Xr=.351,{abs:qr,atan:Zs,cos:po,sin:yu,min:bu,max:ri}=Math,Eu=9.81,o_=[[-.88,2.34],[.88,2.34],[-.88,-2.34],[.88,-2.34],[-.91,0],[.91,0],[0,0]];class l_{y=0;pitch=0;roll=0;wheels=[Xr,Xr,Xr,Xr];airborne=!1;verticalSpeed=0;naturalJumps=!0;natural=!0;horizontal=1;get flightScale(){return this.airborne?this.horizontal:1}freeY=0;lastSpeed=0;compression=0;rebound=0;lean=0;squat=0;cooldown=0;legacy=!1;settle(e,t,i,r,s,a,o,u,l,c,h=!1){let p;const f=(ae,ie)=>{const Pe=Zh(e+ae*r+ie*i,t+ae*i-ie*r,this.legacy);if(Pe<.32)return s;if(qr(Pe-s)>1.2){if(p===void 0){const{u:Y,v:Z}=Ut(e,t),ue=Bt(Y,Z);p=Fu(Y,Z)||ue.d<=ue.width}if(p)return s}return Pe},g=f(-Gn,Wn),v=f(Gn,Wn),m=f(-Gn,-Wn),d=f(Gn,-Wn),b=(g+v-m-d)/(4*Wn),x=Zs(b),_=Zs((v+d-g-m)*po(x)/(4*Gn)),w=(g+v+m+d)*.25;c&&(this.freeY=w,this.airborne=!1,this.verticalSpeed=this.compression=this.rebound=this.cooldown=this.lean=this.squat=0);const T=1-Math.exp(-l*12);this.squat+=(Ie(o*.006,-.036,.025)-this.squat)*T,this.lean+=(Ie(u*.007,-.064,.064)-this.lean)*T;const C=this.airborne,L=!C&&this.natural!==this.naturalJumps;C||(this.natural=this.naturalJumps);const M=this.natural?a*b*this.flightScale:bu(a*b,6.5),S=c||L||qr(a-this.lastSpeed)>1;this.lastSpeed=a,this.freeY+=this.verticalSpeed*l-.5*Eu*l*l,this.verticalSpeed-=Eu*l,this.cooldown=ri(0,this.cooldown-l);const A=this.natural&&!S&&!this.cooldown&&a>=10&&this.freeY>w?ri(x,Zs(this.verticalSpeed/a)):x;if(C){const ae=Zs(this.verticalSpeed/(a*this.flightScale||1)),ie=Ie(1-(this.freeY-w)/1.4)*Ie((M-this.verticalSpeed)/2);this.pitch+=Ie(ae+(x-ae)*ie-this.pitch,-l*1.6,l*1.6),this.roll+=Ie(_*ie-this.roll,-l*1.6,l*1.6)}else{const ae=this.cooldown>0?l*2:1/0;this.pitch+=Ie(A+this.squat-this.pitch,-ae,ae),this.roll+=Ie(_+this.lean-this.roll,-ae,ae)}const U=yu(this.pitch),N=po(this.pitch),O=yu(this.roll),V=po(this.roll),W=N*V,F=(ae,ie,Pe)=>{const Y=O*ae+V*Pe;return f(V*ae-O*Pe,N*ie-U*Y)-U*ie-N*Y};let $=s-.19;for(const[ae,ie]of o_)$=ri($,F(ae,ie,.2));let J=-1/0,he=0;for(let ae=0;ae<4;ae++){const ie=F(ae%2?Gn:-Gn,ae<2?Wn:-Wn,0);this.wheels[ae]=ie,J=ri(J,ie),he+=ie}const Ue=ri(he*.25,J-.079/W,$);if(C?!h&&this.freeY<=ri(J+(this.natural?.075:.06)/W,$)&&(this.airborne=!1,this.rebound=-bu(1.9,ri(0,M-this.verticalSpeed)*.36),this.compression=Ie(this.freeY-Ue,0,.085),this.cooldown=.24,this.freeY=Ue,this.verticalSpeed=M):S||this.cooldown||qr(a)<10||this.freeY<=w||this.verticalSpeed<M-.35?(this.freeY=w,this.verticalSpeed=M):this.natural?(A-x>.08||x<0&&this.freeY-w>.3)&&this.freeY>J+.085/W&&this.freeY>$+.1&&this.verticalSpeed>M+.8&&(this.horizontal=qr(a)/Math.hypot(a,this.verticalSpeed),this.verticalSpeed*=this.horizontal,this.airborne=!0):this.freeY>J+.105/W&&this.freeY>$+.12&&this.verticalSpeed>M+.6&&(this.horizontal=1,this.airborne=!0),this.airborne)this.y=this.freeY;else{this.rebound+=(-400*this.compression-32*this.rebound)*l,this.compression=Ie(this.compression+this.rebound*l,-.073,.085);const ae=this.cooldown||qr(a)<10?0:Ie(this.freeY-w,0,.085);this.y=ri($,J-.079/W,Ue+this.compression+ae)}for(let ae=0;ae<4;ae++)this.wheels[ae]=Xr+Ie((this.wheels[ae]-this.y)*W,-.085,.079);return x}}const Fh=[20,40,70,100,130,250],c_=[8,10,12,14,16,18],Oh=400,an=1/120,{sin:pr,cos:Jr,abs:$s,min:jr,max:lr,atan:u_,tan:wu,exp:h_}=Math;function d_(n,e,t,i){const r=e%2?Gn:-Gn,s=e<2?Wn:-Wn;return un(n.x+r*i+s*t,n.z+r*t-s*i)}function Tu(n,e=un(n.x,n.z)){if(e.h>=.32||!Fu(e.u,e.v))return!1;const t=pr(n.heading),i=Jr(n.heading);let r=0;for(let s=0;s<4;s++)d_(n,s,t,i).h<=0&&r++;return r>=2}const Si=(n,e,t)=>n+(e-n)*(1-h_(-an*t));class f_ extends l_{x=0;z=0;heading=0;speed=0;steering=0;yaw=0;rpm=800;gear=1;profile=1;reverse=!1;limit=250;travel=0;load=0;slip=0;accel=0;shift=0;kind="road";braking=!1;pedalLock=!1;waterStop=!1;tuning=bl();traction=1;response="normal";throttle=0;slope=0;turnStrength=100;brakeReverse=!0;brakeReady=!1;backing=!1;stopping=!1;launch;constructor(e=Bu()){super(),this.place(e)}get steer(){return this.steering*(this.turnStrength/100)}get wheelAngle(){const e=this.turnStrength/100;return e===1?this.steering:u_(wu(this.steering)*e)}get maxSpeed(){return jr((this.reverse?c_:Fh)[this.profile-1],this.limit)}get pose(){return{x:this.x,z:this.z,heading:this.heading}}place(e){this.x=e.x,this.z=e.z,this.heading=e.heading,this.launch=void 0,this.speed=this.yaw=this.slip=this.accel=this.pitch=this.roll=this.steering=0,this.rpm=800,this.gear=1,this.shift=0,this.load=0,this.reverse=!1,this.waterStop=!1;const t=un(e.x,e.z);this.kind=t.kind,this.slope=this.suspension(pr(e.heading),Jr(e.heading),t,!0),this.lockPedals()}lockPedals(){this.throttle=0,this.pedalLock=!0,this.brakeReady=!1,this.backing&&(this.speed===0?this.reverse=this.backing=!1:this.stopping=!0)}reset(){this.place(Qr(this.x,this.z,this.heading))}choose(e){!Number.isInteger(e)||e<1||e>6||(this.profile!==e&&(this.gear=1,this.shift=.32),this.profile=e,this.reverse&&$s(this.speed)<.28&&this.setReverse(!1))}setReverse(e){return this.reverse===e||$s(this.speed)>.28?!1:(this.speed=0,this.gear=1,this.reverse=e,this.backing=!1,this.lockPedals(),!0)}pedals(e){const t=Ie(e.brake),i=t<.045;e.gas<.045&&(this.pedalLock=!1);const r=this.brakeReady&&t>=.09;if(i?this.brakeReady=!0:(t>=.09||this.speed!==0||e.brakeOnly)&&(this.brakeReady=!1),this.backing){if(!this.stopping&&this.brakeReverse&&!e.brakeOnly&&!i&&e.gas<.045&&!this.pedalLock)return{gas:t,brake:0};if(this.stopping=!0,this.speed!==0)return{gas:0,brake:e.brakeOnly?1:Math.max(.34,e.gas)};this.backing=this.reverse=!1}else if(this.brakeReverse&&r&&!this.reverse&&this.speed===0&&!e.brakeOnly&&e.gas<.045)return this.stopping=!1,this.reverse=this.backing=!0,this.gear=1,this.shift=0,{gas:t,brake:0};return{gas:this.pedalLock?0:Ie(e.gas)*(1-t),brake:t}}suspension(e,t,i=un(this.x,this.z),r=!1){return this.settle(this.x,this.z,e,t,i.h,this.speed,this.accel,this.yaw*this.speed,an,r,i.h<.32)}get savePose(){return this.launch??this.pose}step(e,t){const i=un(this.x,this.z),r=this.slope;this.kind=i.kind;const s=this.kind==="grass",a=this.kind==="gravel",o=Ar(i.u,i.v),u=this.tuning,l=(s?.53:a?.76:1)*(o==="snow"?.86:1)*this.traction,c=lr(.18,1-(1-l)*u.weather/100),{gas:h,brake:p}=this.pedals(e),f=this.response==="soft",g=this.reverse||this.response==="normal"?h:p>0?0:h**(f?1.5:.75),v=this.throttle=this.reverse||this.response==="normal"||g<=this.throttle?g:Si(this.throttle,g,f?4:25),m=$s(this.speed),d=this.reverse?-1:1,b=this.maxSpeed/3.6,x=m/b;this.load=Si(this.load,v,8);const _=jr(6,Math.ceil(this.maxSpeed/26));this.shift=lr(0,this.shift-an),this.shift||(this.gear<_&&x>(this.gear+.12)/_?(this.gear++,this.shift=.26):this.gear>1&&x<(this.gear-1.24)/_&&(this.gear--,this.shift=.2));const w=Ie(x*_/this.gear,0,1.22);this.rpm=Si(this.rpm,780+w*1280+this.load*(370+740*Ie(1-x))+jr(240,this.shift*680),5);const T=this.reverse?1.85:[1.42,2.25,2.85,3.55,4.35,5.25][this.profile-1],C=.14+.01*m+39e-5*m*m+(s?o==="desert"?.51:.32:a?.095:0),L=9.81*pr(r)*d,M=this.shift>0?.78:1;let S=T*v*M*(1-.38*Ie(x))*Math.sqrt(c);if(!this.reverse&&this.profile===6&&m>146/3.6){const Z=m*3.6,ue=Z<180?ut(.68,.46,Ie((Z-150)/30)):Z<210?ut(.46,.31,(Z-180)/30):Z<230?ut(.31,.225,(Z-210)/20):ut(.225,.135,Ie((Z-230)/20)),ve=(.14+.01*m+39e-5*m*m+ue)*v*Math.sqrt(c)*(this.shift>0?.96:1);S=ut(S,ve,Ie((Z-146)/4))}const P=jr(S+v*Ie(L,0,this.profile===1?3.5:2.9),C+L+(b-m)*1.6),A=(1-v)*(.26+.013*m);let U=P-L-C-A;m>b&&(U=lr(U,-1.7)),U-=p**(u.brakes<100?1.3:1)*8.6*c*u.brakes/100,v<.02&&m<.35&&(U=jr(-.75,U));const N=this.airborne?m:lr(0,m+U*an);this.accel=Si(this.accel,(N-m)*d/an,12),this.speed=N===0?0:d*N,this.braking=p>.03,this.backing&&this.stopping&&N===0&&(this.reverse=this.backing=!1);const O=(1+lr(0,this.turnStrength-200)/200)*u.agility/100;this.steering=Si(this.steering,Ie(e.steer,-1,1)*.59/(1+.002*m*m*u.stability/100),12*O);const V=this.speed*wu(this.wheelAngle)/2.72,W=c*(u.grip/100)*8.3/lr(m,.1)*(this.turnStrength/100);this.yaw=this.airborne?0:Si(this.yaw,Ie(V,-W,W),11*c*O*(u.stability/100)),this.airborne||(this.slip=Si(this.slip,Ie((V-this.yaw)*.06,-.12,.12)*(u.slip/100),6*c*(u.stability/100)));const F=this.pose;this.heading+=this.yaw*an;const $=this.speed*this.flightScale*an,J=this.heading-this.slip*d,he=this.x+pr(J)*$,Ue=this.z-Jr(J)*$,ae={x:he,z:Ue,heading:this.heading},ie=t?.(F,ae,this.y)??ae,Pe=un(ie.x,ie.z);if(this.waterStop=Pe.h<.32&&(!this.airborne||this.y+this.verticalSpeed*an<=.32),this.waterStop){if(this.airborne&&this.launch){const Z=this.launch;return this.place(Tu(ie,Pe)?Qr(ie.x,ie.z,F.heading):Z),!0}if(Tu(ie,Pe))return this.place(Qr(ie.x,ie.z,F.heading)),!0;this.heading=F.heading,this.speed=0,this.yaw=0;return}if(ie!==ae){const Z=(ie.x-F.x)*pr(J)-(ie.z-F.z)*Jr(J);this.speed*=Math.sqrt(Ie($?Z/$:0)),$s(this.speed)<.025&&(this.speed=0),this.yaw*=.6}this.heading=ie.heading,this.x=ie.x,this.z=ie.z,this.travel+=this.speed*this.flightScale*an,this.kind=Pe.kind;const Y=this.airborne;this.slope=this.suspension(pr(this.heading),Jr(this.heading),Pe),this.airborne&&!Y&&(this.launch=F),this.airborne||(this.launch=void 0)}}const fs=n=>n.normalize("NFC").trim().replace(/\s+/gu," "),Ea=n=>fs(n).toLocaleLowerCase("sv");function Yl(n){const e=fs(n);return e.length>0&&e.length<=40&&!Object.keys(dr).some(t=>Ea(t)===Ea(e))}function wa(n,e){return n.findIndex(t=>Ea(t.name)===Ea(e))}function p_(n){const e=[];if(Array.isArray(n))for(const t of n)typeof t?.name!="string"||!Yl(t.name)||wa(e,t.name)>=0||!t.values||!Xn.every(i=>Number.isFinite(t.values[i]))||e.push({name:fs(t.name),values:At(t.values)});return e}function wi(n){const e=vn(n),t=n.legacy?n.classicPreset:n.modernPreset;return n.presets.findIndex(i=>i.name===t&&Xn.every(r=>i.values[r]===e[r]))}function es(n,e){const t=n.presets[e];return n.legacy?n.classicPreset=t?.name??"":n.modernPreset=t?.name??"",t&&Object.assign(vn(n),t.values),t?.name}function m_(n,e,t=!1){if(!Yl(e))return!1;let i=wa(n.presets,e);return i>=0&&!t?!1:(i<0&&(i=n.presets.length),n.presets[i]={name:fs(e),values:At(vn(n))},es(n,i),!0)}function g_(n){if(n.presets.length)return es(n,(wi(n)+1)%n.presets.length)}function Au(n){if(!n||n.seed!==_l||!n.pose||!n.settings)return;const{x:e,z:t,heading:i}=n.pose;if(![e,t,i].every(Number.isFinite)||!Number.isInteger(n.profile)||n.profile<1||n.profile>6)return;const r={...fr,...n.settings};n.settings.speedVersion!==2&&r.limit===150&&(r.limit=250),r.speedVersion=2,(!Number.isFinite(r.limit)||r.limit<10||r.limit>250)&&(r.limit=250),(!Number.isInteger(r.handling)||!la[r.handling])&&(r.handling=0),r.tuning=bl(r.tuning),(!Array.isArray(r.buttons)||r.buttons.length!==vr.length||r.buttons.some((l,c)=>[6,7,9].includes(c)?l!==vr[c]:l!==""&&!Object.hasOwn(wl,l)))&&(r.buttons=[...vr]),(!Number.isFinite(r.padDead)||r.padDead<0||r.padDead>40)&&(r.padDead=12),(!Number.isFinite(r.padSensitivity)||r.padSensitivity<30||r.padSensitivity>180)&&(r.padSensitivity=100),[0,1,2,3].includes(r.density)||(r.density=2),n.settings.guardrails===void 0&&!r.buttons[1]&&!r.buttons.includes("response")&&(r.buttons=[...r.buttons],r.buttons[1]="response"),[0,1,2,3,4].includes(r.guardrails)||(r.guardrails=fr.guardrails),[0,1,2,3].includes(r.detail)||(r.detail=2),td(r),ad(r),n.settings.weather===void 0&&n.settings.graphics?.light===2&&(r.weather="after"),rd(r),["normal","sport","soft"].includes(r.response)||(r.response="normal");const s=xl(r.landscapes);r.landscapes=s.length===Mr.length?[]:s.map(l=>l[0]),vo(r.landscapes);const a=un(e,t),o=n.worldVersion!==2&&Math.hypot(e,t)>800&&a.kind==="grass"&&Math.abs(un(e+2,t).h-un(e-2,t).h)>2,u=a.h<.32||o?Qr(e,t,i):n.pose;[0,1,2,3,4].includes(r.quality)||(r.quality=1),["auto","on","off"].includes(r.touch)||(r.touch="auto"),["auto","light","full"].includes(r.renderMode)||(r.renderMode="auto"),r.legacy=r.legacy===!0,r.presets=p_(n.settings.presets);for(const l of["modernPreset","classicPreset"])r.presets.some(c=>c.name===r[l])||(r[l]="");for(const l of["invertX","invertY","dragCamera","autoCenter","brakeReverse","naturalJumps"])typeof r[l]!="boolean"&&(r[l]=fr[l]);return(!Number.isFinite(r.zoomOutdoors)||r.zoomOutdoors<4||r.zoomOutdoors>20)&&(r.zoomOutdoors=6.9),(!Number.isFinite(r.zoomCab)||Math.abs(r.zoomCab)>55)&&(r.zoomCab=0),(!Number.isFinite(r.turnStrength)||r.turnStrength<50||r.turnStrength>Oh)&&(r.turnStrength=fr.turnStrength),(!Number.isFinite(r.lookSpeed)||r.lookSpeed<25||r.lookSpeed>200)&&(r.lookSpeed=fr.lookSpeed),[0,1,2].includes(r.classicQuality)||(r.classicQuality=1),r.classic=ju(r.classicQuality,n.settings.classic),r.picture=At(n.settings.picture),r.classicPicture=At(n.settings.classicPicture),r.graphics=El(r.quality,n.settings.graphics),r.pad&&(!r.pad.id||!r.pad.steer||!r.pad.gas||!r.pad.brake||!r.pad.buttons)&&delete r.pad,{...n,pose:u,settings:r}}const Bh="erik-saving";function vl(){try{const n=localStorage.getItem(Bh);if(n==="yes"||n==="no")return n}catch{}}class v_{enabled=vl()==="yes";revision=0;setEnabled(e,t=!0){if(this.enabled=e,this.revision++,e||(this.db?.close(),this.db=void 0),t)try{localStorage.setItem(Bh,e?"yes":"no")}catch{return!1}return!0}async erase(){this.setEnabled(!1);let e=!0;try{localStorage.removeItem("erik-last")}catch{e=!1}try{await new Promise((t,i)=>{const r=indexedDB.deleteDatabase("erik-v1");r.onsuccess=()=>t(),r.onerror=r.onblocked=()=>i()})}catch{e=!1}return e}db;async load(){if(!this.enabled)return;const e=this.revision;let t;try{t=Au(JSON.parse(localStorage.getItem("erik-last")||"null"))}catch{}try{const i=await new Promise((s,a)=>{const o=indexedDB.open("erik-v1",1);o.onupgradeneeded=()=>o.result.createObjectStore("state"),o.onsuccess=()=>{o.result.onversionchange=()=>o.result.close(),e!==this.revision&&o.result.close(),s(o.result)},o.onerror=o.onblocked=()=>a()});if(e!==this.revision)return;this.db=i;const r=await new Promise((s,a)=>{const o=this.db.transaction("state").objectStore("state").get("drive");o.onsuccess=()=>s(o.result),o.onerror=()=>a()});if(e===this.revision)return t??Au(r)}catch{if(e===this.revision)return t}}save(e){if(this.enabled){try{localStorage.setItem("erik-last",JSON.stringify(e))}catch{}try{this.db?.transaction("state","readwrite").objectStore("state").put(e,"drive")}catch{}}}}const __="/onroad/assets/route-canyon-CKi5i2yB.jpg",x_="/onroad/assets/route-coast-Blcb3QEM.jpg",M_="/onroad/assets/route-country-CYl5RQ9V.jpg",S_="/onroad/assets/route-desert-D5nt9b2e.jpg",y_="/onroad/assets/route-fjord-BllwBmdL.jpg",b_="/onroad/assets/route-isles-A2KlzMwO.jpg",E_="/onroad/assets/route-marsh-Cah8Y_VP.jpg",w_="/onroad/assets/route-pass-BBoAwYYF.jpg",T_="/onroad/assets/route-snow-BUZPr5w0.jpg",A_="/onroad/assets/route-tundra-Segl15OR.jpg",R_="/onroad/assets/route-woods-CfFr4HH0.jpg";function C_(n,e){const t=document.querySelector("#menu"),i=document.getElementById("adjust"),r=document.getElementById("pictureDone"),s=document.getElementById("comparePicture"),a=document.querySelector("#resetPicture"),o=document.querySelector("#undoPicture"),u=document.querySelector("#looks"),l=document.getElementById("sliders");let c=At(),h="",p=!1,f=0;const g=new Map,v=document.querySelector("#quickLook"),m=document.querySelector("#myPictures"),d=document.querySelector("#savePicture"),b=document.querySelector("#presetName"),x=document.querySelector("#removePicture"),_=document.getElementById("presetMessage");function w(){document.getElementById("quickRow").hidden=!n.presets.length;for(const A of[u,v]){const U=new Option("Egen bild","custom");if(U.disabled=!0,A.replaceChildren(U),n.presets.length){const O=document.createElement("optgroup");O.label="Mina förval",n.presets.forEach(({name:V},W)=>O.append(new Option(V,"p"+W))),A.append(O)}const N=document.createElement("optgroup");N.label="Inbyggda";for(const O of Object.keys(dr))N.append(new Option(O,O));A.append(N)}}function T(){_.textContent="",b.value=n.presets[wi(n)]?.name??"",x.hidden=wi(n)<0}m.ontoggle=()=>{m.open&&T()},b.oninput=()=>{_.textContent="";const A=wi(n);x.hidden=A<0||A!==wa(n.presets,b.value)},d.onsubmit=async A=>{A.preventDefault();const U=fs(b.value);if(!Yl(U)){_.textContent=U?"Välj ett annat namn. Det namnet används av spelet.":"Skriv ett namn först.",b.focus();return}const N=wa(n.presets,U);N>=0&&!await pa(zt("Ersätt bildförvalet ”")+n.presets[N].name+"”?")||(m_(n,U,!0),w(),L(),T(),e(),_.textContent="Sparat · "+U)},x.onclick=async()=>{const A=wi(n);if(A<0||!await pa(zt("Ta bort bildförvalet ”")+n.presets[A].name+"”?"))return;const[U]=n.presets.splice(A,1);n.modernPreset===U.name&&(n.modernPreset=""),n.classicPreset===U.name&&(n.classicPreset=""),w(),L(),T(),e(),_.textContent="Förvalet togs bort. Bilden är oförändrad."};function C(A){p=A,s.setAttribute("aria-pressed",String(A)),s.textContent=A?"Visa efter":"Visa före"}function L(){_.textContent="",C(!1);const A=vn(n),U=wi(n);v.value=u.value=U>=0?"p"+U:Object.keys(dr).find(N=>Xn.every(O=>A[O]===dr[N][O]))??"custom",x.hidden=U<0;for(const N of Xn){const{input:O,value:V}=g.get(N),W=(A[N]>0?"+":"")+A[N];O.value!==String(A[N])&&(O.value=String(A[N])),V.textContent!==W&&(V.textContent=W)}a.disabled=Xn.every(N=>!A[N]),o.disabled=Xn.every(N=>c[N]===A[N])}for(const A of Xn){const U=document.createElement("div"),N=document.createElement("label"),O=document.createElement("button"),V=document.createElement("input");N.textContent=yo[A],Object.assign(V,{id:"tone-"+A,type:"range",min:-100,max:100,step:1,value:0}),N.htmlFor=V.id,V.oninput=()=>{vn(n)[A]=Number(V.value),L()},V.onchange=e,O.title="Nollställ "+yo[A].toLowerCase(),O.setAttribute("aria-label",O.title),O.onclick=()=>{vn(n)[A]=0,L(),e()},U.append(N,V,O),l.append(U),g.set(A,{input:V,value:O})}function M(A){es(n,-1),Object.assign(vn(n),A),L(),T(),e()}for(const A of[u,v])A.onchange=()=>{const U=A.value;U.startsWith("p")?(es(n,Number(U.slice(1))),L(),e()):Object.hasOwn(dr,U)&&M(dr[U]),T()};function S(){const A=g_(n);return L(),A}w(),L(),s.onclick=()=>C(!p),a.onclick=()=>M(At()),o.onclick=()=>{const A=n.presets.findIndex(U=>U.name===h);es(n,A),Object.assign(vn(n),c),L(),T(),e()},i.onclick=()=>{m.open=!1,f=t.scrollTop,c=At(vn(n)),h=n.presets[wi(n)]?.name??"",document.getElementById("pictureStyle").textContent=n.legacy?"Legacy":"Modern",L(),t.classList.add("editing"),document.body.classList.add("preview"),t.scrollTop=0,r.focus({preventScroll:!0})};function P(){return t.classList.contains("editing")?(C(!1),t.classList.remove("editing"),document.body.classList.remove("preview"),t.scrollTop=f,t.open&&i.focus({preventScroll:!0}),e(),!0):!1}return r.onclick=P,t.addEventListener("close",P),{done:P,refresh:L,next:S,get before(){return p}}}const zh=["Lätt","Mobil","Balanserad","Hög","Mycket hög","Ultra"],P_=[25e4,54e4,92e4,24e5,32e5,4e6];function L_(n,e,t){return n&&!e&&t<=1024}function Ru(n,e,t){Object.assign(n,{adaptive:!0,auto:!1,target:e?30:60,ceiling:t?2:5})}function D_(n,e){if(e)return Aa(n);const t=Ta([0,1,2,2,3,4][n]);return n===0?{...t,shadows:0}:n===1?{...t,distance:0,shadows:0}:n===2?{...t,distance:1,shadows:1,reflection:1,post:0,particles:1}:t}class I_{due=0;last=0;reset(){this.last=this.due=0}tick(e,t){const i=1e3/t;if(e+.5<this.due)return 0;const r=this.last?(e-this.last)/1e3:1/t;return this.last=e,this.due=this.due+i<=e?e+i:this.due+i,r}}class U_{resolution=new md;key="";elapsed=0;count=0;weak=0;strong=0;warm=3;delay=30;cooldown=0;skip=!0;classic=!1;max=5;fraction=1;active=!1;index=0;reason="Mäter";get label(){return(this.classic?bo:zh)[this.index]}get budget(){return P_[this.classic?[0,2,3][this.index]:this.index]}configure(e,t,i,r,s=!1){const a=[t,r,e.adaptive,e.auto,e.scale,e.target,e.ceiling].join();this.key===a&&!s||(this.key=a,this.classic=t,this.max=Math.min(t?2:5,e.ceiling),this.active=e.adaptive&&!r,this.index=Math.min(this.max,t?i?0:2:i?1:3),this.fraction=1,this.warm=3,this.delay=30,this.cooldown=0,this.reason="Mäter",this.resolution.reset(e),this.interrupt())}effective(e){return this.active?{...e,...D_(this.index,this.classic),scale:100}:e}scale(e){if(!this.active)return this.resolution.value;const t=Math.min(this.budget,e);return 100*Math.sqrt(Math.min(t,Math.max(15e4,t*this.fraction))/e)}interrupt(){this.skip=!0,this.count=this.elapsed=this.strong=this.weak=0,this.resolution.elapsed=this.resolution.frames=this.resolution.fast=0}sample(e,t,i){if(this.skip)return this.skip=!1,!1;if(!this.active)return t.auto&&this.resolution.sample(e,t);if(!(e>0&&Number.isFinite(e)))return!1;if(this.cooldown=Math.max(0,this.cooldown-e),this.warm>0)return this.warm-=e,!1;if(this.elapsed+=e,this.count++,this.elapsed<2-1e-8)return!1;const r=this.count/this.elapsed/t.target;this.count=this.elapsed=0,this.weak=r<.95-1e-8?this.weak+1:0,this.strong=r>=29.5/30-1e-8?this.strong+1:0;const s=Math.min(i,this.budget),a=Math.min(1,Math.max(15e4/s,this.index===0?0:.72));if(this.weak>=2||r<2/3-1e-8){if(this.fraction>a)this.fraction=Math.max(a,this.fraction*.8);else if(this.index>0){const o=s*this.fraction;this.index--,this.fraction=Math.min(1,o/Math.min(this.budget,i))}else return!1;this.reason="Sänkt för bättre flyt",this.cooldown=this.delay,this.delay=Math.min(240,this.delay*2)}else if(this.strong>=4&&this.cooldown===0){if(this.fraction<1)this.fraction=Math.min(1,this.fraction*1.25);else if(this.index<this.max)this.index++;else return this.reason="Stabil",!1;this.reason="Provar högre kvalitet"}else return this.strong>=2&&(this.reason="Stabil"),!1;return this.strong=this.weak=0,this.warm=2,!0}}function N_(n,e){let t=n.legacy?n.classic:n.graphics;const i=document.querySelector("#styleChoice"),r=document.querySelector("#renderMode");r.value=n.renderMode,r.onchange=()=>{n.renderMode=r.value,e()};const s=()=>n.legacy?n.classicQuality:n.quality,a=w=>n.legacy?Aa(w):Ta(w),o=document.querySelector("#quality"),u=document.querySelector("#director"),l=document.querySelector("#cap");u.onchange=()=>{t.adaptive=u.value==="adaptive",t.auto=u.value==="scale",_(),e()},l.onchange=()=>{t.ceiling=+l.value,e()};const c=document.getElementById("basicPicture"),h=document.getElementById("advancedPicture"),p=document.getElementById("uiControls"),f=[],g=()=>{const w=Object.entries(a(s())).every(([T,C])=>t[T]===C);o.value=w?String(s()):"custom",document.getElementById("targetRow").hidden=!t.auto&&!t.adaptive,u.value=t.adaptive?"adaptive":t.auto?"scale":"manual",document.getElementById("capRow").hidden=!t.adaptive,document.getElementById("manualRow").hidden=t.adaptive,h.closest("details").hidden=t.adaptive,document.getElementById("scaleRow").hidden=t.adaptive,document.getElementById("reviewGraphics").hidden=!t.adaptive&&!t.auto,document.getElementById("lockGraphics").hidden=!t.adaptive&&!t.auto};bo.forEach((w,T)=>o.add(new Option(w,String(T))));const v=new Option("Anpassad","custom");v.disabled=!0,o.add(v),o.onchange=()=>{n.legacy?n.classicQuality=+o.value:n.quality=+o.value,Object.assign(t,a(s())),f.forEach(w=>w()),g(),e()};function m(w,T){const C=document.createElement("label");return C.append(T),w.append(C),C}function d(w,T,C,L,M=L.map((S,P)=>P)){const S=m(w,C),P=document.createElement("select");return L.forEach((A,U)=>P.add(new Option(A,String(M[U])))),S.append(P),f.push(()=>P.value=String(t[T])),P.onchange=()=>{t[T]=+P.value,g(),e()},["distance","shadows","target"].includes(T)||(S.className="modernOnly"),S}function b(w,T,C){const L=document.createElement("input");L.type="checkbox",L.checked=t[T],f.push(()=>L.checked=t[T]),L.onchange=()=>{t[T]=L.checked,g(),e()},m(w,C).append(L)}function x(w,T,C,L,M,S,P=1){const A=m(w,C),U=document.createElement("input"),N=document.createElement("output");return Object.assign(U,{type:"range",min:M,max:S,step:P}),f.push(()=>{T==="scale"&&(U.min=String(Math.min(M,t.scale))),U.value=String(t[T]),N.textContent=Number(t[T].toFixed(2))+L}),U.oninput=()=>{N.textContent=U.value+L},U.onchange=()=>{t[T]=+U.value,g(),e()},A.append(U,N),A}d(c,"light","Grundljus",ud),x(c,"scale","3D-upplösning"," %",40,100,2.5).id="scaleRow",d(c,"target","Mål för bildfrekvens",["30 fps","60 fps"],[30,60]).id="targetRow",b(c,"fps","Visa prestanda under körning"),d(h,"distance","Siktavstånd",["Kort","Normalt","Långt","Mycket långt","Maximalt"]),d(h,"textures","Texturer",dd.map(w=>"Upp till "+w+" px")),d(h,"shadows","Solskuggor",fd.map(w=>w?w+" px":"Av")),d(h,"plants","Växtlighet",["Gles","Normal","Tät","Mycket tät","Maximal"]),d(h,"reflection","Reflektioner",["Enkla","Himmel","Landskap","Dynamiska","Dynamiska HD"]),d(h,"particles","Hjulsprut och damm",["Av","Lite","Normalt","Mycket"]),d(h,"glow","Ljusglöd",["Av","Diskret","Förstärkt"]),d(h,"post","Efterbehandling",["Av","Kontaktsskuggor","Skuggor och solstrålar","Hög precision"]),x(p,"exterior","Synfält bakom bilen","°",42,78),x(p,"interior","Synfält i bilen","°",42,85),x(p,"hud","Instrumentstorlek"," %",75,150,5),b(p,"edge","Flytta instrumenten till ytterkanterna");function _(){t=n.legacy?n.classic:n.graphics,l.replaceChildren(...(n.legacy?bo.slice(0,3):zh).map((w,T)=>new Option(w,String(T)))),l.value=String(Math.min(t.ceiling,l.options.length-1)),i.value=n.legacy?"legacy":"modern",document.getElementById("video").classList.toggle("legacy",n.legacy);for(const w of Array.from(o.options))w.hidden=n.legacy&&Number(w.value)>2,w.value!=="custom"&&(w.disabled=w.hidden);f.forEach(w=>w()),g()}return i.onchange=()=>{n.legacy=i.value==="legacy",_(),e()},_(),_}const Me=n=>document.getElementById(n),bt=(n,e)=>Me(n).hidden=!e;function mn(n,e,t,i=!1){const r=document.createElement("button");return r.textContent=e,r.onclick=t,r.classList.toggle("active",i),n.append(r),r}function cr(n,e){const t=document.createElement("p");t.textContent=e,n.append(t)}class k_{constructor(e,t,i,r,s,a){this.s=e,this.car=t,this.action=i,this.audio=a;const o=(A,U,N,O,V,W="%",F=1)=>{const $=document.createElement("label"),J=document.createElement("input"),he=document.createElement("output");Object.assign(J,{type:"range",min:O,max:V,step:F,value:e[U]});const Ue=()=>{e[U]=Number(J.value),he.textContent=e[U]+W,t.limit=e.limit,t.turnStrength=e.turnStrength};J.oninput=Ue,J.onchange=r,Ue(),$.append(N,J,he),Me(A).append($)},u=(A,U,N)=>{const O=document.createElement("label"),V=document.createElement("input");V.type="checkbox",V.checked=e[U],V.id=U+"Check",V.onchange=()=>{e[U]=V.checked,U==="brakeReverse"&&h(),U==="naturalJumps"&&(t.naturalJumps=e.naturalJumps),r()},O.append(N,V),Me(A).append(O)},l=(A,U,N,O,V)=>{const W=document.createElement("label"),F=document.createElement("select");for(const[$,J]of N)F.add(new Option(J,$));return F.value=O,F.onchange=()=>{V(F.value),r()},W.append(U,F),Me(A).append(W),W};t.response=e.response;const c=l("driveOptions","Gasrespons",[["soft","Mjuk"],["normal","Normal"],["sport","Sport"]],e.response,A=>t.response=e.response=A);c.querySelector("select").id="responseMode",o("driveOptions","limit","Fartgräns för alla motorer",10,250," km/h",5),o("driveOptions","turnStrength","Styrutslag",50,Oh," %",5),id(e,t,r);for(const[A,U]of[["density","Bebyggelse"],["detail","Vägdetaljer"]])l("driveOptions",U,[["0","Av"],["1","Sällsynt"],["2","Normal"],["3","Tät"]],String(e[A]),N=>e[A]=Number(N));l("driveOptions","Vägräcken",[["0","Av"],["1","Endast broar"],["2","Låg"],["3","Medel"],["4","Hög"]],String(e.guardrails),A=>e.guardrails=Number(A)).querySelector("select").id="guardrails",t.naturalJumps=e.naturalJumps,u("driveOptions","naturalJumps","Naturliga hopp");function h(){t.brakeReverse=e.brakeReverse,bt("brakeHelp",e.brakeReverse)}h(),u("driveOptions","brakeReverse","Backa med bromsen vid stopp"),u("driveOptions","inside","Förarperspektiv"),Ad(e,r),o("xbox","padDead","Dödzon",0,40),o("xbox","padSensitivity","Känslighet",30,180),o("wheelOptions","sensitivity","Känslighet",40,175),o("wheelOptions","range","Virtuellt rattutslag",180,900,"°",30),o("wheelOptions","dead","Dödzon",0,15),u("cameraOptions","dragCamera","Dra för att styra kameran");for(const[A,U]of[["invertX","Horisontell riktning"],["invertY","Vertikal riktning"]]){const N=document.createElement("label"),O=document.createElement("select");O.id=A,O.add(new Option("Normal","normal")),O.add(new Option("Inverterad","inverse")),O.value=e[A]?"inverse":"normal",O.onchange=()=>{e[A]=O.value==="inverse",r()},N.append(U,O),Me("cameraOptions").append(N)}o("cameraOptions","lookSpeed","Känslighet",25,200,"%",5);const p=Me("cameraReturn");p.value=e.autoCenter?"moving":"never",p.onchange=()=>{e.autoCenter=p.value==="moving",r()},u("displayOptions","compass","Visa kompass och plats");const f="weatherOptions",g=l(f,"Väderläge",Object.entries(ns),e.weather,A=>{e.weather=A,x()}),v=mn(Me(f),"Lås aktuellt väder",()=>{const A=Me("weatherNow").dataset.mode;A&&(e.weather=A,g.querySelector("select").value=A,x(),r())}),m=l(f,"Väderväxling",[["0.5","Långsam"],["1","Normal"],["2","Snabb"]],String(e.pace),A=>e.pace=+A),d=document.createElement("details");d.innerHTML="<summary>Väder som får förekomma</summary><p>Klart väder ingår alltid. Snöfall och snöoväder förekommer i kalla landskap.</p>",Me(f).append(d);for(const A of Wu){const U=document.createElement("label"),N=document.createElement("input");N.type="checkbox",N.checked=!e.excluded.includes(A),N.onchange=()=>{e.excluded=e.excluded.filter(O=>O!==A),N.checked||e.excluded.push(A),r()},U.append(ns[A],N),d.append(U)}l(f,"Blixtljus",[["0","Av"],["1","Dämpat"],["2","Fullt"]],String(e.lightning),A=>e.lightning=+A),l(f,"Torkare",[["auto","Automatiska"],["manual","Manuella (T)"]],e.wipers,A=>{e.wipers=A,x()});const b=l(f,"Torkarhastighet",[["4","Intervall"],["1.33","Normal"],["0.86","Snabb"]],String(e.manualPeriod),A=>e.manualPeriod=+A);function x(){b.hidden=e.wipers==="auto",d.hidden=m.hidden=v.hidden=e.weather!=="auto"}x(),u(f,"weatherGrip","Mindre väggrepp vid väta och snö");const _=Me("audioOptions"),w=()=>{_.replaceChildren(),u("audioOptions","mute","Stäng av allt ljud"),o("audioOptions","motor","Motor",0,100),o("audioOptions","ambient","Omgivning",0,100),o("audioOptions","weatherVolume","Väder",0,100),o("audioOptions","wiperVolume","Vindrutetorkare",0,100),o("audioOptions","effects","Däck och signalhorn",0,100),l("audioOptions","Motorljud",[["original","Original"],["follow","Följ motor 1–6"],["fixed","Samma ljud för alla"]],e.soundMode,F=>{e.soundMode=F,W()});const A=l("audioOptions","Ljudprofil",Qs.map((F,$)=>[String($+1),$+1+" · "+F.name]),String(e.voice),F=>e.voice=Number(F)),U=mn(_,"Prova motorljud",()=>{a.previewStart===void 0?a.play():a.stop(),this.refreshPreview()}),N=document.createElement("details");N.id="motorOptions",N.innerHTML="<summary>Avancerat motorljud</summary>",_.append(N),o(N.id,"exhaust","Avgasljud",0,100),o(N.id,"intake","Insug",0,100),u(N.id,"dynamic","Dynamiska effekter");const O=document.createElement("div");O.id="motorFx",N.append(O),u(O.id,"overrun","Motorbroms"),u(O.id,"shifts","Växlingar"),u(O.id,"turbo","Turbo (ljudprofil 4)"),l(O.id,"Avgasknallar",[["off","Av"],["follow","Följ motor (4–6)"],["all","Alla motorer"]],e.pops,F=>{e.pops=F,W()});const V=document.createElement("div");V.id="popOptions",O.append(V),o(V.id,"intensity","Styrka",0,100),o(V.id,"frequency","Frekvens",0,100),mn(_,"Återställ ljud",()=>{a.stop(),Object.assign(e,ha,{weatherVolume:ua.weatherVolume,wiperVolume:ua.wiperVolume}),w(),r()}),this.refreshPreview=()=>{const F=zt(a.previewStart===void 0?"Prova motorljud":"Stoppa");U.textContent!==F&&(U.textContent=F)};function W(){A.hidden=e.soundMode!=="fixed",N.hidden=e.soundMode==="original",O.hidden=!e.dynamic,V.hidden=e.pops==="off",U.disabled=e.mute||!e.motor,U.disabled&&a.stop()}this.syncAudio=W,_.oninput=()=>queueMicrotask(W),_.onchange=W,W()};w(),this.editor=C_(e,r);const T=N_(e,()=>{this.editor.refresh(),s(),r()});this.refreshVideo=()=>{T(),this.editor.refresh()},this.syncCabin=nd(e,r,()=>{T(),s()}),document.querySelectorAll("[data-page]").forEach(A=>A.onclick=()=>this.page(A.dataset.page)),Me("home").onclick=()=>i("home");const C=xl(e.landscapes),L=Object.assign({"./areas/route-canyon.jpg":__,"./areas/route-coast.jpg":x_,"./areas/route-country.jpg":M_,"./areas/route-desert.jpg":S_,"./areas/route-fjord.jpg":y_,"./areas/route-isles.jpg":b_,"./areas/route-marsh.jpg":E_,"./areas/route-pass.jpg":w_,"./areas/route-snow.jpg":T_,"./areas/route-tundra.jpg":A_,"./areas/route-woods.jpg":R_}),M=Mr.map(([A,U])=>{const N=document.createElement("div"),O=document.createElement("label"),V=document.createElement("input");V.type="checkbox",V.value=A,V.checked=C.some($=>$[0]===A),V.onchange=S,O.append(V,U),N.append(O);const W=mn(N,"Starta här",()=>i("area/"+A)),F=document.createElement("img");return F.alt="",F.loading="lazy",F.src=L["./areas/route-"+A+".jpg"],W.prepend(F),W.setAttribute("aria-label","Starta här – "+U),Me("areas").append(N),{input:V,start:W}});function S(){const A=M.filter(U=>U.input.checked).length;for(const{input:U,start:N}of M)U.disabled=A===1&&U.checked,N.disabled=!U.checked;Me("areaHelp").textContent=A===1?"Bara det valda landskapet visas.":A+" landskap längs vägen."}Me("allAreas").onclick=()=>{M.forEach(A=>A.input.checked=!0),S()},S();const P=e.menuState;(!P||!["driving","wheel","video"].includes(P.page)||!P.scroll||typeof P.scroll!="object"||!P.focus||typeof P.focus!="object"||!Array.isArray(P.open))&&(e.menuState={page:"driving",scroll:{},focus:{},open:[]}),this.dialog.addEventListener("scroll",()=>this.remember()),this.dialog.addEventListener("toggle",()=>this.remember(),!0),this.dialog.addEventListener("focusin",()=>this.remember()),this.dialog.addEventListener("pointerdown",()=>this.dialog.querySelectorAll(".padFocus").forEach(A=>A.classList.remove("padFocus"))),this.dialog.oncancel=A=>{A.preventDefault(),this.editor.done()||i("settings")},this.dialog.onclose=()=>{a.stop(),this.binding="",this.step=0,this.signature="?",r()}}refreshPreview;syncAudio;refreshVideo;editor;get before(){return this.editor.before}selected=-1;signature="?";rest=[];steering;pedal;step=0;message="";binding="";held=[];current;last=0;dialog=Me("menu");syncCabin;restoring=!1;items(e){return[...Me(e).querySelectorAll("button,select,input,summary")]}remember(){if(!this.dialog.open||this.restoring||this.dialog.classList.contains("editing"))return;const e=this.s.menuState;e.scroll[e.page]=this.dialog.scrollTop,e.open=[...this.dialog.querySelectorAll("details")].flatMap((i,r)=>i.open?[r]:[]);const t=this.items(e.page).indexOf(document.activeElement);t>=0&&(e.focus[e.page]=t)}open(e=this.s.menuState.page){this.restoring=!0,this.dialog.querySelectorAll("details").forEach((t,i)=>t.open=this.s.menuState.open.includes(i)),this.syncCabin(),this.dialog.showModal(),Me("insideCheck").checked=this.s.inside,Me("muteCheck").checked=this.s.mute,this.page(e)}page(e){this.remember();const t=this.s.menuState;t.page=e,this.restoring=!0,e!=="video"&&this.audio.stop(),this.syncAudio();for(const s of["driving","wheel","video"])bt(s,s===e);document.querySelectorAll("[data-page]").forEach(s=>s.classList.toggle("active",e===s.dataset.page));const i=Me("profiles");i.replaceChildren(),Fh.forEach((s,a)=>{const o=mn(i,String(a+1),()=>{this.car.choose(a+1),this.page("driving")},a+1===this.car.profile),u=document.createElement("small");u.textContent=s+" km/h",o.append(u)}),this.binding="",this.signature="?",this.dialog.scrollTop=t.scroll[e]||0;const r=this.items(e)[t.focus[e]];r?.getClientRects().length&&r.focus({preventScroll:!0}),this.restoring=!1}update(e){if(!this.dialog.open||Me("wheel").hidden)return;const t=e.find(o=>o.index===this.selected)??e.find(o=>o.id===this.s.pad?.id)??e[0];this.current=t;const i=e.map(o=>o.index+o.id).join()+":"+t?.index;if(i!==this.signature){this.signature=i,this.step=0,this.binding="";const o=Me("diagnostic");o.replaceChildren(),cr(o,(window.isSecureContext?"Säker anslutning":"HTTP på lokalt nätverk")+" · "+(typeof navigator.getGamepads=="function"?"Gamepad API finns":"Gamepad API saknas")),t?(this.selected=t.index,this.held=t.buttons.map(l=>l.pressed),cr(o,t.id+" · "+t.axes.length+" axlar · "+t.buttons.length+" knappar")):cr(o,"Anslut ratten, tryck på en rattknapp och vrid lite. Om inget syns, kontrollera drivrutinen och prova en säker anslutning. Tangentbordet fungerar ändå.");const u=Me("devices");u.replaceChildren(),e.length>1&&e.forEach(l=>mn(u,"Enhet "+(l.index+1),()=>this.selected=l.index,l.index===t.index)),bt("setup",!!t),this.wizard()}if(!t)return;const r=t.buttons.findIndex((o,u)=>o.pressed&&!this.held[u]);if(this.held=t.buttons.map(o=>o.pressed),this.binding&&r>=0&&this.s.pad){const o=this.s.pad.buttons;for(const[u,l]of Object.entries(o))l===r&&delete o[u];o[this.binding]=r,this.binding="",this.wizard()}if(performance.now()-this.last<70)return;this.last=performance.now();const s=Me("raw");s.replaceChildren(),t.axes.forEach((o,u)=>{const l=document.createElement("span");l.textContent="Axel "+u+"   "+o.toFixed(3),l.style.setProperty("--pos",(o+1)*50+"%"),s.append(l)});const a=document.createElement("div");a.textContent="Aktiva knappar  "+(this.held.flatMap((o,u)=>o?[u]:[]).join(", ")||"—"),s.append(a)}advance(){const e=this.current;if(e){if(this.message="Ingen tydlig rörelse. Håll kvar i ändläget och prova igen.",this.step===1&&(this.rest=Zu(e)),this.step===2){const t=rc(e,this.rest,!0);if(!t){this.wizard();return}this.steering={n:t.n,lo:t.value,hi:t.rest,rest:t.rest}}if(this.step===3){const t=this.steering,i=Tl(e,t.n);if((i-t.rest)*(t.lo-t.rest)>-.04){this.wizard();return}t.hi=i}if(this.step===4||this.step===5){const t=rc(e,this.rest);if(!t||t.n===this.steering.n){this.wizard();return}const i={n:t.n,lo:t.rest,hi:t.value,rest:t.rest};if(this.step===4)this.pedal=i;else{const r=this.pedal;if(r.n===i.n&&(r.hi-r.rest)*(i.hi-i.rest)>=0){this.wizard();return}this.s.pad={id:e.id,steer:this.steering,gas:r,brake:i,buttons:this.s.pad?.id===e.id?this.s.pad.buttons:{}}}}this.message="",this.step=(this.step+1)%6,this.wizard()}}wizard(){const e=Me("wizard"),t=Me("bindings");if(e.replaceChildren(),t.replaceChildren(),!this.current)return;const i=this.s.pad?.id===this.current.id?this.s.pad:void 0,r=["","Centrera ratten och släpp alla pedaler.","Vrid ratten helt åt vänster.","Vrid ratten helt åt höger.","Centrera ratten och tryck ned endast gaspedalen helt.","Släpp gasen och tryck ned endast bromsen helt."];if(this.step)cr(e,this.step+" / 5 · "+r[this.step]+" Håll kvar och välj Spara."),this.message&&cr(e,this.message),mn(e,"Spara",()=>this.advance()).classList.add("primary"),mn(e,"Avbryt",()=>{this.step=0,this.message="",this.wizard()});else if(cr(e,i?"Ratten är kalibrerad. Välj en funktion och tryck sedan på en rattknapp eller lägg i växeln från neutralläget. Välj samma funktion igen för att avbryta.":"Kalibrera en gång för att kunna köra med ratten."),mn(e,i?"Kalibrera om":"Kalibrera",()=>{this.binding="",this.advance()}).classList.add("primary"),i){mn(e,"Rensa knappar",()=>{i.buttons={},this.binding="",this.wizard()});for(const[s,a]of Object.entries(wl)){const o=this.binding===s?"…":i.buttons[s]===void 0?"–":i.buttons[s];mn(t,a+" · "+o,()=>{this.binding=this.binding===s?"":s,this.wizard()},this.binding===s)}}}}function Cu(n,e){return Math.abs(n)>=Mt*.25?Math.sign(n):Math.abs(n)>Mt*.18&&Math.sign(n)===e?e:0}const ui=1.5;function F_(n,e,t,i,r){const s=Jh(n,e,t);if(!i&&!r)return s;for(let a=Math.min(i,0)-1;a<=Math.max(i,0)+1;a++)for(let o=Math.min(r,0)-1;o<=Math.max(r,0)+1;o++)(Math.abs(a)>1||Math.abs(o)>1)&&s.set(n+a+","+(e+o),ui);return new Map([...s].sort((a,o)=>a[1]-o[1]))}function O_(n,e,t,i,r,s){const a=Math.abs(r)>=25?.4*Math.sign(r):0,o=Math.sin(s)*a,u=-Math.cos(s)*a,l=Array.from(n,([c,h])=>{const[p,f]=c.split(",").map(Number),g=h<ui?0:h===ui?1:2,v=e.get(c)?.close===h<=ui;return{key:c,d:h,score:g*30+(v?12:0)+h-(p-t)*o-(f-i)*u}});return new Map(l.sort((c,h)=>c.score-h.score).map(({key:c,d:h})=>[c,h]))}function B_(n,e){if(!e.size)return!1;for(const[t,i]of n){if(i>=ui)break;if(!e.get(t)?.close)return!1}return!0}function z_(n){return new Worker("/onroad/assets/worker-B1sGSNps.js",{type:"module",name:n?.name})}class Pu{constructor(e,t=[],i=2,r=2,s=2){this.layer=e,this.guardrails=s,this.worker.postMessage({landscapes:t,density:i,detail:r}),this.worker.onmessage=({data:a})=>{this.queued=a,this.busy=!1},this.worker.onerror=()=>{throw Error("Kunde inte skapa landskapet. Ladda om sidan.")}}worker=new z_;chunks=new Map;waiting=new Map;dx=0;dz=0;current="";busy=!1;ox=0;oz=0;radius=4;plants=1;nearby=[];use(e){if(e!==this.layer){for(const t of this.chunks.values())t.dispose();this.chunks.clear(),this.waiting.clear(),this.nearby=[],this.current="",this.layer=e}}get ready(){return B_(this.waiting,this.chunks)}queued;onTile;consume(){const e=this.queued;if(this.queued=void 0,e){const t=e.i+","+e.j,i=this.waiting.get(t);if(i!==void 0){const r=new this.layer.Chunk(e,i<=ui,this.plants,this.guardrails),s=this.chunks.get(t);if(s){const a=new Set(s.blocks);this.nearby=this.nearby.filter(o=>!a.has(o)),s.dispose()}this.chunks.set(t,r),r.group.position.set(e.i*Mt-this.ox,0,e.j*Mt-this.oz),this.layer.scene.add(r.group),r.close&&this.nearby.push(...r.blocks),this.waiting.delete(t),this.onTile?.(t)}}this.next()}next(){if(!this.busy&&!this.queued&&this.waiting.size){const e=this.waiting.keys().next().value,t=this.chunks.get(e);if(t){this.queued=t.d;return}this.busy=!0,this.worker.postMessage(e.split(",").map(Number))}}local=[];prior;count=0;cx=1/0;cz=1/0;refresh(e,t){this.prior===this.nearby&&this.count===this.nearby.length&&Math.abs(e-this.cx)<24&&Math.abs(t-this.cz)<24||(this.prior=this.nearby,this.count=this.nearby.length,this.cx=e,this.cz=t,this.local=this.nearby.filter(i=>Math.abs(e-i.x)<44&&Math.abs(t-i.z)<44))}blocked=(e,t,i)=>(this.refresh(e.x,e.z),qv(this.local,e,t,i));overlaps(e,t,i){return this.refresh(e,i),this.local.some(r=>gu(r,e,t,i,0))}cameraHit(e,t,i){this.refresh(e,i);const{u:r,v:s}=Ut(e,i),a=Math.round(r/1280)*1280;return Math.abs(r-a)<5&&Ou(a,s)&&t-gn(r,s)>4.4?!0:this.local.some(o=>gu(o,e,t,i,.45))}update(e,t,i=0,r=0){this.consume();const{u:s,v:a}=Ut(e,t),o=Li(s),u=Li(a);this.dx=Cu(s-o*Mt,this.dx),this.dz=Cu(a-u*Mt,this.dz);const l=[o,u,this.dx,this.dz,this.radius,this.plants].join(",");if(this.current!==l){this.current=l,this.ox=o*Mt,this.oz=u*Mt,this.nearby=[],this.waiting=F_(o,u,this.radius,this.dx,this.dz);for(const[c,h]of this.chunks){const p=this.waiting.get(c);p===void 0?(h.dispose(),this.chunks.delete(c)):(h.close===p<=ui&&h.plants===this.plants&&this.waiting.delete(c),h.group.position.set(h.d.i*Mt-this.ox,0,h.d.j*Mt-this.oz),h.close&&p<=ui&&this.nearby.push(...h.blocks))}this.waiting=O_(this.waiting,this.chunks,o,u,i,r),this.next()}}}const mo=["Manuell","Enbart pixeltak","Automatisk grafik"],go=[{id:"country",v:180,speed:30,weather:"clear",inside:!1},{id:"woods",v:-3e3,speed:90,weather:"heavy",inside:!0},{id:"bridge",v:-5910,speed:150,weather:"heavy",inside:!1},{id:"pass-tunnel",v:-7400,speed:250,weather:"snow",inside:!0},{id:"town",v:-30730,speed:30,weather:"clear",inside:!1}];function V_(n){const e=[...n].sort((i,r)=>i-r),t=i=>e[Math.ceil(i*e.length)-1]??0;return{frames:n.length,fps:1e3*n.length/(n.reduce((i,r)=>i+r,0)||1),p95:t(.95),p99:t(.99),max:t(1)}}function H_(n){document.getElementById("runBench").onclick=()=>{const e=new URL(location.href),t=n.legacy?n.classic:n.graphics;e.search=new URLSearchParams({test:"1",benchmark:"1",style:n.legacy?"legacy":"modern",quality:String(n.legacy?n.classicQuality:n.quality),target:String(t.target),lang:n.language}).toString(),window.open(e,"_blank","noopener")}}class G_{constructor(e,t){this.s=e,e.legacy=t.get("style")==="legacy";const i=Number(t.get("quality")??1);Number.isInteger(i)&&i>=0&&i<=(e.legacy?2:4)&&(e.legacy?(e.classicQuality=i,Object.assign(e.classic,Aa(i))):(e.quality=i,Object.assign(e.graphics,Ta(i))));const r=e.legacy?e.classic:e.graphics;t.has("target")&&(r.target=t.get("target")==="30"?30:60),r.adaptive=!1,e.mute=!0,this.panel.id="bench";const s=document.createElement("button");s.textContent=zt("Avsluta test"),s.onclick=()=>{this.finish(),s.hidden=!0},this.download.textContent=zt("Hämta mätdata"),this.download.onclick=()=>{const a=document.createElement("a"),o=URL.createObjectURL(new Blob([JSON.stringify({style:e.legacy?"legacy":"modern",target:r.target,quality:e.legacy?e.classicQuality:e.quality,viewport:[innerWidth,innerHeight,devicePixelRatio],device:document.getElementById("gpuInfo")?.textContent,columns:["time","ms","calls","triangles","geometries","textures","heapBytes","width","height"],rows:this.rows,events:this.events})],{type:"application/json"}));a.href=o,a.download="erik-graphics.json",a.click(),setTimeout(()=>URL.revokeObjectURL(o),2e3)},this.download.disabled=!0,this.panel.append(this.status,this.result,s,this.download),document.body.append(this.panel)}mode=0;route=0;time=0;elapsed=0;previous=0;times=[];samples=[];events=[];rows=[];panel=document.createElement("aside");status=document.createElement("div");result=document.createElement("div");download=document.createElement("button");duration=40;done=!1;get current(){return go[this.route]}start(e){const t=this.current;return this.s.weather=t.weather,this.s.inside=t.inside,e.choose(6),this.place(e),this.previous=this.elapsed=this.time=0,this.event("route",t.id),new Xu({mode:t.weather,seed:123,remaining:300,wet:t.weather==="clear"?0:1})}place(e){const t=this.current,i=t.v-this.time*t.speed/3.6,r=vt(1.7,i),s=vt(1.7,i-1);e.place({...r,heading:Math.atan2(s.x-r.x,r.z-s.z)}),e.speed=t.speed/3.6}interrupt(){this.previous=0}event(e,t){this.done||this.events.push([performance.now(),this.mode,this.route,e,t])}record(e,t,i){if(this.done)return!1;const r=this.previous?e-this.previous:0;if(this.previous=e,this.elapsed+=r/1e3,this.time+=Math.min(.25,r/1e3),r>0&&this.elapsed>=3){const a=performance.memory;this.samples.push([e,r,t.render.calls,t.render.triangles,t.memory.geometries,t.memory.textures,a?.usedJSHeapSize??0,i.width,i.height]),this.times.push(r)}const s=[zt(mo[this.mode]),this.route+1+" / "+go.length,Math.floor(this.time)+" s"].join(" · ");if(this.status.textContent!==s&&(this.status.textContent=s),this.time<this.duration)return!1;if(this.collect(),++this.route===go.length){if(this.route=0,++this.mode===mo.length)return this.finish(),!1;const a=this.s.legacy?this.s.classic:this.s.graphics;a.adaptive=this.mode===2}return!0}collect(){const e=V_(this.times);this.rows.push({mode:this.mode,route:this.current,...e,samples:this.samples}),this.result.append(document.createTextNode([zt(mo[this.mode]),this.route+1,e.fps.toFixed(1)+" fps","P95 "+e.p95.toFixed(1),"P99 "+e.p99.toFixed(1),"max "+e.max.toFixed(1)+" ms"].join(" · ")+`
`)),this.times=[],this.samples=[],this.download.disabled=!1}finish(){!this.done&&this.times.length&&this.collect(),this.done=!0,this.status.textContent=zt("Grafiktest"),this.panel.querySelector("button").hidden=!0}}class W_{geom=new op;u={phase:{value:new B},velocity:{value:new B},snow:{value:0},time:{value:0}};particles;bolt=new bh(new xt,new Vl({transparent:!0,depthWrite:!1,fog:!1}));strike=-1;drift=new B;last=0;constructor(){const e=new Bi;this.geom.index=e.index,this.geom.setAttribute("position",e.attributes.position);const t=new Float32Array(12e3*3);for(let r=0;r<t.length;r++)t[r]=at(r,384);this.geom.setAttribute("seed",new pl(t,3));const i=new Ln({uniforms:this.u,transparent:!0,depthWrite:!1,side:xn,vertexShader:`
      attribute vec3 seed;
      uniform vec3 phase,velocity;
      uniform float snow,time;
      varying vec2 uvDrop;
      varying float opacity;
      void main(){
        vec3 span=vec3(31.,14.,31.);
        vec3 p=mod(seed*span-phase,span)-span*.5;
        p.x+=snow*sin(time*1.6+seed.z*90.)*.48;
        float d=length(p);
        vec3 dir=mat3(viewMatrix)*velocity;
        vec2 axis=normalize(dir.xy+vec2(.0001));
        vec3 eye=mat3(viewMatrix)*p;
        float width=mix(.013,.053,snow)*(.64+seed.y);
        float size=max(width,-eye.z*.0036);
        float len=mix(min(.59,(.014*length(dir.xy)+.045)*(.66+seed.z*.65)),size,snow);
        eye.xy+=axis*position.y*len+vec2(axis.y,-axis.x)*position.x*size;
        gl_Position=projectionMatrix*vec4(eye,1.);
        uvDrop=position.xy*2.;
        opacity=(width/size)*smoothstep(1.7,3.8,d)*(1.-smoothstep(10.,15.,d))*(.16+seed.x*.28+.42*snow);
      }`,fragmentShader:`
      varying vec2 uvDrop;
      varying float opacity;
      uniform float snow;
      void main(){
        float fade=1.-smoothstep(.15,1.,dot(uvDrop,uvDrop));
        gl_FragColor=vec4(mix(vec3(.64,.76,.88),vec3(.99),snow),fade*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.particles=new Vt(this.geom,i),this.particles.frustumCulled=!1,this.particles.renderOrder=5,this.bolt.frustumCulled=!1,this.bolt.renderOrder=4}update(e,t,i,r,s,a,o){this.particles.parent!==e&&e.add(this.particles,this.bolt),this.particles.visible=i.rain>.01;const u=Math.min(.12,i.time-this.last);if(this.last=i.time,this.particles.visible){this.geom.instanceCount=Math.floor([2350,5500,8900,12e3][s]*i.rain);const l=this.u,c=r.speed;l.snow.value=i.snow,l.time.value=i.time;const h=l.velocity.value.set(i.wind*5,-13+11.4*i.snow,i.wind*1.1);this.drift.addScaledVector(h,u),h.x-=Math.sin(r.heading)*c,h.z+=Math.cos(r.heading)*c,l.phase.value.copy(t.position).sub(this.drift),l.phase.value.x+=a,l.phase.value.z+=o}if(this.bolt.visible=i.flash>.018,!!this.bolt.visible){if(this.strike!==i.strike){this.strike=i.strike;const l=[];let c=0;for(let h=0;h<24;h++){const p=c+(at(h,i.strike)-.5)*15,f=115-h*5;l.push(c,f,0,p,f-5,0),h%5===1&&l.push(c,f,0,c+12,f-8,0,c+12,f-8,0,c+9,f-14,0),c=p}this.bolt.geometry.dispose(),this.bolt.geometry=new xt,this.bolt.geometry.setAttribute("position",new Qe(l,3)),this.bolt.position.set(0,0,-305).applyQuaternion(t.quaternion),this.bolt.position.y=0,this.bolt.position.add(t.position),this.bolt.quaternion.copy(t.quaternion)}this.bolt.material.opacity=Math.min(1,i.flash*2.7),this.bolt.material.color.setRGB(3,3.5,5)}}}function X_(n,e,t){const i=n.createGain();i.gain.value=0,i.connect(e);function r(M,S="lowpass"){const P=n.createGain(),A=n.createBiquadFilter();return A.type=S,A.Q.value=.8,P.gain.value=0,M.connect(A).connect(P).connect(i),M.start(),{gain:P.gain,cut:A.frequency}}function s(M="sine"){const S=n.createOscillator();return S.type=M,{...r(S),pitch:S.frequency}}function a(M){const S=n.createBufferSource();return S.loop=!0,S.buffer=t,S.playbackRate.value=M,r(S,"bandpass")}const o=Qs.map(M=>{const S=n.createOscillator();return S.setPeriodicWave(n.createPeriodicWave(new Float32Array(5),new Float32Array([0,...M.harmonics]),{disableNormalization:!0})),{...r(S),pitch:S.frequency}}),u=s("sawtooth"),l=s("triangle"),c=s(),h=a(1.06),p=s(),f=a(.88),g=a(1.19),v=a(.7),m=a(1.33),d=new ld;let b=0,x="",_=0;function w(M){d.reset(),b=0,_=0;for(const S of[h.gain,p.gain])S.cancelScheduledValues(M),S.setTargetAtTime(0,M,.004);m.gain.setTargetAtTime(0,M,.012)}function T(M,S,P,A,U,N){const O=qu(P,S),V=[O,S.profile,S.reverse,P.dynamic,P.pops,P.intensity,P.frequency,P.exhaust,P.motor,P.mute].join("/");x!==V&&(w(M),x=V);const W=(it,D,Ze=.055)=>it.setTargetAtTime(D,M,Ze),F=A?0:Math.cos(U),$=A?.76:Ie((7/Math.max(N,4))**.55,.5,1.18),J=[0,.97,.8,.76,.76,.9,.92][O];if(W(i.gain,O&&!P.mute?P.motor*.01*$*J:0,P.motor&&O?.08:.025),!O||!P.motor||P.mute)return;const he=Qs[O-1],Ue=S.rpm,ae=Ie((Ue-780)/2100),ie=Ie(.65*S.load+.35*S.throttle+S.slope*1.35),Pe=Ue*he.cyl/120*(1+.006*Math.sin(M*13)+.003*Math.sin(M*21)),Y=P.exhaust*.01*(A?.64:.88+.18*F),Z=P.intake*.01*(A?1.12:1-.26*F);b&&b!==S.gear&&(d.reset(),P.dynamic&&P.shifts&&(_=M+.13)),b=S.gear;const ue=M<_&&P.dynamic&&P.shifts,ve=P.dynamic&&P.overrun&&!S.reverse&&S.speed>2?(1-S.throttle)*ae:0,Ae=(.18+.28*ie+.085*ae)*(ue?.65:1);for(const[it,D]of o.entries())W(D.pitch,Pe*Qs[it].cyl/he.cyl,.032),W(D.cut,(A?470:830)+ie*1250),W(D.gain,it===O-1?Ae:0,.085);W(u.pitch,Pe,.034),W(u.cut,he.cutoff*(.65+1.4*ie+.45*ae)),W(u.gain,Y*(Ae*(.25+he.bass)+.14*ve)),W(l.pitch,Pe*(O===6?.25:.5),.035),W(l.cut,240),W(l.gain,Y*he.bass*(.22+.66*ie+.21*ae)*(O===6?1+.13*Math.sin(M*26):1)),W(f.cut,340+1450*ae+520*ie),W(f.gain,Z*he.air*(.025+.32*ie),.026),W(g.cut,1350+2100*ae),W(g.gain,.014+.039*ae),W(c.pitch,630+ae*1560,.15),W(c.cut,3200),W(c.gain,O===4&&P.dynamic&&P.turbo?.024*ie*ae:0,.12),W(v.cut,270+ae*430),W(v.gain,Y*.26*ve),W(m.cut,ue?830:410),W(m.gain,ue?.18:0,.025);const Be=d.sample(M,S,P);for(let it=0,D=M+.024;it<Be;it++,D+=.09+Math.random()*.065){const Ze=Y*P.intensity*.01*(.68+Math.random()*.32)/(1+it*.36);h.cut.setValueAtTime(670+Math.random()*1010,D),p.cut.setValueAtTime(350,D),p.pitch.setValueAtTime(98+Math.random()*45,D),p.pitch.exponentialRampToValueAtTime(50,D+.068);for(const[Le,ke]of[[p.gain,.63],[h.gain,1.55]])Le.setValueAtTime(0,D),Le.linearRampToValueAtTime(Ze*ke,D+.004),Le.exponentialRampToValueAtTime(1e-5,D+.078)}}function C(M){w(M),i.gain.setTargetAtTime(0,M,.012);for(const S of[...o,u,l,c,f,g,v])S.gain.setTargetAtTime(0,M,.018)}function L(){d.reset(),b=0}return{update:T,silence:C,hold:L}}class q_{ctx;master;tones=[];levels=[];nextBird=0;voice;quiet=!0;holding=!1;previewStart;hold(){this.holding=!0}stop(){this.holding=!1,this.previewStart=void 0;const e=this.ctx?.currentTime??0;this.silence(e)}silence(e){if(!(this.quiet||!this.master)){this.quiet=!0,this.voice?.silence(e),this.master.gain.setTargetAtTime(0,e,.012);for(const t of this.levels)t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(0,e,.012)}}play(){this.wake(),this.stop(),this.previewStart=this.ctx?.currentTime}wake(){window.AudioContext&&(this.ctx||(this.ctx=new AudioContext,this.init(this.ctx),this.ctx.onstatechange=()=>{this.ctx?.state!=="running"&&this.stop()}),this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{}))}init(e){const t=this.master=e.createGain();t.gain.value=0;const i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=12,i.ratio.value=8,t.connect(i).connect(e.destination);const r=()=>{const h=e.createGain();return h.gain.value=0,h.connect(t),this.levels.push(h),h},s=r(),a=r(),o=r();for(const[h,p]of[30,60,90,120,150,210,345,434,1900].entries()){const f=e.createOscillator(),g=e.createGain();f.type=h===0||h===6?"triangle":"sine",g.gain.value=[.36,.41,.22,.11,.08,.048,.29,.26,.18][h],f.frequency.value=p,f.connect(g).connect(h<6?s:h<8?a:o),f.start(),this.tones.push(f)}const u=e.sampleRate*5,l=e.createBuffer(1,u,e.sampleRate),c=l.getChannelData(0);for(let h=0;h<u;h++)c[h]=at(h,29)*2-1;this.voice=X_(e,t,l);for(const[h,p]of[480,162,1650,4200,89,760,3100,730,250,4600,94,410,146].entries()){const f=e.createBufferSource(),g=e.createBiquadFilter();f.buffer=l,f.loop=!0,f.playbackRate.value=.75+h*.13,g.type="bandpass",g.frequency.value=p,g.Q.value=h===4?2:.64,f.connect(g).connect(r()),f.start()}}motor(e,t,i,r=0,s=7){const a=t.rpm/30*(1+.004*Math.sin(13*e));for(let l=0;l<6;l++)this.tones[l].frequency.setTargetAtTime(a*[1,2,3,4,5,7][l],e,.032);const o=Ye(.2,18,Math.abs(t.speed)),u=i.motor/100*(.195+.26*t.load+.105*o)*(i.inside?.78:1);this.levels[0].gain.setTargetAtTime(i.soundMode==="original"?u:0,e,i.motor?.13:.018),this.voice.update(e,t,i,i.inside,r,s)}update(e,t,i,r,s,a,o=0,u=7,l){const c=this.ctx;if(!c||c.state!=="running")return;const h=c.currentTime,p=Math.abs(e.speed),f=Ye(.2,18,p);this.previewStart!==void 0&&(!r||t.mute||h-this.previewStart>=8)&&this.stop();const g=this.previewStart!==void 0;if(t.mute||r&&!g){this.holding=!1,this.silence(h);return}this.quiet&&(this.master.gain.setTargetAtTime(.46,h,.09),this.quiet=!1);const m=(x,_,w=.13)=>this.levels[x].gain.setTargetAtTime(_,h,w);if(this.previewStart!==void 0){this.motor(h,od(h-this.previewStart,e.profile),t);return}this.holding&&(this.voice.hold(),this.holding=!1),this.motor(h,e,t,o,u);const d=t.ambient/100,b=t.effects/100;if(m(1,i?.46*b:0,.043),m(3,(.034+.295*f*Ie(p/27))*d),m(4,.59*f*b),m(5,(e.kind==="gravel"?.47:.054)*Ye(0,8,p)*b*(.71+.28*Math.sin(h*23))),m(6,(e.kind==="grass"?.19:.016)*f*b),m(7,Ie(Math.abs(e.roll)*6+Math.abs(e.pitch)*4+(e.kind!=="road"?.46:.02))*f*b),m(8,(.03+.13*a+.04*s)*d),l){const x=t.weatherVolume/100,_=l.rain*(1-.86*l.snow),w=t.inside,T=l.front.moving?Math.abs(Math.sin(l.front.phase*2*Math.PI)):0,C=t.wiperVolume/100*(w?1:.52);m(9,x*_*(w?.19:.37)),m(10,x*_*(w?.49:.21)*(.68+.65*at(Math.floor(h*27),54)),.024),m(11,x*l.wind*l.exposure*(w?.27:.49)),m(12,x*l.wet*f*.31),m(13,x*l.rumble*(w?1.9:2.5)*(.87+.25*Math.sin(h*21)),.055),m(14,C*(T*.19+(l.rear.moving?.045:0)),.038),m(15,C*(l.front.moving?.28*(1-T):0),.028)}if(h>this.nextBird&&p<9&&s>.25&&!r&&(!l||l.fall<.15)){this.nextBird=h+4+at(Math.floor(h),73)*9;const x=this.levels[2].gain,_=this.tones[8].frequency;for(let w=0;w<3;w++){const T=h+.12+w*.23;x.setValueAtTime(0,T),x.linearRampToValueAtTime(.089*d,T+.048),x.linearRampToValueAtTime(0,T+.16),_.setValueAtTime(1760+150*w,T),_.linearRampToValueAtTime(2660-130*w,T+.12)}}}}const Hn=Me("view");function La(n){Me("status").textContent=n,bt("loading",!0)}window.addEventListener("error",n=>La(n.message));Hn.addEventListener("webglcontextlost",()=>La("Grafiken pausades. Ladda om sidan för att fortsätta."));async function j_(){const n=new wd,e=new v_;Rd();let t="";cc(Me("savingChoice"),I=>t=I);const i=new URLSearchParams(location.search),r=i.has("test");if(r&&e.setEnabled(!1,!1),!r&&!vl()){const I=Me("savingChoice");await new Promise(ee=>{I.onclose=()=>ee(),I.showModal(),n.first(I)}),I.returnValue&&!e.setEnabled(I.returnValue==="yes")&&(e.setEnabled(!1,!1),alert(zt("Webbläsaren kunde inte spara ditt val. Du spelar utan att spara.")))}const s=await e.load(),a=s?.settings??structuredClone(fr),o=L_(matchMedia("(pointer:coarse)").matches,matchMedia("(any-hover:hover)").matches,Math.min(screen.width,screen.height));s||(Ru(a.graphics,o,!1),Ru(a.classic,o,!0)),cc(Me("driving"),I=>{a.language=I,ae()});const u=r&&i.has("benchmark");a.language=Qu(u&&i.get("lang")||t||a.language);const l=u?new G_(a,i):void 0;H_(a),vo(a.landscapes);const c=new f_(s?.pose);s&&c.choose(s.profile);let h=l?.start(c)??new Xu(s?.weatherState);const p=new W_,f=new q_,g=new Sd(a,k);let v=!1,m=!1,d=!1,b=0,x=0,_=c.heading,w=1,T=c.pitch,C=c.roll,L=performance.now(),M=0,S=L,P=0,A=0;const U=new ln(54,1,.065,3800),N=new U_,O=new I_,V=new a_;let W=a.legacy,F=W?a.classic:a.graphics;const $=I=>Zl(I?()=>import("./legacy-JBTrxyCD.js"):()=>import("./modern-Q-ZgfJI7.js"),__vite__mapDeps([2,1]));let J=!1,he=0,Ue=()=>{};location.pathname.startsWith("/onroad/ratt")&&console.info("Rattprov",window.isSecureContext,typeof navigator.getGamepads);const ae=()=>e.save({weatherState:h.save(),worldVersion:2,seed:_l,settings:a,profile:c.profile,pose:c.savePose}),ie=new k_(a,c,k,ae,()=>Ue(),f),Pe=(I="")=>{Me("savingStatus").textContent=e.enabled?"Lokal sparning är på":"Lokal sparning är av",Me("toggleSaving").textContent=e.enabled?"Stäng av sparning":"Aktivera och ladda sparat spel",Me("savingMessage").textContent=I};Pe(),Me("toggleSaving").onclick=async()=>{if(e.enabled){const I=e.setEnabled(!1);Pe(I?"Tidigare sparningar finns kvar.":"Sparning avstängd för den här sessionen.")}else await pa("Spelet startar om och laddar din tidigare sparning om den finns. Den här körningen försvinner. Fortsätta?")&&(e.setEnabled(!0)?(e.setEnabled(!1,!1),location.reload()):(e.setEnabled(!1,!1),Pe("Webbläsaren kunde inte spara valet.")))},Me("eraseSave").onclick=async()=>{if(!await pa("Radera spelets sparade position, väder och inställningar i den här webbläsaren? Sparning stängs av. Det går inte att ångra."))return;const I=Me("toggleSaving"),ee=Me("eraseSave");I.disabled=ee.disabled=!0;const de=e.erase();Pe("Raderar…"),Pe(await de?"Sparade uppgifter raderade.":"Kunde inte bekräfta raderingen. Stäng andra spelflikar och försök igen."),I.disabled=ee.disabled=!1},addEventListener("storage",I=>{(I.key===null||I.key==="erik-saving")&&vl()!=="yes"&&(e.setEnabled(!1,!1),Pe())});const Y=()=>d&&!J&&!v&&!ie.dialog.open&&!m&&!document.hidden,Z=s_(a,ae,Y),ue=n_(Hn,a,Y),{look:ve}=ue;l&&(Me("savingPanel").hidden=!0);const Ae=l?void 0:Cd(a,c,I=>{Re(),c.place(I),_=c.heading,ue.center(),v=!1,d=!1,ie.dialog.close(),bt("loading",!0)});location.pathname.startsWith("/onroad/ratt")&&ie.open("wheel");const Be=Hn.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Be){La("WebGL 2 behövs för körningen. Kontrollera grafikaccelerationen i webbläsaren. Rattprovet finns på /ratt."),ie.dialog.open&&setInterval(()=>ie.update(Eo()),60);return}const it=Be.getExtension("WEBGL_debug_renderer_info"),D=String(Be.getParameter(it?it.UNMASKED_RENDERER_WEBGL:Be.RENDERER)),Ze=gd(D),Le=()=>a.renderMode==="light"||a.renderMode==="auto"&&Ze,ke=()=>W?a.classic:a.graphics;function ye(I,ee=!1){const de=I?a.classic:a.graphics;return N.configure(de,I,o,Le(),ee),vd(N.effective(de),Le())}let et=0;function be(){return Le()?"Lätt":N.active?N.label:Me("quality").selectedOptions[0]?.textContent??""}function Ve(){const I=Le();Me("activeTier").textContent=["Aktiv profil",be(),et?et+" / "+F.target+" fps":"Mäter"].join(" · "),Me("modeReason").textContent=I?Ze&&a.renderMode==="auto"?"Mjukvarugrafik begränsar kvaliteten":"Lätt läge ersätter grafikprofilen":N.active?["Automatisk grafik",N.reason].join(" · "):F.auto?"Automatisk upplösning":"Manuell",Me("lockGraphics").disabled=I||J,Me("reviewGraphics").disabled=I||J}F=ye(W);let nt=!0,ht=!1;const R=new Xv({canvas:Hn,context:Be,antialias:!0});l&&(R.info.autoReset=!1),R.shadowMap.type=th,R.toneMapping=nh,R.toneMappingExposure=.89;let y=await $(W);await y.prepare(F);let G=[a.density,a.detail,a.guardrails].join(),j=new Pu(y,a.landscapes,a.density,a.detail,a.guardrails);l&&(j.onTile=I=>l.event("tile",I));function Q(){j.worker.terminate();for(const I of j.chunks.values())I.dispose();G=[a.density,a.detail,a.guardrails].join(),j=new Pu(y,a.landscapes,a.density,a.detail,a.guardrails),d=!1,bt("loading",!0),Re(),xe()}const K=Math.min(Be.getParameter(Be.MAX_RENDERBUFFER_SIZE),Be.getParameter(Be.MAX_TEXTURE_SIZE),8192),Te=()=>innerWidth*innerHeight*devicePixelRatio**2;let oe=devicePixelRatio;function Ee(){oe=devicePixelRatio,nt=!0,ht=!1;const I=Le();let ee=N.scale(Te());l?.mode===1&&(ee=Math.min(ee,100*Math.sqrt(N.budget/Te())));const{w:de,h:He}=_d(innerWidth,innerHeight,devicePixelRatio,ee,K,I);l?.event("graphics",[be(),N.reason,de,He]),document.body.classList.toggle("lightRender",I),Me("gpuInfo").textContent=(I?"Lätt läge · reducerad grafik · ":"")+"WebGL · "+D,bt("gpuAdvice",Ze),(Hn.width!==de||Hn.height!==He)&&R.setSize(de,He,!1),Me("actualSize").textContent="3D-vy "+de+" × "+He+" pixlar · "+Math.round(100*de/innerWidth/devicePixelRatio)+" %",Ve(),U.aspect=innerWidth/innerHeight,U.updateProjectionMatrix()}function xe(I=!1){F=ye(W,I),O.reset(),Ee(),c.legacy=W,j.radius=pd[F.distance],j.plants=W?0:F.plants,y.apply(R,F),Me("hud").classList.toggle("edge",F.edge),Me("hud").style.setProperty("--size",String(F.hud/100)),bt("fps",F.fps)}async function re(){const I=++he,ee=a.legacy;if(W===ee){J=!1,Me("changing").hidden=!0,xe();return}J=!0,Re(),bt("changing",!0);const de=ye(ee);try{const He=await $(ee);if(I!==he||(await He.prepare(de),I!==he))return;y.park(R),y=He,j.use(y),W=ee,F=de,d=!1,xe()}catch(He){if(I!==he)return;console.warn(He),a.legacy=W,ie.refreshVideo(),xe(),ae(),le("Grafikstilen kunde inte laddas. Försök igen.")}finally{I===he&&(J=!1,Ve(),d&&bt("changing",!1))}}Ue=()=>{(!J||a.legacy===W)&&re()},xe(),a.legacy!==W&&Ue(),Me("reviewGraphics").onclick=()=>{et=0,xe(!0)},Me("lockGraphics").onclick=()=>{Le()||J||(Object.assign(ke(),F,{adaptive:!1,auto:!1,scale:Math.max(1,Math.min(100,N.scale(Te())))}),ie.refreshVideo(),xe(),ae())};const me=()=>{N.interrupt(),Ee()};addEventListener("resize",me),document.addEventListener("visibilitychange",()=>N.interrupt());let Ne=0,we=performance.now();function le(I){Me("note").textContent=I,bt("note",!0),clearTimeout(b),b=window.setTimeout(()=>bt("note",!1),2600)}function Re(){N.interrupt(),n.ready=!1,f.stop(),ue.cancel(),Z.clear(),g.clear(),c.lockPedals()}function k(I){if(nt=!0,I==="settings"){Re(),ie.dialog.open?ie.dialog.close():ie.open();return}if(I==="home"||I.startsWith("area/")){if(I!=="home"){const ee=Array.from(document.querySelectorAll("#areas input:checked"),He=>He.value);if(!ee.length)return;const de=ee.length===document.querySelectorAll("#areas input").length?[]:ee;de.join()!==a.landscapes.join()&&(a.landscapes=de,vo(de),Q())}v=!1,d=!1,bt("loading",!0),c.place(I==="home"?Bu():Uu(I.slice(5))),ue.center(),_=c.heading,ie.dialog.close(),Re(),ae();return}if(I==="padLost"){Re(),c.speed=c.yaw=c.slip=0,v=!0,le("Handkontrollen kopplades från.");return}if(I==="lost"){Re(),c.speed=c.yaw=c.slip=0,v=!0,le("Ratten kopplades från.");return}if(I==="pause"){v=!v,Re();return}if(I==="reset"&&(c.reset(),ue.center(),_=c.heading,Re()),I==="sound"&&(a.mute=!a.mute,a.mute?f.stop():f.wake()),I==="wipe"&&(a.wipers==="manual"?(h.manual=!h.manual,le(h.manual?"Torkare på":"Torkare av")):h.front.step(0,.86)),I==="response"){const ee=Me("responseMode");ee.selectedIndex=(ee.selectedIndex+1)%ee.options.length,ee.dispatchEvent(new Event("change"));const de={soft:"Mjuk",normal:"Normal",sport:"Sport"}[a.response];le("Gasrespons · "+de);return}if(I==="camera"&&(a.inside=!a.inside,ue.center()),I==="center"&&(ue.center(),ve.restoreZoom()),(I==="zoomIn"||I==="zoomOut")&&ve.zoom(I==="zoomIn"?.075:-.075),I==="preset"){const ee=ie.editor.next();le(ee?"Bild · "+ee:"Spara ett förval under Bild & ljud → Justera bilden.")}I==="reverse"&&(c.setReverse(!c.reverse)?Z.clear():le("Stanna först för att byta körriktning.")),(I==="up"||I==="down"||/^[1-6]$/.test(I))&&(c.choose(I==="up"?Math.min(c.profile+1,6):I==="down"?Math.max(c.profile-1,1):Number(I)),le("Motor "+c.profile+"  ·  "+c.maxSpeed+" km/h")),ae()}document.querySelectorAll("[data-action]").forEach(I=>I.onclick=()=>{I.blur(),k(I.dataset.action)}),addEventListener("pointerdown",I=>{I.target.closest('[data-action="sound"]')&&f.ctx?.state!=="running"&&(a.mute=!0),f.wake()}),addEventListener("keydown",I=>{if(I.ctrlKey||I.altKey||I.metaKey||(f.wake(),document.querySelector("dialog[open]")))return;const ee=I.key==="+"?"NumpadAdd":I.key==="-"?"NumpadSubtract":I.code,de=Yu[ee]??(/^(Digit|Numpad)[1-6]$/.test(ee)?ee.slice(-1):"");!de&&!["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(ee)||(I.preventDefault(),!I.repeat&&(g.keys.add(ee),de&&k(de)))}),addEventListener("keyup",I=>{g.keys.delete(I.code),(I.key==="+"||I.code==="Equal"||I.code==="Minus")&&g.keys.delete("NumpadAdd"),(I.key==="-"||I.code==="Minus"||I.code==="Slash")&&g.keys.delete("NumpadSubtract")}),addEventListener("blur",()=>{m=!0,Re(),ae(),f.update(c,a,!1,!0,0,0)}),addEventListener("focus",()=>{m=!1,Re()}),addEventListener("pagehide",()=>{Re(),ae()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(ae(),Re())});function se(){const{u:I,v:ee}=Ut(c.x,c.z);bt("wipe",a.wipers==="manual"),Me("wipe").setAttribute("aria-pressed",String(h.manual)),Me("weatherNow").dataset.mode!==h.mode&&(Me("weatherNow").dataset.mode=h.mode,Me("weatherNow").textContent="Just nu · "+ns[h.mode]),Me("speed").textContent=String(Math.round(Math.abs(c.speed)*3.6)),Me("gear").textContent=c.reverse?"R":"D",Me("mode").textContent="MOTOR "+c.profile;const de=Ie(Math.abs(c.speed)*3.6/c.maxSpeed)*100;Me("fill").setAttribute("stroke-dasharray",de+" 100"),bt("location",a.compass),Me("region").textContent=Math.abs(I-Li(I)*320)<60&&j.chunks.get(Li(I)+","+Li(ee))?.d.town||jh(I,ee),Me("bearing").textContent=(a.language==="sv"?["N","NO","Ö","SO","S","SV","V","NV"]:a.language==="de"?["N","NO","O","SO","S","SW","W","NW"]:a.language==="en"?["N","NE","E","SE","S","SW","W","NW"]:["N","NE","E","SE","S","SO","O","NO"])[(Math.round(c.heading*4/Math.PI)%8+8)%8],Me("needle").style.transform="rotate("+-c.heading+"rad)",Me("soundIcon").setAttribute("href",a.mute||f.ctx?.state!=="running"?"#mute":"#speaker"),Me("engineState").textContent=f.ctx?.state==="running"?"Ljudet är aktiverat.":"Tryck på en tangent eller klicka för att aktivera ljudet.",Z.update(c.reverse,c.profile,v),Vu(a),bt("paused",v&&!ie.dialog.open)}const ce=new B,ge=new B;ie.dialog.addEventListener("cancel",()=>{nt=!0}),ie.dialog.addEventListener("change",I=>{I.target.closest("#insideCheck,#dragCameraCheck,#quickLook,#looks")&&(nt=!0)}),ie.dialog.addEventListener("input",I=>{I.target.closest("#sliders,#cameraOptions")&&(nt=!0)}),ie.dialog.addEventListener("click",I=>{I.target.closest("#adjust,#pictureEditor button")&&(nt=!0)}),ie.dialog.addEventListener("close",()=>{nt=!0,G!==[a.density,a.detail,a.guardrails].join()&&Q()});function te(I){if(l?.done){Re();return}const ee=(I-L)/1e3,de=Ie(ee,0,.1);L=I;const He=Eo();ie.update(He);const Ke=$u(He,a);n.poll(Ke,k,a);const Qt=a.pad?He.find(tn=>Ku(tn,a.pad)):void 0;Qt&&!g.wasActive&&!a.mute&&f.wake();const Nt=ie.dialog.open||m?{gas:0,brake:0,steer:0,horn:!1}:g.sample(Qt,de);Y()||(n.ready=!1),Y()&&n.merge(Ke,a,de,ve,Nt),!v&&!J&&Z.input.merge(Nt),j.update(c.x,c.z,c.speed,c.heading);const zi=j.ready,en=J||v||m||document.hidden||ie.dialog.open,Lt=en||!zi;if(Lt&&(N.interrupt(),O.reset()),en&&l?.interrupt(),devicePixelRatio!==oe&&me(),!zi&&d&&!en&&f.hold(),!Lt){for(l&&l.place(c),M+=de;M>=an;){if(h.step(an,a,c.x,c.z),c.traction=a.weatherGrip?h.grip:1,!l&&c.step(Nt,j.blocked)){M=0,ue.center(),_=c.heading,Re(),ae(),le("Tillbaka på vägen");break}M-=an}x+=de}if(I-S>3e3&&(ae(),S=I),(nt||!Lt&&I-A>66)&&(se(),A=I),I-P>30){const{u:tn,v:E}=Ut(c.x,c.z);f.update(c,a,Nt.horn,en||!d,ku(tn,E),Ie(1-un(c.x-45,c.z).h/6),_+ve.yaw-c.heading,ve.distance*w,h),P=I,ie.refreshPreview()}if(J||!zi&&(!d||!j.chunks.size)){requestAnimationFrame(te);return}if(d||(!l&&j.overlaps(c.x,c.y,c.z)&&(c.reset(),_=c.heading,Re(),ae()),d=!0,bt("changing",!1),bt("loading",!1),console.info("Erik on the Road ready")),Lt&&!nt){Ne=0,we=I,requestAnimationFrame(te);return}let di=ee;if(N.active&&!Lt){if(di=O.tick(I,F.target),!di){requestAnimationFrame(te);return}}else O.reset();const Yn=Math.min(.1,di);nt=!1;const Kn=ie.dialog.open&&ie.dialog.classList.contains("editing");if(Kn&&ht){V.preview(R,vn(a),ie.before),requestAnimationFrame(te);return}if(!Lt&&!Le()){const tn=N.index;N.sample(di,F,Te())&&(tn!==N.index?xe():Ee())}Lt||Ne++,!Lt&&I-we>800&&(et=Math.round(1e3*Ne/(I-we)),Ve(),Ae?.(et,h.mode),F.fps&&(Me("fps").textContent=et+" fps · "+Hn.width+" × "+Hn.height+" · "+be()),we=I,Ne=0);const{ox:fi,oz:Un}=j,Nn=y.vehicle;ve.interior=F.interior,Lt||ve.zoom(g.zoomHeld()*de);const Dr=a.inside?Ie(F.interior+ve.offset,30,85):F.exterior,ps=a.inside?.09:.38;(U.near!==ps||Math.abs(U.fov-Dr)>.001)&&(U.near=ps,U.fov=Dr,U.updateProjectionMatrix()),Nn.update(c,fi,Un,a.inside);const bn=Nn.root.position;ve.update(c.speed,Lt?0:Yn),_+=(c.heading-_)*(1-Math.exp(-Yn*5.8));const ms=1-Math.exp(-Yn*12);if(T+=(c.pitch-T)*ms,C+=(c.roll-C)*ms,a.inside)U.position.set(-.38,(W?1.335:1.302)+a.lift/100,(W?.244:.35)-a.forward/100).applyQuaternion(Nn.root.quaternion).add(bn),U.rotation.set(T*.76-(W?.091:.115)+ve.pitch+a.tilt*Math.PI/180,-c.heading-ve.yaw,C*.36,"YXZ");else{const tn=Math.sin(_+ve.yaw),E=Math.cos(_+ve.yaw),z=Math.min(20,ve.distance+Math.min(1.05,Math.abs(c.speed)*.05)),X=z*Math.cos(ve.pitch),q=Math.sin(T)*Math.cos(ve.yaw),H=2.77+z*Math.sin(ve.pitch)-q*X*.76;ge.set(-X*tn,H,X*E).add(bn),ge.y=Math.max(ge.y,un(ge.x+fi,ge.z+Un).h+.86);const ne=Math.ceil(z*4);let fe=1;for(let De=1;De<=ne;De++){const Fe=De/ne,Ce=c.x-X*tn*Fe,qe=c.z+X*E*Fe,tt=bn.y+1.55+(H-1.55)*Fe;if(j.cameraHit(Ce,tt,qe)||un(Ce,qe).h+.5>tt){fe=Math.max(.02,(De-1)/ne);break}}w=Math.min(fe,w+(1-w)*(1-Math.exp(-Yn*5))),U.position.set(bn.x,bn.y+1.55,bn.z).lerp(ge,w);const Se=5.45*Math.max(0,1-Math.abs(ve.pitch)*1.8);ce.set(Se*tn,1.075+q*3.7,-Se*E).add(bn);const _e=Ie((Math.max(Math.abs(C),Math.abs(T))-.18)*1.25);_e>0&&(ge.set(0,.8,0).applyQuaternion(Nn.root.quaternion).add(bn),ce.lerp(ge,.85*_e)),U.lookAt(ce)}$v(x);const Ir=W?Math.min(1,F.particles):F.particles;Nn.front(h,Math.abs(c.speed),Ir),Nn.rear(h,Math.abs(c.speed),Ir),p.update(y.scene,U,h,c,Ir,fi,Un),l&&R.info.reset();const gs=y.draw(R,U,c,F,fi,Un,x,Lt?0:Yn,h);V.draw(R,vn(a),ie.before,Kn),l&&!Lt&&(gs!==void 0&&l.event("reflection",gs),l.record(I,R.info,Hn)&&(h=l.start(c),x=M=0,_=c.heading,T=c.pitch,C=c.roll,w=1,ue.center(),d=!1,bt("loading",!0),ie.refreshVideo(),xe())),ht=Kn,requestAnimationFrame(te)}requestAnimationFrame(te)}j_().catch(n=>{console.error(n),La("Kunde inte starta spelet. "+n.message)});export{Il as $,Qh as A,xt as B,ex as C,xn as D,Gn as E,Qe as F,Fs as G,Xr as H,Gl as I,Wn as J,Xl as K,bh as L,np as M,mh as N,yt as O,Bi as P,tp as Q,ko as R,on as S,Mt as T,ze as U,B as V,Wl as W,Ln as X,Wt as Y,ix as Z,nx as _,Ca as a,Gf as a0,Sh as a1,fd as a2,Ct as a3,Ci as a4,dd as a5,ln as a6,J_ as a7,Xf as a8,hc as a9,Th as aa,Ii as ab,tx as ac,Vf as ad,Pn as ae,zf as af,Uo as ag,K_ as ah,ql as ai,Eh as aj,us as ak,pl as al,un as am,$_ as an,Q_ as ao,Ie as ap,ot as aq,Yh as ar,_n as as,ut as at,ax as au,ox as av,jh as aw,Bt as ax,Ou as ay,Dn as b,Ge as c,Ih as d,Cr as e,lx as f,Z_ as g,at as h,Ut as i,Ar as j,Y_ as k,rx as l,jv as m,Yf as n,Vt as o,$t as p,wn as q,gn as r,Sl as s,sx as t,qf as u,Pi as v,vt as w,An as x,Kh as y,Ye as z};
