import{a as yn,c as Rt,d as yo,e as ht,f as ko,g as Pt,h as Ot,i as At,j as kn,k as Lt,m as Co,n as Cn,s as wo,t as wn,u as Eo}from"./chunk-54YQJOXF.js";import{a as To}from"./chunk-JEHVAXKT.js";import{A as bo,B as Dt,a as ao,b as so,d as pn,e as dt,f as St,g as mo,h as uo,i as mt,j as Jn,k as gn,l as we,m as ei,n as fo,o as It,p as Ft,q as ho,r as po,s as We,t as ut,u as Je,v as bn,w as _n,x as vn,y as go,z as ft}from"./chunk-K6ECJGD2.js";import{i as ro,m as hn,r as Kn,s as Xe,t as lo,u as co}from"./chunk-DW4QUXLX.js";import{a as _o,b as xn,c as vo,d as xo}from"./chunk-UT5ZFJ7B.js";import{$ as Hi,$b as Ie,B as Li,Bb as Q,Cb as Ae,Db as Te,E as Ni,Eb as ie,F as zi,Fb as Et,G as Bi,Gb as _t,Ha as wt,Hb as ae,I as Vi,Ib as le,Ja as Zi,Jb as Ki,K as nn,Kb as Ji,L as on,La as x,Lb as Yn,Mb as Ke,O as rn,Ob as K,P as Qe,Pb as Tt,Q as be,Qb as M,Ra as Ui,Rb as vt,S as re,Sa as Gt,Sb as Ce,T as jt,Ta as Wi,U as h,Vb as je,Wb as Ge,Xa as j,Xb as Ze,Ya as _e,Yb as Ue,Z as an,Za as xe,_ as ln,_b as Se,a as Si,aa as ji,ab as mn,bc as eo,c as en,ca as gt,cb as qi,e as Ii,f as He,fa as ct,fc as fn,ga as De,h as Fi,ha as cn,hb as $i,hc as Mt,ib as ke,j as Ct,ja as Gi,jb as se,jc as Zt,k as Di,ka as st,kb as de,kc as to,lb as Qi,lc as no,ma as sn,mb as Xi,mc as xt,n as lt,na as dn,nb as Yi,ob as $,pb as u,pc as oe,qa as ye,qb as f,qc as io,rb as G,rc as oo,sb as $n,t as Ri,tb as Qn,ub as Xn,v as Pi,w as tn,x as Oi,xb as un,yb as bt,z as Ai}from"./chunk-ENYLDUCW.js";var Ar=Object.defineProperty,Lr=Object.defineProperties,Nr=Object.getOwnPropertyDescriptors,Mo=Object.getOwnPropertySymbols,zr=Object.prototype.hasOwnProperty,Br=Object.prototype.propertyIsEnumerable,ii=(i,o,e)=>o in i?Ar(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e,So=(i,o)=>{for(var e in o||(o={}))zr.call(o,e)&&ii(i,e,o[e]);if(Mo)for(var e of Mo(o))Br.call(o,e)&&ii(i,e,o[e]);return i},Vr=(i,o)=>Lr(i,Nr(o)),P=(i,o,e)=>(ii(i,typeof o!="symbol"?o+"":o,e),e),Re=globalThis;function Pe(i){return(Re.__Zone_symbol_prefix||"__zone_symbol__")+i}function Hr(){let i=Re.performance;function o(Y){i&&i.mark&&i.mark(Y)}function e(Y,l){i&&i.measure&&i.measure(Y,l)}o("Zone");let t=class oi{constructor(l,c){P(this,"_parent"),P(this,"_name"),P(this,"_properties"),P(this,"_zoneDelegate"),this._parent=l,this._name=c?c.name||"unnamed":"<root>",this._properties=c&&c.properties||{},this._zoneDelegate=new a(this,this._parent&&this._parent._zoneDelegate,c)}static assertZonePatched(){if(Re.Promise!==V.ZoneAwarePromise)throw new Error("Zone.js has detected that ZoneAwarePromise `(window|global).Promise` has been overwritten.\nMost likely cause is that a Promise polyfill has been loaded after Zone.js (Polyfilling Promise api is not necessary when zone.js is loaded. If you must load one, do so before loading zone.js.)")}static get root(){let l=oi.current;for(;l.parent;)l=l.parent;return l}static get current(){return ne.zone}static get currentTask(){return Fe}static __load_patch(l,c,d=!1){if(V.hasOwnProperty(l)){let E=Re[Pe("forceDuplicateZoneCheck")]===!0;if(!d&&E)throw Error("Already loaded patch: "+l)}else if(!Re["__Zone_disable_"+l]){let E="Zone:"+l;o(E),V[l]=c(Re,oi,O),e(E,E)}}get parent(){return this._parent}get name(){return this._name}get(l){let c=this.getZoneWith(l);if(c)return c._properties[l]}getZoneWith(l){let c=this;for(;c;){if(c._properties.hasOwnProperty(l))return c;c=c._parent}return null}fork(l){if(!l)throw new Error("ZoneSpec required!");return this._zoneDelegate.fork(this,l)}wrap(l,c){if(typeof l!="function")throw new Error("Expecting function got: "+l);let d=this._zoneDelegate.intercept(this,l,c),E=this;return function(){return E.runGuarded(d,this,arguments,c)}}run(l,c,d,E){ne={parent:ne,zone:this};try{return this._zoneDelegate.invoke(this,l,c,d,E)}finally{ne=ne.parent}}runGuarded(l,c=null,d,E){ne={parent:ne,zone:this};try{try{return this._zoneDelegate.invoke(this,l,c,d,E)}catch(S){if(this._zoneDelegate.handleError(this,S))throw S}}finally{ne=ne.parent}}runTask(l,c,d){if(l.zone!=this)throw new Error("A task can only be run in the zone of creation! (Creation: "+(l.zone||D).name+"; Execution: "+this.name+")");let E=l,{type:S,data:{isPeriodic:Oe=!1,isRefreshable:Ne=!1}={}}=l;if(l.state===_&&(S===R||S===L))return;let ze=l.state!=q;ze&&E._transitionTo(q,W);let yt=Fe;Fe=E,ne={parent:ne,zone:this};try{S==L&&l.data&&!Oe&&!Ne&&(l.cancelFn=void 0);try{return this._zoneDelegate.invokeTask(this,E,c,d)}catch(g){if(this._zoneDelegate.handleError(this,g))throw g}}finally{let g=l.state;if(g!==_&&g!==w)if(S==R||Oe||Ne&&g===U)ze&&E._transitionTo(W,q,U);else{let p=E._zoneDelegates;this._updateTaskCount(E,-1),ze&&E._transitionTo(_,q,_),Ne&&(E._zoneDelegates=p)}ne=ne.parent,Fe=yt}}scheduleTask(l){if(l.zone&&l.zone!==this){let d=this;for(;d;){if(d===l.zone)throw Error(`can not reschedule task to ${this.name} which is descendants of the original zone ${l.zone.name}`);d=d.parent}}l._transitionTo(U,_);let c=[];l._zoneDelegates=c,l._zone=this;try{l=this._zoneDelegate.scheduleTask(this,l)}catch(d){throw l._transitionTo(w,U,_),this._zoneDelegate.handleError(this,d),d}return l._zoneDelegates===c&&this._updateTaskCount(l,1),l.state==U&&l._transitionTo(W,U),l}scheduleMicroTask(l,c,d,E){return this.scheduleTask(new m(ce,l,c,d,E,void 0))}scheduleMacroTask(l,c,d,E,S){return this.scheduleTask(new m(L,l,c,d,E,S))}scheduleEventTask(l,c,d,E,S){return this.scheduleTask(new m(R,l,c,d,E,S))}cancelTask(l){if(l.zone!=this)throw new Error("A task can only be cancelled in the zone of creation! (Creation: "+(l.zone||D).name+"; Execution: "+this.name+")");if(!(l.state!==W&&l.state!==q)){l._transitionTo(X,W,q);try{this._zoneDelegate.cancelTask(this,l)}catch(c){throw l._transitionTo(w,X),this._zoneDelegate.handleError(this,c),c}return this._updateTaskCount(l,-1),l._transitionTo(_,X),l.runCount=-1,l}}_updateTaskCount(l,c){let d=l._zoneDelegates;c==-1&&(l._zoneDelegates=null);for(let E=0;E<d.length;E++)d[E]._updateTaskCount(l.type,c)}};P(t,"__symbol__",Pe);let n=t,r={name:"",onHasTask:(Y,l,c,d)=>Y.hasTask(c,d),onScheduleTask:(Y,l,c,d)=>Y.scheduleTask(c,d),onInvokeTask:(Y,l,c,d,E,S)=>Y.invokeTask(c,d,E,S),onCancelTask:(Y,l,c,d)=>Y.cancelTask(c,d)};class a{constructor(l,c,d){P(this,"_zone"),P(this,"_taskCounts",{microTask:0,macroTask:0,eventTask:0}),P(this,"_forkDlgt"),P(this,"_forkZS"),P(this,"_forkCurrZone"),P(this,"_interceptDlgt"),P(this,"_interceptZS"),P(this,"_interceptCurrZone"),P(this,"_invokeDlgt"),P(this,"_invokeZS"),P(this,"_invokeCurrZone"),P(this,"_handleErrorDlgt"),P(this,"_handleErrorZS"),P(this,"_handleErrorCurrZone"),P(this,"_scheduleTaskDlgt"),P(this,"_scheduleTaskZS"),P(this,"_scheduleTaskCurrZone"),P(this,"_invokeTaskDlgt"),P(this,"_invokeTaskZS"),P(this,"_invokeTaskCurrZone"),P(this,"_cancelTaskDlgt"),P(this,"_cancelTaskZS"),P(this,"_cancelTaskCurrZone"),P(this,"_hasTaskDlgt"),P(this,"_hasTaskDlgtOwner"),P(this,"_hasTaskZS"),P(this,"_hasTaskCurrZone"),this._zone=l,this._forkZS=d&&(d&&d.onFork?d:c._forkZS),this._forkDlgt=d&&(d.onFork?c:c._forkDlgt),this._forkCurrZone=d&&(d.onFork?this._zone:c._forkCurrZone),this._interceptZS=d&&(d.onIntercept?d:c._interceptZS),this._interceptDlgt=d&&(d.onIntercept?c:c._interceptDlgt),this._interceptCurrZone=d&&(d.onIntercept?this._zone:c._interceptCurrZone),this._invokeZS=d&&(d.onInvoke?d:c._invokeZS),this._invokeDlgt=d&&(d.onInvoke?c:c._invokeDlgt),this._invokeCurrZone=d&&(d.onInvoke?this._zone:c._invokeCurrZone),this._handleErrorZS=d&&(d.onHandleError?d:c._handleErrorZS),this._handleErrorDlgt=d&&(d.onHandleError?c:c._handleErrorDlgt),this._handleErrorCurrZone=d&&(d.onHandleError?this._zone:c._handleErrorCurrZone),this._scheduleTaskZS=d&&(d.onScheduleTask?d:c._scheduleTaskZS),this._scheduleTaskDlgt=d&&(d.onScheduleTask?c:c._scheduleTaskDlgt),this._scheduleTaskCurrZone=d&&(d.onScheduleTask?this._zone:c._scheduleTaskCurrZone),this._invokeTaskZS=d&&(d.onInvokeTask?d:c._invokeTaskZS),this._invokeTaskDlgt=d&&(d.onInvokeTask?c:c._invokeTaskDlgt),this._invokeTaskCurrZone=d&&(d.onInvokeTask?this._zone:c._invokeTaskCurrZone),this._cancelTaskZS=d&&(d.onCancelTask?d:c._cancelTaskZS),this._cancelTaskDlgt=d&&(d.onCancelTask?c:c._cancelTaskDlgt),this._cancelTaskCurrZone=d&&(d.onCancelTask?this._zone:c._cancelTaskCurrZone),this._hasTaskZS=null,this._hasTaskDlgt=null,this._hasTaskDlgtOwner=null,this._hasTaskCurrZone=null;let E=d&&d.onHasTask,S=c&&c._hasTaskZS;(E||S)&&(this._hasTaskZS=E?d:r,this._hasTaskDlgt=c,this._hasTaskDlgtOwner=this,this._hasTaskCurrZone=this._zone,d.onScheduleTask||(this._scheduleTaskZS=r,this._scheduleTaskDlgt=c,this._scheduleTaskCurrZone=this._zone),d.onInvokeTask||(this._invokeTaskZS=r,this._invokeTaskDlgt=c,this._invokeTaskCurrZone=this._zone),d.onCancelTask||(this._cancelTaskZS=r,this._cancelTaskDlgt=c,this._cancelTaskCurrZone=this._zone))}get zone(){return this._zone}fork(l,c){return this._forkZS?this._forkZS.onFork(this._forkDlgt,this.zone,l,c):new n(l,c)}intercept(l,c,d){return this._interceptZS?this._interceptZS.onIntercept(this._interceptDlgt,this._interceptCurrZone,l,c,d):c}invoke(l,c,d,E,S){return this._invokeZS?this._invokeZS.onInvoke(this._invokeDlgt,this._invokeCurrZone,l,c,d,E,S):c.apply(d,E)}handleError(l,c){return this._handleErrorZS?this._handleErrorZS.onHandleError(this._handleErrorDlgt,this._handleErrorCurrZone,l,c):!0}scheduleTask(l,c){let d=c;if(this._scheduleTaskZS)this._hasTaskZS&&d._zoneDelegates.push(this._hasTaskDlgtOwner),d=this._scheduleTaskZS.onScheduleTask(this._scheduleTaskDlgt,this._scheduleTaskCurrZone,l,c),d||(d=c);else if(c.scheduleFn)c.scheduleFn(c);else if(c.type==ce)Me(c);else throw new Error("Task is missing scheduleFn.");return d}invokeTask(l,c,d,E){return this._invokeTaskZS?this._invokeTaskZS.onInvokeTask(this._invokeTaskDlgt,this._invokeTaskCurrZone,l,c,d,E):c.callback.apply(d,E)}cancelTask(l,c){let d;if(this._cancelTaskZS)d=this._cancelTaskZS.onCancelTask(this._cancelTaskDlgt,this._cancelTaskCurrZone,l,c);else{if(!c.cancelFn)throw Error("Task is not cancelable");d=c.cancelFn(c)}return d}hasTask(l,c){try{this._hasTaskZS&&this._hasTaskZS.onHasTask(this._hasTaskDlgt,this._hasTaskCurrZone,l,c)}catch(d){this.handleError(l,d)}}_updateTaskCount(l,c){let d=this._taskCounts,E=d[l],S=d[l]=E+c;if(S<0)throw new Error("More tasks executed then were scheduled.");if(E==0||S==0){let Oe={microTask:d.microTask>0,macroTask:d.macroTask>0,eventTask:d.eventTask>0,change:l};this.hasTask(this._zone,Oe)}}}class m{constructor(l,c,d,E,S,Oe){if(P(this,"type"),P(this,"source"),P(this,"invoke"),P(this,"callback"),P(this,"data"),P(this,"scheduleFn"),P(this,"cancelFn"),P(this,"_zone",null),P(this,"runCount",0),P(this,"_zoneDelegates",null),P(this,"_state","notScheduled"),this.type=l,this.source=c,this.data=E,this.scheduleFn=S,this.cancelFn=Oe,!d)throw new Error("callback is not defined");this.callback=d;let Ne=this;l===R&&E&&E.useG?this.invoke=m.invokeTask:this.invoke=function(){return m.invokeTask.call(Re,Ne,this,arguments)}}static invokeTask(l,c,d){l||(l=this),ge++;try{return l.runCount++,l.zone.runTask(l,c,d)}finally{ge===1&&!Re[F]&&he(),ge--}}get zone(){return this._zone}get state(){return this._state}cancelScheduleRequest(){this._transitionTo(_,U)}_transitionTo(l,c,d){if(this._state===c||this._state===d)this._state=l,l==_&&(this._zoneDelegates=null);else throw new Error(`${this.type} '${this.source}': can not transition to '${l}', expecting state '${c}'${d?" or '"+d+"'":""}, was '${this._state}'.`)}toString(){return this.data&&typeof this.data.handleId<"u"?this.data.handleId.toString():Object.prototype.toString.call(this)}toJSON(){return{type:this.type,state:this.state,source:this.source,zone:this.zone.name,runCount:this.runCount}}}let v=Pe("setTimeout"),k=Pe("Promise"),y=Pe("then"),F=Pe("enable_native_microtask_draining"),A=[],H=!1,me;function te(Y){var l;!me&&Re[k]&&(me=Re[k].resolve(0)),me?((l=me[y])!=null?l:me.then).call(me,Y):Re[v](Y,0)}function Me(Y){let l=Re[F],c=l&&A.length===0&&!H,d=!l&&ge===0&&A.length===0;(c||d)&&te(he),Y&&A.push(Y)}function he(){if(!H){for(H=!0;A.length;){let Y=A;A=[];for(let l of Y)try{l.zone.runTask(l,null,null)}catch(c){O.onUnhandledError(c)}}Re[F]?(H=!1,O.microtaskDrainDone()):(O.microtaskDrainDone(),H=!1)}}let D={name:"NO ZONE"},_="notScheduled",U="scheduling",W="scheduled",q="running",X="canceling",w="unknown",ce="microTask",L="macroTask",R="eventTask",V={},O={symbol:Pe,currentZoneFrame:()=>ne,onUnhandledError:ue,microtaskDrainDone:ue,scheduleMicroTask:Me,showUncaughtError:()=>!n[Pe("ignoreConsoleErrorUncaughtError")],patchEventTarget:()=>[],patchOnProperties:ue,patchMethod:()=>ue,bindArguments:()=>[],patchThen:()=>ue,patchMacroTask:()=>ue,patchEventPrototype:()=>ue,getGlobalObjects:()=>{},ObjectDefineProperty:()=>ue,ObjectGetOwnPropertyDescriptor:()=>{},ObjectCreate:()=>{},ArraySlice:()=>[],patchClass:()=>ue,wrapWithCurrentZone:()=>ue,filterProperties:()=>[],attachOriginToPatched:()=>ue,_redefineProperty:()=>ue,patchCallbacks:()=>ue,nativeScheduleMicroTask:te},ne={parent:null,zone:new n(null,null)},Fe=null,ge=0;function ue(){}return e("Zone","Zone"),n}function jr(){var i;let o=globalThis,e=o[Pe("forceDuplicateZoneCheck")]===!0;if(o.Zone&&(e||typeof o.Zone.__symbol__!="function"))throw new Error("Zone already loaded.");return(i=o.Zone)!=null||(o.Zone=Hr()),o.Zone}var Wt=Object.getOwnPropertyDescriptor,ai=Object.defineProperty,li=Object.getPrototypeOf,Gr=Object.create,Zr=Array.prototype.slice,ci="addEventListener",si="removeEventListener",ti=Pe(ci),ni=Pe(si),et="true",tt="false",qt=Pe("");function di(i,o){return Zone.current.wrap(i,o)}function mi(i,o,e,t,n){return Zone.current.scheduleMacroTask(i,o,e,t,n)}var Z=Pe,Mn=typeof window<"u",Sn=Mn?window:void 0,pe=Mn&&Sn||globalThis,Ur="removeAttribute";function ui(i,o){for(let e=i.length-1;e>=0;e--)typeof i[e]=="function"&&(i[e]=di(i[e],o+"_"+e));return i}function Wr(i,o){let e=i.constructor.name;for(let t=0;t<o.length;t++){let n=o[t],r=i[n];if(r){let a=Wt(i,n);if(!Oo(a))continue;i[n]=(m=>{let v=function(){return m.apply(this,ui(arguments,e+"."+n))};return it(v,m),v})(r)}}}function Oo(i){return i?i.writable===!1?!1:!(typeof i.get=="function"&&typeof i.set>"u"):!0}var Ao=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope,In=!("nw"in pe)&&typeof pe.process<"u"&&pe.process.toString()==="[object process]",fi=!In&&!Ao&&!!(Mn&&Sn.HTMLElement),Lo=typeof pe.process<"u"&&pe.process.toString()==="[object process]"&&!Ao&&!!(Mn&&Sn.HTMLElement),Tn={},qr=Z("enable_beforeunload"),Io=function(i){if(i=i||pe.event,!i)return;let o=Tn[i.type];o||(o=Tn[i.type]=Z("ON_PROPERTY"+i.type));let e=this||i.target||pe,t=e[o],n;if(fi&&e===Sn&&i.type==="error"){let r=i;n=t&&t.call(this,r.message,r.filename,r.lineno,r.colno,r.error),n===!0&&i.preventDefault()}else n=t&&t.apply(this,arguments),i.type==="beforeunload"&&pe[qr]&&typeof n=="string"?i.returnValue=n:n!=null&&!n&&i.preventDefault();return n};function Fo(i,o,e){let t=Wt(i,o);if(!t&&e&&Wt(e,o)&&(t={enumerable:!0,configurable:!0}),!t||!t.configurable)return;let n=Z("on"+o+"patched");if(i.hasOwnProperty(n)&&i[n])return;delete t.writable,delete t.value;let r=t.get,a=t.set,m=o.slice(2),v=Tn[m];v||(v=Tn[m]=Z("ON_PROPERTY"+m)),t.set=function(k){let y=this;if(!y&&i===pe&&(y=pe),!y)return;typeof y[v]=="function"&&y.removeEventListener(m,Io),a?.call(y,null),y[v]=k,typeof k=="function"&&y.addEventListener(m,Io,!1)},t.get=function(){let k=this;if(!k&&i===pe&&(k=pe),!k)return null;let y=k[v];if(y)return y;if(r){let F=r.call(this);if(F)return t.set.call(this,F),typeof k[Ur]=="function"&&k.removeAttribute(o),F}return null},ai(i,o,t),i[n]=!0}function No(i,o,e){if(o)for(let t=0;t<o.length;t++)Fo(i,"on"+o[t],e);else{let t=[];for(let n in i)n.slice(0,2)=="on"&&t.push(n);for(let n=0;n<t.length;n++)Fo(i,t[n],e)}}var qe=Z("originalInstance");function Ut(i){let o=pe[i];if(!o)return;pe[Z(i)]=o,pe[i]=function(){let n=ui(arguments,i);switch(n.length){case 0:this[qe]=new o;break;case 1:this[qe]=new o(n[0]);break;case 2:this[qe]=new o(n[0],n[1]);break;case 3:this[qe]=new o(n[0],n[1],n[2]);break;case 4:this[qe]=new o(n[0],n[1],n[2],n[3]);break;default:throw new Error("Arg list too long.")}},it(pe[i],o);let e=new o(function(){}),t;for(t in e)i==="XMLHttpRequest"&&t==="responseBlob"||(function(n){typeof e[n]=="function"?pe[i].prototype[n]=function(){return this[qe][n].apply(this[qe],arguments)}:ai(pe[i].prototype,n,{set:function(r){typeof r=="function"?(this[qe][n]=di(r,i+"."+n),it(this[qe][n],r)):this[qe][n]=r},get:function(){return this[qe][n]}})})(t);for(t in o)t!=="prototype"&&o.hasOwnProperty(t)&&(pe[i][t]=o[t])}function $r(i,o){if(typeof Object.getOwnPropertySymbols!="function")return;Object.getOwnPropertySymbols(i).forEach(t=>{let n=Object.getOwnPropertyDescriptor(i,t);Object.defineProperty(o,t,{get:function(){return i[t]},set:function(r){n&&(!n.writable||typeof n.set!="function")||(i[t]=r)},enumerable:n?n.enumerable:!0,configurable:n?n.configurable:!0})})}var Qr=!1;function nt(i,o,e){let t=i;for(;t&&!t.hasOwnProperty(o);)t=li(t);!t&&i[o]&&(t=i);let n=Z(o),r=null;if(t&&(!(r=t[n])||!t.hasOwnProperty(n))){r=t[n]=t[o];let a=t&&Wt(t,o);if(Oo(a)){let m=e(r,n,o);t[o]=function(){return m(this,arguments)},it(t[o],r),Qr&&$r(r,t[o])}}return r}function Xr(i,o,e){let t=null;function n(r){let a=r.data;return a.args[a.cbIdx]=function(){r.invoke.apply(this,arguments)},t.apply(a.target,a.args),r}t=nt(i,o,r=>function(a,m){let v=e(a,m);return v.cbIdx>=0&&typeof m[v.cbIdx]=="function"?mi(v.name,m[v.cbIdx],v,n):r.apply(a,m)})}function it(i,o){i[Z("OriginalDelegate")]=o}function Do(i){return typeof i=="function"}function Ro(i){return typeof i=="number"}var Yr={useG:!0},Le={},zo={},Bo=new RegExp("^"+qt+"(\\w+)(true|false)$"),Vo=Z("propagationStopped");function Ho(i,o){let e=(o?o(i):i)+tt,t=(o?o(i):i)+et,n=qt+e,r=qt+t;Le[i]={},Le[i][tt]=n,Le[i][et]=r}function Kr(i,o,e,t){let n=t&&t.add||ci,r=t&&t.rm||si,a=t&&t.listeners||"eventListeners",m=t&&t.rmAll||"removeAllListeners",v=Z(n),k="."+n+":",y="prependListener",F="."+y+":",A=function(D,_,U){if(D.isRemoved)return;let W=D.callback;typeof W=="object"&&W.handleEvent&&(D.callback=w=>W.handleEvent(w),D.originalDelegate=W);let q;try{D.invoke(D,_,[U])}catch(w){q=w}let X=D.options;if(X&&typeof X=="object"&&X.once){let w=D.originalDelegate?D.originalDelegate:D.callback;_[r].call(_,U.type,w,X)}return q};function H(D,_,U){if(_=_||i.event,!_)return;let W=D||_.target||i,q=W[Le[_.type][U?et:tt]];if(q){let X=[];if(q.length===1){let w=A(q[0],W,_);w&&X.push(w)}else{let w=q.slice();for(let ce=0;ce<w.length&&!(_&&_[Vo]===!0);ce++){let L=A(w[ce],W,_);L&&X.push(L)}}if(X.length===1)throw X[0];for(let w=0;w<X.length;w++){let ce=X[w];o.nativeScheduleMicroTask(()=>{throw ce})}}}let me=function(D){return H(this,D,!1)},te=function(D){return H(this,D,!0)};function Me(D,_){if(!D)return!1;let U=!0;_&&_.useG!==void 0&&(U=_.useG);let W=_&&_.vh,q=!0;_&&_.chkDup!==void 0&&(q=_.chkDup);let X=!1;_&&_.rt!==void 0&&(X=_.rt);let w=D;for(;w&&!w.hasOwnProperty(n);)w=li(w);if(!w&&D[n]&&(w=D),!w||w[v])return!1;let ce=_&&_.eventNameToString,L={},R=w[v]=w[n],V=w[Z(r)]=w[r],O=w[Z(a)]=w[a],ne=w[Z(m)]=w[m],Fe;_&&_.prepend&&(Fe=w[Z(_.prepend)]=w[_.prepend]);function ge(s,b){return b?typeof s=="boolean"?{capture:s,passive:!0}:s?typeof s=="object"&&s.passive!==!1?Vr(So({},s),{passive:!0}):s:{passive:!0}:s}let ue=function(s){if(!L.isExisting)return R.call(L.target,L.eventName,L.capture?te:me,L.options)},Y=function(s){if(!s.isRemoved){let b=Le[s.eventName],T;b&&(T=b[s.capture?et:tt]);let I=T&&s.target[T];if(I){for(let C=0;C<I.length;C++)if(I[C]===s){I.splice(C,1),s.isRemoved=!0,s.removeAbortListener&&(s.removeAbortListener(),s.removeAbortListener=null),I.length===0&&(s.allRemoved=!0,s.target[T]=null);break}}}if(s.allRemoved)return V.call(s.target,s.eventName,s.capture?te:me,s.options)},l=function(s){return R.call(L.target,L.eventName,s.invoke,L.options)},c=function(s){return Fe.call(L.target,L.eventName,s.invoke,L.options)},d=function(s){return V.call(s.target,s.eventName,s.invoke,s.options)},E=U?ue:l,S=U?Y:d,Oe=function(s,b){let T=typeof b;return T==="function"&&s.callback===b||T==="object"&&s.originalDelegate===b},Ne=_?.diff||Oe,ze=Zone[Z("UNPATCHED_EVENTS")],yt=i[Z("PASSIVE_EVENTS")];function g(s){if(typeof s=="object"&&s!==null){let b=So({},s);return s.signal&&(b.signal=s.signal),b}return s}let p=function(s,b,T,I,C=!1,N=!1){return function(){let z=this||i,B=arguments[0];_&&_.transferEventName&&(B=_.transferEventName(B));let J=arguments[1];if(!J)return s.apply(this,arguments);if(In&&B==="uncaughtException")return s.apply(this,arguments);let ee=!1;if(typeof J!="function"){if(!J.handleEvent)return s.apply(this,arguments);ee=!0}if(W&&!W(s,J,z,arguments))return;let at=!!yt&&yt.indexOf(B)!==-1,Be=g(ge(arguments[2],at)),pt=Be?.signal;if(pt?.aborted)return;if(ze){for(let $e=0;$e<ze.length;$e++)if(B===ze[$e])return at?s.call(z,B,J,Be):s.apply(this,arguments)}let Wn=Be?typeof Be=="boolean"?!0:Be.capture:!1,Ci=Be&&typeof Be=="object"?Be.once:!1,Or=Zone.current,qn=Le[B];qn||(Ho(B,ce),qn=Le[B]);let wi=qn[Wn?et:tt],kt=z[wi],Ei=!1;if(kt){if(Ei=!0,q){for(let $e=0;$e<kt.length;$e++)if(Ne(kt[$e],J))return}}else kt=z[wi]=[];let Jt,Ti=z.constructor.name,Mi=zo[Ti];Mi&&(Jt=Mi[B]),Jt||(Jt=Ti+b+(ce?ce(B):B)),L.options=Be,Ci&&(L.options.once=!1),L.target=z,L.capture=Wn,L.eventName=B,L.isExisting=Ei;let Ht=U?Yr:void 0;Ht&&(Ht.taskData=L),pt&&(L.options.signal=void 0);let Ve=Or.scheduleEventTask(Jt,J,Ht,T,I);if(pt){L.options.signal=pt;let $e=()=>Ve.zone.cancelTask(Ve);s.call(pt,"abort",$e,{once:!0}),Ve.removeAbortListener=()=>pt.removeEventListener("abort",$e)}if(L.target=null,Ht&&(Ht.taskData=null),Ci&&(L.options.once=!0),typeof Ve.options!="boolean"&&(Ve.options=Be),Ve.target=z,Ve.capture=Wn,Ve.eventName=B,ee&&(Ve.originalDelegate=J),N?kt.unshift(Ve):kt.push(Ve),C)return z}};return w[n]=p(R,k,E,S,X),Fe&&(w[y]=p(Fe,F,c,S,X,!0)),w[r]=function(){let s=this||i,b=arguments[0];_&&_.transferEventName&&(b=_.transferEventName(b));let T=arguments[2],I=T?typeof T=="boolean"?!0:T.capture:!1,C=arguments[1];if(!C)return V.apply(this,arguments);if(W&&!W(V,C,s,arguments))return;let N=Le[b],z;N&&(z=N[I?et:tt]);let B=z&&s[z];if(B)for(let J=0;J<B.length;J++){let ee=B[J];if(Ne(ee,C)){if(B.splice(J,1),ee.isRemoved=!0,B.length===0&&(ee.allRemoved=!0,s[z]=null,!I&&typeof b=="string")){let at=qt+"ON_PROPERTY"+b;s[at]=null}return ee.zone.cancelTask(ee),X?s:void 0}}return V.apply(this,arguments)},w[a]=function(){let s=this||i,b=arguments[0];_&&_.transferEventName&&(b=_.transferEventName(b));let T=[],I=jo(s,ce?ce(b):b);for(let C=0;C<I.length;C++){let N=I[C],z=N.originalDelegate?N.originalDelegate:N.callback;T.push(z)}return T},w[m]=function(){let s=this||i,b=arguments[0];if(b){_&&_.transferEventName&&(b=_.transferEventName(b));let T=Le[b];if(T){let I=T[tt],C=T[et],N=s[I],z=s[C];if(N){let B=N.slice();for(let J=0;J<B.length;J++){let ee=B[J],at=ee.originalDelegate?ee.originalDelegate:ee.callback;this[r].call(this,b,at,ee.options)}}if(z){let B=z.slice();for(let J=0;J<B.length;J++){let ee=B[J],at=ee.originalDelegate?ee.originalDelegate:ee.callback;this[r].call(this,b,at,ee.options)}}}}else{let T=Object.keys(s);for(let I=0;I<T.length;I++){let C=T[I],N=Bo.exec(C),z=N&&N[1];z&&z!=="removeListener"&&this[m].call(this,z)}this[m].call(this,"removeListener")}if(X)return this},it(w[n],R),it(w[r],V),ne&&it(w[m],ne),O&&it(w[a],O),!0}let he=[];for(let D=0;D<e.length;D++)he[D]=Me(e[D],t);return he}function jo(i,o){if(!o){let r=[];for(let a in i){let m=Bo.exec(a),v=m&&m[1];if(v&&(!o||v===o)){let k=i[a];if(k)for(let y=0;y<k.length;y++)r.push(k[y])}}return r}let e=Le[o];e||(Ho(o),e=Le[o]);let t=i[e[tt]],n=i[e[et]];return t?n?t.concat(n):t.slice():n?n.slice():[]}function Jr(i,o){let e=i.Event;e&&e.prototype&&o.patchMethod(e.prototype,"stopImmediatePropagation",t=>function(n,r){n[Vo]=!0,t&&t.apply(n,r)})}function ea(i,o){o.patchMethod(i,"queueMicrotask",e=>function(t,n){Zone.current.scheduleMicroTask("queueMicrotask",n[0])})}var En=Z("zoneTask");function Nt(i,o,e,t){let n=null,r=null;o+=t,e+=t;let a={};function m(k){let y=k.data;y.args[0]=function(){return k.invoke.apply(this,arguments)};let F=n.apply(i,y.args);return Ro(F)?y.handleId=F:(y.handle=F,y.isRefreshable=Do(F.refresh)),k}function v(k){let{handle:y,handleId:F}=k.data;return r.call(i,y??F)}n=nt(i,o,k=>function(y,F){var A;if(Do(F[0])){let H={isRefreshable:!1,isPeriodic:t==="Interval",delay:t==="Timeout"||t==="Interval"?F[1]||0:void 0,args:F},me=F[0];F[0]=function(){try{return me.apply(this,arguments)}finally{let{handle:W,handleId:q,isPeriodic:X,isRefreshable:w}=H;!X&&!w&&(q?delete a[q]:W&&(W[En]=null))}};let te=mi(o,F[0],H,m,v);if(!te)return te;let{handleId:Me,handle:he,isRefreshable:D,isPeriodic:_}=te.data;if(Me)a[Me]=te;else if(he&&(he[En]=te,D&&!_)){let U=he.refresh;he.refresh=function(){let{zone:W,state:q}=te;return q==="notScheduled"?(te._state="scheduled",W._updateTaskCount(te,1)):q==="running"&&(te._state="scheduling"),U.call(this)}}return(A=he??Me)!=null?A:te}else return k.apply(i,F)}),r=nt(i,e,k=>function(y,F){let A=F[0],H;Ro(A)?(H=a[A],delete a[A]):(H=A?.[En],H?A[En]=null:H=A),H?.type?H.cancelFn&&H.zone.cancelTask(H):k.apply(i,F)})}function ta(i,o){let{isBrowser:e,isMix:t}=o.getGlobalObjects();if(!e&&!t||!i.customElements||!("customElements"in i))return;let n=["connectedCallback","disconnectedCallback","adoptedCallback","attributeChangedCallback","formAssociatedCallback","formDisabledCallback","formResetCallback","formStateRestoreCallback"];o.patchCallbacks(o,i.customElements,"customElements","define",n)}function na(i,o){if(Zone[o.symbol("patchEventTarget")])return;let{eventNames:e,zoneSymbolEventNames:t,TRUE_STR:n,FALSE_STR:r,ZONE_SYMBOL_PREFIX:a}=o.getGlobalObjects();for(let v=0;v<e.length;v++){let k=e[v],y=k+r,F=k+n,A=a+y,H=a+F;t[k]={},t[k][r]=A,t[k][n]=H}let m=i.EventTarget;if(!(!m||!m.prototype))return o.patchEventTarget(i,o,[m&&m.prototype]),!0}function ia(i,o){o.patchEventPrototype(i,o)}function Go(i,o,e){if(!e||e.length===0)return o;let t=e.filter(r=>r.target===i);if(t.length===0)return o;let n=t[0].ignoreProperties;return o.filter(r=>n.indexOf(r)===-1)}function Po(i,o,e,t){if(!i)return;let n=Go(i,o,e);No(i,n,t)}function ri(i){return Object.getOwnPropertyNames(i).filter(o=>o.startsWith("on")&&o.length>2).map(o=>o.substring(2))}function oa(i,o){if(In&&!Lo||Zone[i.symbol("patchEvents")])return;let e=o.__Zone_ignore_on_properties,t=[];if(fi){let n=window;t=t.concat(["Document","SVGElement","Element","HTMLElement","HTMLBodyElement","HTMLMediaElement","HTMLFrameSetElement","HTMLFrameElement","HTMLIFrameElement","HTMLMarqueeElement","Worker"]),Po(n,ri(n),e,li(n))}t=t.concat(["XMLHttpRequest","XMLHttpRequestEventTarget","IDBIndex","IDBRequest","IDBOpenDBRequest","IDBDatabase","IDBTransaction","IDBCursor","WebSocket"]);for(let n=0;n<t.length;n++){let r=o[t[n]];r?.prototype&&Po(r.prototype,ri(r.prototype),e)}}function ra(i){i.__load_patch("timers",o=>{let t="clear";Nt(o,"set",t,"Timeout"),Nt(o,"set",t,"Interval"),Nt(o,"set",t,"Immediate")}),i.__load_patch("requestAnimationFrame",o=>{Nt(o,"request","cancel","AnimationFrame"),Nt(o,"mozRequest","mozCancel","AnimationFrame"),Nt(o,"webkitRequest","webkitCancel","AnimationFrame")}),i.__load_patch("blocking",(o,e)=>{let t=["alert","prompt","confirm"];for(let n=0;n<t.length;n++){let r=t[n];nt(o,r,(a,m,v)=>function(k,y){return e.current.run(a,o,y,v)})}}),i.__load_patch("EventTarget",(o,e,t)=>{ia(o,t),na(o,t);let n=o.XMLHttpRequestEventTarget;n&&n.prototype&&t.patchEventTarget(o,t,[n.prototype])}),i.__load_patch("MutationObserver",(o,e,t)=>{Ut("MutationObserver"),Ut("WebKitMutationObserver")}),i.__load_patch("IntersectionObserver",(o,e,t)=>{Ut("IntersectionObserver")}),i.__load_patch("FileReader",(o,e,t)=>{Ut("FileReader")}),i.__load_patch("on_property",(o,e,t)=>{oa(t,o)}),i.__load_patch("customElements",(o,e,t)=>{ta(o,t)}),i.__load_patch("XHR",(o,e)=>{k(o);let t=Z("xhrTask"),n=Z("xhrSync"),r=Z("xhrListener"),a=Z("xhrScheduled"),m=Z("xhrURL"),v=Z("xhrErrorBeforeScheduled");function k(y){let F=y.XMLHttpRequest;if(!F)return;let A=F.prototype;function H(R){return R[t]}let me=A[ti],te=A[ni];if(!me){let R=y.XMLHttpRequestEventTarget;if(R){let V=R.prototype;me=V[ti],te=V[ni]}}let Me="readystatechange",he="scheduled";function D(R){let V=R.data,O=V.target;O[a]=!1,O[v]=!1;let ne=O[r];me||(me=O[ti],te=O[ni]),ne&&te.call(O,Me,ne);let Fe=O[r]=()=>{if(O.readyState===O.DONE)if(!V.aborted&&O[a]&&R.state===he){let ue=O[e.__symbol__("loadfalse")];if(O.status!==0&&ue&&ue.length>0){let Y=R.invoke;R.invoke=function(){let l=O[e.__symbol__("loadfalse")];for(let c=0;c<l.length;c++)l[c]===R&&l.splice(c,1);!V.aborted&&R.state===he&&Y.call(R)},ue.push(R)}else R.invoke()}else!V.aborted&&O[a]===!1&&(O[v]=!0)};return me.call(O,Me,Fe),O[t]||(O[t]=R),ce.apply(O,V.args),O[a]=!0,R}function _(){}function U(R){let V=R.data;return V.aborted=!0,L.apply(V.target,V.args)}let W=nt(A,"open",()=>function(R,V){return R[n]=V[2]==!1,R[m]=V[1],W.apply(R,V)}),q="XMLHttpRequest.send",X=Z("fetchTaskAborting"),w=Z("fetchTaskScheduling"),ce=nt(A,"send",()=>function(R,V){if(e.current[w]===!0||R[n])return ce.apply(R,V);{let O={target:R,url:R[m],isPeriodic:!1,args:V,aborted:!1},ne=mi(q,_,O,D,U);R&&R[v]===!0&&!O.aborted&&ne.state===he&&ne.invoke()}}),L=nt(A,"abort",()=>function(R,V){let O=H(R);if(O&&typeof O.type=="string"){if(O.cancelFn==null||O.data&&O.data.aborted)return;O.zone.cancelTask(O)}else if(e.current[X]===!0)return L.apply(R,V)})}}),i.__load_patch("geolocation",o=>{o.navigator&&o.navigator.geolocation&&Wr(o.navigator.geolocation,["getCurrentPosition","watchPosition"])}),i.__load_patch("PromiseRejectionEvent",(o,e)=>{function t(n){return function(r){jo(o,n).forEach(m=>{let v=o.PromiseRejectionEvent;if(v){let k=new v(n,{promise:r.promise,reason:r.rejection});m.invoke(k)}})}}o.PromiseRejectionEvent&&(e[Z("unhandledPromiseRejectionHandler")]=t("unhandledrejection"),e[Z("rejectionHandledHandler")]=t("rejectionhandled"))}),i.__load_patch("queueMicrotask",(o,e,t)=>{ea(o,t)})}function aa(i){i.__load_patch("ZoneAwarePromise",(o,e,t)=>{let n=Object.getOwnPropertyDescriptor,r=Object.defineProperty;function a(g){if(g&&g.toString===Object.prototype.toString){let p=g.constructor&&g.constructor.name;return(p||"")+": "+JSON.stringify(g)}return g?g.toString():Object.prototype.toString.call(g)}let m=t.symbol,v=[],k=o[m("DISABLE_WRAPPING_UNCAUGHT_PROMISE_REJECTION")]!==!1,y=m("Promise"),F=m("then"),A="__creationTrace__";t.onUnhandledError=g=>{if(t.showUncaughtError()){let p=g&&g.rejection;p?console.error("Unhandled Promise rejection:",p instanceof Error?p.message:p,"; Zone:",g.zone.name,"; Task:",g.task&&g.task.source,"; Value:",p,p instanceof Error?p.stack:void 0):console.error(g)}},t.microtaskDrainDone=()=>{for(;v.length;){let g=v.shift();try{g.zone.runGuarded(()=>{throw g.throwOriginal?g.rejection:g})}catch(p){me(p)}}};let H=m("unhandledPromiseRejectionHandler");function me(g){t.onUnhandledError(g);try{let p=e[H];typeof p=="function"&&p.call(this,g)}catch{}}function te(g){return g&&typeof g.then=="function"}function Me(g){return g}function he(g){return S.reject(g)}let D=m("state"),_=m("value"),U=m("finally"),W=m("parentPromiseValue"),q=m("parentPromiseState"),X="Promise.then",w=null,ce=!0,L=!1,R=0;function V(g,p){return s=>{try{ge(g,p,s)}catch(b){ge(g,!1,b)}}}let O=function(){let g=!1;return function(s){return function(){g||(g=!0,s.apply(null,arguments))}}},ne="Promise resolved with itself",Fe=m("currentTaskTrace");function ge(g,p,s){let b=O();if(g===s)throw new TypeError(ne);if(g[D]===w){let T=null;try{(typeof s=="object"||typeof s=="function")&&(T=s&&s.then)}catch(I){return b(()=>{ge(g,!1,I)})(),g}if(p!==L&&s instanceof S&&s.hasOwnProperty(D)&&s.hasOwnProperty(_)&&s[D]!==w)Y(s),ge(g,s[D],s[_]);else if(p!==L&&typeof T=="function")try{T.call(s,b(V(g,p)),b(V(g,!1)))}catch(I){b(()=>{ge(g,!1,I)})()}else{g[D]=p;let I=g[_];if(g[_]=s,g[U]===U&&p===ce&&(g[D]=g[q],g[_]=g[W]),p===L&&s instanceof Error){let C=e.currentTask&&e.currentTask.data&&e.currentTask.data[A];C&&r(s,Fe,{configurable:!0,enumerable:!1,writable:!0,value:C})}for(let C=0;C<I.length;)l(g,I[C++],I[C++],I[C++],I[C++]);if(I.length==0&&p==L){g[D]=R;let C=s;try{throw new Error("Uncaught (in promise): "+a(s)+(s&&s.stack?`
`+s.stack:""))}catch(N){C=N}k&&(C.throwOriginal=!0),C.rejection=s,C.promise=g,C.zone=e.current,C.task=e.currentTask,v.push(C),t.scheduleMicroTask()}}}return g}let ue=m("rejectionHandledHandler");function Y(g){if(g[D]===R){try{let p=e[ue];p&&typeof p=="function"&&p.call(this,{rejection:g[_],promise:g})}catch{}g[D]=L;for(let p=0;p<v.length;p++)g===v[p].promise&&v.splice(p,1)}}function l(g,p,s,b,T){Y(g);let I=g[D],C=I?typeof b=="function"?b:Me:typeof T=="function"?T:he;p.scheduleMicroTask(X,()=>{try{let N=g[_],z=!!s&&U===s[U];z&&(s[W]=N,s[q]=I);let B=p.run(C,void 0,z&&C!==he&&C!==Me?[]:[N]);ge(s,!0,B)}catch(N){ge(s,!1,N)}},s)}let c="function ZoneAwarePromise() { [native code] }",d=function(){},E=o.AggregateError;class S{static toString(){return c}static resolve(p){return p instanceof S?p:ge(new this(null),ce,p)}static reject(p){return ge(new this(null),L,p)}static withResolvers(){let p={};return p.promise=new S((s,b)=>{p.resolve=s,p.reject=b}),p}static any(p){if(!p||typeof p[Symbol.iterator]!="function")return Promise.reject(new E([],"All promises were rejected"));let s=[],b=0;try{for(let C of p)b++,s.push(S.resolve(C))}catch{return Promise.reject(new E([],"All promises were rejected"))}if(b===0)return Promise.reject(new E([],"All promises were rejected"));let T=!1,I=[];return new S((C,N)=>{for(let z=0;z<s.length;z++)s[z].then(B=>{T||(T=!0,C(B))},B=>{I.push(B),b--,b===0&&(T=!0,N(new E(I,"All promises were rejected")))})})}static race(p){let s,b,T=new this((N,z)=>{s=N,b=z});function I(N){s(N)}function C(N){b(N)}for(let N of p)te(N)||(N=this.resolve(N)),N.then(I,C);return T}static all(p){return S.allWithCallback(p)}static allSettled(p){return(this&&this.prototype instanceof S?this:S).allWithCallback(p,{thenCallback:b=>({status:"fulfilled",value:b}),errorCallback:b=>({status:"rejected",reason:b})})}static allWithCallback(p,s){let b,T,I=new this((B,J)=>{b=B,T=J}),C=2,N=0,z=[];for(let B of p){te(B)||(B=this.resolve(B));let J=N;try{B.then(ee=>{z[J]=s?s.thenCallback(ee):ee,C--,C===0&&b(z)},ee=>{s?(z[J]=s.errorCallback(ee),C--,C===0&&b(z)):T(ee)})}catch(ee){T(ee)}C++,N++}return C-=2,C===0&&b(z),I}constructor(p){let s=this;if(!(s instanceof S))throw new Error("Must be an instanceof Promise.");s[D]=w,s[_]=[];try{let b=O();p&&p(b(V(s,ce)),b(V(s,L)))}catch(b){ge(s,!1,b)}}get[Symbol.toStringTag](){return"Promise"}get[Symbol.species](){return S}then(p,s){var b;let T=(b=this.constructor)==null?void 0:b[Symbol.species];(!T||typeof T!="function")&&(T=this.constructor||S);let I=new T(d),C=e.current;return this[D]==w?this[_].push(C,I,p,s):l(this,C,I,p,s),I}catch(p){return this.then(null,p)}finally(p){var s;let b=(s=this.constructor)==null?void 0:s[Symbol.species];(!b||typeof b!="function")&&(b=S);let T=new b(d);T[U]=U;let I=e.current;return this[D]==w?this[_].push(I,T,p,p):l(this,I,T,p,p),T}}S.resolve=S.resolve,S.reject=S.reject,S.race=S.race,S.all=S.all;let Oe=o[y]=o.Promise;o.Promise=S;let Ne=m("thenPatched");function ze(g){let p=g.prototype,s=n(p,"then");if(s&&(s.writable===!1||!s.configurable))return;let b=p.then;p[F]=b,g.prototype.then=function(T,I){return new S((N,z)=>{b.call(this,N,z)}).then(T,I)},g[Ne]=!0}t.patchThen=ze;function yt(g){return function(p,s){let b=g.apply(p,s);if(b instanceof S)return b;let T=b.constructor;return T[Ne]||ze(T),b}}if(Oe){ze(Oe);let g=Oe.try;g&&typeof g=="function"&&(S.try=g),nt(o,"fetch",p=>yt(p))}return Promise[e.__symbol__("uncaughtPromiseErrors")]=v,S})}function la(i){i.__load_patch("toString",o=>{let e=Function.prototype.toString,t=Z("OriginalDelegate"),n=Z("Promise"),r=Z("Error"),a=function(){if(typeof this=="function"){let y=this[t];if(y)return typeof y=="function"?e.call(y):Object.prototype.toString.call(y);if(this===Promise){let F=o[n];if(F)return e.call(F)}if(this===Error){let F=o[r];if(F)return e.call(F)}}return e.call(this)};a[t]=e,Function.prototype.toString=a;let m=Object.prototype.toString,v="[object Promise]";Object.prototype.toString=function(){return typeof Promise=="function"&&this instanceof Promise?v:m.call(this)}})}function ca(i,o,e,t,n){let r=Zone.__symbol__(t);if(o[r])return;let a=o[r]=o[t];o[t]=function(m,v,k){return v&&v.prototype&&n.forEach(function(y){let F=`${e}.${t}::`+y,A=v.prototype;try{if(A.hasOwnProperty(y)){let H=i.ObjectGetOwnPropertyDescriptor(A,y);H&&H.value?(H.value=i.wrapWithCurrentZone(H.value,F),i._redefineProperty(v.prototype,y,H)):A[y]&&(A[y]=i.wrapWithCurrentZone(A[y],F))}else A[y]&&(A[y]=i.wrapWithCurrentZone(A[y],F))}catch{}}),a.call(o,m,v,k)},i.attachOriginToPatched(o[t],a)}function sa(i){i.__load_patch("util",(o,e,t)=>{let n=ri(o);t.patchOnProperties=No,t.patchMethod=nt,t.bindArguments=ui,t.patchMacroTask=Xr;let r=e.__symbol__("BLACK_LISTED_EVENTS"),a=e.__symbol__("UNPATCHED_EVENTS");o[a]&&(o[r]=o[a]),o[r]&&(e[r]=e[a]=o[r]),t.patchEventPrototype=Jr,t.patchEventTarget=Kr,t.ObjectDefineProperty=ai,t.ObjectGetOwnPropertyDescriptor=Wt,t.ObjectCreate=Gr,t.ArraySlice=Zr,t.patchClass=Ut,t.wrapWithCurrentZone=di,t.filterProperties=Go,t.attachOriginToPatched=it,t._redefineProperty=Object.defineProperty,t.patchCallbacks=ca,t.getGlobalObjects=()=>({globalSources:zo,zoneSymbolEventNames:Le,eventNames:n,isBrowser:fi,isMix:Lo,isNode:In,TRUE_STR:et,FALSE_STR:tt,ZONE_SYMBOL_PREFIX:qt,ADD_EVENT_LISTENER_STR:ci,REMOVE_EVENT_LISTENER_STR:si})})}function da(i){aa(i),la(i),sa(i)}var Zo=jr();da(Zo);ra(Zo);var ma=["*",[["mat-toolbar-row"]]],ua=["*","mat-toolbar-row"],hi=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return i})(),Uo=(()=>{class i{_elementRef=h(ye);_platform=h(mt);_document=h(gt);color;_toolbarRows;constructor(){}ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-toolbar"]],contentQueries:function(t,n,r){if(t&1&&Et(r,hi,5),t&2){let a;ae(a=le())&&(n._toolbarRows=a)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(t,n){t&2&&(Tt(n.color?"mat-"+n.color:""),K("mat-toolbar-multiple-rows",n._toolbarRows.length>0)("mat-toolbar-single-row",n._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:ua,decls:2,vars:0,template:function(t,n){t&1&&(Te(ma),ie(0),ie(1,1))},styles:[`.mat-toolbar {
  background: var(--mat-toolbar-container-background-color, var(--mat-sys-surface));
  color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--mat-toolbar-title-text-font, var(--mat-sys-title-large-font));
  font-size: var(--mat-toolbar-title-text-size, var(--mat-sys-title-large-size));
  line-height: var(--mat-toolbar-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-weight: var(--mat-toolbar-title-text-weight, var(--mat-sys-title-large-weight));
  letter-spacing: var(--mat-toolbar-title-text-tracking, var(--mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --mat-button-text-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
  --mat-button-outlined-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2,changeDetection:0})}return i})();var Wo=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[we]})}return i})();function qo(i){return Error(`Unable to find icon with the name "${i}"`)}function ha(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function $o(i){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${i}".`)}function Qo(i){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${i}".`)}var ot=class{url;svgText;options;svgElement=null;constructor(o,e,t){this.url=o,this.svgText=e,this.options=t}},Yo=(()=>{class i{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,t,n,r){this._httpClient=e,this._sanitizer=t,this._errorHandler=r,this._document=n}addSvgIcon(e,t,n){return this.addSvgIconInNamespace("",e,t,n)}addSvgIconLiteral(e,t,n){return this.addSvgIconLiteralInNamespace("",e,t,n)}addSvgIconInNamespace(e,t,n,r){return this._addSvgIconConfig(e,t,new ot(n,null,r))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,n,r){let a=this._sanitizer.sanitize(wt.HTML,n);if(!a)throw Qo(n);let m=Ft(a);return this._addSvgIconConfig(e,t,new ot("",m,r))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,n){return this._addSvgIconSetConfig(e,new ot(t,null,n))}addSvgIconSetLiteralInNamespace(e,t,n){let r=this._sanitizer.sanitize(wt.HTML,t);if(!r)throw Qo(t);let a=Ft(r);return this._addSvgIconSetConfig(e,new ot("",a,n))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(wt.RESOURCE_URL,e);if(!t)throw $o(e);let n=this._cachedIconsByUrl.get(t);return n?Ct(Fn(n)):this._loadSvgIconFromConfig(new ot(e,null)).pipe(on(r=>this._cachedIconsByUrl.set(t,r)),lt(r=>Fn(r)))}getNamedSvgIcon(e,t=""){let n=Xo(t,e),r=this._svgIconConfigs.get(n);if(r)return this._getSvgFromConfig(r);if(r=this._getIconConfigFromResolvers(t,e),r)return this._svgIconConfigs.set(n,r),this._getSvgFromConfig(r);let a=this._iconSetConfigs.get(t);return a?this._getSvgFromIconSetConfigs(e,a):Di(qo(n))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Ct(Fn(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(lt(t=>Fn(t)))}_getSvgFromIconSetConfigs(e,t){let n=this._extractIconWithNameFromAnySet(e,t);if(n)return Ct(n);let r=t.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(Oi(m=>{let k=`Loading icon set URL: ${this._sanitizer.sanitize(wt.RESOURCE_URL,a.url)} failed: ${m.message}`;return this._errorHandler.handleError(new Error(k)),Ct(null)})));return Ri(r).pipe(lt(()=>{let a=this._extractIconWithNameFromAnySet(e,t);if(!a)throw qo(e);return a}))}_extractIconWithNameFromAnySet(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.svgText&&r.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(r),m=this._extractSvgIconFromSet(a,e,r.options);if(m)return m}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(on(t=>e.svgText=t),lt(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Ct(null):this._fetchIcon(e).pipe(on(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,n){let r=e.querySelector(`[id="${t}"]`);if(!r)return null;let a=r.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,n);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),n);let m=this._svgElementFromString(Ft("<svg></svg>"));return m.appendChild(a),this._setSvgAttributes(m,n)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let n=t.querySelector("svg");if(!n)throw Error("<svg> tag not found");return n}_toSvgElement(e){let t=this._svgElementFromString(Ft("<svg></svg>")),n=e.attributes;for(let r=0;r<n.length;r++){let{name:a,value:m}=n[r];a!=="id"&&t.setAttribute(a,m)}for(let r=0;r<e.childNodes.length;r++)e.childNodes[r].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[r].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:n}=e,r=n?.withCredentials??!1;if(!this._httpClient)throw ha();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let a=this._sanitizer.sanitize(wt.RESOURCE_URL,t);if(!a)throw $o(t);let m=this._inProgressUrlFetches.get(a);if(m)return m;let v=this._httpClient.get(a,{responseType:"text",withCredentials:r}).pipe(lt(k=>Ft(k)),Li(()=>this._inProgressUrlFetches.delete(a)),zi());return this._inProgressUrlFetches.set(a,v),v}_addSvgIconConfig(e,t,n){return this._svgIconConfigs.set(Xo(e,t),n),this}_addSvgIconSetConfig(e,t){let n=this._iconSetConfigs.get(e);return n?n.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let n=0;n<this._resolvers.length;n++){let r=this._resolvers[n](t,e);if(r)return pa(r)?new ot(r.url,null,r.options):new ot(r,null)}}static \u0275fac=function(t){return new(t||i)(jt(Xe,8),jt(so),jt(gt,8),jt(cn))};static \u0275prov=Qe({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();function Fn(i){return i.cloneNode(!0)}function Xo(i,o){return i+":"+o}function pa(i){return!!(i.url&&i.options)}var ga=["*"],ba=new re("MAT_ICON_DEFAULT_OPTIONS"),_a=new re("mat-icon-location",{providedIn:"root",factory:()=>{let i=h(gt),o=i?i.location:null;return{getPathname:()=>o?o.pathname+o.search:""}}}),Ko=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],va=Ko.map(i=>`[${i}]`).join(", "),xa=/^url\(['"]?#(.*?)['"]?\)$/,zt=(()=>{class i{_elementRef=h(ye);_iconRegistry=h(Yo);_location=h(_a);_errorHandler=h(cn);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=en.EMPTY;constructor(){let e=h(new Mt("aria-hidden"),{optional:!0}),t=h(ba,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let n=e.childNodes[t];(n.nodeType!==1||n.nodeName.toLowerCase()==="svg")&&n.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(n=>n.length>0);this._previousFontSetClass.forEach(n=>e.classList.remove(n)),t.forEach(n=>e.classList.add(n)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((n,r)=>{n.forEach(a=>{r.setAttribute(a.name,`url('${e}#${a.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(va),n=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let r=0;r<t.length;r++)Ko.forEach(a=>{let m=t[r],v=m.getAttribute(a),k=v?v.match(xa):null;if(k){let y=n.get(m);y||(y=[],n.set(m,y)),y.push({name:a,value:k[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,n]=this._splitIconName(e);t&&(this._svgNamespace=t),n&&(this._svgName=n),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(n,t).pipe(Ai(1)).subscribe(r=>this._setSvgElement(r),r=>{let a=`Error retrieving icon ${t}:${n}! ${r.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(t,n){t&2&&(ke("data-mat-icon-type",n._usingFontIcon()?"font":"svg")("data-mat-icon-name",n._svgName||n.fontIcon)("data-mat-icon-namespace",n._svgNamespace||n.fontSet)("fontIcon",n._usingFontIcon()?n.fontIcon:null),Tt(n.color?"mat-"+n.color:""),K("mat-icon-inline",n.inline)("mat-icon-no-color",n.color!=="primary"&&n.color!=="accent"&&n.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",oe],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:ga,decls:1,vars:0,template:function(t,n){t&1&&(Te(),ie(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return i})(),Bt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[we]})}return i})();var $t=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new He;constructor(o=!1,e,t=!0,n){this._multiple=o,this._emitChanges=t,this.compareWith=n,e&&e.length&&(o?e.forEach(r=>this._markSelected(r)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...o){this._verifyValueAssignment(o),o.forEach(t=>this._markSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}deselect(...o){this._verifyValueAssignment(o),o.forEach(t=>this._unmarkSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}setSelection(...o){this._verifyValueAssignment(o);let e=this.selected,t=new Set(o.map(r=>this._getConcreteValue(r)));o.forEach(r=>this._markSelected(r)),e.filter(r=>!t.has(this._getConcreteValue(r,t))).forEach(r=>this._unmarkSelected(r));let n=this._hasQueuedChanges();return this._emitChangeEvent(),n}toggle(o){return this.isSelected(o)?this.deselect(o):this.select(o)}clear(o=!0){this._unmarkAll();let e=this._hasQueuedChanges();return o&&this._emitChangeEvent(),e}isSelected(o){return this._selection.has(this._getConcreteValue(o))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(o){this._multiple&&this.selected&&this._selected.sort(o)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(o){o=this._getConcreteValue(o),this.isSelected(o)||(this._multiple||this._unmarkAll(),this.isSelected(o)||this._selection.add(o),this._emitChanges&&this._selectedToEmit.push(o))}_unmarkSelected(o){o=this._getConcreteValue(o),this.isSelected(o)&&(this._selection.delete(o),this._emitChanges&&this._deselectedToEmit.push(o))}_unmarkAll(){this.isEmpty()||this._selection.forEach(o=>this._unmarkSelected(o))}_verifyValueAssignment(o){o.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(o,e){if(this.compareWith){e=e??this._selection;for(let t of e)if(this.compareWith(o,t))return t;return o}else return o}};var er=(()=>{class i{_animationsDisabled=ut();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(t,n){t&2&&K("mat-pseudo-checkbox-indeterminate",n.state==="indeterminate")("mat-pseudo-checkbox-checked",n.state==="checked")("mat-pseudo-checkbox-disabled",n.disabled)("mat-pseudo-checkbox-minimal",n.appearance==="minimal")("mat-pseudo-checkbox-full",n.appearance==="full")("_mat-animation-noopable",n._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(t,n){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--mat-pseudo-checkbox-full-unselected-icon-color, var(--mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--mat-pseudo-checkbox-full-selected-icon-color, var(--mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-full-selected-checkmark-color, var(--mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2,changeDetection:0})}return i})();var Ma=["button"],Sa=["*"];function Ia(i,o){if(i&1&&(u(0,"div",2),G(1,"mat-pseudo-checkbox",6),f()),i&2){let e=Ae();x(),$("disabled",e.disabled)}}var tr=new re("MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS",{providedIn:"root",factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})}),nr=new re("MatButtonToggleGroup"),Fa={provide:yn,useExisting:rn(()=>pi),multi:!0},Dn=class{source;value;constructor(o,e){this.source=o,this.value=e}},pi=(()=>{class i{_changeDetector=h(xt);_dir=h(gn,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=h(We).getId("mat-button-toggle-group-");vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(t=>t.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new ct;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}change=new ct;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=h(tr,{optional:!0});this.appearance=e&&e.appearance?e.appearance:"standard",this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new $t(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||po(e))return;let n=e.target.id,r=this._buttonToggles.toArray().findIndex(m=>m.buttonId===n),a=null;switch(e.keyCode){case 32:case 13:a=this._buttonToggles.get(r)||null;break;case 38:a=this._getNextButton(r,-1);break;case 37:a=this._getNextButton(r,this.dir==="ltr"?-1:1);break;case 40:a=this._getNextButton(r,1);break;case 39:a=this._getNextButton(r,this.dir==="ltr"?1:-1);break;default:return}a&&(e.preventDefault(),a._onButtonClick(),a.focus())}_emitChangeEvent(e){let t=new Dn(e,this.value);this._rawValue=t.value,this._controlValueAccessorChangeFn(t.value),this.change.emit(t)}_syncButtonToggle(e,t,n=!1,r=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?t?this._selectionModel.select(e):this._selectionModel.deselect(e):r=!0,r?Promise.resolve().then(()=>this._updateModelValue(e,n)):this._updateModelValue(e,n)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>"u"?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(t=>e.value!=null&&t===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let t=this._buttonToggles.get(e);if(!t.disabled){t.tabIndex=0;break}}}_getNextButton(e,t){let n=this._buttonToggles;for(let r=1;r<=n.length;r++){let a=(e+t*r+n.length)%n.length,m=n.get(a);if(m&&!m.disabled)return m}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let t=this._buttonToggles.toArray();if(this.multiple&&e?(Array.isArray(e),this._clearSelection(),e.forEach(n=>this._selectValue(n,t))):(this._clearSelection(),this._selectValue(e,t)),!this.multiple&&t.every(n=>n.tabIndex===-1)){for(let n of t)if(!n.disabled){n.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,t){for(let n of t)if(n.value===e){n.checked=!0,this._selectionModel.select(n),this.multiple||(n.tabIndex=0);break}}_updateModelValue(e,t){t&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["mat-button-toggle-group"]],contentQueries:function(t,n,r){if(t&1&&Et(r,Rn,5),t&2){let a;ae(a=le())&&(n._buttonToggles=a)}},hostAttrs:[1,"mat-button-toggle-group"],hostVars:6,hostBindings:function(t,n){t&1&&Q("keydown",function(a){return n._keydown(a)}),t&2&&(ke("role",n.multiple?"group":"radiogroup")("aria-disabled",n.disabled),K("mat-button-toggle-vertical",n.vertical)("mat-button-toggle-group-appearance-standard",n.appearance==="standard"))},inputs:{appearance:"appearance",name:"name",vertical:[2,"vertical","vertical",oe],value:"value",multiple:[2,"multiple","multiple",oe],disabled:[2,"disabled","disabled",oe],disabledInteractive:[2,"disabledInteractive","disabledInteractive",oe],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",oe],hideMultipleSelectionIndicator:[2,"hideMultipleSelectionIndicator","hideMultipleSelectionIndicator",oe]},outputs:{valueChange:"valueChange",change:"change"},exportAs:["matButtonToggleGroup"],features:[Ue([Fa,{provide:nr,useExisting:i}])]})}return i})(),Rn=(()=>{class i{_changeDetectorRef=h(xt);_elementRef=h(ye);_focusMonitor=h(fo);_idGenerator=h(We);_animationDisabled=ut();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ct;constructor(){h(It).load(_n);let e=h(nr,{optional:!0}),t=h(new Mt("tabindex"),{optional:!0})||"",n=h(tr,{optional:!0});this._tabIndex=st(parseInt(t)||0),this.buttonToggleGroup=e,this._appearance=n&&n.appearance?n.appearance:"standard",this._disabledInteractive=n?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId("mat-button-toggle-"),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add("mat-button-toggle-animations-enabled"),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let t=this.buttonToggleGroup._buttonToggles.find(n=>n.tabIndex===0);t&&(t.tabIndex=-1),this.tabIndex=0}this.change.emit(new Dn(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-button-toggle"]],viewQuery:function(t,n){if(t&1&&_t(Ma,5),t&2){let r;ae(r=le())&&(n._buttonElement=r.first)}},hostAttrs:["role","presentation",1,"mat-button-toggle"],hostVars:14,hostBindings:function(t,n){t&1&&Q("focus",function(){return n.focus()}),t&2&&(ke("aria-label",null)("aria-labelledby",null)("id",n.id)("name",null),K("mat-button-toggle-standalone",!n.buttonToggleGroup)("mat-button-toggle-checked",n.checked)("mat-button-toggle-disabled",n.disabled)("mat-button-toggle-disabled-interactive",n.disabledInteractive)("mat-button-toggle-appearance-standard",n.appearance==="standard"))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],id:"id",name:"name",value:"value",tabIndex:"tabIndex",disableRipple:[2,"disableRipple","disableRipple",oe],appearance:"appearance",checked:[2,"checked","checked",oe],disabled:[2,"disabled","disabled",oe],disabledInteractive:[2,"disabledInteractive","disabledInteractive",oe]},outputs:{change:"change"},exportAs:["matButtonToggle"],ngContentSelectors:Sa,decls:7,vars:13,consts:[["button",""],["type","button",1,"mat-button-toggle-button","mat-focus-indicator",3,"click","id","disabled"],[1,"mat-button-toggle-checkbox-wrapper"],[1,"mat-button-toggle-label-content"],[1,"mat-button-toggle-focus-overlay"],["matRipple","",1,"mat-button-toggle-ripple",3,"matRippleTrigger","matRippleDisabled"],["state","checked","aria-hidden","true","appearance","minimal",3,"disabled"]],template:function(t,n){if(t&1&&(Te(),u(0,"button",1,0),Q("click",function(){return n._onButtonClick()}),se(2,Ia,2,1,"div",2),u(3,"span",3),ie(4),f()(),G(5,"span",4)(6,"span",5)),t&2){let r=Ke(1);$("id",n.buttonId)("disabled",n.disabled&&!n.disabledInteractive||null),ke("role",n.isSingleSelector()?"radio":"button")("tabindex",n.disabled&&!n.disabledInteractive?-1:n.tabIndex)("aria-pressed",n.isSingleSelector()?null:n.checked)("aria-checked",n.isSingleSelector()?n.checked:null)("name",n._getButtonName())("aria-label",n.ariaLabel)("aria-labelledby",n.ariaLabelledby)("aria-disabled",n.disabled&&n.disabledInteractive?"true":null),x(2),de(n.buttonToggleGroup&&(!n.buttonToggleGroup.multiple&&!n.buttonToggleGroup.hideSingleSelectionIndicator||n.buttonToggleGroup.multiple&&!n.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),x(4),$("matRippleTrigger",r)("matRippleDisabled",n.disableRipple||n.disabled)}},dependencies:[bn,er],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-button-toggle-selected-state-text-color, var(--mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--mat-button-toggle-legacy-text-color);
  font-family: var(--mat-button-toggle-legacy-label-text-font);
  font-size: var(--mat-button-toggle-legacy-label-text-size);
  line-height: var(--mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--mat-button-toggle-legacy-label-text-tracking);
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--mat-button-toggle-legacy-disabled-state-background-color);
  --mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--mat-button-toggle-text-color, var(--mat-sys-on-surface));
  background-color: var(--mat-button-toggle-background-color, transparent);
  font-family: var(--mat-button-toggle-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-toggle-label-text-size, var(--mat-sys-label-large-size));
  line-height: var(--mat-button-toggle-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-weight: var(--mat-button-toggle-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-button-toggle-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--mat-button-toggle-divider-color, var(--mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--mat-button-toggle-selected-state-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-toggle-selected-state-background-color, var(--mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--mat-button-toggle-state-layer-color, var(--mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--mat-button-toggle-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --mat-focus-indicator-border-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
  border-top-left-radius: var(--mat-button-toggle-shape, var(--mat-sys-corner-extra-large));
}
`],encapsulation:2,changeDetection:0})}return i})(),ir=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[go,Rn,we]})}return i})();function Ra(i,o){if(i&1){let e=un();u(0,"mat-button-toggle",2),Q("click",function(){let n=an(e).$implicit,r=Ae();return ln(r.useLanguage(n))}),M(1),f()}if(i&2){let e=o.$implicit;$("value",e),$i("aria-label",e),x(),Ce(" ",e.toUpperCase()," ")}}var Pn=class i{currentLang="en";languages;translate;constructor(){this.translate=h(xn),this.currentLang=this.translate.getCurrentLang(),this.languages=[...this.translate.getLangs()]}useLanguage(o){this.translate.use(o),this.currentLang=o}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=j({type:i,selectors:[["app-language-switcher"]],decls:3,vars:1,consts:[["appearance","standard","aria-label","Preferred language","name","language",3,"value"],[3,"value","aria-label"],[3,"click","value","aria-label"]],template:function(e,t){e&1&&(u(0,"mat-button-toggle-group",0),Xi(1,Ra,2,3,"mat-button-toggle",1,Qi),f()),e&2&&($("value",t.currentLang),x(),Yi(t.languages))},dependencies:[ir,pi,Rn],encapsulation:2})};function Pa(i,o){i&1&&(u(0,"a",6),M(1),Se(2,"translate"),f(),u(3,"a",7),M(4),Se(5,"translate"),f(),u(6,"a",8),M(7),Se(8,"translate"),f(),u(9,"a",9),M(10),Se(11,"translate"),f(),u(12,"a",10),M(13),Se(14,"translate"),f(),u(15,"a",11),M(16),Se(17,"translate"),f()),i&2&&(x(),Ce(" ",Ie(2,6,"option.home")," "),x(3),Ce(" ",Ie(5,8,"option.services")," "),x(3),Ce(" ",Ie(8,10,"option.veterinaries")," "),x(3),Ce(" ",Ie(11,12,"option.appointments")," "),x(3),Ce(" ",Ie(14,14,"option.contacts")," "),x(3),Ce(" ",Ie(17,16,"option.medical-history")," "))}function Oa(i,o){i&1&&(u(0,"a",12),M(1),Se(2,"translate"),f(),u(3,"a",13),M(4),Se(5,"translate"),f(),u(6,"a",14),M(7),Se(8,"translate"),f(),u(9,"a",15),M(10),Se(11,"translate"),f(),u(12,"a",16),M(13),Se(14,"translate"),f()),i&2&&(x(),Ce(" ",Ie(2,5,"nav.dashboard")," "),x(3),Ce(" ",Ie(5,7,"nav.medicalAgenda")," "),x(3),Ce(" ",Ie(8,9,"nav.patients")," "),x(3),Ce(" ",Ie(11,11,"nav.monitoring")," "),x(3),Ce(" ",Ie(14,13,"nav.settings")," "))}var Xt=class i{router=h(dt);userRole="owner";ngOnInit(){let o=localStorage.getItem("petcare_session");if(o){let e=JSON.parse(o);e.isVet===!0||e.role==="vet"?this.userRole="vet":this.userRole="owner"}}logout(){localStorage.removeItem("petcare_session"),localStorage.removeItem("petcare_email"),localStorage.removeItem("petcare_userId"),localStorage.removeItem("petcare_firstName"),localStorage.removeItem("petcare_lastName"),this.router.navigate(["/login"])}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=j({type:i,selectors:[["app-layout"]],decls:16,vars:8,consts:[[1,"toolbar"],[1,"logo"],[1,"nav-links"],[1,"spacer"],[1,"btn-logout",3,"click"],[1,"material-icons"],["mat-button","","routerLink","/home","routerLinkActive","active-link"],["mat-button","","routerLink","/services","routerLinkActive","active-link"],["mat-button","","routerLink","/veterinaries","routerLinkActive","active-link"],["mat-button","","routerLink","/appointments","routerLinkActive","active-link"],["mat-button","","routerLink","/contacts","routerLinkActive","active-link"],["mat-button","","routerLink","/medical-history","routerLinkActive","active-link"],["mat-button","","routerLink","/vet-care/dashboard","routerLinkActive","active-link"],["mat-button","","routerLink","/vet-care/medical-agenda","routerLinkActive","active-link"],["mat-button","","routerLink","/vet-care/patients","routerLinkActive","active-link"],["mat-button","","routerLink","/vet-care/monitoring","routerLinkActive","active-link"],["mat-button","","routerLink","/vet-care/settings","routerLinkActive","active-link"]],template:function(e,t){e&1&&(u(0,"mat-toolbar",0)(1,"mat-toolbar-row")(2,"h1",1),M(3),Se(4,"translate"),f(),u(5,"div",2),se(6,Pa,18,18),se(7,Oa,15,15),f(),G(8,"div",3)(9,"app-language-switcher"),u(10,"button",4),Q("click",function(){return t.logout()}),u(11,"i",5),M(12,"logout"),f(),M(13),Se(14,"translate"),f()()(),G(15,"router-outlet")),e&2&&(x(3),Ce(" ",Ie(4,4,"app.title")," "),x(3),de(t.userRole==="owner"?6:-1),x(),de(t.userRole==="vet"?7:-1),x(6),Ce(" ",Ie(14,6,"auth.logout")," "))},dependencies:[pn,St,mo,Wo,Uo,hi,Dt,ft,Bt,Pn,vo],styles:[".toolbar[_ngcontent-%COMP%]{background-color:#17345d;color:#fff;padding:0 20px;position:sticky;top:0;z-index:1000}.toolbar[_ngcontent-%COMP%]   .mat-toolbar-row[_ngcontent-%COMP%]{justify-content:space-between;gap:16px}.logo[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:600;margin:0;white-space:nowrap}.nav-links[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;flex-wrap:wrap}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#fff;font-size:.875rem;font-weight:500;text-transform:none;letter-spacing:normal;transition:background-color .2s}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{background-color:#ffffff1a}.nav-links[_ngcontent-%COMP%]   a.active-link[_ngcontent-%COMP%]{border-bottom:2px solid white;border-radius:0}.mat-spacer[_ngcontent-%COMP%]{flex:1 1 auto}.actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{color:#fff}@media(max-width:700px){.toolbar[_ngcontent-%COMP%]{padding:0 12px}.logo[_ngcontent-%COMP%]{font-size:1.2rem}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{font-size:.75rem;padding:0 8px}.actions[_ngcontent-%COMP%]{gap:2px}}"]})};var Aa=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(t,n){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2,changeDetection:0})}return i})(),La={passive:!0},rr=(()=>{class i{_platform=h(mt);_ngZone=h(De);_renderer=h(Ui).createRenderer(null,null);_styleLoader=h(It);_monitoredElements=new Map;constructor(){}monitor(e){if(!this._platform.isBrowser)return Fi;this._styleLoader.load(Aa);let t=ei(e),n=this._monitoredElements.get(t);if(n)return n.subject;let r=new He,a="cdk-text-field-autofilled",m=k=>{k.animationName==="cdk-text-field-autofill-start"&&!t.classList.contains(a)?(t.classList.add(a),this._ngZone.run(()=>r.next({target:k.target,isAutofilled:!0}))):k.animationName==="cdk-text-field-autofill-end"&&t.classList.contains(a)&&(t.classList.remove(a),this._ngZone.run(()=>r.next({target:k.target,isAutofilled:!1})))},v=this._ngZone.runOutsideAngular(()=>(t.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(t,"animationstart",m,La)));return this._monitoredElements.set(t,{subject:r,unlisten:v}),r}stopMonitoring(e){let t=ei(e),n=this._monitoredElements.get(t);n&&(n.unlisten(),n.subject.complete(),t.classList.remove("cdk-text-field-autofill-monitored"),t.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static \u0275fac=function(t){return new(t||i)};static \u0275prov=Qe({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var ar=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({})}return i})();var lr=new re("MAT_INPUT_VALUE_ACCESSOR");var gi=class{_box;_destroyed=new He;_resizeSubject=new He;_resizeObserver;_elementObservables=new Map;constructor(o){this._box=o,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(o){return this._elementObservables.has(o)||this._elementObservables.set(o,new Ii(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(o,{box:this._box}),()=>{this._resizeObserver?.unobserve(o),t.unsubscribe(),this._elementObservables.delete(o)}}).pipe(tn(e=>e.some(t=>t.target===o)),Bi({bufferSize:1,refCount:!0}),nn(this._destroyed))),this._elementObservables.get(o)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},cr=(()=>{class i{_cleanupErrorListener;_observers=new Map;_ngZone=h(De);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let n=t?.box||"content-box";return this._observers.has(n)||this._observers.set(n,new gi(n)),this._observers.get(n).observe(e)}static \u0275fac=function(t){return new(t||i)};static \u0275prov=Qe({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Na=["notch"],za=["matFormFieldNotchedOutline",""],Ba=["*"],sr=["iconPrefixContainer"],dr=["textPrefixContainer"],mr=["iconSuffixContainer"],ur=["textSuffixContainer"],Va=["textField"],Ha=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],ja=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function Ga(i,o){i&1&&G(0,"span",21)}function Za(i,o){if(i&1&&(u(0,"label",20),ie(1,1),se(2,Ga,1,0,"span",21),f()),i&2){let e=Ae(2);$("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),ke("for",e._control.disableAutomaticLabeling?null:e._control.id),x(2),de(!e.hideRequiredMarker&&e._control.required?2:-1)}}function Ua(i,o){if(i&1&&se(0,Za,3,5,"label",20),i&2){let e=Ae();de(e._hasFloatingLabel()?0:-1)}}function Wa(i,o){i&1&&G(0,"div",7)}function qa(i,o){}function $a(i,o){if(i&1&&mn(0,qa,0,0,"ng-template",13),i&2){Ae(2);let e=Ke(1);$("ngTemplateOutlet",e)}}function Qa(i,o){if(i&1&&(u(0,"div",9),se(1,$a,1,1,null,13),f()),i&2){let e=Ae();$("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),x(),de(e._forceDisplayInfixLabel()?-1:1)}}function Xa(i,o){i&1&&(u(0,"div",10,2),ie(2,2),f())}function Ya(i,o){i&1&&(u(0,"div",11,3),ie(2,3),f())}function Ka(i,o){}function Ja(i,o){if(i&1&&mn(0,Ka,0,0,"ng-template",13),i&2){Ae();let e=Ke(1);$("ngTemplateOutlet",e)}}function el(i,o){i&1&&(u(0,"div",14,4),ie(2,4),f())}function tl(i,o){i&1&&(u(0,"div",15,5),ie(2,5),f())}function nl(i,o){i&1&&G(0,"div",16)}function il(i,o){i&1&&(u(0,"div",18),ie(1,6),f())}function ol(i,o){if(i&1&&(u(0,"mat-hint",22),M(1),f()),i&2){let e=Ae(2);$("id",e._hintLabelId),x(),vt(e.hintLabel)}}function rl(i,o){if(i&1&&(u(0,"div",19),se(1,ol,2,2,"mat-hint",22),ie(2,7),G(3,"div",23),ie(4,8),f()),i&2){let e=Ae();x(),de(e.hintLabel?1:-1)}}var Ye=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["mat-label"]]})}return i})(),vr=new re("MatError"),Ln=(()=>{class i{id=h(We).getId("mat-mdc-error-");constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(t,n){t&2&&bt("id",n.id)},inputs:{id:"id"},features:[Ue([{provide:vr,useExisting:i}])]})}return i})(),An=(()=>{class i{align="start";id=h(We).getId("mat-mdc-hint-");static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(t,n){t&2&&(bt("id",n.id),ke("align",null),K("mat-mdc-form-field-hint-end",n.align==="end"))},inputs:{align:"align",id:"id"}})}return i})(),xr=new re("MatPrefix"),Nn=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["","matPrefix",""],["","matIconPrefix",""],["","matTextPrefix",""]],inputs:{_isTextSelector:[0,"matTextPrefix","_isTextSelector"]},features:[Ue([{provide:xr,useExisting:i}])]})}return i})(),yr=new re("MatSuffix"),zn=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[Ue([{provide:yr,useExisting:i}])]})}return i})(),kr=new re("FloatingLabelParent"),fr=(()=>{class i{_elementRef=h(ye);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=h(cr);_ngZone=h(De);_parent=h(kr);_resizeSubscription=new en;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return al(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(t,n){t&2&&K("mdc-floating-label--float-above",n.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return i})();function al(i){let o=i;if(o.offsetParent!==null)return o.scrollWidth;let e=o.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var hr="mdc-line-ripple--active",On="mdc-line-ripple--deactivating",pr=(()=>{class i{_elementRef=h(ye);_cleanupTransitionEnd;constructor(){let e=h(De),t=h(Gt);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(On),e.add(hr)}deactivate(){this._elementRef.nativeElement.classList.add(On)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,n=t.contains(On);e.propertyName==="opacity"&&n&&t.remove(hr,On)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return i})(),gr=(()=>{class i{_elementRef=h(ye);_ngZone=h(De);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(".mdc-floating-label");t?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(t.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width="":t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(t,n){if(t&1&&_t(Na,5),t&2){let r;ae(r=le())&&(n._notch=r.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(t,n){t&2&&K("mdc-notched-outline--notched",n.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:za,ngContentSelectors:Ba,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(t,n){t&1&&(Te(),Xn(0,"div",1),$n(1,"div",2,0),ie(3),Qn(),Xn(4,"div",3))},encapsulation:2,changeDetection:0})}return i})(),bi=(()=>{class i{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i})}return i})();var _i=new re("MatFormField"),ll=new re("MAT_FORM_FIELD_DEFAULT_OPTIONS"),br="fill",cl="auto",_r="fixed",sl="translateY(-50%)",rt=(()=>{class i{_elementRef=h(ye);_changeDetectorRef=h(xt);_platform=h(mt);_idGenerator=h(We);_ngZone=h(De);_defaults=h(ll,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Zt("iconPrefixContainer");_textPrefixContainerSignal=Zt("textPrefixContainer");_iconSuffixContainerSignal=Zt("iconSuffixContainer");_textSuffixContainerSignal=Zt("textSuffixContainer");_prefixSuffixContainers=fn(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=to(Ye);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Je(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||cl}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||br;this._appearanceSignal.set(t)}_appearanceSignal=st(br);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||_r}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||_r}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new He;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=ut();constructor(){let e=this._defaults,t=h(gn);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),sn(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=fn(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let t=this._control,n="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(n+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(n+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges.pipe(Vi([void 0,void 0]),lt(()=>[t.errorState,t.userAriaDescribedBy]),Ni(),tn(([[r,a],[m,v]])=>r!==m||a!==v)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&(this._valueChanges=t.ngControl.valueChanges.pipe(nn(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Pi(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){oo({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=fn(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let t=this._control?this._control.ngControl:null;return t&&t[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let r=this._hintChildren?this._hintChildren.find(m=>m.align==="start"):null,a=this._hintChildren?this._hintChildren.find(m=>m.align==="end"):null;r?e.push(r.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(r=>r.id));let t=this._control.describedByIds,n;if(t){let r=this._describedByIds||e;n=e.concat(t.filter(a=>a&&!r.includes(a)))}else n=e;this._control.setDescribedByIds(n),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,n=this._iconSuffixContainer?.nativeElement,r=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,m=t?.getBoundingClientRect().width??0,v=n?.getBoundingClientRect().width??0,k=r?.getBoundingClientRect().width??0,y=this._currentDirection==="rtl"?"-1":"1",F=`${a+m}px`,H=`calc(${y} * (${F} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,me=`var(--mat-mdc-form-field-label-transform, ${sl} translateX(${H}))`,te=a+m+v+k;return[me,te]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,n]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),n!==null&&this._notchedOutline?._setMaxWidth(n)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-form-field"]],contentQueries:function(t,n,r){if(t&1&&(Ki(r,n._labelChild,Ye,5),Et(r,bi,5)(r,xr,5)(r,yr,5)(r,vr,5)(r,An,5)),t&2){Yn();let a;ae(a=le())&&(n._formFieldControl=a.first),ae(a=le())&&(n._prefixChildren=a),ae(a=le())&&(n._suffixChildren=a),ae(a=le())&&(n._errorChildren=a),ae(a=le())&&(n._hintChildren=a)}},viewQuery:function(t,n){if(t&1&&(Ji(n._iconPrefixContainerSignal,sr,5)(n._textPrefixContainerSignal,dr,5)(n._iconSuffixContainerSignal,mr,5)(n._textSuffixContainerSignal,ur,5),_t(Va,5)(sr,5)(dr,5)(mr,5)(ur,5)(fr,5)(gr,5)(pr,5)),t&2){Yn(4);let r;ae(r=le())&&(n._textField=r.first),ae(r=le())&&(n._iconPrefixContainer=r.first),ae(r=le())&&(n._textPrefixContainer=r.first),ae(r=le())&&(n._iconSuffixContainer=r.first),ae(r=le())&&(n._textSuffixContainer=r.first),ae(r=le())&&(n._floatingLabel=r.first),ae(r=le())&&(n._notchedOutline=r.first),ae(r=le())&&(n._lineRipple=r.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(t,n){t&2&&K("mat-mdc-form-field-label-always-float",n._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",n._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",n._hasIconSuffix)("mat-form-field-invalid",n._control.errorState)("mat-form-field-disabled",n._control.disabled)("mat-form-field-autofilled",n._control.autofilled)("mat-form-field-appearance-fill",n.appearance=="fill")("mat-form-field-appearance-outline",n.appearance=="outline")("mat-form-field-hide-placeholder",n._hasFloatingLabel()&&!n._shouldLabelFloat())("mat-primary",n.color!=="accent"&&n.color!=="warn")("mat-accent",n.color==="accent")("mat-warn",n.color==="warn")("ng-untouched",n._shouldForward("untouched"))("ng-touched",n._shouldForward("touched"))("ng-pristine",n._shouldForward("pristine"))("ng-dirty",n._shouldForward("dirty"))("ng-valid",n._shouldForward("valid"))("ng-invalid",n._shouldForward("invalid"))("ng-pending",n._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Ue([{provide:_i,useExisting:i},{provide:kr,useExisting:i}])],ngContentSelectors:ja,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(t,n){if(t&1&&(Te(Ha),mn(0,Ua,1,1,"ng-template",null,0,eo),u(2,"div",6,1),Q("click",function(a){return n._control.onContainerClick(a)}),se(4,Wa,1,0,"div",7),u(5,"div",8),se(6,Qa,2,2,"div",9),se(7,Xa,3,0,"div",10),se(8,Ya,3,0,"div",11),u(9,"div",12),se(10,Ja,1,1,null,13),ie(11),f(),se(12,el,3,0,"div",14),se(13,tl,3,0,"div",15),f(),se(14,nl,1,0,"div",16),f(),u(15,"div",17),se(16,il,2,0,"div",18)(17,rl,5,1,"div",19),f()),t&2){let r;x(2),K("mdc-text-field--filled",!n._hasOutline())("mdc-text-field--outlined",n._hasOutline())("mdc-text-field--no-label",!n._hasFloatingLabel())("mdc-text-field--disabled",n._control.disabled)("mdc-text-field--invalid",n._control.errorState),x(2),de(!n._hasOutline()&&!n._control.disabled?4:-1),x(2),de(n._hasOutline()?6:-1),x(),de(n._hasIconPrefix?7:-1),x(),de(n._hasTextPrefix?8:-1),x(2),de(!n._hasOutline()||n._forceDisplayInfixLabel()?10:-1),x(2),de(n._hasTextSuffix?12:-1),x(),de(n._hasIconSuffix?13:-1),x(),de(n._hasOutline()?-1:14),x(),K("mat-mdc-form-field-subscript-dynamic-size",n.subscriptSizing==="dynamic");let a=n._getSubscriptMessageType();x(),de((r=a)==="error"?16:r==="hint"?17:-1)}},dependencies:[fr,gr,ro,pr,An],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2,changeDetection:0})}return i})();var Cr=(()=>{class i{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}static \u0275fac=function(t){return new(t||i)};static \u0275prov=Qe({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();var Bn=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(o,e,t,n,r){this._defaultMatcher=o,this.ngControl=e,this._parentFormGroup=t,this._parentForm=n,this._stateChanges=r}updateErrorState(){let o=this.errorState,e=this._parentFormGroup||this._parentForm,t=this.matcher||this._defaultMatcher,n=this.ngControl?this.ngControl.control:null,r=t?.isErrorState(n,e)??!1;r!==o&&(this.errorState=r,this._stateChanges.next())}};var Yt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[ho,rt,we]})}return i})();var dl=["button","checkbox","file","hidden","image","radio","range","reset","submit"],ml=new re("MAT_INPUT_CONFIG"),Vt=(()=>{class i{_elementRef=h(ye);_platform=h(mt);ngControl=h(ko,{optional:!0,self:!0});_autofillMonitor=h(rr);_ngZone=h(De);_formField=h(_i,{optional:!0});_renderer=h(Gt);_uid=h(We).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=h(ml,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new He;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Je(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(ht.required)??!1}set required(e){this._required=Je(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Jn().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Je(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Jn().has(e));constructor(){let e=h(At,{optional:!0}),t=h(Cn,{optional:!0}),n=h(Cr),r=h(lr,{optional:!0,self:!0}),a=this._elementRef.nativeElement,m=a.nodeName.toLowerCase();r?qi(r.value)?this._signalBasedValueAccessor=r:this._inputValueAccessor=r:this._inputValueAccessor=a,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(a,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new Bn(n,this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=m==="select",this._isTextarea=m==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=a.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&sn(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type==="number"?(t.type="text",t.setSelectionRange(0,0),t.type="number"):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute("placeholder",e):t.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){dl.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(t){return new(t||i)};static \u0275dir=xe({type:i,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(t,n){t&1&&Q("focus",function(){return n._focusChanged(!0)})("blur",function(){return n._focusChanged(!1)})("input",function(){return n._onInput()}),t&2&&(bt("id",n.id)("disabled",n.disabled&&!n.disabledInteractive)("required",n.required),ke("name",n.name||null)("readonly",n._getReadonlyAttribute())("aria-disabled",n.disabled&&n.disabledInteractive?"true":null)("aria-invalid",n.empty&&n.required?null:n.errorState)("aria-required",n.required)("id",n.id),K("mat-input-server",n._isServer)("mat-mdc-form-field-textarea-control",n._isInFormField&&n._isTextarea)("mat-mdc-form-field-input-control",n._isInFormField)("mat-mdc-input-disabled-interactive",n.disabledInteractive)("mdc-text-field__input",n._isInFormField)("mat-mdc-native-select-inline",n._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",oe]},exportAs:["matInput"],features:[Ue([{provide:bi,useExisting:i}]),dn]})}return i})(),Vn=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[Yt,Yt,ar,we]})}return i})();var ul=["mat-internal-form-field",""],fl=["*"],Er=(()=>{class i{labelPosition="after";static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["div","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(t,n){t&2&&K("mdc-form-field--align-end",n.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},attrs:ul,ngContentSelectors:fl,decls:1,vars:0,template:function(t,n){t&1&&(Te(),ie(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2,changeDetection:0})}return i})();var hl=["input"],pl=["label"],gl=["*"],vi={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},bl=new re("mat-checkbox-default-options",{providedIn:"root",factory:()=>vi}),Ee=(function(i){return i[i.Init=0]="Init",i[i.Checked=1]="Checked",i[i.Unchecked=2]="Unchecked",i[i.Indeterminate=3]="Indeterminate",i})(Ee||{}),xi=class{source;checked},Kt=(()=>{class i{_elementRef=h(ye);_changeDetectorRef=h(xt);_ngZone=h(De);_animationsDisabled=ut();_options=h(bl,{optional:!0});focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let t=new xi;return t.source=this,t.checked=e,t}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new ct;indeterminateChange=new ct;value;disableRipple=!1;_inputElement;_labelElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=Ee.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){h(It).load(_n);let e=h(new Mt("tabindex"),{optional:!0});this._options=this._options||vi,this.color=this._options.color||vi.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=h(We).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let t=e!=this._indeterminate();this._indeterminate.set(e),t&&(e?this._transitionCheckState(Ee.Indeterminate):this._transitionCheckState(this.checked?Ee.Checked:Ee.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=st(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let t=this._currentCheckState,n=this._getAnimationTargetElement();if(!(t===e||!n)&&(this._currentAnimationClass&&n.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(t,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){n.classList.add(this._currentAnimationClass);let r=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{n.classList.remove(r)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!=="noop"?(this.indeterminate&&e!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?Ee.Checked:Ee.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,t){if(this._animationsDisabled)return"";switch(e){case Ee.Init:if(t===Ee.Checked)return this._animationClasses.uncheckedToChecked;if(t==Ee.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case Ee.Unchecked:return t===Ee.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case Ee.Checked:return t===Ee.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case Ee.Indeterminate:return t===Ee.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(e){let t=this._inputElement;t&&(t.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_onTouchTargetClick(){this._handleInputClick(),this.disabled||this._inputElement.nativeElement.focus()}_preventBubblingFromLabel(e){e.target&&this._labelElement.nativeElement.contains(e.target)&&e.stopPropagation()}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-checkbox"]],viewQuery:function(t,n){if(t&1&&_t(hl,5)(pl,5),t&2){let r;ae(r=le())&&(n._inputElement=r.first),ae(r=le())&&(n._labelElement=r.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(t,n){t&2&&(bt("id",n.id),ke("tabindex",null)("aria-label",null)("aria-labelledby",null),Tt(n.color?"mat-"+n.color:"mat-accent"),K("_mat-animation-noopable",n._animationsDisabled)("mdc-checkbox--disabled",n.disabled)("mat-mdc-checkbox-disabled",n.disabled)("mat-mdc-checkbox-checked",n.checked)("mat-mdc-checkbox-disabled-interactive",n.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",oe],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",oe],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",oe],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?void 0:io(e)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",oe],checked:[2,"checked","checked",oe],disabled:[2,"disabled","disabled",oe],indeterminate:[2,"indeterminate","indeterminate",oe]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Ue([{provide:yn,useExisting:rn(()=>i),multi:!0},{provide:yo,useExisting:i,multi:!0}]),dn],ngContentSelectors:gl,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target",3,"click"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-label",3,"for"]],template:function(t,n){if(t&1&&(Te(),u(0,"div",3),Q("click",function(a){return n._preventBubblingFromLabel(a)}),u(1,"div",4,0)(3,"div",5),Q("click",function(){return n._onTouchTargetClick()}),f(),u(4,"input",6,1),Q("blur",function(){return n._onBlur()})("click",function(){return n._onInputClick()})("change",function(a){return n._onInteractionEvent(a)}),f(),G(6,"div",7),u(7,"div",8),Hi(),u(8,"svg",9),G(9,"path",10),f(),ji(),G(10,"div",11),f(),G(11,"div",12),f(),u(12,"label",13,2),ie(14),f()()),t&2){let r=Ke(2);$("labelPosition",n.labelPosition),x(4),K("mdc-checkbox--selected",n.checked),$("checked",n.checked)("indeterminate",n.indeterminate)("disabled",n.disabled&&!n.disabledInteractive)("id",n.inputId)("required",n.required)("tabIndex",n.disabled&&!n.disabledInteractive?-1:n.tabIndex),ke("aria-label",n.ariaLabel||null)("aria-labelledby",n.ariaLabelledby)("aria-describedby",n.ariaDescribedby)("aria-checked",n.indeterminate?"mixed":null)("aria-controls",n.ariaControls)("aria-disabled",n.disabled&&n.disabledInteractive?!0:null)("aria-expanded",n.ariaExpanded)("aria-owns",n.ariaOwns)("name",n.name)("value",n.value),x(7),$("matRippleTrigger",r)("matRippleDisabled",n.disableRipple||n.disabled)("matRippleCentered",!0),x(),$("for",n.inputId)}},dependencies:[bn,Er],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-checkbox-state-layer-size, 40px);
  height: var(--mat-checkbox-state-layer-size, 40px);
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
    color: GrayText;
  }
}
.mat-mdc-checkbox label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-checkbox-touch-target-size, 48px);
  width: var(--mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return i})(),Tr=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[Kt,we]})}return i})();var vl=["*"];var xl=new re("MAT_CARD_CONFIG"),Hn=(()=>{class i{appearance;constructor(){let e=h(xl,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(t,n){t&2&&K("mat-mdc-card-outlined",n.appearance==="outlined")("mdc-card--outlined",n.appearance==="outlined")("mat-mdc-card-filled",n.appearance==="filled")("mdc-card--filled",n.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:vl,decls:1,vars:0,template:function(t,n){t&1&&(Te(),ie(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-elevated-container-elevation, var(--mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--mat-card-outlined-container-color, var(--mat-sys-surface));
  border-radius: var(--mat-card-outlined-container-shape, var(--mat-sys-corner-medium));
  border-width: var(--mat-card-outlined-outline-width, 1px);
  border-color: var(--mat-card-outlined-outline-color, var(--mat-sys-outline-variant));
  box-shadow: var(--mat-card-outlined-container-elevation, var(--mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--mat-card-filled-container-color, var(--mat-sys-surface-container-highest));
  border-radius: var(--mat-card-filled-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-filled-container-elevation, var(--mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--mat-card-title-text-font, var(--mat-sys-title-large-font));
  line-height: var(--mat-card-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-size: var(--mat-card-title-text-size, var(--mat-sys-title-large-size));
  letter-spacing: var(--mat-card-title-text-tracking, var(--mat-sys-title-large-tracking));
  font-weight: var(--mat-card-title-text-weight, var(--mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--mat-card-subtitle-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-card-subtitle-text-font, var(--mat-sys-title-medium-font));
  line-height: var(--mat-card-subtitle-text-line-height, var(--mat-sys-title-medium-line-height));
  font-size: var(--mat-card-subtitle-text-size, var(--mat-sys-title-medium-size));
  letter-spacing: var(--mat-card-subtitle-text-tracking, var(--mat-sys-title-medium-tracking));
  font-weight: var(--mat-card-subtitle-text-weight, var(--mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2,changeDetection:0})}return i})();var Mr=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[we]})}return i})();var jn=class i{router=h(dt);http=h(Xe);apiUrl=To.platformProviderApiBaseUrl;hide=!0;email="";password="";login(){this.http.get(`${this.apiUrl}/users?email=${this.email}&password=${this.password}`).subscribe({next:o=>{if(o.length>0){let e=o[0];console.log("Login correcto"),localStorage.setItem("petcare_email",this.email),localStorage.setItem("petcare_userId",e.id),localStorage.setItem("petcare_firstName",e.firstName),localStorage.setItem("petcare_lastName",e.lastName),localStorage.setItem("petcare_session",JSON.stringify(e)),e.isVet===!0||e.role==="vet"?this.router.navigate(["/vet-care/dashboard"]):this.router.navigate(["/home"])}else alert("Correo o contrase\xF1a incorrectos")},error:()=>{alert("Error de conexi\xF3n con el servidor")}})}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=j({type:i,selectors:[["app-login-view"]],decls:30,vars:4,consts:[["role","form","aria-label","Formulario de inicio de sesi\xF3n",1,"container"],[1,"registration-form"],[1,"login-card"],[1,"reg-form",3,"ngSubmit"],[1,"field-full-width","transparent-background"],["matInput","","placeholder","example@example.com","aria-label","Correo Electr\xF3nico","name","email",3,"ngModelChange","ngModel"],["matInput","","aria-label","Contrase\xF1a","name","password",3,"ngModelChange","type","ngModel"],["mat-icon-button","","matSuffix","","type","button",3,"click"],[1,"checkbox-margin"],[1,"forgot-password"],[1,"register-button-container"],["mat-flat-button","","color","accent","type","submit",1,"full-width-button"],[1,"redirect-label"],["routerLink","/register"],[1,"registration-image"],["src","assets/fotoperfil.png","alt","Imagen de inicio de sesi\xF3n"]],template:function(e,t){e&1&&(u(0,"div",0)(1,"div",1)(2,"mat-card",2)(3,"form",3),Q("ngSubmit",function(){return t.login()}),u(4,"h1"),M(5,"Iniciar Sesi\xF3n"),f(),u(6,"mat-form-field",4)(7,"mat-label"),M(8,"Correo Electr\xF3nico"),f(),u(9,"input",5),Ze("ngModelChange",function(r){return Ge(t.email,r)||(t.email=r),r}),f()(),u(10,"mat-form-field",4)(11,"mat-label"),M(12,"Contrase\xF1a"),f(),u(13,"input",6),Ze("ngModelChange",function(r){return Ge(t.password,r)||(t.password=r),r}),f(),u(14,"button",7),Q("click",function(){return t.hide=!t.hide}),u(15,"mat-icon"),M(16),f()()(),u(17,"mat-checkbox",8)(18,"p"),M(19,"Recu\xE9rdame"),f()(),u(20,"a",9),M(21,"\xBFOlvidaste tu contrase\xF1a?"),f(),u(22,"div",10)(23,"button",11),M(24," Iniciar Sesi\xF3n "),f(),u(25,"p",12)(26,"a",13),M(27,"\xBFNo tienes cuenta? Reg\xEDstrate"),f()()()()()(),u(28,"div",14),G(29,"img",15),f()()),e&2&&(x(9),je("ngModel",t.email),x(4),$("type",t.hide?"password":"text"),je("ngModel",t.password),x(3),vt(t.hide?"visibility_off":"visibility"))},dependencies:[wn,Lt,Rt,Pt,Ot,kn,At,St,Vn,Vt,rt,Ye,zn,Bt,zt,Tr,Kt,Dt,ft,vn,Mr,Hn],styles:[".container[_ngcontent-%COMP%]{display:flex;min-height:100vh;align-items:stretch;justify-content:center;background-color:#17345d}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], .anton-title[_ngcontent-%COMP%]{font-family:Anton,sans-serif!important;text-transform:uppercase;color:#17345d}button[_ngcontent-%COMP%], .mat-flat-button[_ngcontent-%COMP%], .forgot-password[_ngcontent-%COMP%], .mat-step-label[_ngcontent-%COMP%], mat-label[_ngcontent-%COMP%]{font-family:Antonio,sans-serif!important;font-weight:700}body[_ngcontent-%COMP%], p[_ngcontent-%COMP%], span[_ngcontent-%COMP%], input[_ngcontent-%COMP%], .redirect-label[_ngcontent-%COMP%]{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#000}.registration-form[_ngcontent-%COMP%]{flex:1;display:flex;justify-content:center;align-items:center;padding:20px}.login-card[_ngcontent-%COMP%]{padding:40px;width:100%;max-width:450px;border-radius:12px;box-shadow:0 4px 20px #0000001a!important;background-color:#fff}.login-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:2.5rem;margin-bottom:30px;text-align:center;padding:0}.field-full-width[_ngcontent-%COMP%]{width:100%;margin-bottom:10px}.transparent-background[_ngcontent-%COMP%]{background-color:transparent!important}.full-width-button[_ngcontent-%COMP%]{color:#fff!important;background-color:#17345d!important;width:100%;height:50px;margin-top:10px}.options-container[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin:15px 0 25px;width:100%}.forgot-password[_ngcontent-%COMP%]{display:block;text-align:right;width:100%}.signup-link[_ngcontent-%COMP%]{color:#17345d;font-weight:700;text-decoration:none}.redirect-label[_ngcontent-%COMP%]{text-align:center;margin-top:20px}.registration-image[_ngcontent-%COMP%]{width:45%;height:100vh}.registration-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}@media(max-width:1024px){.registration-image[_ngcontent-%COMP%]{display:none}.registration-form[_ngcontent-%COMP%]{width:100%}}@media(max-width:480px){.login-card[_ngcontent-%COMP%]{padding:20px;box-shadow:none!important}.options-container[_ngcontent-%COMP%]{flex-direction:column;gap:10px;align-items:flex-start}}"]})};var Gn=class i{router=h(dt);http=h(Xe);hideConfirm=!0;hide=!0;firstName="";lastName="";email="";password="";confirmPassword="";acceptTerms=!1;isVet=!1;ngOnInit(){this.http.get("http://localhost:3000/clinicConfig").subscribe({next:o=>{this.firstName=o.name||"",this.lastName=o.phone||"",this.email=o.email||""},error:()=>{console.log("No se pudieron cargar los datos de configuraci\xF3n")}})}register(){if(this.password!==this.confirmPassword){alert("Las contrase\xF1as no coinciden");return}if(!this.acceptTerms){alert("Debes aceptar los t\xE9rminos y condiciones");return}let o={firstName:this.firstName,lastName:this.lastName,email:this.email,password:this.password,isVet:this.isVet,role:this.isVet?"vet":"owner"};this.http.post("http://localhost:3000/users",o).subscribe({next:()=>{console.log("Usuario registrado"),alert("Registro exitoso"),this.router.navigate(["/login"])},error:e=>{console.error("Error al registrar:",e),alert("Error al registrar usuario")}})}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=j({type:i,selectors:[["app-register-view"]],decls:48,vars:11,consts:[[1,"container"],[1,"registration-form"],[1,"reg-form"],[1,"name-row"],[1,"field-full-width"],["matInput","","name","firstName",3,"ngModelChange","ngModel"],["matInput","","name","lastName",3,"ngModelChange","ngModel"],["matInput","","placeholder","Example@example.com","name","email",3,"ngModelChange","ngModel"],["matInput","","name","password",3,"ngModelChange","type","ngModel"],["mat-icon-button","","matSuffix","","type","button",3,"click"],["matInput","","name","confirmPassword",3,"ngModelChange","type","ngModel"],["name","acceptTerms",1,"example-margin",3,"ngModelChange","ngModel"],["name","isVet",1,"example-margin",3,"ngModelChange","ngModel"],[1,"register-button-container"],["mat-flat-button","","color","accent","type","button",1,"full-width-button",3,"click"],[1,"redirect-label"],["routerLink","/login"],[1,"registration-image"],["src","/assets/fotoperfil.png","alt","register-dog-image"]],template:function(e,t){e&1&&(u(0,"div",0)(1,"div",1)(2,"mat-card")(3,"form",2)(4,"h1"),M(5,"Reg\xEDstrate"),f(),u(6,"div",3)(7,"mat-form-field",4)(8,"mat-label"),M(9,"Nombres"),f(),u(10,"input",5),Ze("ngModelChange",function(r){return Ge(t.firstName,r)||(t.firstName=r),r}),f()(),u(11,"mat-form-field",4)(12,"mat-label"),M(13,"Apellidos"),f(),u(14,"input",6),Ze("ngModelChange",function(r){return Ge(t.lastName,r)||(t.lastName=r),r}),f()()(),u(15,"mat-form-field",4)(16,"mat-label"),M(17,"Correo Electr\xF3nico"),f(),u(18,"input",7),Ze("ngModelChange",function(r){return Ge(t.email,r)||(t.email=r),r}),f()(),u(19,"mat-form-field",4)(20,"mat-label"),M(21,"Contrase\xF1a"),f(),u(22,"input",8),Ze("ngModelChange",function(r){return Ge(t.password,r)||(t.password=r),r}),f(),u(23,"button",9),Q("click",function(){return t.hide=!t.hide}),u(24,"mat-icon"),M(25),f()()(),u(26,"mat-form-field",4)(27,"mat-label"),M(28,"Confirmar Contrase\xF1a"),f(),u(29,"input",10),Ze("ngModelChange",function(r){return Ge(t.confirmPassword,r)||(t.confirmPassword=r),r}),f(),u(30,"button",9),Q("click",function(){return t.hideConfirm=!t.hideConfirm}),u(31,"mat-icon"),M(32),f()()(),u(33,"mat-checkbox",11),Ze("ngModelChange",function(r){return Ge(t.acceptTerms,r)||(t.acceptTerms=r),r}),M(34," Acepto los t\xE9rminos y condiciones "),f(),G(35,"br"),u(36,"mat-checkbox",12),Ze("ngModelChange",function(r){return Ge(t.isVet,r)||(t.isVet=r),r}),u(37,"span"),M(38,"\xBFEs una cuenta de veterinario?"),f()(),u(39,"div",13)(40,"button",14),Q("click",function(){return t.register()}),M(41," Reg\xEDstrate "),f(),u(42,"p",15),M(43," \xBFYa tienes una cuenta? "),u(44,"a",16),M(45,"Inicia Sesi\xF3n"),f()()()()()(),u(46,"div",17),G(47,"img",18),f()()),e&2&&(x(10),je("ngModel",t.firstName),x(4),je("ngModel",t.lastName),x(4),je("ngModel",t.email),x(4),$("type",t.hide?"password":"text"),je("ngModel",t.password),x(3),vt(t.hide?"visibility_off":"visibility"),x(4),$("type",t.hideConfirm?"password":"text"),je("ngModel",t.confirmPassword),x(3),vt(t.hideConfirm?"visibility_off":"visibility"),x(),je("ngModel",t.acceptTerms),x(3),je("ngModel",t.isVet))},dependencies:[wn,Lt,Rt,Pt,Ot,kn,At,rt,Ye,zt,Kt,Hn,Vt,ft,St,vn],styles:["h1[_ngcontent-%COMP%]{font-family:Anton,sans-serif!important;font-size:2.5rem;color:#17345d;text-align:center}button[_ngcontent-%COMP%], .full-width-button[_ngcontent-%COMP%], mat-label[_ngcontent-%COMP%], mat-checkbox[_ngcontent-%COMP%], .redirect-label[_ngcontent-%COMP%]{font-family:Antonio,sans-serif!important}.container[_ngcontent-%COMP%]{display:flex;position:absolute;top:0;left:0;height:100vh;width:100vw;align-items:stretch;justify-content:center;background-color:#17345d;overflow:hidden}mat-card[_ngcontent-%COMP%]{background-color:#fff;padding:25px 35px;width:100%;max-width:450px;border-radius:15px}.registration-form[_ngcontent-%COMP%]{flex:1;display:flex;justify-content:center;align-items:center;padding:20px}.field-full-width[_ngcontent-%COMP%]{width:100%;margin-bottom:5px}.name-row[_ngcontent-%COMP%]{display:flex;gap:15px;width:100%}.full-width-button[_ngcontent-%COMP%]{background-color:#17345d!important;color:#fff!important;width:100%;height:50px;margin-top:20px}.mat-mdc-input-element[_ngcontent-%COMP%], input.mat-mdc-input-element[_ngcontent-%COMP%], .mat-mdc-form-field-input-control[_ngcontent-%COMP%]{font-family:Antonio,sans-serif!important}[_ngcontent-%COMP%]::placeholder{font-family:Antonio,sans-serif!important}.registration-image[_ngcontent-%COMP%]{width:45%;height:100vh}.registration-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}@media(max-width:1024px){.registration-image[_ngcontent-%COMP%]{display:none}}"]})};var Ir=(()=>{class i{get vertical(){return this._vertical}set vertical(e){this._vertical=Je(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=Je(e)}_inset=!1;static \u0275fac=function(t){return new(t||i)};static \u0275cmp=j({type:i,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(t,n){t&2&&(ke("aria-orientation",n.vertical?"vertical":"horizontal"),K("mat-divider-vertical",n.vertical)("mat-divider-horizontal",!n.vertical)("mat-divider-inset",n.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(t,n){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-top-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-right-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2,changeDetection:0})}return i})(),Fr=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=_e({type:i});static \u0275inj=be({imports:[we]})}return i})();function Cl(i,o){i&1&&(u(0,"mat-error"),M(1,"Introduce un correo v\xE1lido"),f())}function wl(i,o){i&1&&(u(0,"mat-error"),M(1,"El correo es obligatorio"),f())}var yi=class{isErrorState(o,e){let t=e&&e.submitted;return!!(o&&o.invalid&&(o.dirty||o.touched||t))}},Zn=class i{constructor(o){this.fb=o}profileForm;userPhoto="";matcher=new yi;ngOnInit(){this.profileForm=this.fb.group({firstName:["",[ht.required]],lastName:["",[ht.required]],phone:["",[ht.required]],email:["",[ht.required,ht.email]]})}get emailControl(){return this.profileForm.get("email")}onFileSelected(o){let e=o.target.files[0];if(e){let t=new FileReader;t.onload=n=>{this.userPhoto=n.target.result},t.readAsDataURL(e)}}onSubmit(){this.profileForm.valid?(console.log("Guardando perfil en PetCare:",this.profileForm.value),alert("\xA1Perfil actualizado correctamente!")):console.error("Formulario inv\xE1lido")}static \u0275fac=function(e){return new(e||i)(Wi(wo))};static \u0275cmp=j({type:i,selectors:[["app-profile-view"]],decls:42,vars:6,consts:[["fileInput",""],["aria-labelledby","profile-title",1,"profile-container"],["id","profile-title",1,"title-anton"],[1,"profile-header"],[1,"profile-picture-wrapper"],[1,"profile-picture"],["alt","Foto de perfil",3,"src"],["type","file","accept","image/*",2,"display","none",3,"change"],["mat-mini-fab","","type","button",1,"edit-photo-btn",3,"click"],[1,"subtitle-anton"],[1,"profile-form-content",3,"ngSubmit","formGroup"],[1,"form-row"],["appearance","outline",1,"flex-1"],["matInput","","formControlName","firstName","placeholder","Ej. Juan"],["matInput","","formControlName","lastName","placeholder","Ej. P\xE9rez"],["appearance","outline",1,"full-width"],["matTextPrefix",""],["type","tel","matInput","","formControlName","phone","placeholder","999-999-999"],["type","email","matInput","","formControlName","email",3,"errorStateMatcher"],[1,"save-button-container"],["mat-flat-button","","type","submit",1,"btn-save",3,"disabled"]],template:function(e,t){if(e&1){let n=un();u(0,"section",1)(1,"h1",2),M(2,"Mi Perfil"),f(),u(3,"div",3)(4,"div",4)(5,"div",5),G(6,"img",6),f(),u(7,"input",7,0),Q("change",function(a){return t.onFileSelected(a)}),f(),u(9,"button",8),Q("click",function(){an(n);let a=Ke(8);return ln(a.click())}),u(10,"mat-icon"),M(11,"photo_camera"),f()()(),u(12,"h2",9),M(13,"Informaci\xF3n Personal"),f()(),G(14,"mat-divider"),u(15,"form",10),Q("ngSubmit",function(){return t.onSubmit()}),u(16,"div",11)(17,"mat-form-field",12)(18,"mat-label"),M(19,"Nombres"),f(),G(20,"input",13),f(),u(21,"mat-form-field",12)(22,"mat-label"),M(23,"Apellidos"),f(),G(24,"input",14),f()(),u(25,"mat-form-field",15)(26,"mat-label"),M(27,"Tel\xE9fono"),f(),u(28,"span",16),M(29,"+51 \xA0"),f(),G(30,"input",17),f(),u(31,"mat-form-field",15)(32,"mat-label"),M(33,"Email institucional"),f(),G(34,"input",18),se(35,Cl,2,0,"mat-error"),se(36,wl,2,0,"mat-error"),f(),u(37,"div",19)(38,"button",20)(39,"mat-icon"),M(40,"save"),f(),M(41," GUARDAR CAMBIOS "),f()()()()}e&2&&(x(6),$("src",t.userPhoto||"assets/user-default.png",Zi),x(9),$("formGroup",t.profileForm),x(19),$("errorStateMatcher",t.matcher),x(),de(t.emailControl.hasError("email")?35:-1),x(),de(t.emailControl.hasError("required")?36:-1),x(2),$("disabled",t.profileForm.invalid))},dependencies:[hn,Eo,Lt,Rt,Pt,Ot,Cn,Co,Vn,Vt,rt,Ye,Ln,Nn,Yt,Dt,ft,bo,Fr,Ir,Bt,zt],styles:[".profile-container[_ngcontent-%COMP%]{max-width:650px;margin:120px auto 40px;padding:40px;background-color:#fff;border-radius:16px;box-shadow:0 10px 30px #1a34581a;border:1px solid #DDDDDD}.title-anton[_ngcontent-%COMP%]{font-family:Anton,sans-serif;color:#1a3458;font-size:3rem;text-align:center;margin-bottom:30px;text-transform:uppercase}.profile-header[_ngcontent-%COMP%]{text-align:center}.profile-picture-wrapper[_ngcontent-%COMP%]{position:relative;width:140px;margin:0 auto 15px}.profile-picture[_ngcontent-%COMP%]{width:140px;height:140px;border-radius:50%;overflow:hidden;border:4px solid #1A3458;background-color:#f2f6ff}.profile-picture[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.edit-photo-btn[_ngcontent-%COMP%]{position:absolute;bottom:0;right:0;background-color:#1a3458!important;color:#fff!important}.subtitle-anton[_ngcontent-%COMP%]{font-family:Antonio,sans-serif;color:#1a3458;font-size:1.5rem;margin-bottom:20px;text-transform:uppercase}.profile-form-content[_ngcontent-%COMP%]{margin-top:30px;display:flex;flex-direction:column}.form-row[_ngcontent-%COMP%]{display:flex;gap:20px}.flex-1[_ngcontent-%COMP%]{flex:1}.full-width[_ngcontent-%COMP%]{width:100%}  .mat-mdc-form-field-focus-overlay{background-color:#f2f6ff!important}  .mdc-text-field--outlined{--mdc-outlined-text-field-container-shape: 8px}  .mat-mdc-form-field.mat-focused .mdc-notched-outline__leading,   .mat-mdc-form-field.mat-focused .mdc-notched-outline__notch,   .mat-mdc-form-field.mat-focused .mdc-notched-outline__trailing{border-color:#1a3458!important;border-width:2px!important}.save-button-container[_ngcontent-%COMP%]{margin-top:30px;display:flex;justify-content:center}.btn-save[_ngcontent-%COMP%]{background-color:#1a3458!important;color:#fff!important;font-family:Antonio,sans-serif!important;font-size:1.2rem!important;padding:25px 60px!important;border-radius:8px!important;letter-spacing:1px}.btn-save[_ngcontent-%COMP%]:disabled{background-color:#ddd!important;color:#333!important}"]})};var El=()=>import("./chunk-TFUTLN6B.js").then(i=>i.PageNotFound),Tl=()=>import("./chunk-6Q7LHW6G.js").then(i=>i.About),Ml=()=>import("./chunk-3M2J4MFX.js").then(i=>i.Services),Sl=()=>import("./chunk-5NAZUGWV.js").then(i=>i.Veterinaries),Il=()=>import("./chunk-HHK32VTX.js").then(i=>i.Appointments),Fl=()=>import("./chunk-CS4ILLKN.js").then(i=>i.Contacts),Dl=()=>import("./chunk-GXDUH5Y3.js").then(i=>i.MedicalHistory),Rl=()=>import("./chunk-LVUBDKYP.js").then(i=>i.Dashboard),Pl=()=>import("./chunk-JG2XSPBN.js").then(i=>i.MedicalAgenda),Ol=()=>import("./chunk-PSCNDAAL.js").then(i=>i.Patients),Al=()=>import("./chunk-D7MSF5NI.js").then(i=>i.Monitoring),Ll=()=>import("./chunk-547R6YKD.js").then(i=>i.InventoryBilling),Nl=()=>import("./chunk-67P5AFOT.js").then(i=>i.Reports),zl=()=>import("./chunk-A3PFKJA3.js").then(i=>i.ClinicSettings),ve="PetCare",Dr=[{path:"",redirectTo:"/login",pathMatch:"full"},{path:"login",component:jn,title:`${ve} - Iniciar sesi\xF3n`},{path:"register",component:Gn,title:`${ve} - Registro`},{path:"about",loadComponent:Tl,title:`${ve} - Acerca de`},{path:"profile",component:Zn,title:`${ve} - Perfil`},{path:"",component:Xt,children:[{path:"home",loadComponent:()=>import("./chunk-REEIGNL4.js").then(i=>i.Home),title:`${ve} - Inicio`},{path:"services",loadComponent:Ml,title:`${ve} - Servicios`},{path:"veterinaries",loadComponent:Sl,title:`${ve} - Veterinarios`},{path:"appointments",loadComponent:Il,title:`${ve} - Citas`},{path:"contacts",loadComponent:Fl,title:`${ve} - Contactos`},{path:"medical-history",loadComponent:Dl,title:`${ve} - Historial M\xE9dico`}]},{path:"vet-care",component:Xt,children:[{path:"dashboard",loadComponent:Rl,title:`${ve} - Dashboard`},{path:"medical-agenda",loadComponent:Pl,title:`${ve} - Agenda M\xE9dica`},{path:"patients",loadComponent:Ol,title:`${ve} - Pacientes`},{path:"monitoring",loadComponent:Al,title:`${ve} - Monitoreo IoT`},{path:"inventory-billing",loadComponent:Ll,title:`${ve} - Inventario y Facturaci\xF3n`},{path:"reports",loadComponent:Nl,title:`${ve} - Reportes`},{path:"settings",loadComponent:zl,title:`${ve} - Configuraci\xF3n`},{path:"",redirectTo:"dashboard",pathMatch:"full"}]},{path:"**",loadComponent:El,title:`${ve} - P\xE1gina no encontrada`}];var ki=new re("TRANSLATE_HTTP_LOADER_CONFIG"),Bl=(()=>{class i{http;config;constructor(){this.config=Si({prefix:"/assets/i18n/",suffix:".json",enforceLoading:!1,useHttpBackend:!1},h(ki)),this.http=this.config.useHttpBackend?new Xe(h(Kn)):h(Xe)}getTranslation(e){let t=this.config.enforceLoading?`?enforceLoading=${Date.now()}`:"";return this.http.get(`${this.config.prefix}${e}${this.config.suffix}${t}`)}static \u0275fac=function(t){return new(t||i)};static \u0275prov=Qe({token:i,factory:i.\u0275fac})}return i})();function Rr(i={}){let o=i.useHttpBackend??!1;return[{provide:ki,useValue:i},{provide:_o,useClass:Bl,deps:[o?Kn:Xe,ki]}]}var Pr={providers:[Gi(),no({eventCoalescing:!0}),lo(co()),xo({loader:Rr({prefix:"./i18n/",suffix:".json"}),fallbackLang:"en"}),uo(Dr)]};var Un=class i{title=st("petcare");translate=h(xn);router=h(dt);constructor(){this.translate.addLangs(["en","es"]),this.translate.use("en")}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=j({type:i,selectors:[["app-root"]],decls:1,vars:0,template:function(e,t){e&1&&G(0,"router-outlet")},dependencies:[hn,pn],styles:["body[_ngcontent-%COMP%]{background-color:#eef2f7;margin:0;padding:0;font-family:Roboto,Segoe UI,sans-serif}html[_ngcontent-%COMP%], body[_ngcontent-%COMP%]{margin:0;padding:0}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], h4[_ngcontent-%COMP%], h5[_ngcontent-%COMP%], h6[_ngcontent-%COMP%]{color:#1a3458}a[_ngcontent-%COMP%]{color:#1a3458;text-decoration:none}a[_ngcontent-%COMP%]:hover{text-decoration:underline}.mat-toolbar[_ngcontent-%COMP%], .mat-toolbar[_ngcontent-%COMP%]   *[_ngcontent-%COMP%]{color:#fff!important}.btn-logout[_ngcontent-%COMP%]{background:#ffffff1a;color:#fff!important;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:8px}.btn-logout[_ngcontent-%COMP%]:hover{background:#fff3}"]})};ao(Un,Pr).catch(i=>console.error(i));
