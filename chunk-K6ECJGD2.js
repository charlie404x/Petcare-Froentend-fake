import{a as ce,b as xo,c as Ao,d as Oo,e as Ve,n as No,o as Po,p as Lo,q as ko}from"./chunk-DW4QUXLX.js";import{$a as oe,A as qr,Aa as no,B as Gr,Ba as ro,Bb as vo,C as ht,Ca as oo,D as Nn,Da as io,Db as se,Ea as ao,Eb as dt,Fa as so,Fb as yo,Ga as co,H as Wr,Ha as Rt,Hb as _o,I as Kr,Ib as wo,J,K as Nt,Ka as lo,L as $,M as _,Ma as ne,N as Pn,Na as uo,Oa as mo,Ob as Et,P as h,Pb as Ro,Q as V,R as Zr,Ra as Ut,S as b,Sa as re,T as w,Ta as ot,U as d,Ua as po,V as Ln,Va as ho,W as Yr,Wa as Fn,X as tt,Xa as q,Y as F,Ya as G,Za as z,a as m,b as A,ba as et,bb as zn,c as jr,ca as S,cc as Eo,d as Fr,da as kn,db as fo,e as zr,ea as Qr,ec as E,f as X,fa as nt,fb as go,fc as He,g as O,ga as N,gb as ie,gc as So,h as j,ha as Un,hc as Mo,i as L,ia as ze,ib as ae,ic as Co,j as g,k as Br,ka as R,l as An,m as Hr,mc as $e,n as T,na as Jt,o as $r,oa as jn,oc as Io,p as lt,pa as Xr,pc as it,q as On,qa as rt,qc as Do,r as Vr,ra as Jr,rb as bo,s as Ue,sa as te,sb as Bn,sc as To,ta as to,tb as Hn,ua as Pt,ub as ft,va as eo,w as wt,wa as ee,x as je,xa as Be,y as Fe,ya as Lt,z as Ot,za as kt}from"./chunk-ENYLDUCW.js";var le=class{_doc;constructor(r){this._doc=r}manager},qe=(()=>{class e extends le{constructor(t){super(t)}supports(t){return!0}addEventListener(t,n,o,i){return t.addEventListener(n,o,i),()=>this.removeEventListener(t,n,o,i)}removeEventListener(t,n,o,i){return t.removeEventListener(n,o,i)}static \u0275fac=function(n){return new(n||e)(w(S))};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})(),Ke=new b(""),Gn=(()=>{class e{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,n){this._zone=n,t.forEach(a=>{a.manager=this});let o=t.filter(a=>!(a instanceof qe));this._plugins=o.slice().reverse();let i=t.find(a=>a instanceof qe);i&&this._plugins.push(i)}addEventListener(t,n,o,i){return this._findPluginFor(n).addEventListener(t,n,o,i)}getZone(){return this._zone}_findPluginFor(t){let n=this._eventNameToPlugin.get(t);if(n)return n;if(n=this._plugins.find(i=>i.supports(t)),!n)throw new _(5101,!1);return this._eventNameToPlugin.set(t,n),n}static \u0275fac=function(n){return new(n||e)(w(Ke),w(N))};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})(),$n="ng-app-id";function Uo(e){for(let r of e)r.remove()}function jo(e,r){let t=r.createElement("style");return t.textContent=e,t}function ca(e,r,t,n){let o=e.head?.querySelectorAll(`style[${$n}="${r}"],link[${$n}="${r}"]`);if(o)for(let i of o)i.removeAttribute($n),i instanceof HTMLLinkElement?n.set(i.href.slice(i.href.lastIndexOf("/")+1),{usage:0,elements:[i]}):i.textContent&&t.set(i.textContent,{usage:0,elements:[i]})}function qn(e,r){let t=r.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",e),t}var Wn=(()=>{class e{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,n,o,i={}){this.doc=t,this.appId=n,this.nonce=o,ca(t,n,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,n){for(let o of t)this.addUsage(o,this.inline,jo);n?.forEach(o=>this.addUsage(o,this.external,qn))}removeStyles(t,n){for(let o of t)this.removeUsage(o,this.inline);n?.forEach(o=>this.removeUsage(o,this.external))}addUsage(t,n,o){let i=n.get(t);i?i.usage++:n.set(t,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,o(t,this.doc)))})}removeUsage(t,n){let o=n.get(t);o&&(o.usage--,o.usage<=0&&(Uo(o.elements),n.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Uo(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[n,{elements:o}]of this.inline)o.push(this.addElement(t,jo(n,this.doc)));for(let[n,{elements:o}]of this.external)o.push(this.addElement(t,qn(n,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,n){return this.nonce&&n.setAttribute("nonce",this.nonce),t.appendChild(n)}static \u0275fac=function(n){return new(n||e)(w(S),w(te),w(ee,8),w(Pt))};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})(),Vn={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Kn=/%COMP%/g;var zo="%COMP%",la=`_nghost-${zo}`,da=`_ngcontent-${zo}`,ua=!0,ma=new b("",{factory:()=>ua});function pa(e){return da.replace(Kn,e)}function ha(e){return la.replace(Kn,e)}function Bo(e,r){return r.map(t=>t.replace(Kn,e))}var Zn=(()=>{class e{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;constructor(t,n,o,i,a,s,c=null,l=null){this.eventManager=t,this.sharedStylesHost=n,this.appId=o,this.removeStylesOnCompDestroy=i,this.doc=a,this.ngZone=s,this.nonce=c,this.tracingService=l,this.defaultRenderer=new de(t,a,s,this.tracingService)}createRenderer(t,n){if(!t||!n)return this.defaultRenderer;let o=this.getOrCreateRenderer(t,n);return o instanceof We?o.applyToHost(t):o instanceof ue&&o.applyStyles(),o}getOrCreateRenderer(t,n){let o=this.rendererByCompId,i=o.get(n.id);if(!i){let a=this.doc,s=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,p=this.tracingService;switch(n.encapsulation){case Be.Emulated:i=new We(c,l,n,this.appId,u,a,s,p);break;case Be.ShadowDom:return new Ge(c,t,n,a,s,this.nonce,p,l);case Be.ExperimentalIsolatedShadowDom:return new Ge(c,t,n,a,s,this.nonce,p);default:i=new ue(c,l,n,u,a,s,p);break}o.set(n.id,i)}return i}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(n){return new(n||e)(w(Gn),w(Wn),w(te),w(ma),w(S),w(N),w(ee),w(mo,8))};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})(),de=class{eventManager;doc;ngZone;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(r,t,n,o){this.eventManager=r,this.doc=t,this.ngZone=n,this.tracingService=o}destroy(){}destroyNode=null;createElement(r,t){return t?this.doc.createElementNS(Vn[t]||t,r):this.doc.createElement(r)}createComment(r){return this.doc.createComment(r)}createText(r){return this.doc.createTextNode(r)}appendChild(r,t){(Fo(r)?r.content:r).appendChild(t)}insertBefore(r,t,n){r&&(Fo(r)?r.content:r).insertBefore(t,n)}removeChild(r,t){t.remove()}selectRootElement(r,t){let n=typeof r=="string"?this.doc.querySelector(r):r;if(!n)throw new _(-5104,!1);return t||(n.textContent=""),n}parentNode(r){return r.parentNode}nextSibling(r){return r.nextSibling}setAttribute(r,t,n,o){if(o){t=o+":"+t;let i=Vn[o];i?r.setAttributeNS(i,t,n):r.setAttribute(t,n)}else r.setAttribute(t,n)}removeAttribute(r,t,n){if(n){let o=Vn[n];o?r.removeAttributeNS(o,t):r.removeAttribute(`${n}:${t}`)}else r.removeAttribute(t)}addClass(r,t){r.classList.add(t)}removeClass(r,t){r.classList.remove(t)}setStyle(r,t,n,o){o&(ne.DashCase|ne.Important)?r.style.setProperty(t,n,o&ne.Important?"important":""):r.style[t]=n}removeStyle(r,t,n){n&ne.DashCase?r.style.removeProperty(t):r.style[t]=""}setProperty(r,t,n){r!=null&&(r[t]=n)}setValue(r,t){r.nodeValue=t}listen(r,t,n,o){if(typeof r=="string"&&(r=ce().getGlobalEventTarget(this.doc,r),!r))throw new _(5102,!1);let i=this.decoratePreventDefault(n);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(r,t,i)),this.eventManager.addEventListener(r,t,i,o)}decoratePreventDefault(r){return t=>{if(t==="__ngUnwrap__")return r;r(t)===!1&&t.preventDefault()}}};function Fo(e){return e.tagName==="TEMPLATE"&&e.content!==void 0}var Ge=class extends de{hostEl;sharedStylesHost;shadowRoot;constructor(r,t,n,o,i,a,s,c){super(r,o,i,s),this.hostEl=t,this.sharedStylesHost=c,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=n.styles;l=Bo(n.id,l);for(let p of l){let y=document.createElement("style");a&&y.setAttribute("nonce",a),y.textContent=p,this.shadowRoot.appendChild(y)}let u=n.getExternalStyles?.();if(u)for(let p of u){let y=qn(p,o);a&&y.setAttribute("nonce",a),this.shadowRoot.appendChild(y)}}nodeOrShadowRoot(r){return r===this.hostEl?this.shadowRoot:r}appendChild(r,t){return super.appendChild(this.nodeOrShadowRoot(r),t)}insertBefore(r,t,n){return super.insertBefore(this.nodeOrShadowRoot(r),t,n)}removeChild(r,t){return super.removeChild(null,t)}parentNode(r){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(r)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},ue=class extends de{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(r,t,n,o,i,a,s,c){super(r,i,a,s),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=o;let l=n.styles;this.styles=c?Bo(c,l):l,this.styleUrls=n.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&uo.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},We=class extends ue{contentAttr;hostAttr;constructor(r,t,n,o,i,a,s,c){let l=o+"-"+n.id;super(r,t,n,i,a,s,c,l),this.contentAttr=pa(l),this.hostAttr=ha(l)}applyToHost(r){this.applyStyles(),this.setAttribute(r,this.hostAttr,"")}createElement(r,t){let n=super.createElement(r,t);return super.setAttribute(n,this.contentAttr,""),n}};var Ze=class e extends Ao{supportsDOMEvents=!0;static makeCurrent(){xo(new e)}onAndCancel(r,t,n,o){return r.addEventListener(t,n,o),()=>{r.removeEventListener(t,n,o)}}dispatchEvent(r,t){r.dispatchEvent(t)}remove(r){r.remove()}createElement(r,t){return t=t||this.getDefaultDocument(),t.createElement(r)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(r){return r.nodeType===Node.ELEMENT_NODE}isShadowRoot(r){return r instanceof DocumentFragment}getGlobalEventTarget(r,t){return t==="window"?window:t==="document"?r:t==="body"?r.body:null}getBaseHref(r){let t=ga();return t==null?null:ba(t)}resetBaseElement(){me=null}getUserAgent(){return window.navigator.userAgent}getCookie(r){return No(document.cookie,r)}},me=null;function ga(){return me=me||document.head.querySelector("base"),me?me.getAttribute("href"):null}function ba(e){return new URL(e,document.baseURI).pathname}var va=(()=>{class e{build(){return new XMLHttpRequest}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})(),Ho=["alt","control","meta","shift"],ya={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},_a={alt:e=>e.altKey,control:e=>e.ctrlKey,meta:e=>e.metaKey,shift:e=>e.shiftKey},$o=(()=>{class e extends le{constructor(t){super(t)}supports(t){return e.parseEventName(t)!=null}addEventListener(t,n,o,i){let a=e.parseEventName(n),s=e.eventCallback(a.fullKey,o,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>ce().onAndCancel(t,a.domEventName,s,i))}static parseEventName(t){let n=t.toLowerCase().split("."),o=n.shift();if(n.length===0||!(o==="keydown"||o==="keyup"))return null;let i=e._normalizeKey(n.pop()),a="",s=n.indexOf("code");if(s>-1&&(n.splice(s,1),a="code."),Ho.forEach(l=>{let u=n.indexOf(l);u>-1&&(n.splice(u,1),a+=l+".")}),a+=i,n.length!=0||i.length===0)return null;let c={};return c.domEventName=o,c.fullKey=a,c}static matchEventFullKeyCode(t,n){let o=ya[t.key]||t.key,i="";return n.indexOf("code.")>-1&&(o=t.code,i="code."),o==null||!o?!1:(o=o.toLowerCase(),o===" "?o="space":o==="."&&(o="dot"),Ho.forEach(a=>{if(a!==o){let s=_a[a];s(t)&&(i+=a+".")}}),i+=o,i===n)}static eventCallback(t,n,o){return i=>{e.matchEventFullKeyCode(i,t)&&o.runGuarded(()=>n(i))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(n){return new(n||e)(w(S))};static \u0275prov=h({token:e,factory:e.\u0275fac})}return e})();async function wa(e,r,t){let n=m({rootComponent:e},Ra(r,t));return Io(n)}function Ra(e,r){return{platformRef:r?.platformRef,appProviders:[...Ia,...e?.providers??[]],platformProviders:Ca}}function Ea(){Ze.makeCurrent()}function Sa(){return new Un}function Ma(){return Jr(document),document}var Ca=[{provide:Pt,useValue:Lo},{provide:to,useValue:Ea,multi:!0},{provide:S,useFactory:Ma}];var Ia=[{provide:Yr,useValue:"root"},{provide:Un,useFactory:Sa},{provide:Ke,useClass:qe,multi:!0},{provide:Ke,useClass:$o,multi:!0},Zn,Wn,Gn,{provide:Ut,useExisting:Zn},{provide:Po,useClass:va},[]];var Vo=(()=>{class e{_doc;constructor(t){this._doc=t}getTitle(){return this._doc.title}setTitle(t){this._doc.title=t||""}static \u0275fac=function(n){return new(n||e)(w(S))};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var xa=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:function(n){let o=null;return n?o=new(n||e):o=w(Aa),o},providedIn:"root"})}return e})(),Aa=(()=>{class e extends xa{_doc;constructor(t){super(),this._doc=t}sanitize(t,n){if(n==null)return null;switch(t){case Rt.NONE:return n;case Rt.HTML:return kt(n,"HTML")?Lt(n):co(this._doc,String(n)).toString();case Rt.STYLE:return kt(n,"Style")?Lt(n):n;case Rt.SCRIPT:if(kt(n,"Script"))return Lt(n);throw new _(5200,!1);case Rt.URL:return kt(n,"URL")?Lt(n):so(String(n));case Rt.RESOURCE_URL:if(kt(n,"ResourceURL"))return Lt(n);throw new _(5201,!1);default:throw new _(5202,!1)}}bypassSecurityTrustHtml(t){return no(t)}bypassSecurityTrustStyle(t){return ro(t)}bypassSecurityTrustScript(t){return oo(t)}bypassSecurityTrustUrl(t){return io(t)}bypassSecurityTrustResourceUrl(t){return ao(t)}static \u0275fac=function(n){return new(n||e)(w(S))};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var f="primary",Ie=Symbol("RouteTitle"),tr=class{params;constructor(r){this.params=r||{}}has(r){return Object.prototype.hasOwnProperty.call(this.params,r)}get(r){if(this.has(r)){let t=this.params[r];return Array.isArray(t)?t[0]:t}return null}getAll(r){if(this.has(r)){let t=this.params[r];return Array.isArray(t)?t:[t]}return[]}get keys(){return Object.keys(this.params)}};function Mt(e){return new tr(e)}function Yn(e,r,t){for(let n=0;n<e.length;n++){let o=e[n],i=r[n];if(o[0]===":")t[o.substring(1)]=i;else if(o!==i.path)return!1}return!0}function Qo(e,r,t){let n=t.path.split("/"),o=n.indexOf("**");if(o===-1){if(n.length>e.length||t.pathMatch==="full"&&(r.hasChildren()||n.length<e.length))return null;let c={},l=e.slice(0,n.length);return Yn(n,l,c)?{consumed:l,posParams:c}:null}if(o!==n.lastIndexOf("**"))return null;let i=n.slice(0,o),a=n.slice(o+1);if(i.length+a.length>e.length||t.pathMatch==="full"&&r.hasChildren()&&t.path!=="**")return null;let s={};return!Yn(i,e.slice(0,i.length),s)||!Yn(a,e.slice(e.length-a.length),s)?null:{consumed:e,posParams:s}}function en(e){return new Promise((r,t)=>{e.pipe(ht()).subscribe({next:n=>r(n),error:n=>t(n)})})}function Pa(e,r){if(e.length!==r.length)return!1;for(let t=0;t<e.length;++t)if(!at(e[t],r[t]))return!1;return!0}function at(e,r){let t=e?er(e):void 0,n=r?er(r):void 0;if(!t||!n||t.length!=n.length)return!1;let o;for(let i=0;i<t.length;i++)if(o=t[i],!Xo(e[o],r[o]))return!1;return!0}function er(e){return[...Object.keys(e),...Object.getOwnPropertySymbols(e)]}function Xo(e,r){if(Array.isArray(e)&&Array.isArray(r)){if(e.length!==r.length)return!1;let t=[...e].sort(),n=[...r].sort();return t.every((o,i)=>n[i]===o)}else return e===r}function La(e){return e.length>0?e[e.length-1]:null}function Dt(e){return An(e)?e:fo(e)?L(Promise.resolve(e)):g(e)}function Jo(e){return An(e)?en(e):Promise.resolve(e)}var ka={exact:ei,subset:ni},ti={exact:Ua,subset:ja,ignored:()=>!0},fr={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},ve={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function gr(e,r,t){let n=e instanceof x?e:r.parseUrl(e);return He(()=>nr(r.lastSuccessfulNavigation()?.finalUrl??new x,n,m(m({},ve),t)))}function nr(e,r,t){return ka[t.paths](e.root,r.root,t.matrixParams)&&ti[t.queryParams](e.queryParams,r.queryParams)&&!(t.fragment==="exact"&&e.fragment!==r.fragment)}function Ua(e,r){return at(e,r)}function ei(e,r,t){if(!St(e.segments,r.segments)||!Xe(e.segments,r.segments,t)||e.numberOfChildren!==r.numberOfChildren)return!1;for(let n in r.children)if(!e.children[n]||!ei(e.children[n],r.children[n],t))return!1;return!0}function ja(e,r){return Object.keys(r).length<=Object.keys(e).length&&Object.keys(r).every(t=>Xo(e[t],r[t]))}function ni(e,r,t){return ri(e,r,r.segments,t)}function ri(e,r,t,n){if(e.segments.length>t.length){let o=e.segments.slice(0,t.length);return!(!St(o,t)||r.hasChildren()||!Xe(o,t,n))}else if(e.segments.length===t.length){if(!St(e.segments,t)||!Xe(e.segments,t,n))return!1;for(let o in r.children)if(!e.children[o]||!ni(e.children[o],r.children[o],n))return!1;return!0}else{let o=t.slice(0,e.segments.length),i=t.slice(e.segments.length);return!St(e.segments,o)||!Xe(e.segments,o,n)||!e.children[f]?!1:ri(e.children[f],r,i,n)}}function Xe(e,r,t){return r.every((n,o)=>ti[t](e[o].parameters,n.parameters))}var x=class{root;queryParams;fragment;_queryParamMap;constructor(r=new v([],{}),t={},n=null){this.root=r,this.queryParams=t,this.fragment=n}get queryParamMap(){return this._queryParamMap??=Mt(this.queryParams),this._queryParamMap}toString(){return Ba.serialize(this)}},v=class{segments;children;parent=null;constructor(r,t){this.segments=r,this.children=t,Object.values(t).forEach(n=>n.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Je(this)}},gt=class{path;parameters;_parameterMap;constructor(r,t){this.path=r,this.parameters=t}get parameterMap(){return this._parameterMap??=Mt(this.parameters),this._parameterMap}toString(){return ii(this)}};function Fa(e,r){return St(e,r)&&e.every((t,n)=>at(t.parameters,r[n].parameters))}function St(e,r){return e.length!==r.length?!1:e.every((t,n)=>t.path===r[n].path)}function za(e,r){let t=[];return Object.entries(e.children).forEach(([n,o])=>{n===f&&(t=t.concat(r(o,n)))}),Object.entries(e.children).forEach(([n,o])=>{n!==f&&(t=t.concat(r(o,n)))}),t}var Gt=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:()=>new bt,providedIn:"root"})}return e})(),bt=class{parse(r){let t=new or(r);return new x(t.parseRootSegment(),t.parseQueryParams(),t.parseFragment())}serialize(r){let t=`/${pe(r.root,!0)}`,n=Va(r.queryParams),o=typeof r.fragment=="string"?`#${Ha(r.fragment)}`:"";return`${t}${n}${o}`}},Ba=new bt;function Je(e){return e.segments.map(r=>ii(r)).join("/")}function pe(e,r){if(!e.hasChildren())return Je(e);if(r){let t=e.children[f]?pe(e.children[f],!1):"",n=[];return Object.entries(e.children).forEach(([o,i])=>{o!==f&&n.push(`${o}:${pe(i,!1)}`)}),n.length>0?`${t}(${n.join("//")})`:t}else{let t=za(e,(n,o)=>o===f?[pe(e.children[f],!1)]:[`${o}:${pe(n,!1)}`]);return Object.keys(e.children).length===1&&e.children[f]!=null?`${Je(e)}/${t[0]}`:`${Je(e)}/(${t.join("//")})`}}function oi(e){return encodeURIComponent(e).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Ye(e){return oi(e).replace(/%3B/gi,";")}function Ha(e){return encodeURI(e)}function rr(e){return oi(e).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function tn(e){return decodeURIComponent(e)}function qo(e){return tn(e.replace(/\+/g,"%20"))}function ii(e){return`${rr(e.path)}${$a(e.parameters)}`}function $a(e){return Object.entries(e).map(([r,t])=>`;${rr(r)}=${rr(t)}`).join("")}function Va(e){let r=Object.entries(e).map(([t,n])=>Array.isArray(n)?n.map(o=>`${Ye(t)}=${Ye(o)}`).join("&"):`${Ye(t)}=${Ye(n)}`).filter(t=>t);return r.length?`?${r.join("&")}`:""}var qa=/^[^\/()?;#]+/;function Qn(e){let r=e.match(qa);return r?r[0]:""}var Ga=/^[^\/()?;=#]+/;function Wa(e){let r=e.match(Ga);return r?r[0]:""}var Ka=/^[^=?&#]+/;function Za(e){let r=e.match(Ka);return r?r[0]:""}var Ya=/^[^&#]+/;function Qa(e){let r=e.match(Ya);return r?r[0]:""}var or=class{url;remaining;constructor(r){this.url=r,this.remaining=r}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new v([],{}):new v([],this.parseChildren())}parseQueryParams(){let r={};if(this.consumeOptional("?"))do this.parseQueryParam(r);while(this.consumeOptional("&"));return r}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(r=0){if(r>50)throw new _(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let t=[];for(this.peekStartsWith("(")||t.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),t.push(this.parseSegment());let n={};this.peekStartsWith("/(")&&(this.capture("/"),n=this.parseParens(!0,r));let o={};return this.peekStartsWith("(")&&(o=this.parseParens(!1,r)),(t.length>0||Object.keys(n).length>0)&&(o[f]=new v(t,n)),o}parseSegment(){let r=Qn(this.remaining);if(r===""&&this.peekStartsWith(";"))throw new _(4009,!1);return this.capture(r),new gt(tn(r),this.parseMatrixParams())}parseMatrixParams(){let r={};for(;this.consumeOptional(";");)this.parseParam(r);return r}parseParam(r){let t=Wa(this.remaining);if(!t)return;this.capture(t);let n="";if(this.consumeOptional("=")){let o=Qn(this.remaining);o&&(n=o,this.capture(n))}r[tn(t)]=tn(n)}parseQueryParam(r){let t=Za(this.remaining);if(!t)return;this.capture(t);let n="";if(this.consumeOptional("=")){let a=Qa(this.remaining);a&&(n=a,this.capture(n))}let o=qo(t),i=qo(n);if(r.hasOwnProperty(o)){let a=r[o];Array.isArray(a)||(a=[a],r[o]=a),a.push(i)}else r[o]=i}parseParens(r,t){let n={};for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let o=Qn(this.remaining),i=this.remaining[o.length];if(i!=="/"&&i!==")"&&i!==";")throw new _(4010,!1);let a;o.indexOf(":")>-1?(a=o.slice(0,o.indexOf(":")),this.capture(a),this.capture(":")):r&&(a=f);let s=this.parseChildren(t+1);n[a??f]=Object.keys(s).length===1&&s[f]?s[f]:new v([],s),this.consumeOptional("//")}return n}peekStartsWith(r){return this.remaining.startsWith(r)}consumeOptional(r){return this.peekStartsWith(r)?(this.remaining=this.remaining.substring(r.length),!0):!1}capture(r){if(!this.consumeOptional(r))throw new _(4011,!1)}};function ai(e){return e.segments.length>0?new v([],{[f]:e}):e}function si(e){let r={};for(let[n,o]of Object.entries(e.children)){let i=si(o);if(n===f&&i.segments.length===0&&i.hasChildren())for(let[a,s]of Object.entries(i.children))r[a]=s;else(i.segments.length>0||i.hasChildren())&&(r[n]=i)}let t=new v(e.segments,r);return Xa(t)}function Xa(e){if(e.numberOfChildren===1&&e.children[f]){let r=e.children[f];return new v(e.segments.concat(r.segments),r.children)}return e}function vt(e){return e instanceof x}function ci(e,r,t=null,n=null,o=new bt){let i=li(e);return di(i,r,t,n,o)}function li(e){let r;function t(i){let a={};for(let c of i.children){let l=t(c);a[c.outlet]=l}let s=new v(i.url,a);return i===e&&(r=s),s}let n=t(e.root),o=ai(n);return r??o}function di(e,r,t,n,o){let i=e;for(;i.parent;)i=i.parent;if(r.length===0)return Xn(i,i,i,t,n,o);let a=Ja(r);if(a.toRoot())return Xn(i,i,new v([],{}),t,n,o);let s=ts(a,i,e),c=s.processChildren?fe(s.segmentGroup,s.index,a.commands):mi(s.segmentGroup,s.index,a.commands);return Xn(i,s.segmentGroup,c,t,n,o)}function nn(e){return typeof e=="object"&&e!=null&&!e.outlets&&!e.segmentPath}function ye(e){return typeof e=="object"&&e!=null&&e.outlets}function Go(e,r,t){e||="\u0275";let n=new x;return n.queryParams={[e]:r},t.parse(t.serialize(n)).queryParams[e]}function Xn(e,r,t,n,o,i){let a={};for(let[l,u]of Object.entries(n??{}))a[l]=Array.isArray(u)?u.map(p=>Go(l,p,i)):Go(l,u,i);let s;e===r?s=t:s=ui(e,r,t);let c=ai(si(s));return new x(c,a,o)}function ui(e,r,t){let n={};return Object.entries(e.children).forEach(([o,i])=>{i===r?n[o]=t:n[o]=ui(i,r,t)}),new v(e.segments,n)}var rn=class{isAbsolute;numberOfDoubleDots;commands;constructor(r,t,n){if(this.isAbsolute=r,this.numberOfDoubleDots=t,this.commands=n,r&&n.length>0&&nn(n[0]))throw new _(4003,!1);let o=n.find(ye);if(o&&o!==La(n))throw new _(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function Ja(e){if(typeof e[0]=="string"&&e.length===1&&e[0]==="/")return new rn(!0,0,e);let r=0,t=!1,n=e.reduce((o,i,a)=>{if(typeof i=="object"&&i!=null){if(i.outlets){let s={};return Object.entries(i.outlets).forEach(([c,l])=>{s[c]=typeof l=="string"?l.split("/"):l}),[...o,{outlets:s}]}if(i.segmentPath)return[...o,i.segmentPath]}return typeof i!="string"?[...o,i]:a===0?(i.split("/").forEach((s,c)=>{c==0&&s==="."||(c==0&&s===""?t=!0:s===".."?r++:s!=""&&o.push(s))}),o):[...o,i]},[]);return new rn(t,r,n)}var Ft=class{segmentGroup;processChildren;index;constructor(r,t,n){this.segmentGroup=r,this.processChildren=t,this.index=n}};function ts(e,r,t){if(e.isAbsolute)return new Ft(r,!0,0);if(!t)return new Ft(r,!1,NaN);if(t.parent===null)return new Ft(t,!0,0);let n=nn(e.commands[0])?0:1,o=t.segments.length-1+n;return es(t,o,e.numberOfDoubleDots)}function es(e,r,t){let n=e,o=r,i=t;for(;i>o;){if(i-=o,n=n.parent,!n)throw new _(4005,!1);o=n.segments.length}return new Ft(n,!1,o-i)}function ns(e){return ye(e[0])?e[0].outlets:{[f]:e}}function mi(e,r,t){if(e??=new v([],{}),e.segments.length===0&&e.hasChildren())return fe(e,r,t);let n=rs(e,r,t),o=t.slice(n.commandIndex);if(n.match&&n.pathIndex<e.segments.length){let i=new v(e.segments.slice(0,n.pathIndex),{});return i.children[f]=new v(e.segments.slice(n.pathIndex),e.children),fe(i,0,o)}else return n.match&&o.length===0?new v(e.segments,{}):n.match&&!e.hasChildren()?ir(e,r,t):n.match?fe(e,0,o):ir(e,r,t)}function fe(e,r,t){if(t.length===0)return new v(e.segments,{});{let n=ns(t),o={};if(Object.keys(n).some(i=>i!==f)&&e.children[f]&&e.numberOfChildren===1&&e.children[f].segments.length===0){let i=fe(e.children[f],r,t);return new v(e.segments,i.children)}return Object.entries(n).forEach(([i,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(o[i]=mi(e.children[i],r,a))}),Object.entries(e.children).forEach(([i,a])=>{n[i]===void 0&&(o[i]=a)}),new v(e.segments,o)}}function rs(e,r,t){let n=0,o=r,i={match:!1,pathIndex:0,commandIndex:0};for(;o<e.segments.length;){if(n>=t.length)return i;let a=e.segments[o],s=t[n];if(ye(s))break;let c=`${s}`,l=n<t.length-1?t[n+1]:null;if(o>0&&c===void 0)break;if(c&&l&&typeof l=="object"&&l.outlets===void 0){if(!Ko(c,l,a))return i;n+=2}else{if(!Ko(c,{},a))return i;n++}o++}return{match:!0,pathIndex:o,commandIndex:n}}function ir(e,r,t){let n=e.segments.slice(0,r),o=0;for(;o<t.length;){let i=t[o];if(ye(i)){let c=os(i.outlets);return new v(n,c)}if(o===0&&nn(t[0])){let c=e.segments[r];n.push(new gt(c.path,Wo(t[0]))),o++;continue}let a=ye(i)?i.outlets[f]:`${i}`,s=o<t.length-1?t[o+1]:null;a&&s&&nn(s)?(n.push(new gt(a,Wo(s))),o+=2):(n.push(new gt(a,{})),o++)}return new v(n,{})}function os(e){let r={};return Object.entries(e).forEach(([t,n])=>{typeof n=="string"&&(n=[n]),n!==null&&(r[t]=ir(new v([],{}),0,n))}),r}function Wo(e){let r={};return Object.entries(e).forEach(([t,n])=>r[t]=`${n}`),r}function Ko(e,r,t){return e==t.path&&at(r,t.parameters)}var ge="imperative",C=(function(e){return e[e.NavigationStart=0]="NavigationStart",e[e.NavigationEnd=1]="NavigationEnd",e[e.NavigationCancel=2]="NavigationCancel",e[e.NavigationError=3]="NavigationError",e[e.RoutesRecognized=4]="RoutesRecognized",e[e.ResolveStart=5]="ResolveStart",e[e.ResolveEnd=6]="ResolveEnd",e[e.GuardsCheckStart=7]="GuardsCheckStart",e[e.GuardsCheckEnd=8]="GuardsCheckEnd",e[e.RouteConfigLoadStart=9]="RouteConfigLoadStart",e[e.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",e[e.ChildActivationStart=11]="ChildActivationStart",e[e.ChildActivationEnd=12]="ChildActivationEnd",e[e.ActivationStart=13]="ActivationStart",e[e.ActivationEnd=14]="ActivationEnd",e[e.Scroll=15]="Scroll",e[e.NavigationSkipped=16]="NavigationSkipped",e})(C||{}),U=class{id;url;constructor(r,t){this.id=r,this.url=t}},Ct=class extends U{type=C.NavigationStart;navigationTrigger;restoredState;constructor(r,t,n="imperative",o=null){super(r,t),this.navigationTrigger=n,this.restoredState=o}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},K=class extends U{urlAfterRedirects;type=C.NavigationEnd;constructor(r,t,n){super(r,t),this.urlAfterRedirects=n}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},I=(function(e){return e[e.Redirect=0]="Redirect",e[e.SupersededByNewNavigation=1]="SupersededByNewNavigation",e[e.NoDataFromResolver=2]="NoDataFromResolver",e[e.GuardRejected=3]="GuardRejected",e[e.Aborted=4]="Aborted",e})(I||{}),_e=(function(e){return e[e.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",e[e.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",e})(_e||{}),B=class extends U{reason;code;type=C.NavigationCancel;constructor(r,t,n,o){super(r,t),this.reason=n,this.code=o}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function pi(e){return e instanceof B&&(e.code===I.Redirect||e.code===I.SupersededByNewNavigation)}var mt=class extends U{reason;code;type=C.NavigationSkipped;constructor(r,t,n,o){super(r,t),this.reason=n,this.code=o}},It=class extends U{error;target;type=C.NavigationError;constructor(r,t,n,o){super(r,t),this.error=n,this.target=o}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},we=class extends U{urlAfterRedirects;state;type=C.RoutesRecognized;constructor(r,t,n,o){super(r,t),this.urlAfterRedirects=n,this.state=o}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},on=class extends U{urlAfterRedirects;state;type=C.GuardsCheckStart;constructor(r,t,n,o){super(r,t),this.urlAfterRedirects=n,this.state=o}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},an=class extends U{urlAfterRedirects;state;shouldActivate;type=C.GuardsCheckEnd;constructor(r,t,n,o,i){super(r,t),this.urlAfterRedirects=n,this.state=o,this.shouldActivate=i}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},sn=class extends U{urlAfterRedirects;state;type=C.ResolveStart;constructor(r,t,n,o){super(r,t),this.urlAfterRedirects=n,this.state=o}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},cn=class extends U{urlAfterRedirects;state;type=C.ResolveEnd;constructor(r,t,n,o){super(r,t),this.urlAfterRedirects=n,this.state=o}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ln=class{route;type=C.RouteConfigLoadStart;constructor(r){this.route=r}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},dn=class{route;type=C.RouteConfigLoadEnd;constructor(r){this.route=r}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},un=class{snapshot;type=C.ChildActivationStart;constructor(r){this.snapshot=r}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},mn=class{snapshot;type=C.ChildActivationEnd;constructor(r){this.snapshot=r}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},pn=class{snapshot;type=C.ActivationStart;constructor(r){this.snapshot=r}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},hn=class{snapshot;type=C.ActivationEnd;constructor(r){this.snapshot=r}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var Bt=class{},Re=class{},Ht=class{url;navigationBehaviorOptions;constructor(r,t){this.url=r,this.navigationBehaviorOptions=t}};function is(e){return!(e instanceof Bt)&&!(e instanceof Ht)&&!(e instanceof Re)}var fn=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(r){this.rootInjector=r,this.children=new Wt(this.rootInjector)}},Wt=(()=>{class e{rootInjector;contexts=new Map;constructor(t){this.rootInjector=t}onChildOutletCreated(t,n){let o=this.getOrCreateContext(t);o.outlet=n,this.contexts.set(t,o)}onChildOutletDestroyed(t){let n=this.getContext(t);n&&(n.outlet=null,n.attachRef=null)}onOutletDeactivated(){let t=this.contexts;return this.contexts=new Map,t}onOutletReAttached(t){this.contexts=t}getOrCreateContext(t){let n=this.getContext(t);return n||(n=new fn(this.rootInjector),this.contexts.set(t,n)),n}getContext(t){return this.contexts.get(t)||null}static \u0275fac=function(n){return new(n||e)(w(tt))};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),gn=class{_root;constructor(r){this._root=r}get root(){return this._root.value}parent(r){let t=this.pathFromRoot(r);return t.length>1?t[t.length-2]:null}children(r){let t=ar(r,this._root);return t?t.children.map(n=>n.value):[]}firstChild(r){let t=ar(r,this._root);return t&&t.children.length>0?t.children[0].value:null}siblings(r){let t=sr(r,this._root);return t.length<2?[]:t[t.length-2].children.map(o=>o.value).filter(o=>o!==r)}pathFromRoot(r){return sr(r,this._root).map(t=>t.value)}};function ar(e,r){if(e===r.value)return r;for(let t of r.children){let n=ar(e,t);if(n)return n}return null}function sr(e,r){if(e===r.value)return[r];for(let t of r.children){let n=sr(e,t);if(n.length)return n.unshift(r),n}return[]}var k=class{value;children;constructor(r,t){this.value=r,this.children=t}toString(){return`TreeNode(${this.value})`}};function jt(e){let r={};return e&&e.children.forEach(t=>r[t.value.outlet]=t),r}var Ee=class extends gn{snapshot;constructor(r,t){super(r),this.snapshot=t,vr(this,r)}toString(){return this.snapshot.toString()}};function hi(e,r){let t=as(e,r),n=new O([new gt("",{})]),o=new O({}),i=new O({}),a=new O({}),s=new O(""),c=new pt(n,o,a,s,i,f,e,t.root);return c.snapshot=t.root,new Ee(new k(c,[]),t)}function as(e,r){let t={},n={},o={},a=new $t([],t,o,"",n,f,e,null,{},r);return new Se("",new k(a,[]))}var pt=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;constructor(r,t,n,o,i,a,s,c){this.urlSubject=r,this.paramsSubject=t,this.queryParamsSubject=n,this.fragmentSubject=o,this.dataSubject=i,this.outlet=a,this.component=s,this._futureSnapshot=c,this.title=this.dataSubject?.pipe(T(l=>l[Ie]))??g(void 0),this.url=r,this.params=t,this.queryParams=n,this.fragment=o,this.data=i}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(T(r=>Mt(r))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(T(r=>Mt(r))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}};function br(e,r,t="emptyOnly"){let n,{routeConfig:o}=e;return r!==null&&(t==="always"||o?.path===""||!r.component&&!r.routeConfig?.loadComponent)?n={params:m(m({},r.params),e.params),data:m(m({},r.data),e.data),resolve:m(m(m(m({},e.data),r.data),o?.data),e._resolvedData)}:n={params:m({},e.params),data:m({},e.data),resolve:m(m({},e.data),e._resolvedData??{})},o&&gi(o)&&(n.resolve[Ie]=o.title),n}var $t=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;get title(){return this.data?.[Ie]}constructor(r,t,n,o,i,a,s,c,l,u){this.url=r,this.params=t,this.queryParams=n,this.fragment=o,this.data=i,this.outlet=a,this.component=s,this.routeConfig=c,this._resolve=l,this._environmentInjector=u}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Mt(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Mt(this.queryParams),this._queryParamMap}toString(){let r=this.url.map(n=>n.toString()).join("/"),t=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${r}', path:'${t}')`}},Se=class extends gn{url;constructor(r,t){super(t),this.url=r,vr(this,t)}toString(){return fi(this._root)}};function vr(e,r){r.value._routerState=e,r.children.forEach(t=>vr(e,t))}function fi(e){let r=e.children.length>0?` { ${e.children.map(fi).join(", ")} } `:"";return`${e.value}${r}`}function Jn(e){if(e.snapshot){let r=e.snapshot,t=e._futureSnapshot;e.snapshot=t,at(r.queryParams,t.queryParams)||e.queryParamsSubject.next(t.queryParams),r.fragment!==t.fragment&&e.fragmentSubject.next(t.fragment),at(r.params,t.params)||e.paramsSubject.next(t.params),Pa(r.url,t.url)||e.urlSubject.next(t.url),at(r.data,t.data)||e.dataSubject.next(t.data)}else e.snapshot=e._futureSnapshot,e.dataSubject.next(e._futureSnapshot.data)}function cr(e,r){let t=at(e.params,r.params)&&Fa(e.url,r.url),n=!e.parent!=!r.parent;return t&&!n&&(!e.parent||cr(e.parent,r.parent))}function gi(e){return typeof e.title=="string"||e.title===null}var bi=new b(""),yr=(()=>{class e{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=f;activateEvents=new nt;deactivateEvents=new nt;attachEvents=new nt;detachEvents=new nt;routerOutletData=Co();parentContexts=d(Wt);location=d(po);changeDetector=d($e);inputBinder=d(_n,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(t){if(t.name){let{firstChange:n,previousValue:o}=t.name;if(n)return;this.isTrackedInParentContexts(o)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(o)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(t){return this.parentContexts.getContext(t)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let t=this.parentContexts.getContext(this.name);t?.route&&(t.attachRef?this.attach(t.attachRef,t.route):this.activateWith(t.route,t.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new _(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new _(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new _(4012,!1);this.location.detach();let t=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(t.instance),t}attach(t,n){this.activated=t,this._activatedRoute=n,this.location.insert(t.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.attachEvents.emit(t.instance)}deactivate(){if(this.activated){let t=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(t)}}activateWith(t,n){if(this.isActivated)throw new _(4013,!1);this._activatedRoute=t;let o=this.location,a=t.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,c=new lr(t,s,o.injector,this.routerOutletData);this.activated=o.createComponent(a,{index:o.length,injector:c,environmentInjector:n}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(n){return new(n||e)};static \u0275dir=z({type:e,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Jt]})}return e})(),lr=class{route;childContexts;parent;outletData;constructor(r,t,n,o){this.route=r,this.childContexts=t,this.parent=n,this.outletData=o}get(r,t){return r===pt?this.route:r===Wt?this.childContexts:r===bi?this.outletData:this.parent.get(r,t)}},_n=new b("");var _r=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(n,o){n&1&&bo(0,"router-outlet")},dependencies:[yr],encapsulation:2})}return e})();function wr(e){let r=e.children&&e.children.map(wr),t=r?A(m({},e),{children:r}):m({},e);return!t.component&&!t.loadComponent&&(r||t.loadChildren)&&t.outlet&&t.outlet!==f&&(t.component=_r),t}function ss(e,r,t){let n=Me(e,r._root,t?t._root:void 0);return new Ee(n,r)}function Me(e,r,t){if(t&&e.shouldReuseRoute(r.value,t.value.snapshot)){let n=t.value;n._futureSnapshot=r.value;let o=cs(e,r,t);return new k(n,o)}else{if(e.shouldAttach(r.value)){let i=e.retrieve(r.value);if(i!==null){let a=i.route;return a.value._futureSnapshot=r.value,a.children=r.children.map(s=>Me(e,s)),a}}let n=ls(r.value),o=r.children.map(i=>Me(e,i));return new k(n,o)}}function cs(e,r,t){return r.children.map(n=>{for(let o of t.children)if(e.shouldReuseRoute(n.value,o.value.snapshot))return Me(e,n,o);return Me(e,n)})}function ls(e){return new pt(new O(e.url),new O(e.params),new O(e.queryParams),new O(e.fragment),new O(e.data),e.outlet,e.component,e)}var Vt=class{redirectTo;navigationBehaviorOptions;constructor(r,t){this.redirectTo=r,this.navigationBehaviorOptions=t}},vi="ngNavigationCancelingError";function bn(e,r){let{redirectTo:t,navigationBehaviorOptions:n}=vt(r)?{redirectTo:r,navigationBehaviorOptions:void 0}:r,o=yi(!1,I.Redirect);return o.url=t,o.navigationBehaviorOptions=n,o}function yi(e,r){let t=new Error(`NavigationCancelingError: ${e||""}`);return t[vi]=!0,t.cancellationCode=r,t}function ds(e){return _i(e)&&vt(e.url)}function _i(e){return!!e&&e[vi]}var dr=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(r,t,n,o,i){this.routeReuseStrategy=r,this.futureState=t,this.currState=n,this.forwardEvent=o,this.inputBindingEnabled=i}activate(r){let t=this.futureState._root,n=this.currState?this.currState._root:null;this.deactivateChildRoutes(t,n,r),Jn(this.futureState.root),this.activateChildRoutes(t,n,r)}deactivateChildRoutes(r,t,n){let o=jt(t);r.children.forEach(i=>{let a=i.value.outlet;this.deactivateRoutes(i,o[a],n),delete o[a]}),Object.values(o).forEach(i=>{this.deactivateRouteAndItsChildren(i,n)})}deactivateRoutes(r,t,n){let o=r.value,i=t?t.value:null;if(o===i)if(o.component){let a=n.getContext(o.outlet);a&&this.deactivateChildRoutes(r,t,a.children)}else this.deactivateChildRoutes(r,t,n);else i&&this.deactivateRouteAndItsChildren(t,n)}deactivateRouteAndItsChildren(r,t){r.value.component&&this.routeReuseStrategy.shouldDetach(r.value.snapshot)?this.detachAndStoreRouteSubtree(r,t):this.deactivateRouteAndOutlet(r,t)}detachAndStoreRouteSubtree(r,t){let n=t.getContext(r.value.outlet),o=n&&r.value.component?n.children:t,i=jt(r);for(let a of Object.values(i))this.deactivateRouteAndItsChildren(a,o);if(n&&n.outlet){let a=n.outlet.detach(),s=n.children.onOutletDeactivated();this.routeReuseStrategy.store(r.value.snapshot,{componentRef:a,route:r,contexts:s})}}deactivateRouteAndOutlet(r,t){let n=t.getContext(r.value.outlet),o=n&&r.value.component?n.children:t,i=jt(r);for(let a of Object.values(i))this.deactivateRouteAndItsChildren(a,o);n&&(n.outlet&&(n.outlet.deactivate(),n.children.onOutletDeactivated()),n.attachRef=null,n.route=null)}activateChildRoutes(r,t,n){let o=jt(t);r.children.forEach(i=>{this.activateRoutes(i,o[i.value.outlet],n),this.forwardEvent(new hn(i.value.snapshot))}),r.children.length&&this.forwardEvent(new mn(r.value.snapshot))}activateRoutes(r,t,n){let o=r.value,i=t?t.value:null;if(Jn(o),o===i)if(o.component){let a=n.getOrCreateContext(o.outlet);this.activateChildRoutes(r,t,a.children)}else this.activateChildRoutes(r,t,n);else if(o.component){let a=n.getOrCreateContext(o.outlet);if(this.routeReuseStrategy.shouldAttach(o.snapshot)){let s=this.routeReuseStrategy.retrieve(o.snapshot);this.routeReuseStrategy.store(o.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),Jn(s.route.value),this.activateChildRoutes(r,null,a.children)}else a.attachRef=null,a.route=o,a.outlet&&a.outlet.activateWith(o,a.injector),this.activateChildRoutes(r,null,a.children)}else this.activateChildRoutes(r,null,n)}},vn=class{path;route;constructor(r){this.path=r,this.route=this.path[this.path.length-1]}},zt=class{component;route;constructor(r,t){this.component=r,this.route=t}};function us(e,r,t){let n=e._root,o=r?r._root:null;return he(n,o,t,[n.value])}function ms(e){let r=e.routeConfig?e.routeConfig.canActivateChild:null;return!r||r.length===0?null:{node:e,guards:r}}function Kt(e,r){let t=Symbol(),n=r.get(e,t);return n===t?typeof e=="function"&&!Zr(e)?e:r.get(e):n}function he(e,r,t,n,o={canDeactivateChecks:[],canActivateChecks:[]}){let i=jt(r);return e.children.forEach(a=>{ps(a,i[a.value.outlet],t,n.concat([a.value]),o),delete i[a.value.outlet]}),Object.entries(i).forEach(([a,s])=>be(s,t.getContext(a),o)),o}function ps(e,r,t,n,o={canDeactivateChecks:[],canActivateChecks:[]}){let i=e.value,a=r?r.value:null,s=t?t.getContext(e.value.outlet):null;if(a&&i.routeConfig===a.routeConfig){let c=hs(a,i,i.routeConfig.runGuardsAndResolvers);c?o.canActivateChecks.push(new vn(n)):(i.data=a.data,i._resolvedData=a._resolvedData),i.component?he(e,r,s?s.children:null,n,o):he(e,r,t,n,o),c&&s&&s.outlet&&s.outlet.isActivated&&o.canDeactivateChecks.push(new zt(s.outlet.component,a))}else a&&be(r,s,o),o.canActivateChecks.push(new vn(n)),i.component?he(e,null,s?s.children:null,n,o):he(e,null,t,n,o);return o}function hs(e,r,t){if(typeof t=="function")return F(r._environmentInjector,()=>t(e,r));switch(t){case"pathParamsChange":return!St(e.url,r.url);case"pathParamsOrQueryParamsChange":return!St(e.url,r.url)||!at(e.queryParams,r.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!cr(e,r)||!at(e.queryParams,r.queryParams);default:return!cr(e,r)}}function be(e,r,t){let n=jt(e),o=e.value;Object.entries(n).forEach(([i,a])=>{o.component?r?be(a,r.children.getContext(i),t):be(a,null,t):be(a,r,t)}),o.component?r&&r.outlet&&r.outlet.isActivated?t.canDeactivateChecks.push(new zt(r.outlet.component,o)):t.canDeactivateChecks.push(new zt(null,o)):t.canDeactivateChecks.push(new zt(null,o))}function De(e){return typeof e=="function"}function fs(e){return typeof e=="boolean"}function gs(e){return e&&De(e.canLoad)}function bs(e){return e&&De(e.canActivate)}function vs(e){return e&&De(e.canActivateChild)}function ys(e){return e&&De(e.canDeactivate)}function _s(e){return e&&De(e.canMatch)}function wi(e){return e instanceof Hr||e?.name==="EmptyError"}var Qe=Symbol("INITIAL_VALUE");function qt(){return J(e=>$r(e.map(r=>r.pipe(Ot(1),Kr(Qe)))).pipe(T(r=>{for(let t of r)if(t!==!0){if(t===Qe)return Qe;if(t===!1||ws(t))return t}return!0}),wt(r=>r!==Qe),Ot(1)))}function ws(e){return vt(e)||e instanceof Vt}function Ri(e){return e.aborted?g(void 0).pipe(Ot(1)):new zr(r=>{let t=()=>{r.next(),r.complete()};return e.addEventListener("abort",t),()=>e.removeEventListener("abort",t)})}function Ei(e){return Nt(Ri(e))}function Rs(e){return lt(r=>{let{targetSnapshot:t,currentSnapshot:n,guards:{canActivateChecks:o,canDeactivateChecks:i}}=r;return i.length===0&&o.length===0?g(A(m({},r),{guardsResult:!0})):Es(i,t,n).pipe(lt(a=>a&&fs(a)?Ss(t,o,e):g(a)),T(a=>A(m({},r),{guardsResult:a})))})}function Es(e,r,t){return L(e).pipe(lt(n=>Ts(n.component,n.route,t,r)),ht(n=>n!==!0,!0))}function Ss(e,r,t){return L(r).pipe(Fe(n=>Vr(Cs(n.route.parent,t),Ms(n.route,t),Ds(e,n.path),Is(e,n.route))),ht(n=>n!==!0,!0))}function Ms(e,r){return e!==null&&r&&r(new pn(e)),g(!0)}function Cs(e,r){return e!==null&&r&&r(new un(e)),g(!0)}function Is(e,r){let t=r.routeConfig?r.routeConfig.canActivate:null;if(!t||t.length===0)return g(!0);let n=t.map(o=>Ue(()=>{let i=r._environmentInjector,a=Kt(o,i),s=bs(a)?a.canActivate(r,e):F(i,()=>a(r,e));return Dt(s).pipe(ht())}));return g(n).pipe(qt())}function Ds(e,r){let t=r[r.length-1],o=r.slice(0,r.length-1).reverse().map(i=>ms(i)).filter(i=>i!==null).map(i=>Ue(()=>{let a=i.guards.map(s=>{let c=i.node._environmentInjector,l=Kt(s,c),u=vs(l)?l.canActivateChild(t,e):F(c,()=>l(t,e));return Dt(u).pipe(ht())});return g(a).pipe(qt())}));return g(o).pipe(qt())}function Ts(e,r,t,n){let o=r&&r.routeConfig?r.routeConfig.canDeactivate:null;if(!o||o.length===0)return g(!0);let i=o.map(a=>{let s=r._environmentInjector,c=Kt(a,s),l=ys(c)?c.canDeactivate(e,r,t,n):F(s,()=>c(e,r,t,n));return Dt(l).pipe(ht())});return g(i).pipe(qt())}function xs(e,r,t,n,o){let i=r.canLoad;if(i===void 0||i.length===0)return g(!0);let a=i.map(s=>{let c=Kt(s,e),l=gs(c)?c.canLoad(r,t):F(e,()=>c(r,t)),u=Dt(l);return o?u.pipe(Ei(o)):u});return g(a).pipe(qt(),Si(n))}function Si(e){return Fr($(r=>{if(typeof r!="boolean")throw bn(e,r)}),T(r=>r===!0))}function As(e,r,t,n,o,i){let a=r.canMatch;if(!a||a.length===0)return g(!0);let s=a.map(c=>{let l=Kt(c,e),u=_s(l)?l.canMatch(r,t,o):F(e,()=>l(r,t,o));return Dt(u).pipe(Ei(i))});return g(s).pipe(qt(),Si(n))}var ut=class e extends Error{segmentGroup;constructor(r){super(),this.segmentGroup=r||null,Object.setPrototypeOf(this,e.prototype)}},Ce=class e extends Error{urlTree;constructor(r){super(),this.urlTree=r,Object.setPrototypeOf(this,e.prototype)}};function Os(e){throw new _(4e3,!1)}function Ns(e){throw yi(!1,I.GuardRejected)}var ur=class{urlSerializer;urlTree;constructor(r,t){this.urlSerializer=r,this.urlTree=t}async lineralizeSegments(r,t){let n=[],o=t.root;for(;;){if(n=n.concat(o.segments),o.numberOfChildren===0)return n;if(o.numberOfChildren>1||!o.children[f])throw Os(`${r.redirectTo}`);o=o.children[f]}}async applyRedirectCommands(r,t,n,o,i){let a=await Ps(t,o,i);if(a instanceof x)throw new Ce(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),r,n);if(a[0]==="/")throw new Ce(s);return s}applyRedirectCreateUrlTree(r,t,n,o){let i=this.createSegmentGroup(r,t.root,n,o);return new x(i,this.createQueryParams(t.queryParams,this.urlTree.queryParams),t.fragment)}createQueryParams(r,t){let n={};return Object.entries(r).forEach(([o,i])=>{if(typeof i=="string"&&i[0]===":"){let s=i.substring(1);n[o]=t[s]}else n[o]=i}),n}createSegmentGroup(r,t,n,o){let i=this.createSegments(r,t.segments,n,o),a={};return Object.entries(t.children).forEach(([s,c])=>{a[s]=this.createSegmentGroup(r,c,n,o)}),new v(i,a)}createSegments(r,t,n,o){return t.map(i=>i.path[0]===":"?this.findPosParam(r,i,o):this.findOrReturn(i,n))}findPosParam(r,t,n){let o=n[t.path.substring(1)];if(!o)throw new _(4001,!1);return o}findOrReturn(r,t){let n=0;for(let o of t){if(o.path===r.path)return t.splice(n),o;n++}return r}};function Ps(e,r,t){if(typeof e=="string")return Promise.resolve(e);let n=e;return en(Dt(F(t,()=>n(r))))}function Ls(e,r){return e.providers&&!e._injector&&(e._injector=Fn(e.providers,r,`Route: ${e.path}`)),e._injector??r}function W(e){return e.outlet||f}function ks(e,r){let t=e.filter(n=>W(n)===r);return t.push(...e.filter(n=>W(n)!==r)),t}var mr={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Mi(e){return{routeConfig:e.routeConfig,url:e.url,params:e.params,queryParams:e.queryParams,fragment:e.fragment,data:e.data,outlet:e.outlet,title:e.title,paramMap:e.paramMap,queryParamMap:e.queryParamMap}}function Us(e,r,t,n,o,i,a){let s=Ci(e,r,t);if(!s.matched)return g(s);let c=Mi(i(s));return n=Ls(r,n),As(n,r,t,o,c,a).pipe(T(l=>l===!0?s:m({},mr)))}function Ci(e,r,t){if(r.path==="")return r.pathMatch==="full"&&(e.hasChildren()||t.length>0)?m({},mr):{matched:!0,consumedSegments:[],remainingSegments:t,parameters:{},positionalParamSegments:{}};let o=(r.matcher||Qo)(t,e,r);if(!o)return m({},mr);let i={};Object.entries(o.posParams??{}).forEach(([s,c])=>{i[s]=c.path});let a=o.consumed.length>0?m(m({},i),o.consumed[o.consumed.length-1].parameters):i;return{matched:!0,consumedSegments:o.consumed,remainingSegments:t.slice(o.consumed.length),parameters:a,positionalParamSegments:o.posParams??{}}}function Zo(e,r,t,n,o){return t.length>0&&zs(e,t,n,o)?{segmentGroup:new v(r,Fs(n,new v(t,e.children))),slicedSegments:[]}:t.length===0&&Bs(e,t,n)?{segmentGroup:new v(e.segments,js(e,t,n,e.children)),slicedSegments:t}:{segmentGroup:new v(e.segments,e.children),slicedSegments:t}}function js(e,r,t,n){let o={};for(let i of t)if(wn(e,r,i)&&!n[W(i)]){let a=new v([],{});o[W(i)]=a}return m(m({},n),o)}function Fs(e,r){let t={};t[f]=r;for(let n of e)if(n.path===""&&W(n)!==f){let o=new v([],{});t[W(n)]=o}return t}function zs(e,r,t,n){return t.some(o=>!wn(e,r,o)||!(W(o)!==f)?!1:!(n!==void 0&&W(o)===n))}function Bs(e,r,t){return t.some(n=>wn(e,r,n))}function wn(e,r,t){return(e.hasChildren()||r.length>0)&&t.pathMatch==="full"?!1:t.path===""}function Hs(e,r,t){return r.length===0&&!e.children[t]}var pr=class{};async function $s(e,r,t,n,o,i,a="emptyOnly",s){return new hr(e,r,t,n,o,a,i,s).recognize()}var Vs=31,hr=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(r,t,n,o,i,a,s,c){this.injector=r,this.configLoader=t,this.rootComponentType=n,this.config=o,this.urlTree=i,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=c,this.applyRedirects=new ur(this.urlSerializer,this.urlTree)}noMatchError(r){return new _(4002,`'${r.segmentGroup}'`)}async recognize(){let r=Zo(this.urlTree.root,[],[],this.config).segmentGroup,{children:t,rootSnapshot:n}=await this.match(r),o=new k(n,t),i=new Se("",o),a=ci(n,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,i.url=this.urlSerializer.serialize(a),{state:i,tree:a}}async match(r){let t=new $t([],Object.freeze({}),Object.freeze(m({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),f,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,r,f,t),rootSnapshot:t}}catch(n){if(n instanceof Ce)return this.urlTree=n.urlTree,this.match(n.urlTree.root);throw n instanceof ut?this.noMatchError(n):n}}async processSegmentGroup(r,t,n,o,i){if(n.segments.length===0&&n.hasChildren())return this.processChildren(r,t,n,i);let a=await this.processSegment(r,t,n,n.segments,o,!0,i);return a instanceof k?[a]:[]}async processChildren(r,t,n,o){let i=[];for(let c of Object.keys(n.children))c==="primary"?i.unshift(c):i.push(c);let a=[];for(let c of i){let l=n.children[c],u=ks(t,c),p=await this.processSegmentGroup(r,u,l,c,o);a.push(...p)}let s=Ii(a);return qs(s),s}async processSegment(r,t,n,o,i,a,s){for(let c of t)try{return await this.processSegmentAgainstRoute(c._injector??r,t,c,n,o,i,a,s)}catch(l){if(l instanceof ut||wi(l))continue;throw l}if(Hs(n,o,i))return new pr;throw new ut(n)}async processSegmentAgainstRoute(r,t,n,o,i,a,s,c){if(W(n)!==a&&(a===f||!wn(o,i,n)))throw new ut(o);if(n.redirectTo===void 0)return this.matchSegmentAgainstRoute(r,o,n,i,a,c);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(r,o,t,n,i,a,c);throw new ut(o)}async expandSegmentAgainstRouteUsingRedirect(r,t,n,o,i,a,s){let{matched:c,parameters:l,consumedSegments:u,positionalParamSegments:p,remainingSegments:y}=Ci(t,o,i);if(!c)throw new ut(t);typeof o.redirectTo=="string"&&o.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>Vs&&(this.allowRedirects=!1));let Y=this.createSnapshot(r,o,i,l,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let P=await this.applyRedirects.applyRedirectCommands(u,o.redirectTo,p,Mi(Y),r),D=await this.applyRedirects.lineralizeSegments(o,P);return this.processSegment(r,n,t,D.concat(y),a,!1,s)}createSnapshot(r,t,n,o,i){let a=new $t(n,o,Object.freeze(m({},this.urlTree.queryParams)),this.urlTree.fragment,Ws(t),W(t),t.component??t._loadedComponent??null,t,Ks(t),r),s=br(a,i,this.paramsInheritanceStrategy);return a.params=Object.freeze(s.params),a.data=Object.freeze(s.data),a}async matchSegmentAgainstRoute(r,t,n,o,i,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=_t=>this.createSnapshot(r,n,_t.consumedSegments,_t.parameters,a),c=await en(Us(t,n,o,r,this.urlSerializer,s,this.abortSignal));if(n.path==="**"&&(t.children={}),!c?.matched)throw new ut(t);r=n._injector??r;let{routes:l}=await this.getChildConfig(r,n,o),u=n._loadedInjector??r,{parameters:p,consumedSegments:y,remainingSegments:Y}=c,P=this.createSnapshot(r,n,y,p,a),{segmentGroup:D,slicedSegments:Q}=Zo(t,y,Y,l,i);if(Q.length===0&&D.hasChildren()){let _t=await this.processChildren(u,l,D,P);return new k(P,_t)}if(l.length===0&&Q.length===0)return new k(P,[]);let At=W(n)===i,ct=await this.processSegment(u,l,D,Q,At?f:i,!0,P);return new k(P,ct instanceof k?[ct]:[])}async getChildConfig(r,t,n){if(t.children)return{routes:t.children,injector:r};if(t.loadChildren){if(t._loadedRoutes!==void 0){let i=t._loadedNgModuleFactory;return i&&!t._loadedInjector&&(t._loadedInjector=i.create(r).injector),{routes:t._loadedRoutes,injector:t._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await en(xs(r,t,n,this.urlSerializer,this.abortSignal))){let i=await this.configLoader.loadChildren(r,t);return t._loadedRoutes=i.routes,t._loadedInjector=i.injector,t._loadedNgModuleFactory=i.factory,i}throw Ns(t)}return{routes:[],injector:r}}};function qs(e){e.sort((r,t)=>r.value.outlet===f?-1:t.value.outlet===f?1:r.value.outlet.localeCompare(t.value.outlet))}function Gs(e){let r=e.value.routeConfig;return r&&r.path===""}function Ii(e){let r=[],t=new Set;for(let n of e){if(!Gs(n)){r.push(n);continue}let o=r.find(i=>n.value.routeConfig===i.value.routeConfig);o!==void 0?(o.children.push(...n.children),t.add(o)):r.push(n)}for(let n of t){let o=Ii(n.children);r.push(new k(n.value,o))}return r.filter(n=>!t.has(n))}function Ws(e){return e.data||{}}function Ks(e){return e.resolve||{}}function Zs(e,r,t,n,o,i,a){return lt(async s=>{let{state:c,tree:l}=await $s(e,r,t,n,s.extractedUrl,o,i,a);return A(m({},s),{targetSnapshot:c,urlAfterRedirects:l})})}function Ys(e){return lt(r=>{let{targetSnapshot:t,guards:{canActivateChecks:n}}=r;if(!n.length)return g(r);let o=new Set(n.map(s=>s.route)),i=new Set;for(let s of o)if(!i.has(s))for(let c of Di(s))i.add(c);let a=0;return L(i).pipe(Fe(s=>o.has(s)?Qs(s,t,e):(s.data=br(s,s.parent,e).resolve,g(void 0))),$(()=>a++),Nn(1),lt(s=>a===i.size?g(r):j))})}function Di(e){let r=e.children.map(t=>Di(t)).flat();return[e,...r]}function Qs(e,r,t){let n=e.routeConfig,o=e._resolve;return n?.title!==void 0&&!gi(n)&&(o[Ie]=n.title),Ue(()=>(e.data=br(e,e.parent,t).resolve,Xs(o,e,r).pipe(T(i=>(e._resolvedData=i,e.data=m(m({},e.data),i),null)))))}function Xs(e,r,t){let n=er(e);if(n.length===0)return g({});let o={};return L(n).pipe(lt(i=>Js(e[i],r,t).pipe(ht(),$(a=>{if(a instanceof Vt)throw bn(new bt,a);o[i]=a}))),Nn(1),T(()=>o),je(i=>wi(i)?j:Br(i)))}function Js(e,r,t){let n=r._environmentInjector,o=Kt(e,n),i=o.resolve?o.resolve(r,t):F(n,()=>o(r,t));return Dt(i)}function Yo(e){return J(r=>{let t=e(r);return t?L(t).pipe(T(()=>r)):g(r)})}var Rr=(()=>{class e{buildTitle(t){let n,o=t.root;for(;o!==void 0;)n=this.getResolvedTitleForRoute(o)??n,o=o.children.find(i=>i.outlet===f);return n}getResolvedTitleForRoute(t){return t.data[Ie]}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:()=>d(Ti),providedIn:"root"})}return e})(),Ti=(()=>{class e extends Rr{title;constructor(t){super(),this.title=t}updateTitle(t){let n=this.buildTitle(t);n!==void 0&&this.title.setTitle(n)}static \u0275fac=function(n){return new(n||e)(w(Vo))};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Zt=new b("",{factory:()=>({})}),Te=new b(""),xi=(()=>{class e{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=d(Eo);async loadComponent(t,n){if(this.componentLoaders.get(n))return this.componentLoaders.get(n);if(n._loadedComponent)return Promise.resolve(n._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(n);let o=(async()=>{try{let i=await Jo(F(t,()=>n.loadComponent())),a=await Ni(Oi(i));return this.onLoadEndListener&&this.onLoadEndListener(n),n._loadedComponent=a,a}finally{this.componentLoaders.delete(n)}})();return this.componentLoaders.set(n,o),o}loadChildren(t,n){if(this.childrenLoaders.get(n))return this.childrenLoaders.get(n);if(n._loadedRoutes)return Promise.resolve({routes:n._loadedRoutes,injector:n._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(n);let o=(async()=>{try{let i=await Ai(n,this.compiler,t,this.onLoadEndListener);return n._loadedRoutes=i.routes,n._loadedInjector=i.injector,n._loadedNgModuleFactory=i.factory,i}finally{this.childrenLoaders.delete(n)}})();return this.childrenLoaders.set(n,o),o}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();async function Ai(e,r,t,n){let o=await Jo(F(t,()=>e.loadChildren())),i=await Ni(Oi(o)),a;i instanceof ho||Array.isArray(i)?a=i:a=await r.compileModuleAsync(i),n&&n(e);let s,c,l=!1,u;return Array.isArray(a)?(c=a,l=!0):(s=a.create(t).injector,u=a,c=s.get(Te,[],{optional:!0,self:!0}).flat()),{routes:c.map(wr),injector:s,factory:u}}function tc(e){return e&&typeof e=="object"&&"default"in e}function Oi(e){return tc(e)?e.default:e}async function Ni(e){return e}var Rn=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:()=>d(ec),providedIn:"root"})}return e})(),ec=(()=>{class e{shouldProcessUrl(t){return!0}extract(t){return t}merge(t,n){return t}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Pi=new b("");var nc=()=>{},Li=new b(""),ki=(()=>{class e{currentNavigation=R(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=R(null);events=new X;transitionAbortWithErrorSubject=new X;configLoader=d(xi);environmentInjector=d(tt);destroyRef=d(kn);urlSerializer=d(Gt);rootContexts=d(Wt);location=d(Ve);inputBindingEnabled=d(_n,{optional:!0})!==null;titleStrategy=d(Rr);options=d(Zt,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||"emptyOnly";urlHandlingStrategy=d(Rn);createViewTransition=d(Pi,{optional:!0});navigationErrorHandler=d(Li,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>g(void 0);rootComponentType=null;destroyed=!1;constructor(){let t=o=>this.events.next(new ln(o)),n=o=>this.events.next(new dn(o));this.configLoader.onLoadEndListener=n,this.configLoader.onLoadStartListener=t,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(t){let n=++this.navigationId;E(()=>{this.transitions?.next(A(m({},t),{extractedUrl:this.urlHandlingStrategy.extract(t.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:n,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(t){return this.transitions=new O(null),this.transitions.pipe(wt(n=>n!==null),J(n=>{let o=!1,i=new AbortController,a=()=>!o&&this.currentTransition?.id===n.id;return g(n).pipe(J(s=>{if(this.navigationId>n.id)return this.cancelNavigationTransition(n,"",I.SupersededByNewNavigation),j;this.currentTransition=n;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:c?A(m({},c),{previousNavigation:null}):null,abort:()=>i.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let l=!t.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),u=s.extras.onSameUrlNavigation??t.onSameUrlNavigation;if(!l&&u!=="reload")return this.events.next(new mt(s.id,this.urlSerializer.serialize(s.rawUrl),"",_e.IgnoredSameUrlNavigation)),s.resolve(!1),j;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return g(s).pipe(J(p=>(this.events.next(new Ct(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?j:Promise.resolve(p))),Zs(this.environmentInjector,this.configLoader,this.rootComponentType,t.config,this.urlSerializer,this.paramsInheritanceStrategy,i.signal),$(p=>{n.targetSnapshot=p.targetSnapshot,n.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(y=>(y.finalUrl=p.urlAfterRedirects,y)),this.events.next(new Re)}),J(p=>L(n.routesRecognizeHandler.deferredHandle??g(void 0)).pipe(T(()=>p))),$(()=>{let p=new we(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:p,extractedUrl:y,source:Y,restoredState:P,extras:D}=s,Q=new Ct(p,this.urlSerializer.serialize(y),Y,P);this.events.next(Q);let At=hi(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=n=A(m({},s),{targetSnapshot:At,urlAfterRedirects:y,extras:A(m({},D),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(ct=>(ct.finalUrl=y,ct)),g(n)}else return this.events.next(new mt(s.id,this.urlSerializer.serialize(s.extractedUrl),"",_e.IgnoredByUrlHandlingStrategy)),s.resolve(!1),j}),T(s=>{let c=new on(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(c),this.currentTransition=n=A(m({},s),{guards:us(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),n}),Rs(s=>this.events.next(s)),J(s=>{if(n.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw bn(this.urlSerializer,s.guardsResult);let c=new an(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(c),!a())return j;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",I.GuardRejected),j;if(s.guards.canActivateChecks.length===0)return g(s);let l=new sn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(l),!a())return j;let u=!1;return g(s).pipe(Ys(this.paramsInheritanceStrategy),$({next:()=>{u=!0;let p=new cn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)},complete:()=>{u||this.cancelNavigationTransition(s,"",I.NoDataFromResolver)}}))}),Yo(s=>{let c=u=>{let p=[];if(u.routeConfig?._loadedComponent)u.component=u.routeConfig?._loadedComponent;else if(u.routeConfig?.loadComponent){let y=u._environmentInjector;p.push(this.configLoader.loadComponent(y,u.routeConfig).then(Y=>{u.component=Y}))}for(let y of u.children)p.push(...c(y));return p},l=c(s.targetSnapshot.root);return l.length===0?g(s):L(Promise.all(l).then(()=>s))}),Yo(()=>this.afterPreactivation()),J(()=>{let{currentSnapshot:s,targetSnapshot:c}=n,l=this.createViewTransition?.(this.environmentInjector,s.root,c.root);return l?L(l).pipe(T(()=>n)):g(n)}),Ot(1),J(s=>{let c=ss(t.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);this.currentTransition=n=s=A(m({},s),{targetRouterState:c}),this.currentNavigation.update(u=>(u.targetRouterState=c,u)),this.events.next(new Bt);let l=n.beforeActivateHandler.deferredHandle;return l?L(l.then(()=>s)):g(s)}),$(s=>{new dr(t.routeReuseStrategy,n.targetRouterState,n.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a()&&(o=!0,this.currentNavigation.update(c=>(c.abort=nc,c)),this.lastSuccessfulNavigation.set(E(this.currentNavigation)),this.events.next(new K(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),Nt(Ri(i.signal).pipe(wt(()=>!o&&!n.targetRouterState),$(()=>{this.cancelNavigationTransition(n,i.signal.reason+"",I.Aborted)}))),$({complete:()=>{o=!0}}),Nt(this.transitionAbortWithErrorSubject.pipe($(s=>{throw s}))),Gr(()=>{i.abort(),o||this.cancelNavigationTransition(n,"",I.SupersededByNewNavigation),this.currentTransition?.id===n.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),je(s=>{if(o=!0,this.destroyed)return n.resolve(!1),j;if(_i(s))this.events.next(new B(n.id,this.urlSerializer.serialize(n.extractedUrl),s.message,s.cancellationCode)),ds(s)?this.events.next(new Ht(s.url,s.navigationBehaviorOptions)):n.resolve(!1);else{let c=new It(n.id,this.urlSerializer.serialize(n.extractedUrl),s,n.targetSnapshot??void 0);try{let l=F(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof Vt){let{message:u,cancellationCode:p}=bn(this.urlSerializer,l);this.events.next(new B(n.id,this.urlSerializer.serialize(n.extractedUrl),u,p)),this.events.next(new Ht(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),s}catch(l){this.options.resolveNavigationPromiseOnError?n.resolve(!1):n.reject(l)}}return j}))}))}cancelNavigationTransition(t,n,o){let i=new B(t.id,this.urlSerializer.serialize(t.extractedUrl),n,o);this.events.next(i),t.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let t=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),n=E(this.currentNavigation),o=n?.targetBrowserUrl??n?.extractedUrl;return t.toString()!==o?.toString()&&!n?.extras.skipLocationChange}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function rc(e){return e!==ge}var Ui=new b("");var ji=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:()=>d(oc),providedIn:"root"})}return e})(),yn=class{shouldDetach(r){return!1}store(r,t){}shouldAttach(r){return!1}retrieve(r){return null}shouldReuseRoute(r,t){return r.routeConfig===t.routeConfig}shouldDestroyInjector(r){return!0}},oc=(()=>{class e extends yn{static \u0275fac=(()=>{let t;return function(o){return(t||(t=jn(e)))(o||e)}})();static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),En=(()=>{class e{urlSerializer=d(Gt);options=d(Zt,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=d(Ve);urlHandlingStrategy=d(Rn);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new x;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:t,initialUrl:n,targetBrowserUrl:o}){let i=t!==void 0?this.urlHandlingStrategy.merge(t,n):n,a=o??i;return a instanceof x?this.urlSerializer.serialize(a):a}routerUrlState(t){return t?.targetBrowserUrl===void 0||t?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(t.finalUrl)}}commitTransition({targetRouterState:t,finalUrl:n,initialUrl:o}){n&&t?(this.currentUrlTree=n,this.rawUrlTree=this.urlHandlingStrategy.merge(n,o),this.routerState=t):this.rawUrlTree=o}routerState=hi(null,d(tt));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:()=>d(ic),providedIn:"root"})}return e})(),ic=(()=>{class e extends En{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(t){return this.location.subscribe(n=>{n.type==="popstate"&&setTimeout(()=>{t(n.url,n.state,"popstate",{replaceUrl:!0})})})}handleRouterEvent(t,n){t instanceof Ct?this.updateStateMemento():t instanceof mt?this.commitTransition(n):t instanceof we?this.urlUpdateStrategy==="eager"&&(n.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(n),n)):t instanceof Bt?(this.commitTransition(n),this.urlUpdateStrategy==="deferred"&&!n.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(n),n)):t instanceof B&&!pi(t)?this.restoreHistory(n):t instanceof It?this.restoreHistory(n,!0):t instanceof K&&(this.lastSuccessfulId=t.id,this.currentPageId=this.browserPageId)}setBrowserUrl(t,n){let{extras:o,id:i}=n,{replaceUrl:a,state:s}=o;if(this.location.isCurrentPathEqualTo(t)||a){let c=this.browserPageId,l=m(m({},s),this.generateNgRouterState(i,c,n));this.location.replaceState(t,"",l)}else{let c=m(m({},s),this.generateNgRouterState(i,this.browserPageId+1,n));this.location.go(t,"",c)}}restoreHistory(t,n=!1){if(this.canceledNavigationResolution==="computed"){let o=this.browserPageId,i=this.currentPageId-o;i!==0?this.location.historyGo(i):this.getCurrentUrlTree()===t.finalUrl&&i===0&&(this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(n&&this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:t}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,t??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(t,n,o){return this.canceledNavigationResolution==="computed"?m({navigationId:t,\u0275routerPageId:n},this.routerUrlState(o)):m({navigationId:t},this.routerUrlState(o))}static \u0275fac=(()=>{let t;return function(o){return(t||(t=jn(e)))(o||e)}})();static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function Er(e,r){e.events.pipe(wt(t=>t instanceof K||t instanceof B||t instanceof It||t instanceof mt),T(t=>t instanceof K||t instanceof mt?0:(t instanceof B?t.code===I.Redirect||t.code===I.SupersededByNewNavigation:!1)?2:1),wt(t=>t!==2),Ot(1)).subscribe(()=>{r()})}var Tt=(()=>{class e{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=d(zn);stateManager=d(En);options=d(Zt,{optional:!0})||{};pendingTasks=d(Qr);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=d(ki);urlSerializer=d(Gt);location=d(Ve);urlHandlingStrategy=d(Rn);injector=d(tt);_events=new X;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=d(ji);injectorCleanup=d(Ui,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=d(Te,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!d(_n,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:t=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new jr;subscribeToNavigationEvents(){let t=this.navigationTransitions.events.subscribe(n=>{try{let o=this.navigationTransitions.currentTransition,i=E(this.navigationTransitions.currentNavigation);if(o!==null&&i!==null){if(this.stateManager.handleRouterEvent(n,i),n instanceof B&&n.code!==I.Redirect&&n.code!==I.SupersededByNewNavigation)this.navigated=!0;else if(n instanceof K)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(n instanceof Ht){let a=n.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(n.url,o.currentRawUrl),c=m({scroll:o.extras.scroll,browserUrl:o.extras.browserUrl,info:o.extras.info,skipLocationChange:o.extras.skipLocationChange,replaceUrl:o.extras.replaceUrl||this.urlUpdateStrategy==="eager"||rc(o.source)},a);this.scheduleNavigation(s,ge,null,c,{resolve:o.resolve,reject:o.reject,promise:o.promise})}}is(n)&&this._events.next(n)}catch(o){this.navigationTransitions.transitionAbortWithErrorSubject.next(o)}});this.eventsSubscription.add(t)}resetRootComponentType(t){this.routerState.root.component=t,this.navigationTransitions.rootComponentType=t}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),ge,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((t,n,o,i)=>{this.navigateToSyncWithBrowser(t,o,n,i)})}navigateToSyncWithBrowser(t,n,o,i){let a=o?.navigationId?o:null,s=o?.\u0275routerUrl??t;if(o?.\u0275routerUrl&&(i=A(m({},i),{browserUrl:t})),o){let l=m({},o);delete l.navigationId,delete l.\u0275routerPageId,delete l.\u0275routerUrl,Object.keys(l).length!==0&&(i.state=l)}let c=this.parseUrl(s);this.scheduleNavigation(c,n,a,i).catch(l=>{this.disposed||this.injector.get(ze)(l)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return E(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(t){this.config=t.map(wr),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(t,n={}){let{relativeTo:o,queryParams:i,fragment:a,queryParamsHandling:s,preserveFragment:c}=n,l=c?this.currentUrlTree.fragment:a,u=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":u=m(m({},this.currentUrlTree.queryParams),i);break;case"preserve":u=this.currentUrlTree.queryParams;break;default:u=i||null}u!==null&&(u=this.removeEmptyProps(u));let p;try{let y=o?o.snapshot:this.routerState.snapshot.root;p=li(y)}catch{(typeof t[0]!="string"||t[0][0]!=="/")&&(t=[]),p=this.currentUrlTree.root}return di(p,t,u,l??null,this.urlSerializer)}navigateByUrl(t,n={skipLocationChange:!1}){let o=vt(t)?t:this.parseUrl(t),i=this.urlHandlingStrategy.merge(o,this.rawUrlTree);return this.scheduleNavigation(i,ge,null,n)}navigate(t,n={skipLocationChange:!1}){return ac(t),this.navigateByUrl(this.createUrlTree(t,n),n)}serializeUrl(t){return this.urlSerializer.serialize(t)}parseUrl(t){try{return this.urlSerializer.parse(t)}catch{return this.console.warn(Pn(4018,!1)),this.urlSerializer.parse("/")}}isActive(t,n){let o;if(n===!0?o=m({},fr):n===!1?o=m({},ve):o=m(m({},ve),n),vt(t))return nr(this.currentUrlTree,t,o);let i=this.parseUrl(t);return nr(this.currentUrlTree,i,o)}removeEmptyProps(t){return Object.entries(t).reduce((n,[o,i])=>(i!=null&&(n[o]=i),n),{})}scheduleNavigation(t,n,o,i,a){if(this.disposed)return Promise.resolve(!1);let s,c,l;a?(s=a.resolve,c=a.reject,l=a.promise):l=new Promise((p,y)=>{s=p,c=y});let u=this.pendingTasks.add();return Er(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(u))}),this.navigationTransitions.handleNavigationRequest({source:n,restoredState:o,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:t,extras:i,resolve:s,reject:c,promise:l,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),l.catch(Promise.reject.bind(Promise))}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function ac(e){for(let r=0;r<e.length;r++)if(e[r]==null)throw new _(4008,!1)}var cc=(()=>{class e{router=d(Tt);stateManager=d(En);fragment=R("");queryParams=R({});path=R("");serializer=d(Gt);constructor(){this.updateState(),this.router.events?.subscribe(t=>{t instanceof K&&this.updateState()})}updateState(){let{fragment:t,root:n,queryParams:o}=this.stateManager.getCurrentUrlTree();this.fragment.set(t),this.queryParams.set(o),this.path.set(this.serializer.serialize(new x(n)))}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Sn=(()=>{class e{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=d(new Mo("href"),{optional:!0});reactiveHref=So(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return E(this.reactiveHref)}set href(t){this.reactiveHref.set(t)}set target(t){this._target.set(t)}get target(){return E(this._target)}_target=R(void 0);set queryParams(t){this._queryParams.set(t)}get queryParams(){return E(this._queryParams)}_queryParams=R(void 0,{equal:()=>!1});set fragment(t){this._fragment.set(t)}get fragment(){return E(this._fragment)}_fragment=R(void 0);set queryParamsHandling(t){this._queryParamsHandling.set(t)}get queryParamsHandling(){return E(this._queryParamsHandling)}_queryParamsHandling=R(void 0);set state(t){this._state.set(t)}get state(){return E(this._state)}_state=R(void 0,{equal:()=>!1});set info(t){this._info.set(t)}get info(){return E(this._info)}_info=R(void 0,{equal:()=>!1});set relativeTo(t){this._relativeTo.set(t)}get relativeTo(){return E(this._relativeTo)}_relativeTo=R(void 0);set preserveFragment(t){this._preserveFragment.set(t)}get preserveFragment(){return E(this._preserveFragment)}_preserveFragment=R(!1);set skipLocationChange(t){this._skipLocationChange.set(t)}get skipLocationChange(){return E(this._skipLocationChange)}_skipLocationChange=R(!1);set replaceUrl(t){this._replaceUrl.set(t)}get replaceUrl(){return E(this._replaceUrl)}_replaceUrl=R(!1);isAnchorElement;onChanges=new X;applicationErrorHandler=d(ze);options=d(Zt,{optional:!0});reactiveRouterState=d(cc);constructor(t,n,o,i,a,s){this.router=t,this.route=n,this.tabIndexAttribute=o,this.renderer=i,this.el=a,this.locationStrategy=s;let c=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=c==="a"||c==="area"||!!(typeof customElements=="object"&&customElements.get(c)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(t){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",t)}ngOnChanges(t){this.onChanges.next(this)}routerLinkInput=R(null);set routerLink(t){t==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(vt(t)?this.routerLinkInput.set(t):this.routerLinkInput.set(Array.isArray(t)?t:[t]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(t,n,o,i,a){let s=this._urlTree();if(s===null||this.isAnchorElement&&(t!==0||n||o||i||a||typeof this.target=="string"&&this.target!="_self"))return!0;let c={skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info};return this.router.navigateByUrl(s,c)?.catch(l=>{this.applicationErrorHandler(l)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(t,n){let o=this.renderer,i=this.el.nativeElement;n!==null?o.setAttribute(i,t,n):o.removeAttribute(i,t)}_urlTree=He(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let t=o=>o==="preserve"||o==="merge";(t(this._queryParamsHandling())||t(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let n=this.routerLinkInput();return n===null||!this.router.createUrlTree?null:vt(n)?n:this.router.createUrlTree(n,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(t,n)=>this.computeHref(t)===this.computeHref(n)});get urlTree(){return E(this._urlTree)}computeHref(t){return t!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(t))??"":null}static \u0275fac=function(n){return new(n||e)(ot(Tt),ot(pt),Xr("tabindex"),ot(re),ot(rt),ot(Oo))};static \u0275dir=z({type:e,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(n,o){n&1&&vo("click",function(a){return o.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),n&2&&ae("href",o.reactiveHref(),lo)("target",o._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",it],skipLocationChange:[2,"skipLocationChange","skipLocationChange",it],replaceUrl:[2,"replaceUrl","replaceUrl",it],routerLink:"routerLink"},features:[Jt]})}return e})(),lc=(()=>{class e{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new nt;link=d(Sn,{optional:!0});constructor(t,n,o,i){this.router=t,this.element=n,this.renderer=o,this.cdr=i,this.routerEventsSubscription=t.events.subscribe(a=>{a instanceof K&&this.update()})}ngAfterContentInit(){g(this.links.changes,g(null)).pipe(On()).subscribe(t=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let t=[...this.links.toArray(),this.link].filter(n=>!!n).map(n=>n.onChanges);this.linkInputChangesSubscription=L(t).pipe(On()).subscribe(n=>{this._isActive!==this.isLinkActive(this.router)(n)&&this.update()})}set routerLinkActive(t){let n=Array.isArray(t)?t:t.split(" ");this.classes=n.filter(o=>!!o)}ngOnChanges(t){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||queueMicrotask(()=>{let t=this.hasActiveLinks();this.classes.forEach(n=>{t?this.renderer.addClass(this.element.nativeElement,n):this.renderer.removeClass(this.element.nativeElement,n)}),t&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,"aria-current",this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,"aria-current"),this._isActive!==t&&(this._isActive=t,this.cdr.markForCheck(),this.isActiveChange.emit(t))})}isLinkActive(t){let n=dc(this.routerLinkActiveOptions)?this.routerLinkActiveOptions:this.routerLinkActiveOptions.exact??!1?m({},fr):m({},ve);return o=>{let i=o.urlTree;return i?E(gr(i,t,n)):!1}}hasActiveLinks(){let t=this.isLinkActive(this.router);return this.link&&t(this.link)||this.links.some(t)}static \u0275fac=function(n){return new(n||e)(ot(Tt),ot(rt),ot(re),ot($e))};static \u0275dir=z({type:e,selectors:[["","routerLinkActive",""]],contentQueries:function(n,o,i){if(n&1&&yo(i,Sn,5),n&2){let a;_o(a=wo())&&(o.links=a)}},inputs:{routerLinkActiveOptions:"routerLinkActiveOptions",ariaCurrentWhenActive:"ariaCurrentWhenActive",routerLinkActive:"routerLinkActive"},outputs:{isActiveChange:"isActiveChange"},exportAs:["routerLinkActive"],features:[Jt]})}return e})();function dc(e){let r=e;return!!(r.paths||r.matrixParams||r.queryParams||r.fragment)}var uc=new b("");function mc(e,...r){return Ln([{provide:Te,multi:!0,useValue:e},[],{provide:pt,useFactory:pc},{provide:go,multi:!0,useFactory:hc},r.map(t=>t.\u0275providers)])}function pc(){return d(Tt).routerState.root}function hc(){let e=d(et);return r=>{let t=e.get(ie);if(r!==t.components[0])return;let n=e.get(Tt),o=e.get(fc);e.get(gc)===1&&n.initialNavigation(),e.get(bc,null,{optional:!0})?.setUpPreloading(),e.get(uc,null,{optional:!0})?.init(),n.resetRootComponentType(t.componentTypes[0]),o.closed||(o.next(),o.complete(),o.unsubscribe())}}var fc=new b("",{factory:()=>new X}),gc=new b("",{factory:()=>1});var bc=new b("");function xe(e){return e.buttons===0||e.detail===0}function Ae(e){let r=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0];return!!r&&r.identifier===-1&&(r.radiusX==null||r.radiusX===1)&&(r.radiusY==null||r.radiusY===1)}var Sr;function Fi(){if(Sr==null){let e=typeof document<"u"?document.head:null;Sr=!!(e&&(e.createShadowRoot||e.attachShadow))}return Sr}function Mr(e){if(Fi()){let r=e.getRootNode?e.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&r instanceof ShadowRoot)return r}return null}function Z(e){return e.composedPath?e.composedPath()[0]:e.target}var Cr;try{Cr=typeof Intl<"u"&&Intl.v8BreakIterator}catch{Cr=!1}var st=(()=>{class e{_platformId=d(Pt);isBrowser=this._platformId?ko(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Cr)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Oe;function zi(){if(Oe==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Oe=!0}))}finally{Oe=Oe||!1}return Oe}function Yt(e){return zi()?e:!!e.capture}function yt(e){return e instanceof rt?e.nativeElement:e}var Bi=new b("cdk-input-modality-detector-options"),Hi={ignoreKeys:[18,17,224,91,16]},$i=650,Ir={passive:!0,capture:!0},Vi=(()=>{class e{_platform=d(st);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new O(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(n=>n===t.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Z(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<$i||(this._modality.next(xe(t)?"keyboard":"mouse"),this._mostRecentTarget=Z(t))};_onTouchstart=t=>{if(Ae(t)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Z(t)};constructor(){let t=d(N),n=d(S),o=d(Bi,{optional:!0});if(this._options=m(m({},Hi),o),this.modalityDetected=this._modality.pipe(Wr(1)),this.modalityChanged=this.modalityDetected.pipe(qr()),this._platform.isBrowser){let i=d(Ut).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[i.listen(n,"keydown",this._onKeydown,Ir),i.listen(n,"mousedown",this._onMousedown,Ir),i.listen(n,"touchstart",this._onTouchstart,Ir)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Ne=(function(e){return e[e.IMMEDIATE=0]="IMMEDIATE",e[e.EVENTUAL=1]="EVENTUAL",e})(Ne||{}),qi=new b("cdk-focus-monitor-default-options"),Mn=Yt({passive:!0,capture:!0}),Dr=(()=>{class e{_ngZone=d(N);_platform=d(st);_inputModalityDetector=d(Vi);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=d(S);_stopInputModalityDetector=new X;constructor(){let t=d(qi,{optional:!0});this._detectionMode=t?.detectionMode||Ne.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let n=Z(t);for(let o=n;o;o=o.parentElement)t.type==="focus"?this._onFocus(t,o):this._onBlur(t,o)};monitor(t,n=!1){let o=yt(t);if(!this._platform.isBrowser||o.nodeType!==1)return g();let i=Mr(o)||this._document,a=this._elementInfo.get(o);if(a)return n&&(a.checkChildren=!0),a.subject;let s={checkChildren:n,subject:new X,rootNode:i};return this._elementInfo.set(o,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(t){let n=yt(t),o=this._elementInfo.get(n);o&&(o.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(o))}focusVia(t,n,o){let i=yt(t),a=this._document.activeElement;i===a?this._getClosestElementsInfo(i).forEach(([s,c])=>this._originChanged(s,n,c)):(this._setOrigin(n),typeof i.focus=="function"&&i.focus(o))}ngOnDestroy(){this._elementInfo.forEach((t,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?"mouse":"program"}_shouldBeAttributedToTouch(t){return this._detectionMode===Ne.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,n){t.classList.toggle("cdk-focused",!!n),t.classList.toggle("cdk-touch-focused",n==="touch"),t.classList.toggle("cdk-keyboard-focused",n==="keyboard"),t.classList.toggle("cdk-mouse-focused",n==="mouse"),t.classList.toggle("cdk-program-focused",n==="program")}_setOrigin(t,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t==="touch"&&n,this._detectionMode===Ne.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?$i:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(t,n){let o=this._elementInfo.get(n),i=Z(t);!o||!o.checkChildren&&n!==i||this._originChanged(n,this._getFocusOrigin(i),o)}_onBlur(t,n){let o=this._elementInfo.get(n);!o||o.checkChildren&&t.relatedTarget instanceof Node&&n.contains(t.relatedTarget)||(this._setClasses(n),this._emitOrigin(o,null))}_emitOrigin(t,n){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(n))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let n=t.rootNode,o=this._rootNodeFocusListenerCount.get(n)||0;o||this._ngZone.runOutsideAngular(()=>{n.addEventListener("focus",this._rootNodeFocusAndBlurListener,Mn),n.addEventListener("blur",this._rootNodeFocusAndBlurListener,Mn)}),this._rootNodeFocusListenerCount.set(n,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Nt(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(t){let n=t.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let o=this._rootNodeFocusListenerCount.get(n);o>1?this._rootNodeFocusListenerCount.set(n,o-1):(n.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Mn),n.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Mn),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,n,o){this._setClasses(t,n),this._emitOrigin(o,n),this._lastFocusOrigin=n}_getClosestElementsInfo(t){let n=[];return this._elementInfo.forEach((o,i)=>{(i===t||o.checkChildren&&i.contains(t))&&n.push([i,o])}),n}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:n,mostRecentModality:o}=this._inputModalityDetector;if(o!=="mouse"||!n||n===t||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA"||t.disabled)return!1;let i=t.labels;if(i){for(let a=0;a<i.length;a++)if(i[a].contains(n))return!0}return!1}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Cn=new WeakMap,Pe=(()=>{class e{_appRef;_injector=d(et);_environmentInjector=d(tt);load(t){let n=this._appRef=this._appRef||this._injector.get(ie),o=Cn.get(n);o||(o={loaders:new Set,refs:[]},Cn.set(n,o),n.onDestroy(()=>{Cn.get(n)?.refs.forEach(i=>i.destroy()),Cn.delete(n)})),o.loaders.has(t)||(o.loaders.add(t),o.refs.push(To(t,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var In;function vc(){if(In===void 0&&(In=null,typeof window<"u")){let e=window;e.trustedTypes!==void 0&&(In=e.trustedTypes.createPolicy("angular#components",{createHTML:r=>r}))}return In}function _u(e){return vc()?.createHTML(e)||e}var Gi=new Set,xt,Tr=(()=>{class e{_platform=d(st);_nonce=d(ee,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):_c}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&yc(t,this._nonce),this._matchMedia(t)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function yc(e,r){if(!Gi.has(e))try{xt||(xt=document.createElement("style"),r&&xt.setAttribute("nonce",r),xt.setAttribute("type","text/css"),document.head.appendChild(xt)),xt.sheet&&(xt.sheet.insertRule(`@media ${e} {body{ }}`,0),Gi.add(e))}catch(t){console.error(t)}}function _c(e){return{matches:e==="all"||e==="",media:e,addListener:()=>{},removeListener:()=>{}}}var wc=(()=>{class e{create(t){return typeof MutationObserver>"u"?null:new MutationObserver(t)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Iu=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=G({type:e});static \u0275inj=V({providers:[wc]})}return e})();function Tu(e,...r){return r.length?r.some(t=>e[t]):e.altKey||e.shiftKey||e.ctrlKey||e.metaKey}var xr={},Ar=class e{_appId=d(te);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(r,t=!1){return this._appId!=="ng"&&(r+=this._appId),xr.hasOwnProperty(r)||(xr[r]=0),`${r}${t?e._infix+"-":""}${xr[r]++}`}static \u0275fac=function(t){return new(t||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})};var Qt,Wi=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function zu(){if(Qt)return Qt;if(typeof document!="object"||!document)return Qt=new Set(Wi),Qt;let e=document.createElement("input");return Qt=new Set(Wi.filter(r=>(e.setAttribute("type",r),e.type===r))),Qt}var Rc=new b("MATERIAL_ANIMATIONS"),Ki=null;function Ec(){return d(Rc,{optional:!0})?.animationsDisabled||d(eo,{optional:!0})==="NoopAnimations"?"di-disabled":(Ki??=d(Tr).matchMedia("(prefers-reduced-motion)").matches,Ki?"reduced-motion":"enabled")}function Xt(){return Ec()!=="enabled"}function Ju(e){return e!=null&&`${e}`!="false"}var H=(function(e){return e[e.FADING_IN=0]="FADING_IN",e[e.VISIBLE=1]="VISIBLE",e[e.FADING_OUT=2]="FADING_OUT",e[e.HIDDEN=3]="HIDDEN",e})(H||{}),Or=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=H.HIDDEN;constructor(r,t,n,o=!1){this._renderer=r,this.element=t,this.config=n,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}},Zi=Yt({passive:!0,capture:!0}),Nr=class{_events=new Map;addHandler(r,t,n,o){let i=this._events.get(t);if(i){let a=i.get(n);a?a.add(o):i.set(n,new Set([o]))}else this._events.set(t,new Map([[n,new Set([o])]])),r.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Zi)})}removeHandler(r,t,n){let o=this._events.get(r);if(!o)return;let i=o.get(t);i&&(i.delete(n),i.size===0&&o.delete(t),o.size===0&&(this._events.delete(r),document.removeEventListener(r,this._delegateEventHandler,Zi)))}_delegateEventHandler=r=>{let t=Z(r);t&&this._events.get(r.type)?.forEach((n,o)=>{(o===t||o.contains(t))&&n.forEach(i=>i.handleEvent(r))})}},Le={enterDuration:225,exitDuration:150},Sc=800,Yi=Yt({passive:!0,capture:!0}),Qi=["mousedown","touchstart"],Xi=["mouseup","mouseleave","touchend","touchcancel"],Mc=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(n,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return e})(),ke=class e{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Nr;constructor(r,t,n,o,i){this._target=r,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=yt(n)),i&&i.get(Pe).load(Mc)}fadeInRipple(r,t,n={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=m(m({},Le),n.animation);n.centered&&(r=o.left+o.width/2,t=o.top+o.height/2);let a=n.radius||Cc(r,t,o),s=r-o.left,c=t-o.top,l=i.enterDuration,u=document.createElement("div");u.classList.add("mat-ripple-element"),u.style.left=`${s-a}px`,u.style.top=`${c-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,n.color!=null&&(u.style.backgroundColor=n.color),u.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(u);let p=window.getComputedStyle(u),y=p.transitionProperty,Y=p.transitionDuration,P=y==="none"||Y==="0s"||Y==="0s, 0s"||o.width===0&&o.height===0,D=new Or(this,u,n,P);u.style.transform="scale3d(1, 1, 1)",D.state=H.FADING_IN,n.persistent||(this._mostRecentTransientRipple=D);let Q=null;return!P&&(l||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let At=()=>{Q&&(Q.fallbackTimer=null),clearTimeout(_t),this._finishRippleTransition(D)},ct=()=>this._destroyRipple(D),_t=setTimeout(ct,l+100);u.addEventListener("transitionend",At),u.addEventListener("transitioncancel",ct),Q={onTransitionEnd:At,onTransitionCancel:ct,fallbackTimer:_t}}),this._activeRipples.set(D,Q),(P||!l)&&this._finishRippleTransition(D),D}fadeOutRipple(r){if(r.state===H.FADING_OUT||r.state===H.HIDDEN)return;let t=r.element,n=m(m({},Le),r.config.animation);t.style.transitionDuration=`${n.exitDuration}ms`,t.style.opacity="0",r.state=H.FADING_OUT,(r._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(r)}fadeOutAll(){this._getActiveRipples().forEach(r=>r.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(r=>{r.config.persistent||r.fadeOut()})}setupTriggerEvents(r){let t=yt(r);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Qi.forEach(n=>{e._eventManager.addHandler(this._ngZone,n,t,this)}))}handleEvent(r){r.type==="mousedown"?this._onMousedown(r):r.type==="touchstart"?this._onTouchStart(r):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Xi.forEach(t=>{this._triggerElement.addEventListener(t,this,Yi)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(r){r.state===H.FADING_IN?this._startFadeOutTransition(r):r.state===H.FADING_OUT&&this._destroyRipple(r)}_startFadeOutTransition(r){let t=r===this._mostRecentTransientRipple,{persistent:n}=r.config;r.state=H.VISIBLE,!n&&(!t||!this._isPointerDown)&&r.fadeOut()}_destroyRipple(r){let t=this._activeRipples.get(r)??null;this._activeRipples.delete(r),this._activeRipples.size||(this._containerRect=null),r===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),r.state=H.HIDDEN,t!==null&&(r.element.removeEventListener("transitionend",t.onTransitionEnd),r.element.removeEventListener("transitioncancel",t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),r.element.remove()}_onMousedown(r){let t=xe(r),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Sc;!this._target.rippleDisabled&&!t&&!n&&(this._isPointerDown=!0,this.fadeInRipple(r.clientX,r.clientY,this._target.rippleConfig))}_onTouchStart(r){if(!this._target.rippleDisabled&&!Ae(r)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=r.changedTouches;if(t)for(let n=0;n<t.length;n++)this.fadeInRipple(t[n].clientX,t[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(r=>{let t=r.state===H.VISIBLE||r.config.terminateOnPointerUp&&r.state===H.FADING_IN;!r.config.persistent&&t&&r.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let r=this._triggerElement;r&&(Qi.forEach(t=>e._eventManager.removeHandler(t,r,this)),this._pointerUpEventsRegistered&&(Xi.forEach(t=>r.removeEventListener(t,this,Yi)),this._pointerUpEventsRegistered=!1))}};function Cc(e,r,t){let n=Math.max(Math.abs(e-t.left),Math.abs(e-t.right)),o=Math.max(Math.abs(r-t.top),Math.abs(r-t.bottom));return Math.sqrt(n*n+o*o)}var Pr=new b("mat-ripple-global-options"),pm=(()=>{class e{_elementRef=d(rt);_animationsDisabled=Xt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=d(N),n=d(st),o=d(Pr,{optional:!0}),i=d(et);this._globalOptions=o||{},this._rippleRenderer=new ke(this,t,this._elementRef,n,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:m(m(m({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,n=0,o){return typeof t=="number"?this._rippleRenderer.fadeInRipple(t,n,m(m({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,m(m({},this.rippleConfig),t))}static \u0275fac=function(n){return new(n||e)};static \u0275dir=z({type:e,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(n,o){n&2&&Et("mat-ripple-unbounded",o.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return e})();var Ic={capture:!0},Dc=["focus","mousedown","mouseenter","touchstart"],Lr="mat-ripple-loader-uninitialized",kr="mat-ripple-loader-class-name",Ji="mat-ripple-loader-centered",Dn="mat-ripple-loader-disabled",ta=(()=>{class e{_document=d(S);_animationsDisabled=Xt();_globalRippleOptions=d(Pr,{optional:!0});_platform=d(st);_ngZone=d(N);_injector=d(et);_eventCleanups;_hosts=new Map;constructor(){let t=d(Ut).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Dc.map(n=>t.listen(this._document,n,this._onInteraction,Ic)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(Lr,this._globalRippleOptions?.namespace??""),(n.className||!t.hasAttribute(kr))&&t.setAttribute(kr,n.className||""),n.centered&&t.setAttribute(Ji,""),n.disabled&&t.setAttribute(Dn,"")}setDisabled(t,n){let o=this._hosts.get(t);o?(o.target.rippleDisabled=n,!n&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))):n?t.setAttribute(Dn,""):t.removeAttribute(Dn)}_onInteraction=t=>{let n=Z(t);if(n instanceof HTMLElement){let o=n.closest(`[${Lr}="${this._globalRippleOptions?.namespace??""}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(".mat-ripple")?.remove();let n=this._document.createElement("span");n.classList.add("mat-ripple",t.getAttribute(kr)),t.append(n);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??Le.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??Le.exitDuration,s={rippleDisabled:this._animationsDisabled||o?.disabled||t.hasAttribute(Dn),rippleConfig:{centered:t.hasAttribute(Ji),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:a}}},c=new ke(s,this._ngZone,n,this._platform,this._injector),l=!s.rippleDisabled;l&&c.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:c,hasSetUpEvents:l}),t.removeAttribute(Lr)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var ea=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["structural-styles"]],decls:0,vars:0,template:function(n,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var Tc=["mat-icon-button",""],xc=["*"],Ac=new b("MAT_BUTTON_CONFIG");function na(e){return e==null?void 0:Do(e)}var Tn=(()=>{class e{_elementRef=d(rt);_ngZone=d(N);_animationsDisabled=Xt();_config=d(Ac,{optional:!0});_focusMonitor=d(Dr);_cleanupClick;_renderer=d(re);_rippleLoader=d(ta);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}constructor(){d(Pe).load(ea);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t="program",n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static \u0275fac=function(n){return new(n||e)};static \u0275dir=z({type:e,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(n,o){n&2&&(ae("disabled",o._getDisabledAttribute())("aria-disabled",o._getAriaDisabled())("tabindex",o._getTabIndex()),Ro(o.color?"mat-"+o.color:""),Et("mat-mdc-button-disabled",o.disabled)("mat-mdc-button-disabled-interactive",o.disabledInteractive)("mat-unthemed",!o.color)("_mat-animation-noopable",o._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",it],disabled:[2,"disabled","disabled",it],ariaDisabled:[2,"aria-disabled","ariaDisabled",it],disabledInteractive:[2,"disabledInteractive","disabledInteractive",it],tabIndex:[2,"tabIndex","tabIndex",na],_tabindex:[2,"tabindex","_tabindex",na]}})}return e})(),Oc=(()=>{class e extends Tn{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[oe],attrs:Tc,ngContentSelectors:xc,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,o){n&1&&(se(),ft(0,"span",0),dt(1),ft(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var Nc=new b("cdk-dir-doc",{providedIn:"root",factory:()=>d(S)}),Pc=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function ra(e){let r=e?.toLowerCase()||"";return r==="auto"&&typeof navigator<"u"&&navigator?.language?Pc.test(navigator.language)?"rtl":"ltr":r==="rtl"?"rtl":"ltr"}var Lc=(()=>{class e{get value(){return this.valueSignal()}valueSignal=R("ltr");change=new nt;constructor(){let t=d(Nc,{optional:!0});if(t){let n=t.body?t.body.dir:null,o=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(ra(n||o||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(n){return new(n||e)};static \u0275prov=h({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var xn=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=G({type:e});static \u0275inj=V({})}return e})();var oa=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=G({type:e});static \u0275inj=V({imports:[xn]})}return e})();var kc=["matButton",""],aa=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],sa=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var Uc=["mat-mini-fab",""],jc=`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon, .mat-mdc-fab-base .material-icons {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--mat-fab-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-container-shape, var(--mat-sys-corner-large));
  color: var(--mat-fab-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--mat-fab-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--mat-fab-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--mat-fab-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-touch-target-size, 48px);
  display: var(--mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--mat-fab-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--mat-fab-small-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-small-container-shape, var(--mat-sys-corner-medium));
  color: var(--mat-fab-small-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-small-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--mat-fab-small-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--mat-fab-small-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--mat-fab-small-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-small-touch-target-size, 48px);
  display: var(--mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--mat-fab-small-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--mat-fab-extended-container-elevation-shadow, var(--mat-sys-level3));
  height: var(--mat-fab-extended-container-height, 56px);
  border-radius: var(--mat-fab-extended-container-shape, var(--mat-sys-corner-large));
  font-family: var(--mat-fab-extended-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-fab-extended-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-fab-extended-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-fab-extended-label-text-tracking, var(--mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--mat-fab-extended-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--mat-fab-extended-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--mat-fab-extended-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}
`,ia=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),Xm=(()=>{class e extends Tn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let t=Fc(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,o=this._appearance?ia.get(this._appearance):null,i=ia.get(t);o&&n.remove(...o),n.add(...i),this._appearance=t}static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[oe],attrs:kc,ngContentSelectors:sa,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,o){n&1&&(se(aa),ft(0,"span",0),dt(1),Bn(2,"span",1),dt(3,1),Hn(),dt(4,2),ft(5,"span",2)(6,"span",3)),n&2&&Et("mdc-button__ripple",!o._isFab)("mdc-fab__ripple",o._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return e})();function Fc(e){return e.hasAttribute("mat-raised-button")?"elevated":e.hasAttribute("mat-stroked-button")?"outlined":e.hasAttribute("mat-flat-button")?"filled":e.hasAttribute("mat-button")?"text":null}var zc=new b("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>Ur}),Ur={color:"accent"};var Jm=(()=>{class e extends Tn{_options=d(zc,{optional:!0});_isFab=!0;constructor(){super(),this._options=this._options||Ur,this.color=this._options.color||Ur.color}static \u0275fac=function(n){return new(n||e)};static \u0275cmp=q({type:e,selectors:[["button","mat-mini-fab",""],["a","mat-mini-fab",""],["button","matMiniFab",""],["a","matMiniFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mdc-fab--mini","mat-mdc-mini-fab"],exportAs:["matButton","matAnchor"],features:[oe],attrs:Uc,ngContentSelectors:sa,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(n,o){n&1&&(se(aa),ft(0,"span",0),dt(1),Bn(2,"span",1),dt(3,1),Hn(),dt(4,2),ft(5,"span",2)(6,"span",3)),n&2&&Et("mdc-button__ripple",!o._isFab)("mdc-fab__ripple",o._isFab)},styles:[jc],encapsulation:2,changeDetection:0})}return e})();var tp=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=G({type:e});static \u0275inj=V({imports:[oa,xn]})}return e})();export{wa as a,xa as b,pt as c,yr as d,Tt as e,Sn as f,lc as g,mc as h,st as i,zu as j,Lc as k,xn as l,yt as m,Dr as n,Pe as o,_u as p,Iu as q,Tu as r,Ar as s,Xt as t,Ju as u,pm as v,ea as w,Oc as x,oa as y,Xm as z,Jm as A,tp as B};
